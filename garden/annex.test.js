import test from 'node:test'
import assert from 'node:assert/strict'
import * as T from 'three'
import {addAnnexes,operateAnnexes} from './annex.js'
import {bath,shed,annexes,annexAt,annexRoom} from './annexPlan.js'
import {moveBy,locationAt,floorHeight} from '../walkPlan.js'

test('both doors lead from the garden to every interior camera, with no passage through furniture',()=>{
 for(const b of annexes){
  const origin=b===bath?300:180
  const queue=[[origin,b.d+185]],seen=new Set()
  for(const [x,z] of queue)for(const [dx,dz] of [[5,0],[0,5],[-5,0],[0,-5]]){
   const u=x+dx,v=z+dz,k=u+v*1000
   if(seen.has(k)||u<0||u>b.w||v<0||v>b.d+185)continue
   const p={x:b.x+x,z:b.z+z}
   moveBy(p,dx,dz)
   if(p.x!==b.x+u||p.z!==b.z+v)continue
   seen.add(k);queue.push([u,v])
  }
  for(const {name,view:[x,z]} of b.rooms){
   assert.equal(annexAt(x,z),b)
   assert.ok(queue.some(([u,v])=>Math.hypot(u+b.x-x,v+b.z-z)<6),name)
   assert.equal(locationAt(x,z),annexRoom(b,x,z).name)
   assert.equal(floorHeight(x,z),-.125)
  }
  for(let z=b.d-5;z<b.d+205;z++)assert.ok(Math.abs(floorHeight(b.x+origin,b.z+z)-floorHeight(b.x+origin,b.z+z+1))<.01)
 }
 for(const [b,x,z,dx,dz,end] of [[bath,180,185,-120,0,145],[shed,170,345,180,0,200],[bath,280,60,95,0,299]]){
  const p={x:b.x+x,z:b.z+z}
  moveBy(p,dx,dz)
  assert.equal(p.x-b.x,end)
 }
})

test('meshes are finite and all leaves swing clear, including the two wide gates',()=>{
 const scene=new T.Group()
 addAnnexes(scene,()=>null)
 const update=operateAnnexes(scene)
 let count=0
 scene.traverse(o=>{
  if(o.geometry)for(const attr of Object.values(o.geometry.attributes))assert.ok(attr.array.every(Number.isFinite),o.material.name)
  const portal=o.userData.portal
  if(!portal)return
  count++
  const {x,z,type,width}=portal,v=type==='steam'
  update(x+(v?0:width/2),z+(v?width/2:0))
  const end=new T.Vector3(width,0,0).applyQuaternion(o.quaternion)
  assert.ok(Math.abs(v?end.z:end.x)<.001)
  assert.ok((v?end.x:end.z)*(type==='wc'?-1:1)>0)
 })
 assert.equal(count,7)
})

test('night switches off annex lamps and diffusers, dusk restores their original brightness',()=>{
 const scene=new T.Group()
 const switchAnnexes=addAnnexes(scene,()=>null)
 const lamps=[],materials=[]
 scene.traverse(o=>{
  if(o.isPointLight)lamps.push(o)
  if(['annex-lit','annex-frost'].includes(o.material?.name))materials.push(o.material)
 })
 assert.equal(lamps.length,5)
 assert.ok(materials.length>0)
 const values=()=>[...lamps.map(o=>o.intensity),...materials.map(m=>m.emissiveIntensity)]
 const on=values()
 assert.ok(on.every(v=>v>0))
 // WebGPU removes these from the scene tree after collecting the fixtures.
 for(const lamp of lamps)lamp.removeFromParent()
 switchAnnexes(false)
 assert.ok(values().every(v=>v===0))
 switchAnnexes(true)
 assert.deepEqual(values(),on)
})
