import {garden} from './scene.js'
import {writeFileSync as save} from 'node:fs'
import {GLTFExporter} from 'three/addons/exporters/GLTFExporter.js'
import {TDSLoader} from 'three/addons/loaders/TDSLoader.js'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import {Box3,Vector3,Color} from 'three'
import {strict as assert} from 'node:assert'
globalThis.FileReader=class{async readAsArrayBuffer(blob){this.result=await blob.arrayBuffer();this.onloadend()}}
const out=new URL('../../Bor-100-Garden/Bor-100',import.meta.url), scene=garden()
let glb=await new GLTFExporter().parseAsync(scene,{binary:true})
let read=await new GLTFLoader().parseAsync(glb,'')
save(new URL(out.href+'.glb'),Buffer.from(glb))
const u=x=>{let b=Buffer.alloc(2);b.writeUInt16LE(x);return b}
const l=x=>{let b=Buffer.alloc(4);b.writeUInt32LE(x);return b}
const f=x=>{let b=Buffer.alloc(4);b.writeFloatLE(x);return b}
const str=x=>Buffer.from(x+'\0')
function chunk(id,...a){return Buffer.concat([u(id),l(6+a.reduce((n,b)=>n+b.length,0)),...a])}
const mat=new Map(),parts=[],v=new Vector3(),color=new Color()
function material(obj,i){
  let h=color.fromBufferAttribute(obj.geometry.attributes.color,i).getHex()
  let key=h+'-'+obj.material.opacity
  if(!mat.has(key)){
    let name='M'+mat.size
    let rgb=chunk(0x0011,Buffer.from([h>>16,h>>8&255,h&255]))
    mat.set(key,{name,data:chunk(0xafff,chunk(0xa000,str(name)),chunk(0xa020,rgb),chunk(0xa050,chunk(0x0030,u(Math.round(100*(1-obj.material.opacity))))))})
  }
  return mat.get(key).name
}
// Keep each named 3DS mesh under both of its 16-bit count limits.
for(let o of scene.children){
 let g=o.geometry,idx=g.index.array
 for(let first=0;first<idx.length;first+=63000){
   let count=Math.min(63000,idx.length-first),ids=new Map(),xyz=Buffer.alloc(count*12),tri=Buffer.alloc(count/3*8),groups=new Map()
   for(let j=0;j<count;j++){
     let i=idx[first+j]
     if(!ids.has(i)){
       v.fromBufferAttribute(g.attributes.position,i).applyMatrix4(o.matrixWorld)
       let p=ids.size*12
       xyz.writeFloatLE(v.x,p);xyz.writeFloatLE(-v.z,p+4);xyz.writeFloatLE(v.y,p+8)
       ids.set(i,ids.size)
     }
     let t=Math.floor(j/3)
     tri.writeUInt16LE(ids.get(i),8*t+2*(j%3))
     if(j%3===0){
       tri.writeUInt16LE(7,8*t+6)
       let key=material(o,i)
       if(!groups.has(key))groups.set(key,[])
       groups.get(key).push(t)
     }
   }
   let facets=chunk(0x4120,u(count/3),tri,...Array.from(groups,([key,a])=>chunk(0x4130,str(key),u(a.length),Buffer.from(Uint16Array.from(a).buffer))))
   let name=o.name.split('_')[0].slice(0,7)+String(parts.length).padStart(3,'0')
   parts.push(chunk(0x4000,str(name),chunk(0x4100,chunk(0x4110,u(ids.size),xyz.subarray(0,ids.size*12)),facets)))
 }
}
let raw=chunk(0x4d4d,chunk(2,l(3)),chunk(0x3d3d,chunk(0x3d3e,l(3)),chunk(0x100,f(1)),...Array.from(mat.values(),m=>m.data),...parts))
let tds=new TDSLoader().parse(raw.buffer.slice(raw.byteOffset,raw.byteOffset+raw.length),'')
save(new URL(out.href+'.3ds'),raw)
tds.rotation.x=-Math.PI/2
function check(o){
 let faces=0
 o.updateMatrixWorld(true)
 o.traverse(m=>{if(m.isMesh){
   let g=m.geometry
   assert(g.attributes.position.array.every(Number.isFinite))
   assert(g.index.array.every(i=>i<g.attributes.position.count))
   faces+=g.index.count/3
 }})
 return faces
}
assert.equal(check(scene),check(tds));assert.equal(check(scene),check(read.scene))
for(let o of [scene,tds,read.scene]){
 let fence=o.getObjectByProperty('isMesh',true)
 o.traverse(m=>{if(m.name.startsWith('Fence'))fence=m})
 const bounds=new Box3().setFromObject(fence,true),size=bounds.getSize(new Vector3())
 assert(Math.abs(size.x-50.15)<.01 && Math.abs(size.z-40.15)<.01)
}
console.log('Verified GLB and 3DS',check(scene),'triangles',parts.length,'3ds objects',mat.size,'materials')
