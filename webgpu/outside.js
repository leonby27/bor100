import {Box3,Vector3} from 'three'
import {annexes} from '../garden/annexPlan.js'
import {wallAt} from '../house108/windows.js'
import {applied} from '../house108/placement.js'
import {portals,rooms} from '../house108/layout.js'
import {activeRoom,left,right} from '../house108/stage.js'
import {hidden} from '../house108/visibility.js'

// The room frustum is in plan centimetres. Keep a margin around every
// opening, including all door leaves regardless of their current rotation.
// A gate just behind the eye can straddle the extended side planes without
// a single visible pixel. Clip the opening polygon against all six planes.
// A quad gains at most one vertex per plane. Reuse scratch space on turns.
export function apertureTest(){
  const buffer=()=>Array.from({length:10},()=>new Vector3())
  let input=buffer(),output=buffer()
  return (frustum,box)=>{
    if(!frustum.intersectsBox(box))return false
    const {min:a,max:b}=box
    const vertical=b.x-a.x<b.z-a.z
    const x=vertical?(a.x+b.x)/2:a.x,z=vertical?a.z:(a.z+b.z)/2
    const u=vertical?x:b.x,v=vertical?b.z:z
    input[0].set(x,a.y,z);input[1].set(x,b.y,z)
    input[2].set(u,b.y,v);input[3].set(u,a.y,v)
    let n=4
    for(const plane of frustum.planes){
      let j=0,prev=input[n-1],d=plane.distanceToPoint(prev)+.5
      for(let i=0;i<n;i++){
        const point=input[i],e=plane.distanceToPoint(point)+.5
        if((d>=0)!==(e>=0))output[j++].lerpVectors(prev,point,d/(d-e))
        if(e>=0)output[j++].copy(point)
        prev=point;d=e
      }
      if(!j)return false
      n=j
      const tmp=input;input=output;output=tmp
    }
    return true
  }
}

export function openings(poses){
  const house=[]
  for(let i=0;i<4;i++){
    const [axis,x,z,,t,holes]=wallAt(poses,i)
    for(const [p,w,s,h] of holes){
      const a=axis==='x'?p:x+t/2,b=axis==='x'?z+t/2:p
      house.push(new Box3(new Vector3(a-3,s-2,b-3),
        new Vector3(a+3+(axis==='x'?w:0),s+h+2,b+3+(axis==='z'?w:0))))
    }
  }
  // These enclosed rooms have exactly one way to see the garden. Include
  // the full doorway even while the leaf is shut.
  const enclosed=[]
  for(const id of [3,10,11,15].filter(activeRoom)){
    const [,x,z,w,d]=rooms[id]
    const door=portals.find(p=>p.kind==='pass'&&(p.vertical?
      Math.abs(p.center-x)<6&&p.p>=z&&p.p+p.w<=z+d:
      Math.abs(p.center-z)<6&&p.p>=x&&p.p+p.w<=x+w))
    if(!door)continue
    const {vertical,center,p,w:width,h}=door
    const a=vertical?center:p,b=vertical?p:center
    const gate=new Box3(new Vector3(a-2,-1,b-2),new Vector3(a+(vertical?0:width)+2,h+2,b+(vertical?width:0)+2))
    enclosed.push({x,z,w,d,gate:[gate]})
  }
  const sheds=annexes.map(({x,z,w,d,facades})=>({
    x,z,w,d,holes:facades.flatMap((side,i)=>side.map(([p,width,s,h])=>{
      const face=z+(i?d:0)
      return new Box3(new Vector3(x+p-3,s-15,face-1),new Vector3(x+p+width+3,h-10,face+1))
    }))
  }))
  return eye=>{
    if(eye.x>left+20&&eye.x<right-20&&eye.z>20&&eye.z<580&&eye.y>0&&eye.y<270){
      const room=enclosed.find(b=>eye.x>b.x&&eye.x<b.x+b.w&&eye.z>b.z&&eye.z<b.z+b.d)
      return room?.gate??house
    }
    for(const b of sheds)if(eye.x>b.x+20&&eye.x<b.x+b.w-20&&eye.z>b.z+20&&eye.z<b.z+b.d-20&&eye.y>0&&eye.y<209){
      return b.holes
    }
    return null
  }
}

export function exteriorVisibility(plot,sun){
  const layer=14
  const locate=openings(applied),intersects=apertureTest()
  const vegetation=new Set(['Grass','Flowers','Foliage','Understory','Blooms','Pebbles','Twigs','Lawn','LilyPads','Pond'])
  for(const o of plot.children)if(vegetation.has(o.name)||/^(MixedForest|Pines|Orchard|Neighbors)_/.test(o.name))o.layers.set(layer)
  sun.shadow.camera.layers.enable(layer)
  let holes=null,animated=true
  return {
    layer,
    get animated(){return animated},
    // Preserve the last reflected view on frames that reuse its texture.
    begin(refresh){if(refresh)animated=false},
    check(camera,frustum,eye,main,wall){
      if(main)holes=locate(eye)
      // A reflection uses its own oblique frustum. Its virtual eye can be
      // behind a wall, so only the real camera may reject a blocked opening.
      const visible=!holes||holes.some(box=>intersects(frustum,box)&&
        (!main||!hidden(eye,box,wall,false)))
      if(!visible)camera.layers.disable(layer)
      else animated=true
    }
  }
}
