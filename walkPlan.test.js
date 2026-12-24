import test from 'node:test'
import assert from 'node:assert/strict'
import {entrance, locationAt, moveBy, viewpoints} from './walkPlan.js'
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
test('walls, furniture, fixed glass, and deck edges block long steps',()=>{
  for(const [x,z,dx,dz,expectedX,expectedZ] of [
    [485,360,0,-1000,485,-260],[597,360,0,500,597,400],
    [490,160,-500,0,443,160],[1160,500,500,0,1200,500],
    [899,722,0,500,899,750],[988,850,0,500,988,1040]
  ]){
    const p={x,z}
    moveBy(p,dx,dz)
    assert.deepEqual(p,{x:expectedX,z:expectedZ})
  }
})
