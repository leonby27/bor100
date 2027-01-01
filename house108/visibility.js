import {visibleWalls} from './readiness.js'
import {BufferGeometry,BufferAttribute,Box3,Mesh,Vector3,Sphere,Frustum,Matrix4} from 'three'
import {left,right} from './stage.js'

// House-local centimetres. A cell can be culled only if all of it lies
// behind a solid rectangle. Doorways (even closed ones) and every editable
// window remain open for this test.
function barriers(){
  const result=[]
  for(const [axis,x,z,len,t,openings] of visibleWalls()){
    const alongX=axis==='x',start=alongX?x:z
    let a=start
    for(const [p,w] of [...openings,[start+len,0]]){
      if(p>a)result.push([alongX?'z':'x',(alongX?z:x)+t/2,a+1,p-1])
      a=p+w
    }
  }
  return result
}

// Project the extremities of the box onto the wall from the eye. Both
// near/far depths must be tested, including when the eye is off to one side.
export function covered(eye,box,axis,plane,along,lo,hi){
  const d=plane-eye[axis]
  if(!d||(d>0?box.min[axis]<=plane:box.max[axis]>=plane))return false
  for(const depth of [box.min[axis],box.max[axis]]){
    const t=d/(depth-eye[axis])
    if(eye[along]+t*(box.min[along]-eye[along])<lo||
       eye[along]+t*(box.max[along]-eye[along])>hi)return false
  }
  return true
}

export function hidden(eye,box,wall,roof){
  if(eye.y>270&&roof&&covered(eye,box,'y',271.5,'x',left,right)&&
    covered(eye,box,'y',271.5,'z',0,600))return true
  if(eye.y<=0||eye.y>=270)return false
  for(const [axis,p,a,b] of wall)if(covered(eye,box,axis,p,axis==='x'?'z':'x',a,b))return true
  return false
}

// Each material used to span the whole floor plan. Partition its index only,
// after the bake and any furniture/window edits. Vertices, textures, normals
// and per-vertex lighting are shared, with no change to triangle topology.
const cuts=[0,365,610,945,1190,1490,1800]
const cells=[]
for(let i=0;i<6;i++)for(const back of [false,true]){
  const split=i===2||i===3||i===5?405:285
  cells.push(new Box3(new Vector3(cuts[i],0,back?split:0),new Vector3(cuts[i+1],270,back?600:split)))
}
function cell(x,y,z){
  if(x<0||x>1800||z<0||z>600||y<0||y>270)return 0
  let i=0
  while(i<10&&x>=cuts[i/2+1])i+=2
  return i+(z<cells[i].max.z?1:2)
}

export function partitionRooms(house){
  for(const mesh of [...house.children]){
    const {geometry:g,material:m}=mesh
    if(mesh.name||m.transparent||!g.index||g.index.count<24000||['floor','top','roof','exterior','shade'].includes(m.name))continue
    const p=g.attributes.position,ids=g.index.array
    const zones=new Uint8Array(p.count),counts=new Uint32Array(cells.length+1)
    for(let i=0;i<p.count;i++)zones[i]=cell(p.getX(i)+900,p.getY(i),p.getZ(i)+300)
    const groups=new Uint8Array(ids.length/3)
    for(let i=0,j=0;i<ids.length;i+=3,j++){
      const a=zones[ids[i]]
      const zone=a===zones[ids[i+1]]&&a===zones[ids[i+2]]?a:0
      groups[j]=zone
      counts[zone]+=3
    }
    // Leave small runs and triangles spanning cells in the original batch.
    for(let i=1;i<counts.length;i++)if(counts[i]<9000){
      counts[0]+=counts[i]
      counts[i]=0
    }
    if(counts[0]===ids.length)continue
    const indices=Array.from(counts,n=>n?new ids.constructor(n):null)
    const next=new Uint32Array(counts.length)
    for(let i=0,j=0;i<ids.length;i+=3,j++){
      const zone=counts[groups[j]]?groups[j]:0
      const out=indices[zone],k=next[zone]
      out[k]=ids[i];out[k+1]=ids[i+1];out[k+2]=ids[i+2]
      next[zone]+=3
    }
    house.remove(mesh)
    for(const [zone,index] of indices.entries()){
      if(!index)continue
      const part=new BufferGeometry()
      for(const [name,attribute] of Object.entries(g.attributes))part.setAttribute(name,attribute)
      part.setIndex(new BufferAttribute(index,1))
      const piece=new Mesh(part,m)
      piece.castShadow=mesh.castShadow
      piece.receiveShadow=mesh.receiveShadow
      if(zone){
        const bounds=cells[zone-1].clone().translate(new Vector3(-900,0,-300))
        part.boundingBox=bounds
        part.boundingSphere=bounds.getBoundingSphere(new Sphere())
        piece.layers.set(zone+1)
      }
      house.add(piece)
    }
    g.dispose()
  }
}

