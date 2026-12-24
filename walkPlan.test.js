import test from 'node:test'
import assert from 'node:assert/strict'
import {buildings,planPoint} from './garden/layout.js'
import {entrance, floorHeight, locationAt, moveBy, viewpoints} from './walkPlan.js'
import {rooms} from './geometry.js'

function follow(...path) {
  const pos={x:entrance[0],z:entrance[1]}
  for(const [x,z] of path) {
    moveBy(pos,x-pos.x,z-pos.z)
    assert.ok(Math.hypot(pos.x-x,pos.z-z)<.001, 'Blocked at '+JSON.stringify(pos)+' en route to '+[x,z])
  }
  return locationAt(pos.x,pos.z)
}
test('walk from the porch through the vestibule and hall to each room',()=>{
  const hall=[[488,360]]
  const routes=[[],[[310,360],[310,480]],[[480,360]],[[280,360]],[[624,360]],[],[[852,360]],[]]
  for(const {i} of rooms) {
    assert.equal(follow(...(i===5?[]:hall),...routes[i],viewpoints[i]),i)
  }
})
test('walk around the furniture and out of the central patio door',()=>{
  assert.equal(follow([488,360],[815,360],[842,518],[842,722],[988,722],[988,926]),'Настил')
})
test('walls, furniture, fixed glass and the fence block long steps',()=>{
  for(const [x,z,dx,dz,expectedX,expectedZ] of [
    [485,360,0,-1000,485,-640],[597,360,0,500,597,400],
    [490,160,-500,0,443,160],[1160,500,500,0,1200,500],
    [899,722,0,500,899,750],[988,850,0,500,988,1350]
  ]){
    const p={x,z}
    moveBy(p,dx,dz)
    assert.deepEqual(p,{x:expectedX,z:expectedZ})
  }
})

test('walk from the kitchen through the open patio, across the lawn to the jetty and back',()=>{
  const indoors=[[488,360],[815,360],[842,518],[842,722],[988,722]]
  const garden=[[988,1130], ...[[-8,6.6],[-6,6.1],[-2,6.75],[1.3,6.2],[2.05,4],[2.95,2.04],[5.96,2.04]].map(p=>planPoint(...p))]
  assert.equal(follow(...indoors,...garden),'Причал')
  assert.equal(follow(...indoors,...garden,...garden.slice().reverse(),[988,722]),0)
  assert.equal(follow([488,70],[488,-460]),'У въезда')
  assert.equal(follow([488,-460],[488,70]),5)
})
test('outside the house the eye follows the ground, terraces and dock',()=>{
  assert.equal(floorHeight(988,860),0)
  assert.equal(floorHeight(988,1200),-.29)
  assert.ok(Math.abs(floorHeight(...planPoint(5,2.3))-.09)<.001)
  for(const z of [-280,1060]){
    const x=z<0?488:988
    for(let i=z-90;i<z+90;i++)assert.ok(Math.abs(floorHeight(x,i)-floorHeight(x,i+1))<.01)
  }
})
test('stay out of the pond and the three detached buildings',()=>{
  for(const {rect:[n,e,w,d],name} of buildings){
    const [x,z]=planPoint(n,e+d/2+3)
    const p={x,z}
    moveBy(p,0,550)
    assert.equal(locationAt(p.x,p.z),name)
    assert.ok(p.z<=z+280.001)
  }
  for(const e of [2.04,5]){
    const [x,z]=planPoint(2,e)
    const p={x,z}
    moveBy(p,-900,0)
    assert.ok(p.x>planPoint(e===5?4.6:6.5,e)[0])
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
