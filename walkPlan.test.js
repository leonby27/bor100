import test from 'node:test'
import assert from 'node:assert/strict'
import {edge,pond,jetty,beds,greenhouse,gate,cars,posts,carport,buildings,planPoint,sitePoint,home,porch,terrace,planRect} from './garden/layout.js'
import {entrance,floorHeight,locationAt,moveBy,viewpoints,spots} from './walkPlan.js'
import {interior} from './house108/interior.js'
import {rooms,fixtures,walls} from './house108/layout.js'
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
  for(const [rect,expected] of [[home,[0,0,1800,600]],[porch,[600,600,360,180]],[terrace,[635,-300,1120,300]]]){
    assert.ok(planRect(rect).every((v,i)=>Math.abs(v-expected[i])<1e-6))
  }
})

test('all indoor viewpoints can be reached from the porch through the 01V openings',()=>{
  // Probe the actual movement controller on a 10 cm grid, without shortcuts outdoors.
  const key=(x,z)=>x+z*2000
  const queue=[[685,700]],seen=new Set([key(685,700)])
  for(const [x,z] of queue)for(const [dx,dz] of [[10,0],[0,10],[-10,0],[0,-10]]){
    const u=x+dx,v=z+dz
    if(u<20||u>1780||v<20||v>700||seen.has(key(u,v)))continue
    const p={x,z}
    moveBy(p,dx,dz)
    if(p.x!==u||p.z!==v)continue
    seen.add(key(u,v));queue.push([u,v])
  }
  for(const [name,,,,,x,z] of rooms.filter((_,i)=>![13,14].includes(i))){
    assert.ok(queue.some(([u,v])=>Math.hypot(u-x,v-z)<12),name)
  }
})

test('walk through the entry, around the sofa and out to the jetty and back',()=>{
  const hall=[[685,370],[695,370],[695,110]]
  const garden=[[742,-115],[742,-292],...[[3.39,6.17],[2.65,4.72],[1.1,2.2],[.52,.05],[1.1,-.9],[1.73,-1.56],[jetty[0]+.96,jetty[1]-.66]].map(p=>planPoint(...p))]
  assert.equal(follow(entrance,...hall,...garden),'Причал')
  assert.equal(follow(garden.at(-1),...garden.slice().reverse(),...hall.slice().reverse(),entrance),'Входная терраса')
  assert.equal(follow(entrance,[685,925]),'У въезда')
  assert.equal(follow([1545,105],[1545,-110]),'Терраса')
})

test('The garden shortcut clears the planter while closed panes, the sofa and the fence block movement',()=>{
  const [x,z,heading]=viewpoints[spots.garden],angle=heading*Math.PI/180
  const p={x,z}
  moveBy(p,Math.sin(angle)*480,-Math.cos(angle)*480)
  assert.ok(p.z< -300)
  for(const [x,z,dx,dz,expected] of [[1020,80,0,-300,37],[884,370,0,-200,287],[865,795,0,900,planPoint(0,24.72)[1]]]){
    const person={x,z}
    moveBy(person,dx,dz)
    assert.ok(Math.abs(person.z-expected)<1e-6)
  }
})

test('eye height follows both decks, the lawn and the jetty without jumps',()=>{
  assert.equal(floorHeight(988,-160),0)
  assert.equal(floorHeight(884,900),-.29)
  assert.ok(Math.abs(floorHeight(...planPoint(jetty[0],jetty[1]-.4))-.09)<.001)
  for(const [x,z] of [[740,-300],[685,780]]){
    for(let i=z-90;i<z+90;i++)assert.ok(Math.abs(floorHeight(x,i)-floorHeight(x,i+1))<.01)
  }
})

test('the front terrace connects to the path and the bench blocks movement',()=>{
  assert.equal(follow(viewpoints[spots.porch],entrance,[865,720]),'Входная терраса')
  assert.equal(floorHeight(865,720),0)
  const p={x:865,z:720}
  moveBy(p,0,-100)
  assert.equal(p.z,674)
})