// A layer per room keeps culling independent for the main and reflected
// cameras. Channels 0 and 1 belong to the common scene and glazing.
// Warm-up and shadow maps must include even the rooms behind the viewer.
export function roomVisibility(scene,house,roof=()=>true,garden){
  const wall=barriers(),eye=new Vector3()
  const mask=((1<<cells.length)-1)<<2
  const sun=scene.children.find(o=>o.isDirectionalLight)
  if(sun)sun.shadow.camera.layers.mask|=mask
  const clip=new Matrix4(),frustum=new Frustum()
  const offset=new Matrix4().makeTranslation(-900,0,-300)
  let main
  scene.onBeforeRender=(renderer,scene,camera)=>{
    camera.layers.mask|=mask
    if(garden)camera.layers.enable(garden.layer)
    if(!main||!camera.isPerspectiveCamera||renderer.isWebGLRenderer&&renderer.shadowMap.needsUpdate)return
    clip.multiplyMatrices(camera.projectionMatrix,camera.matrixWorldInverse)
    clip.multiply(house.matrixWorld).multiply(offset)
    frustum.setFromProjectionMatrix(clip,camera.coordinateSystem)
    eye.setFromMatrixPosition(camera.matrixWorld)
    house.worldToLocal(eye)
    eye.x+=900;eye.z+=300
    if(garden)garden.check(camera,frustum,eye,camera===main,wall)
    const hasRoof=roof()
    for(let i=0;i<cells.length;i++){
      // Oblique mirrors can see past clipped walls, so only test their frustum.
      if(!frustum.intersectsBox(cells[i])||camera===main&&hidden(eye,cells[i],wall,hasRoof))
        camera.layers.disable(i+2)
    }
  }
  return camera=>{main=camera}
}

// WebXR reserves layers 1 and 2 for the eyes. Keep the shared meshes on
// layer 0 and only hide a room if a wall occludes it from BOTH eyes.
export function stereoVisibility(scene,house){
  partitionRooms(house)
  const groups=cells.map(()=>[]),wall=barriers()
  for(const mesh of house.children){
    if(mesh.layers.mask===1)continue
    groups[Math.log2(mesh.layers.mask)-2].push(mesh)
    mesh.layers.set(0)
  }
  const eyes=[new Vector3(),new Vector3()]
  scene.onBeforeRender=(renderer,scene,camera)=>{
    const views=camera.isArrayCamera?camera.cameras:[camera]
    const full=renderer.shadowMap.needsUpdate||!views.length||views.length>2
    if(!full)for(let i=0;i<views.length;i++){
      const eye=eyes[i].setFromMatrixPosition(views[i].matrixWorld)
      house.worldToLocal(eye)
      eye.x+=900;eye.z+=300
    }
    for(let i=0;i<groups.length;i++){
      const visible=full||!hidden(eyes[0],cells[i],wall,true)||
        views.length===2&&!hidden(eyes[1],cells[i],wall,true)
      for(const mesh of groups[i])mesh.visible=visible
    }
  }
}
