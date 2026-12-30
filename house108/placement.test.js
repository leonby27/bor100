import test from 'node:test'
import assert from 'node:assert/strict'
import {interior} from './interior.js'
import {guides} from './planArt.js'
import {fixtures} from './layout.js'
import {items,moved,conflict,parse,serialize,routes,save} from './placement.js'
import shell from './lighting/shell.js'

const base=interior()
test('01В — footprint catalogue and clear passages',()=>{
 assert.equal(items.size,32)
 assert.equal(conflict({}),'')
 assert.equal(routes({}).stops.length,16)
 assert.ok(conflict({sofa:[-130,0,0]}))
 assert.equal(conflict({sofa:[0,-10,0]}),'')
 assert.equal(conflict({sofa:[-20,-60,0]}),'')
 assert.ok(routes({sofa:[-20,-60,0]}).stops)
 assert.ok(conflict({sofa:[-20,-130,0]}))
 assert.ok(conflict({sofa:[105,0,0]}))
 assert.ok(conflict({tv:[5,0,0]}))
 assert.ok(conflict({coffee:[0,200,0]}))
 assert.throws(()=>parse('{"poses":{}}'))
})
test('editor clearance guides measure the sofa and linked table against walls and furniture',()=>{
 const {gaps,out}=guides('sofa',{},1,true)
 assert.deepEqual(gaps,[82,61,100,135])
 for(const gap of gaps)assert.ok(out.includes('>'+gap+'</text>'))
})
test('group rotation preserves chair positions and reverses exactly',()=>{
 let p={}
 for(let i=0;i<4;i++){
  p=moved(p,'table',0,0,1,true)
  assert.equal(conflict(p),'')
  if(i===0)assert.equal(Object.keys(p).length,5)
 }
 assert.deepEqual(p,{})
 const s=moved({},'table',0,10,0,false)
 assert.deepEqual(Object.keys(s),['table'])
 assert.deepEqual(parse(serialize(s)),s)
})
test('both renderers retain the architectural lighting order',()=>{
 for(const layered of [false,true]){
  const h=interior(layered)
  for(const [name,data] of Object.entries(shell)){
   const size=h.children.filter(m=>m.material.name===name).reduce((n,m)=>n+m.geometry.attributes.position.count*3,0)
   assert.equal(size,Buffer.from(data,'base64').length,name)
  }
 }
})
test('geometry, collisions and camera stops follow an edited layout',()=>{
 const p={sofa:[-40,20,0],fig:[-60,300,0]}
 assert.equal(conflict(p),'')
 const result=routes(p)
 assert.ok(!result.error,result.error)
 assert.notDeepEqual(result.stops[5],[1080,330])
 save(p)
 const edited=interior()
 assert.ok(fixtures.some(([x,z])=>x===685&&z===218))
 const fabric=house=>house.children.find(m=>m.material.name==='upholstery').geometry.attributes.position
 const old=fabric(base),next=fabric(edited)
 assert.equal(old.count,next.count)
 let changed=0
 for(let i=0;i<old.count;i++)if(old.getX(i)!==next.getX(i)){
  assert.ok(Math.abs(next.getX(i)-old.getX(i)+40)<.001)
  assert.ok(Math.abs(next.getZ(i)-old.getZ(i)-20)<.001)
  changed++
 }
 assert.ok(changed>100)
 save({});interior()
})
