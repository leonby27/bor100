import * as T from 'three'
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js'
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js'

export const deg=Math.PI/180
export const clamp=t=>Math.max(0,Math.min(1,t))
export const mix=(a,b,t)=>a+(b-a)*t
export function ease(t,a=0,b=1){const v=clamp((t-a)/(b-a));return v*v*(3-2*v)}
export function rng(seed){return ()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)}
export function at(parent,node,x=0,y=0,z=0){
 node.position.set(x,y,z);parent.add(node);return node
}
export const group=(parent,...xyz)=>at(parent,new T.Group(),...xyz)
export const surface=(color,options={})=>new T.MeshStandardMaterial({color,roughness:.72,...options})
export function shape(parent,geometry,mat,...pos){
 const m=at(parent,new T.Mesh(geometry,mat),...pos)
 m.castShadow=m.receiveShadow=true
 return m
}
const cube=new T.BoxGeometry()
export function box(parent,mat,x,y,z,w,h,d,r=0){
 if(r)return shape(parent,new RoundedBoxGeometry(w,h,d,2,r),mat,x,y,z)
 const m=shape(parent,cube,mat,x,y,z);m.scale.set(w,h,d);return m
}
export function batch(parent){
 // Bake rigid subassemblies per material so a stud, plank or rib isn't a draw call.
 const batches=new Map()
 for(const m of [...parent.children]){
  if(!m.isMesh||Array.isArray(m.material)||m.isInstancedMesh)continue
  if(!batches.has(m.material))batches.set(m.material,[])
  batches.get(m.material).push(m)
 }
 for(const [mat,parts] of batches){
  if(parts.length<2)continue
  const pieces=parts.map(m=>{
   m.updateMatrix();parent.remove(m)
   return (m.geometry.index?m.geometry.toNonIndexed():m.geometry.clone()).applyMatrix4(m.matrix)
  })
  shape(parent,mergeGeometries(pieces),mat,0,0,0)
 }
 return parent
}
export function UV(g,scale,dx=0,dy=0){
 const {normal:n,position:p,uv}=g.attributes
 for(let i=0;i<p.count;i++){
  const x=p.getX(i),y=p.getY(i),z=p.getZ(i)
  uv.setXY(i,(Math.abs(n.getX(i))>.65?z:x)/scale+.5+dx,(Math.abs(n.getY(i))>.65?z:y)/scale+.5+dy)
 }
 return g
}
export function materials(host){
 const loader=new T.TextureLoader()
 const map=id=>{
  let done,fail
  const loaded=new Promise((resolve,reject)=>{done=resolve;fail=reject})
  const texture=loader.load(host.querySelector('[data-map="'+id+'"]').src,()=>done(),undefined,fail)
  texture.userData.loaded=loaded
  texture.colorSpace=T.SRGBColorSpace
  texture.wrapS=texture.wrapT=T.MirroredRepeatWrapping
  texture.anisotropy=6;return texture
 }
 const strand=map('strand'),core=map('core'),grain=map('oak'),grass=map('grass')
 grass.repeat.set(3.1,2.4)
 grain.repeat.set(.155,1.4)
 const osb=surface(0xffefe3,{map:strand,bumpMap:strand,bumpScale:.0018})
 const foam=surface(0xfffdfb,{map:core,bumpMap:core,bumpScale:.0011,roughness:.95})
 const oak=surface(0xf8bd85,{map:grain,bumpMap:grain,bumpScale:.0026})
 const sky=map('sky');sky.mapping=T.EquirectangularReflectionMapping
 const metal=surface(0x424957,{metalness:.71,roughness:.32,envMapIntensity:1.55})
 const glass=surface(0x374649,{metalness:.48,roughness:.085,envMapIntensity:1.9})
 return {osb,foam,oak,metal,glass,sky,grass,grain}
}
export function shadow(parent,x,y,z,w,d,a,color='#381e10'){
 const c=document.createElement('canvas');c.width=c.height=128
 const ctx=c.getContext('2d')
 const g=ctx.createRadialGradient(64,64,0,64,64,64)
 g.addColorStop(0,'#fff');g.addColorStop(.4,'#ffffff90');g.addColorStop(1,'#ffffff00')
 ctx.fillStyle=g;ctx.fillRect(0,0,128,128)
 const mat=new T.MeshBasicMaterial({map:new T.CanvasTexture(c),color,transparent:true,opacity:a,depthWrite:false})
 const plane=shape(parent,new T.PlaneGeometry(w,d),mat,x,y,z)
 plane.rotation.x=-Math.PI/2;plane.castShadow=plane.receiveShadow=false
 return plane
}
export function floor(root,y,opacity){
 const s=shape(root,new T.PlaneGeometry(90,90),new T.ShadowMaterial({opacity,color:0x37291b,depthWrite:false}),0,y,0)
 s.rotation.x=-Math.PI/2;s.castShadow=false;return s
}
