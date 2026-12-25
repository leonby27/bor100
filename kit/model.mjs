import * as T from 'three'
import {GLTFExporter} from 'three/addons/exporters/GLTFExporter.js'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import {writeFileSync} from 'node:fs'
import {strict as assert} from 'node:assert'
import {buildModel} from '../film/model.js'
import {points} from './points.js'
import {panels,floors,screws,total} from './layout.js'
globalThis.FileReader=class{async readAsArrayBuffer(blob){this.result=await blob.arrayBuffer();this.onloadend()}}
const scene=buildModel(new T.Scene())
scene.update(11,1)
const kit=scene.root
kit.name='Бор 100 · Э1 · эскиз'
const omit=[]
kit.traverse(o=>{
 if(o.userData.id)o.name=o.userData.id
 if(o.isLineSegments||o.name==='Крепёж примера')omit.push(o)
})
omit.forEach(m=>m.removeFromParent())
const fasteners=new T.Group()
fasteners.name='Пять групп крепежа · эскиз'
kit.add(fasteners)
const pieces=points()
for(const [i,s] of screws.entries()){
 const g=new T.Group()
 g.name=s.code+' · '+s.part;fasteners.add(g)
 const size=[3.5,3.5,8,3.8,3.5][i]/1000,len=i===2?.24:.041
 const geom=new T.LatheGeometry([[0,-len],[.5*size,-len+size],[.5*size,-size],[size,0],[0,0]].map(v=>new T.Vector2(...v)),8)
 const mat=new T.MeshStandardMaterial({color:[0xb44c1f,0x1d596e,0xc44226,0x253342,0x158081][i]})
 for(const {code,id,x,y,h,dir} of pieces.filter(p=>p.code===s.code)){
  const pin=new T.Mesh(geom,mat)
  pin.name=code+' '+id
  pin.position.set((x-6250)/1000,h/1000,(y-4000)/1000)
  pin.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),new T.Vector3(dir[0],dir[2],dir[1]))
  pin.position.addScaledVector(new T.Vector3(dir[0],dir[2],dir[1]),.00025)
  g.add(pin)
 }
 assert.equal(g.children.length,s.total)
}
const glb=await new GLTFExporter().parseAsync(kit,{binary:true,onlyVisible:true})
const read=await new GLTFLoader().parseAsync(glb,'')
let count=0
read.scene.traverse(m=>{if(m.isMesh&&m.name.startsWith('КР'))count++})
assert.equal(count,total)
for(const p of [...floors,...panels])assert.ok(read.scene.getObjectByName(p.id),p.id)
writeFileSync(new URL('../../Bor-100-E1/B100-E1.glb',import.meta.url),Buffer.from(glb))
console.log('GLB /',count, 'точек, марки деталей проверены')
