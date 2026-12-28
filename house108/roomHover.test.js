import test from 'node:test'
import assert from 'node:assert/strict'
import {planRoom} from './roomHover.js'
import {rooms} from './layout.js'

test('plan dimensions use interior faces and exclude partitions and the site',()=>{
 for(const [i,[name,x,y,w,d]] of rooms.entries()){
  const room=planRoom(x+w/2,y+d/2)
  if([0,1,5,12].includes(i))continue
  assert.equal(room.name,name)
  assert.equal(room.area,w*d/10000)
 }
 assert.equal(planRoom(1500,458).size,'3,30 × 1,70 м')
 assert.equal(planRoom(1620,200).area,12.54)
 for(const point of [[1500,405],[615,315],[1460,-260],[-20,20],[900,586]])assert.equal(planRoom(...point),undefined)
})
test('measure the entire kitchen-living room including its recess exactly once',()=>{
 const room=planRoom(705,230)
 assert.equal(planRoom(1110,531),room)
 assert.equal(room.size,'5,60 × 4,00 м')
 assert.equal(room.extra,'Ниша 2,30 × 1,60 м')
 assert.equal(room.area.toFixed(2),'26.08')
 assert.equal(planRoom(900,500).name,'Прихожая')
})
test('the garden work nook is measured together with the bedroom',()=>{
 const garden=planRoom(152,108)
 assert.equal(planRoom(535,69),garden)
 assert.equal(garden.area.toFixed(2),'11.20')
 assert.equal(garden.extra,'Ниша 2,40 × 1,55 м')
 assert.equal(planRoom(296,325).area,11.22)
 assert.equal(planRoom(533,460).area,5.29)
 assert.equal(planRoom(682,550).area,4.8)
 assert.equal(planRoom(508,275).name,'Левый холл')
})
