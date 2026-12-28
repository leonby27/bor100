import test from 'node:test'
import assert from 'node:assert/strict'
import {Raycaster,Vector3} from 'three'
import {interior} from './interior.js'
import {windows,slide,opening,wallAt,fits} from './windows.js'
import {parse,serialize,save,fixed} from './placement.js'
import indirect from './lighting/indirect.js'

const base=interior()
function hits(house,material,origin,direction,far=60){
 const ray=new Raycaster(new Vector3(...origin),new Vector3(...direction),0,far)
 return ray.intersectObjects(house.children.filter(o=>o.material.name===material),false)
}
test('bath has an open bowl, the smaller shared shower remains',()=>{
 assert.ok(fixed.some(([x,z,w,d])=>x===1710&&z===430&&w===70&&d===150))
 assert.equal(fixed.filter(([, ,w,d])=>w===90&&d===90).length,1)
 base.updateMatrixWorld(true)
 const bowl=hits(base,'ceramic',[8.45,1.1,2.1],[0,-1,0],1.2)
 assert.ok(bowl[0].point.y<.2&&bowl[0].point.y>.09)
 assert.equal(hits(base,'ivory',[8.45,1.1,2.1],[0,-1,0],.89).length,0)
})
test('all windows fit their wall and slide without crossing a partition',()=>{
 assert.equal(windows.size,10)
 for(const o of windows.values()){
  assert.ok(fits(o,o.base))
  for(const d of [-1000,15,1000])for(const h of ['start','end',null])assert.ok(fits(o,slide(o,o.base,d,h)))
 }
 assert.throws(()=>parse(serialize({'win.bath':[540,90,120,100]})))
 assert.throws(()=>parse(serialize({'win.lounge':[900,174,140,200]})))
 assert.deepEqual(opening(parse(serialize({})),'win.bath'),[441,68,146,84])
})
test('the opening and glass change together without losing baked vertex references',()=>{
 const poses={'win.lounge':[900,174,65,154],'win.suite':[45,290,95,145],'win.bath':[441,90,120,100],'win.kidsSide':[350,150,0,240],'win.office':[1214,78,100,130]}
 assert.deepEqual(parse(serialize(poses)),poses)
 assert.deepEqual(wallAt(poses,0)[5][2],poses['win.lounge'])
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
