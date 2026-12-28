import test from 'node:test'
import assert from 'node:assert/strict'
import {Raycaster,Vector3} from 'three'
import {rooms,suiteDoor,walls} from './layout.js'
import {doorAngle,terraceDoor} from './terraceDoor.js'
import {interior} from './interior.js'
import {windows,slide,opening,wallAt,fits} from './windows.js'
import {parse,serialize,save,fixed} from './placement.js'
import indirect from './lighting/indirect.js'

const base=interior()
function hits(house,material,origin,direction,far=60){
 const ray=new Raycaster(new Vector3(...origin),new Vector3(...direction),0,far)
 return ray.intersectObjects(house.children.filter(o=>o.material.name===material),false)
}
test('bath has an open bowl, the shared shower measures 110 by 100',()=>{
 assert.ok(fixed.some(([x,z,w,d])=>x===1710&&z===410&&w===70&&d===170))
 assert.equal(fixed.filter(([, ,w,d])=>w===110&&d===100).length,1)
 base.updateMatrixWorld(true)
 const bowl=hits(base,'ceramic',[8.45,1.1,2.1],[0,-1,0],1.2)
 assert.ok(bowl[0].point.y<.2&&bowl[0].point.y>.09)
 assert.equal(hits(base,'ivory',[8.45,1.1,2.1],[0,-1,0],.89).length,0)
})
test('all windows fit their wall and slide without crossing a partition',()=>{
 assert.equal(windows.size,8)
 for(const o of windows.values()){
  assert.ok(fits(o,o.base))
  for(const d of [-1000,15,1000])for(const h of ['start','end',null])assert.ok(fits(o,slide(o,o.base,d,h)))
 }
 assert.throws(()=>parse(serialize({'win.bath':[540,90,120,100]})))
 assert.throws(()=>parse(serialize({'win.lounge':[900,174,140,200]})))
 assert.deepEqual(opening(parse(serialize({})),'win.bath'),[425,140,99,135])
})
test('the opening and glass change together without losing baked vertex references',()=>{
 const poses={'win.lounge':[900,174,65,154],'win.suite':[45,290,95,145],'win.bath':[441,90,120,100],'win.study':[410,150,90,140],'win.office':[1214,78,100,130]}
 assert.deepEqual(parse(serialize(poses)),poses)
 assert.deepEqual(wallAt(poses,0)[5][3],poses['win.lounge'])
 save(poses)
 for(const layered of [false,true]){
  const h=interior(layered)
  h.updateMatrixWorld(true)
  const front=(x,y,k)=>hits(h,k,[(x-900)/100,y/100,-2.61],[0,0,-1],.6).length
  assert.ok(front(1100,125,'paint'))
  assert.ok(!front(1100,125,'glass'))
  assert.ok(front(920,125,'glass'))
  assert.ok(!front(920,125,'paint'))
  assert.ok(front(920,42,'paint'))
  let count=0
  for(const {geometry:g,material:m} of h.children){
   if(m.transparent)continue
   const n=g.userData.originalCount??g.attributes.position.count
   if(g.userData.lightMapIndex)assert.ok(g.userData.lightMapIndex.every(i=>i<n))
   count+=n*3
  }
  assert.equal(count,Buffer.from(indirect,'base64').length)
 }
 save({})
})
test('private bath and bedroom glazing match the partition and floor',()=>{
 assert.deepEqual(rooms[8].slice(1,5),[1450,20,330,380])
 assert.deepEqual(rooms[11].slice(1,5),[1450,410,330,170])
 assert.deepEqual(opening({},'win.suite'),[344,52,0,234])
 base.updateMatrixWorld(true)
 const glass=(z,y,mat)=>hits(base,mat,[8.6,y,(z-300)/100],[1,0,0],.54)
 assert.ok(glass(370,.12,'glass').length)
 assert.ok(glass(495,1.3,'privacy').length)
 assert.ok(glass(495,1.9,'glass').length)
 assert.ok(glass(495,.86,'paint').length)
 assert.ok(hits(base,'paint',[7,1.4,.87],[0,0,1],.22).length)
})
test('suite terrace door clears the passage on approach from either side',()=>{
 assert.equal(suiteDoor[1],205/2)
 const leaf=terraceDoor()
 assert.equal(leaf.children.filter(o=>o.material.transparent).length,1)
 assert.equal(doorAngle(1515,303),0)
 for(const z of [-115,0,42])assert.equal(doorAngle(1515,z),Math.PI/2)
})
test('the 60 cm kitchen module follows the fridge and leaves the hall accessible',()=>{
 assert.deepEqual(walls[5][5][0].slice(0,2),[210,94])
 assert.deepEqual(fixed.filter(([x])=>x===1120),[[1120,310,60,60],[1120,370,60,60],[1120,430,60,90]])
 assert.ok(hits(base,'steel',[2,1.3,.4],[1,0,0],.4).length)
 assert.ok(hits(base,'cream',[2,.7,1],[1,0,0],.4).length)
 assert.ok(hits(base,'cream',[2,1.8,1],[1,0,0],.55).length)
})
test('road facade, enlarged entrance and approved layout of wet services',()=>{
 assert.deepEqual(walls[1][5].map(o=>o.slice(0,2)),[[78,175],[831,100],[1022,102],[1227,179]])
 assert.deepEqual(walls[4][5][0].slice(0,2),[225,110])
 assert.ok(fixed.some(([x,z,w,d])=>x===530&&z===350&&w===70&&d===70))
 assert.ok(fixed.some(([x,z,w,d])=>x===950&&z===520&&w===60&&d===60))
 for(const x of [535,715])assert.ok(hits(base,'paint',[(x-900)/100,1.8,2.52],[0,0,1],.6).length)
})
