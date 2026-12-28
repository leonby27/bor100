import test from 'node:test'
import assert from 'node:assert/strict'
import {buildings,planPoint,sitePoint,home,porch,terrace,planRect} from './garden/layout.js'
import {entrance,floorHeight,locationAt,moveBy,viewpoints,spots} from './walkPlan.js'
import {interior} from './house108/interior.js'
import {rooms,fixtures} from './house108/layout.js'
import indirect from './house108/lighting/indirect.js'

const house=interior()
function follow(start,...path){
  const pos={x:start[0],z:start[1]}
  for(const [x,z] of path){
    moveBy(pos,x-pos.x,z-pos.z)
    assert.ok(Math.hypot(pos.x-x,pos.z-z)<.001, 'Blocked at '+JSON.stringify(pos)+' en route to '+[x,z])
  }
  return locationAt(pos.x,pos.z)
}

test('the overview and walk share the same ordered baked vertices',()=>{
  const layered=interior(true)
  const vertices=h=>h.children.filter(m=>!m.material.transparent).map(m=>Buffer.from(m.geometry.attributes.position.array.buffer))
  const walk=Buffer.concat(vertices(house)),overview=Buffer.concat(vertices(layered))
  assert.equal(walk.byteLength/4,Buffer.from(indirect,'base64').length)
  assert.ok(walk.equals(overview))
  assert.ok(fixtures.length>20)
  for(const [rect,expected] of [[home,[0,0,1800,600]],[porch,[760,600,245,140]],[terrace,[635,-240,1120,240]]]){
    assert.ok(planRect(rect).every((v,i)=>Math.abs(v-expected[i])<1e-6))
  }
})

test('all indoor viewpoints can be reached from the porch through the 01V openings',()=>{
  // Probe the actual movement controller on a 10 cm grid, without shortcuts outdoors.
  const key=(x,z)=>x+z*2000
  const queue=[[880,700]],seen=new Set([key(880,700)])
  for(const [x,z] of queue)for(const [dx,dz] of [[10,0],[0,10],[-10,0],[0,-10]]){
    const u=x+dx,v=z+dz
    if(u<20||u>1780||v<20||v>700||seen.has(key(u,v)))continue
    const p={x,z}
    moveBy(p,dx,dz)
    if(p.x!==u||p.z!==v)continue
    seen.add(key(u,v));queue.push([u,v])
  }
  for(const [name,,,,,x,z] of rooms.slice(0,13)){
    assert.ok(queue.some(([u,v])=>Math.hypot(u-x,v-z)<12),name)
  }
})

test('walk through the entry, around the sofa and out to the jetty and back',()=>{
  const hall=[[884,370],[695,370],[695,110]]
  const garden=[[742,-115],[742,-292],...[[-10.15,7.36],[-6.5,6.1],[-2,6.75],[1.3,6.2],[2.05,4],[2.95,2.04],[5.96,2.04]].map(p=>planPoint(...p))]
  assert.equal(follow(entrance,...hall,...garden),'Причал')
  assert.equal(follow(garden.at(-1),...garden.slice().reverse(),...hall.slice().reverse(),entrance),'Крыльцо')
  assert.equal(follow(entrance,[884,925]),'У въезда')
  assert.equal(follow([1515,105],[1515,-110]),'Терраса')
})

test('The garden shortcut clears the planter while closed panes, the sofa and the fence block movement',()=>{
  const [x,z,heading]=viewpoints[spots.garden],angle=heading*Math.PI/180
  const p={x,z}
  moveBy(p,Math.sin(angle)*480,-Math.cos(angle)*480)
  assert.ok(p.z< -300)
  for(const [x,z,dx,dz,expected] of [[1020,80,0,-300,37],[884,370,0,-200,287],[1560,795,0,900,1282]]){
    const person={x,z}
    moveBy(person,dx,dz)
    assert.ok(Math.abs(person.z-expected)<1e-6)
  }
})

test('eye height follows both decks, the lawn and the jetty without jumps',()=>{
  assert.equal(floorHeight(988,-160),0)
  assert.equal(floorHeight(884,900),-.29)
  assert.ok(Math.abs(floorHeight(...planPoint(5,2.3))-.09)<.001)
  for(const [x,z] of [[740,-240],[884,740]]){
    for(let i=z-90;i<z+90;i++)assert.ok(Math.abs(floorHeight(x,i)-floorHeight(x,i+1))<.01)
  }
})

test('pond and detached buildings cannot be walked through',()=>{
  for(const {rect:[n,e,w,d],name} of buildings){
    const [x,z]=planPoint(n,e+d/2+3)
    const p={x,z}
    moveBy(p,0,-550)
    assert.equal(locationAt(p.x,p.z),name)
    assert.ok(p.z>=z-283.001)
  }
  for(const e of [2.04,5]){
    const [x,z]=planPoint(2,e),p={x,z}
    moveBy(p,900,0)
    assert.ok(sitePoint(p.x,p.z)[0]<(e===5?4.6:6.5))
    if(e===2.04)assert.equal(locationAt(p.x,p.z),'Причал')
  }
})

test('no viewpoint starts inside a collision volume',()=>{
  for(const [x,z] of viewpoints){
    const p={x,z}
    moveBy(p,.01,0)
    assert.ok(Math.hypot(p.x-x,p.z-z)<.011)
  }
})
test('the shared bathroom and both left bedrooms are accessible through the hall',()=>{
 const hall=[entrance,[884,366],[685,366],[685,293],[455,293]]
 assert.equal(follow(...hall,[455,428]),3)
 assert.equal(follow(...hall,[293,293]),2)
 assert.equal(follow(...hall,[415,293],[415,118],[305,118]),0)
})
