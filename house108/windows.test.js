import test from 'node:test'
import assert from 'node:assert/strict'
import {Raycaster,Vector3} from 'three'
import {rooms,suiteDoor,walls,portals,openLeaves} from './layout.js'
import {doors,doorController} from './doors.js'
import {interior} from './interior.js'
import {windows,slide,opening,wallAt,fits} from './windows.js'
import {parse,serialize,save,fixed} from './placement.js'
import indirect from './lighting/indirect.js'

const base=interior()
function hits(house,material,origin,direction,far=60){
 const ray=new Raycaster(new Vector3(...origin),new Vector3(...direction),0,far)
 return ray.intersectObjects(house.children.filter(o=>o.material.name===material),false)
}
test('bath has an open bowl, vanity and washer share the bathroom',()=>{
 assert.ok(fixed.some(([x,z,w,d])=>x===1430&&z===410&&w===70&&d===170))
 assert.ok(fixed.some(([x,z,w,d])=>x===1365&&z===535&&w===60&&d===45))
 assert.ok(fixed.some(([x,z,w,d])=>x===1300&&z===520&&w===60&&d===60))
 base.updateMatrixWorld(true)
 const bowl=hits(base,'ceramic',[5.65,1.1,2.1],[0,-1,0],1.2)
 assert.ok(bowl[0].point.y<.2&&bowl[0].point.y>.09)
 assert.equal(hits(base,'ivory',[5.65,1.1,2.1],[0,-1,0],.89).length,0)
})
test('all windows fit their wall and slide without crossing a partition',()=>{
 assert.equal(windows.size,7)
 for(const o of windows.values()){
  assert.ok(fits(o,o.base))
  for(const d of [-1000,15,1000])for(const h of ['start','end',null])assert.ok(fits(o,slide(o,o.base,d,h)))
 }
 assert.throws(()=>parse(serialize({'win.bath':[540,90,120,100]})))
 assert.throws(()=>parse(serialize({'win.lounge':[900,174,140,200]})))
 assert.deepEqual(opening(parse(serialize({})),'win.sink'),[1023,60,105,129])
})
test('the opening and glass change together without losing baked vertex references',()=>{
 const poses={'win.lounge':[900,174,65,154],'win.suite':[45,290,95,145],'win.study':[410,150,90,140],'win.office':[1214,78,100,130]}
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
test('bedroom window stops above the windowless wardrobe',()=>{
 assert.deepEqual(rooms[8].slice(1,5),[1495,20,285,380])
 assert.deepEqual(rooms[11].slice(1,5),[1510,410,270,170])
 assert.deepEqual(opening({},'win.suite'),[326,70,0,234])
 base.updateMatrixWorld(true)
 const glass=(z,y,mat)=>hits(base,mat,[8.6,y,(z-300)/100],[1,0,0],.54)
 assert.ok(glass(370,.12,'glass').length)
 assert.ok(!glass(495,1.3,'privacy').length)
 assert.ok(!glass(495,1.9,'glass').length)
 assert.ok(glass(495,.86,'paint').length)
 assert.ok(hits(base,'paint',[7.6,1.4,.87],[0,0,1],.22).length)
})
test('moving doors receive shadows from walls and the roof',()=>{
 const group=doors()
 for(const door of group.children){
  door.traverse(o=>{
   if(o.isMesh)assert.equal(o.receiveShadow,true,door.name)
  })
 }
})

test('all doors clear their thresholds in both directions and close after departure',()=>{
 assert.equal(suiteDoor[1],205/2)
 const group=doors(),update=doorController(group)
 assert.equal(portals.length,11)
 assert.ok(group.getObjectByName('SuiteDoor'))
 let t=0
 const away=()=>{for(let n=0;n<10;n++)update(-500,-500,t+=80)}
 away()
 for(const [i,{vertical,p,w,center,width,hinge,side,kind}] of portals.entries()){
  const leaf=group.children[i].children[0]
  if(kind==='pass'){
   assert.equal(leaf.children[0].geometry.parameters.width,width/100)
   assert.equal(leaf.children[0].geometry.parameters.height,2)
  }
  const progress=()=>Math.abs(leaf.rotation.y)
  for(const sign of [-1,1]){
   const approach=d=>vertical?update(center+sign*d,p+w/2,t+=40):update(p+w/2,center+sign*d,t+=40)
   const full=Math.PI/2
   assert.equal(progress(),0)
   approach(95)
   assert.ok(progress()>0&&progress()<=full)
   for(const d of [15,0,-12]){approach(d);assert.equal(progress(),full)}
   const end=leaf.localToWorld(new Vector3(width/100,0,0))
   const x=end.x*100+900,z=end.z*100+300
   assert.ok(Math.abs((vertical?x:z)-center-side*width)<.01)
   assert.ok(Math.abs((vertical?z:x)-hinge)<.01)
   away()
   assert.equal(progress(),0)
  }
 }
})
test('bath and WC have separate 60 cm hinged leaves opening into the rooms',()=>{
 const wet=portals.filter(o=>o.center===405&&o.p<1400)
 assert.deepEqual(wet.map(o=>[o.w,o.width,o.side]),[[70,60,1],[70,60,1]])
 assert.equal(openLeaves.length,portals.length)
})
test('fridge and hob follow the end of the right passage',()=>{
 assert.deepEqual(walls[5][5][0].slice(0,2),[294,94])
 assert.deepEqual(fixed.filter(([x])=>x===1120),[[1120,388,60,60],[1120,448,60,72]])
 assert.ok(hits(base,'steel',[2,1.3,1.2],[1,0,0],.4).length)
 assert.ok(hits(base,'putty',[2,.7,1.7],[1,0,0],.4).length)
 assert.ok(hits(base,'ivory',[2,1.8,1.7],[1,0,0],.55).length)
})
test('road facade, enlarged entrance and approved layout of wet services',()=>{
 assert.deepEqual(walls[1][5].map(o=>o.slice(0,2)),[[78,175],[635,100],[1023,60]])
 assert.deepEqual(walls[4][5][0].slice(0,2),[292,110])
 assert.ok(fixed.some(([x,z,w,d])=>x===370&&z===540&&w===230&&d===40))
 assert.ok(fixed.some(([x,z,w,d])=>x===950&&z===520&&w===230&&d===60))
 for(const x of [535,815])assert.ok(hits(base,'paint',[(x-900)/100,1.8,2.52],[0,0,1],.6).length)
})

test('interior trim, left bedrooms and the clear entrance to the living room',()=>{
 const interior=portals.filter(o=>o.kind==='pass')
 assert.equal(interior.length,8)
 for(const o of interior){
  assert.equal(o.w,o.width+10)
  assert.ok(o.width>=(o.center===405&&o.p<1400?60:70))
 }
 assert.deepEqual(interior.filter(o=>o.center===365||o.center===285).map(o=>o.width),[70,70])
 assert.ok(!portals.some(o=>o.center===410&&o.p===635))
 assert.ok(fixed.some(([x,z,w,d])=>x===1495&&z+d/2===175&&w===6))
})
