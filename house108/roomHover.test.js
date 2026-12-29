import test from 'node:test'
import assert from 'node:assert/strict'
import {planRoom,doorAt} from './roomHover.js'
import {rooms,portals} from './layout.js'

test('plan dimensions use interior faces and exclude partitions and the site',()=>{
 for(const [i,[name,x,y,w,d]] of rooms.entries()){
  const room=planRoom(x+w/2,y+d/2)
  if([0,1,5,12].includes(i))continue
  assert.equal(room.name,name)
  assert.equal(room.area,w*d/10000)
 }
 assert.equal(planRoom(1400,458).size,'2,05 × 1,70 м')
 assert.equal(planRoom(1620,200).area,10.83)
 for(const point of [[1500,405],[615,315],[1460,-320],[-20,20],[900,586]])assert.equal(planRoom(...point),undefined)
})
test('measure the entire kitchen-living room including its recess exactly once',()=>{
 const room=planRoom(705,230)
 assert.equal(planRoom(1110,531),room)
 assert.equal(room.size,'5,60 × 3,85 м')
 assert.equal(room.extra,'Ниша 2,30 × 1,75 м')
 assert.equal(room.area.toFixed(2),'25.59')
 assert.equal(planRoom(900,500).name,'Прихожая')
})
test('the garden work nook is measured together with the bedroom',()=>{
 const garden=planRoom(152,108)
 assert.equal(planRoom(535,69),garden)
 assert.equal(garden.area.toFixed(2),'15.08')
 assert.equal(garden.extra,'')
 assert.equal(planRoom(296,325).area,9.86)
 assert.equal(planRoom(533,460).area,3.795)
 assert.equal(planRoom(682,550).area,5.28)
 assert.equal(planRoom(508,335).name,'Левый холл')
})

test('door widths are available over the open leaf, threshold and swing arc',()=>{
 for(const [index,{vertical,hinge,center,reverse,side,width}] of portals.entries()){
  const r=width/Math.sqrt(2)
  for(const [u,v] of [[0,width/2],[width/2,0],[r,r]]){
   const a=hinge+(reverse?-u:u),b=center+side*v
   assert.equal(vertical?doorAt(b,a):doorAt(a,b),index)
  }
 }
 assert.equal(doorAt(685,410),-1)
})
