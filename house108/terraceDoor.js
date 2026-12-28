import * as T from 'three'
import {suiteDoor} from './layout.js'

// Separate moving leaf so the baked walls stay fixed. Coordinates in metres.
export function terraceDoor(){
 const [start,width,,height]=suiteDoor
 const hinge=new T.Group(),w=(width-10)/100,h=(height-7)/100
 hinge.name='SuiteDoor'
 hinge.position.set((start+5-900)/100,.02,-2.96)
 const frame=new T.MeshStandardMaterial({color:0x282522,metalness:.4,roughness:.36})
 const glass=new T.MeshStandardMaterial({color:0xb8d4de,transparent:true,opacity:.115,roughness:.07,metalness:.38,depthWrite:false})
 const lever=new T.MeshStandardMaterial({color:0xb59a71,metalness:.68,roughness:.29})
 function bar(x,y,z,a,b,c,mat=frame){
  const mesh=new T.Mesh(new T.BoxGeometry(a,b,c),mat)
  mesh.position.set(x,y,z)
  hinge.add(mesh)
 }
 for(const x of [.02,w-.02])bar(x,h/2,.025,.04,h,.056)
 for(const y of [.022,h-.022])bar(w/2,y,.025,w-.08,.044,.056)
 bar(w/2,h/2,.025,w-.08,h-.088,.012,glass)
 for(const side of [-1,1]){
  bar(w-.021,1.03,.025+side*.053,.023,.024,.062,lever)
  bar(w-.078,1.03,.025+side*.082,.135,.021,.022,lever)
 }
 return hinge
}
// Open outwards before the viewer reaches the threshold from either side.
export function doorAngle(x,z){
 const [p,w]=suiteDoor
 const d=Math.hypot(Math.max(0,p-x,x-p-w),Math.max(0,z-20,-w-z))
 const t=T.MathUtils.smoothstep(d,28,125)
 return (1-t)*Math.PI/2
}
