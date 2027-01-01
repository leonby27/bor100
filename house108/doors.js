import {visibleDoors} from './readiness.js'
import * as T from 'three'
import {terraceDoor} from './terraceDoor.js'

export function woodLeaf(width,height,entry,materials){
 const g=new T.Group(),depth=entry ? .057 : .038
 const {oak,panel,metal,brass}=materials
 const bar=(x,y,z,w,h,d,m)=>{
  const mesh=new T.Mesh(new T.BoxGeometry(w,h,d),m)
  mesh.position.set(x,y,z)
  g.add(mesh)
 }
 bar(width/2,height/2,0,width,height,depth,entry?oak:panel)
 for(const side of [-1,1]){
  const face=side*depth/2
  if(entry){
   for(let i=.045;i<width;i+=.09)bar(i,height/2,face,.005,height,.003,metal)
   bar(width-.105,1.04,face+side*.04,.025,.5,.026,metal)
   for(const y of [.83,1.25])bar(width-.105,y,face+side*.02,.022,.023,.042,metal)
  }else{
   const x=width-.065
   bar(x,height/2,face,.072,height,.002,oak)
   bar(x,1.005,face+side*.005,.045,.138,.009,brass)
   bar(x,1.04,face+side*.028,.021,.021,.052,metal)
   bar(x-.05,1.04,face+side*.055,.12,.021,.02,metal)
   bar(x,.973,face+side*.011,.01,.02,.004,metal)
  }
 }
 return g
}

export function doors(){
 const group=new T.Group()
 group.name='AutomaticDoors'
 const materials=doorMaterials()
 for(const portal of visibleDoors()){
  const {width,h,vertical,kind,center,hinge,reverse}=portal
  const root=new T.Group()
  root.name=kind==='pass'?'InteriorDoor':kind==='entry'?'EntranceDoor':'TerraceDoor'
  root.position.set(((vertical?center:hinge)-900)/100,.015,((vertical?hinge:center)-300)/100)
  root.rotation.y=(vertical?-Math.PI/2:0)+(reverse?Math.PI:0)
  if(kind==='pass'||kind==='entry'){
   const entry=kind==='entry'
   root.add(woodLeaf(width/100,entry?(h-7)/100:2,entry,materials))
  }else{
   const leaf=terraceDoor(portal)
   root.add(leaf)
  }
  // The door leaves move independently of the baked shell. Sample the
  // roof and wall shadows at their current position, including while open.
  root.traverse(o=>{if(o.isMesh)o.receiveShadow=true})
  group.add(root)
 }
 return group
}

// Animate on elapsed time. A distance floor also keeps the path clear on a
// fast step, a slow frame or when jumping directly to a room from the plan.
export function doorController(scene){
 const group=scene.getObjectByName('AutomaticDoors')
 const portals=visibleDoors()
 const states=portals.map(()=>({amount:0,open:false}))
 let previous
 return (x,z,now=performance.now())=>{
  let moving=false
  const dt=previous===undefined?0:Math.min(.1,(now-previous)/1000)
  previous=now
  for(const [i,{vertical,p,w,center,side,width,reverse}] of portals.entries()){
   const along=vertical?z:x,across=vertical?x:z
   const lateral=Math.max(0,p-along,along-p-w)
   const normal=(across-center)*side
   const distance=Math.hypot(lateral*2.6,normal)
   const state=states[i],root=group.children[i]
   // A swing door needs clearance on the side into which it opens.
   const swing=normal>0?width:0
   state.open=distance<(state.open?129:100)+swing
   const target=Number(state.open)
   const safety=1-T.MathUtils.smoothstep(distance,26+swing,86+swing)
   state.amount=Math.max(safety,T.MathUtils.clamp(target,state.amount-dt*2.4,state.amount+dt*2.9))
   if(state.amount!==target)moving=true
   const f=T.MathUtils.smoothstep(state.amount,0,1)
   const direction=side*(vertical?1:-1)*(reverse?-1:1)
   root.children[0].rotation.y=direction*f*Math.PI/2
  }
  return moving
 }
}

export function doorMaterials(){
 const finish=(color,metalness=0)=>new T.MeshStandardMaterial({color,roughness:.58,metalness})
 return {oak:finish(0xb78a60),panel:finish(0xe4d6bc),metal:finish(0x342e28,.35),brass:finish(0xc69b60,.45)}
}