test('pond and solid corners of detached buildings block passage',()=>{
  for(const {rect:[n,e,w,d],name} of buildings){
    const [x,z]=planPoint(n-w/2+.15,e+d/2+3)
    const p={x,z}
    moveBy(p,0,-550)
    assert.equal(locationAt(p.x,p.z),name)
    assert.ok(p.z>=z-283.001)
  }
  for(const e of [jetty[1]-.66,pond[1]+2.3]){
    const [x,z]=planPoint(.5,e),p={x,z}
    moveBy(p,900,0)
    assert.ok(sitePoint(p.x,p.z)[0]<(e>0?jetty[0]:jetty[0]+1.65))
    if(e<0)assert.equal(locationAt(p.x,p.z),'Причал')
  }
})

test('no viewpoint starts inside a collision volume',()=>{
  for(const [x,z] of viewpoints){
    const p={x,z}
    moveBy(p,.01,0)
    assert.ok(Math.hypot(p.x-x,p.z-z)<.011)
  }
})
test('the pantry and both left bedrooms are accessible through the hall',()=>{
 const hall=[entrance,[685,340],[455,340]]
 assert.equal(follow(...hall,[455,428]),3)
 assert.equal(follow(...hall,[293,340]),2)
 assert.equal(follow(...hall,[415,340],[415,118],[305,118]),0)
})

test('right hall connects the office, WC, bath, suite and walk-in wardrobe',()=>{
 const hall=[entrance,[685,344],[1315,344]]
 assert.equal(follow(...hall,[1415,344],[1415,191]),spots.office)
 assert.equal(follow(...hall,[1242,344],[1242,444]),spots.toilet)
 assert.equal(follow(...hall,[1338,344],[1338,449]),spots.bath)
 assert.equal(follow(...hall,[1530,345]),spots.bedroom)
 assert.equal(follow(...hall,[1555,344],[1555,447]),spots.wardrobe)
})

test('the two parking bays line up with the gate and clear the kitchen window',()=>{
 const [x,z,w,d]=carport
 const [kitchen,width]=walls[1][5].at(-1)
 const kitchenEdge=sitePoint(kitchen+width,600)[0]
 assert.ok(x-w/2-.21>kitchenEdge)
 assert.ok(x+w/2+.21<=home[0]+9)
 assert.ok(z-d/2-.24>home[1]+3&&z+d/2+.24<25)
 for(const [center,,width] of cars)assert.ok(Math.abs(center-gate[0])+width/2<gate[1]/2)
 const path=(...points)=>follow(entrance,...points.map(p=>planPoint(...p)))
 assert.equal(path([2.85,18.75],[5.3,18.53],[7.2,19],[7.75,19]),'Навес')
 assert.equal(path([2.85,18.75],[.5,19.85],[-3.75,21],[-7,19],[-11.95,16.75],[-14.65,16.97]),'Огород')
})
test('the relocated greenhouse, beds, parked cars and posts block walking at their new coordinates',()=>{
 for(const r of [greenhouse,...beds,...cars,...posts]){
  const [x,z,w]=planRect(r),p={x:x-29,z:z+r[3]*50}
  moveBy(p,w+60,0)
  assert.ok(Math.abs(p.x-(x-17))<.01,r.join(','))
 }
 for(let i=1;i<beds.length;i++)assert.ok(beds[i][1]-beds[i-1][1]-beds[i][3]>.9)
 assert.ok(greenhouse[0]+greenhouse[2]/2<home[0]-9)
})

test('forest camera is in the suite facing the clear part of the window',()=>{
 const [x,z,heading]=viewpoints[spots.forest]
 assert.equal(locationAt(x,z),spots.bedroom)
 const [,wallX,,,thickness,[[start,width]]]=walls[3]
 for(const face of [wallX,wallX+thickness]){
  const at=z-(face-x)/Math.tan(heading*Math.PI/180)
  assert.ok(at>start+5&&at<start+width-5)
 }
 const person={x:planPoint(15,13)[0],z:planPoint(15,13)[1]}
 moveBy(person,500,0)
 assert.ok(Math.abs(sitePoint(person.x,person.z)[0]-(edge-.28))<.001)
})
