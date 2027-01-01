import test from 'node:test'
import assert from 'node:assert/strict'
import * as T from 'three'
import {indirect,prepare} from './lighting.js'
import {lookDelta} from '../walkKeys.js'
import {makeHouse} from './house.js'
import {plan} from './plan.js'
import {levels} from '../house108/readiness.js'

test('Взгляд следует за движением вправо и вниз с одинаковой чувствительностью в обеих сериях',()=>{
 assert.deepEqual(lookDelta(100,50,1000),[.26,-.13])
 assert.deepEqual(lookDelta(-50,-25,500),[-.26,.13])
})
for(const [i,A] of [48,96,144].entries()){
 test('Бор '+A+' — помещения доступны от крыльца',async()=>{
  const level=levels.at(-1),small=A===48
  const {rooms}=plan(i,level)
  assert.equal(rooms.some(r=>r.name==='Санузел с душем'),small)
  assert.equal(rooms.some(r=>r.name==='Кладовая'),!small)
  const house=makeHouse(new T.Scene(),()=>new T.Texture(),A,level)
  const {coll}=house
  prepare(house,A,await indirect(A))
  for(const {geometry:{attributes:g}} of house.baked)assert.equal(g.bounce.count,g.position.count)
  const visited=new Set(),queue=[[190,166]]
  while(queue.length){
   const [u,v]=queue.pop(),key=u+v*400
   if(u<(small?110:-10)||u>(A===144?370:250)||v< -66||v>196||visited.has(key))continue
   const x=u/20,z=v/20
   if(coll.some(([a,c,w,d])=>Math.hypot(Math.max(0,a-x,x-a-w),Math.max(0,c-z,z-c-d))<.17))continue
   visited.add(key)
   queue.push([u+1,v],[u-1,v],[u,v+1],[u,v-1])
  }
  const points=[[9.56,7.44],[7.91,5.42],[8.14,-1.74],[8,.91],[small?10.5:4.25,.91],...(small?[[8.06,5.25],[10.45,6.57],[9.54,3.8]]:[[4.18,2.88],...A===144?[[7.01,4.84],[9.58,4.12],[13.12,6.67],[12.92,2.14],[14.87,4.22],[13.23,5.93]]:[[6.91,5.09],[10.44,6.42],[9.57,3.85]],[1.68,4.89],[5.69,4.45],[3.69,5.52],[5.58,5.66]])]
  assert.equal(Math.round(rooms.reduce((sum,r)=>sum+r.area,0)*1000),small?41195:A===144?126840:83740)
  assert.deepEqual(points.filter(([x,z])=>!visited.has(Math.round(x*20)+400*Math.round(z*20))),[])
 })
}

import {layout,solids} from './layout.js'
import {placements} from './editing.js'
for(const [i,A] of [48,96,144].entries()){
 test('Бор '+A+' — обе стороны проёмов свободны, двери не задевают мебель',()=>{
  const walls=layout(A),parts=solids(walls)
  const h=makeHouse(new T.Scene(),()=>new T.Texture(),A,levels.at(-1))
  const cm=h.coll.map(box=>box.map(n=>Math.round(n*100)))
  const blocked=(x,z,r,boxes)=>boxes.some(([a,b,w,d])=>Math.hypot(Math.max(0,a-x,x-a-w),Math.max(0,b-z,z-b-d))<r)
  for(const {x,z,v,t,l,holes} of walls){
   let end=0
   for(const [a,w,,,kind] of holes){
    assert.ok(a>=end&&a+w<=l)
    end=a+w
    if(!['door','gap','patio'].includes(kind))continue
    for(const offset of [-4,t+4])for(const u of [a+1,a+w-1]){
     assert.ok(!blocked(...(v?[x+offset,z+u]:[x+u,z+offset]),.1,parts),'Край проёма перекрыт '+[x,z,a,w])
    }
    const mid=a+w/2
    for(let d=-18;d<=t+18;d++){
     assert.ok(!blocked(...(v?[x+d,z+mid]:[x+mid,z+d]),17,cm),'Перекрыт проход '+[x,z,a,w])
    }
   }
  }
  assert.equal(h.gates.length,walls.flatMap(w=>w.holes).filter(v=>['door','patio'].includes(v[4])).length)
  assert.equal(h.gates.filter(g=>g.pivot.name==='TerraceDoor').length,2)
  for(const g of h.gates){
   h.update(-100,-100,1)
   assert.equal(g.progress,0)
   h.update(g.x/100,g.z/100,1)
   assert.equal(g.progress,1)
   if(g.pivot.name==='TerraceDoor'){
    assert.equal(g.pivot.rotation.y,Math.PI/2)
    assert.equal(g.w,100)
    for(let z=-204;z<=(A===48&&g.x>900?102:160);z++)assert.ok(!blocked(g.x,z,17,cm),'Проход на террасу перекрыт на '+z)

    h.update(-100,-100,1)
    assert.equal(g.pivot.rotation.y,0)
   }
   const obstacles=cm.slice(h.wallCount)
   for(let d=0;d<=90;d++)for(let r=2;r<g.w-1;r+=2){
    const ang=g.base+g.delta*d/90,along=g.rev?-r:r
    const x=g.pivot.position.x+Math.cos(ang)*along,z=g.pivot.position.z-Math.sin(ang)*along
    if(blocked(x,z,2,obstacles))assert.fail('Дверь '+[g.x,g.z]+' задевает мебель при '+d+'°')
   }
  }
 })
 test('Бор '+A+' — редактор, план и модель используют одни координаты',()=>{
  const model=placements(A),config=model.config(),id='win.sink'
  const state={sofa:[5,0,0],[id]:[692,110,106,128]}
  assert.equal(config.conflict(state),'')
  assert.deepEqual(config.parse(config.serialize(state)),state)
  assert.ok(config.conflict({sofa:[-500,0,0]}))
  const edits=model.edit(state)
  const {content}=plan(i,levels.at(-1),edits)
  assert.match(content,/data-piece="sofa" transform="translate\(5 0\)/)
  const wall=layout(A,true,state)[1]
  assert.equal(wall.x+wall.holes.find(h=>h[7]===id)[0],692)
  const h=makeHouse(new T.Scene(),()=>new T.Texture(),A,levels.at(-1),false,edits)
  assert.ok(h.coll.some(([x,z])=>Math.abs(x-6.25)<1e-5&&Math.abs(z-(A===48?.36:.39))<1e-5))
 })
}

for(const [i,A] of [48,96,144].entries()){
 test('Бор '+A+' — размеры полотен и наличников, зазоры ручек и углов',()=>{
  const walls=layout(A),parts=solids(walls)
  const specs=walls.flatMap(({holes})=>holes.filter(a=>a[8]).map(a=>a[8]))
  assert.deepEqual(specs.map(s=>s.leaf),i===0?[90,80,70]:i===2?[90,80,80,80,80,80,70,70]:[90,80,70,80,80,70,70])
  const h=makeHouse(new T.Scene(),()=>new T.Texture(),A,levels.at(-1))
  const gates=h.gates.filter(g=>g.pivot.name!=='TerraceDoor')
  assert.deepEqual(gates.map(g=>g.w),specs.map(s=>s.leaf))
  const svg=plan(i,levels.at(-1)).content
  assert.equal((svg.match(/data-wide-door=/g)||[]).length,gates.length)
  for(const {holes,x,z,v,t} of walls)for(const [a,w,,,,,,,spec] of holes){
   if(!spec)continue
   assert.ok(spec.leaf<spec.frame&&spec.frame<w&&w<spec.trim)
   for(const normal of [-.5,t+.5])for(const end of [-1,1]){
    const p=a+w/2+end*(spec.trim/2+1)
    const [X,Z]=v?[x+normal,z+p]:[x+p,z+normal]
    assert.ok(!parts.some(([l,b,c,d])=>X>l&&X<l+c&&Z>b&&Z<b+d),'Наличник упирается в стену '+[X,Z])
   }
  }
  for(const {pivot,base,delta,w} of gates){
   const leaf=pivot.children[0]
   assert.equal(Math.round(100*leaf.children[0].geometry.parameters.width),w)
   assert.equal(leaf.children[0].material.color.getHex(),w===90?0xb78a60:0xe4d6bc)
   for(let deg=0;deg<=90;deg+=2){
    pivot.rotation.y=base+delta*deg/90
    pivot.updateWorldMatrix(true,true)
    for(const piece of leaf.children.slice(1)){
     const bounds=new T.Box3().setFromObject(piece)
     const [a,b,c,d]=[bounds.min.x,bounds.min.z,bounds.max.x,bounds.max.z].map(n=>n*100)
     const obstacle=parts.find(([x,z,l,t])=>a<x+l&&c>x&&b<z+t&&d>z)
     if(obstacle)assert.fail('Фурнитура задевает стену '+[A,w,deg,obstacle])
    }
   }
  }
 })
}

test('Бор 144 — компактная кладовая, две прямоугольные детские и проход в столовую',()=>{
 const level=levels.at(-1),{rooms}=plan(2,level)
 assert.match(plan(2,level).content,/33,36 м²/)
 const children=rooms.filter(r=>r.name.startsWith('Детская'))
 assert.deepEqual(children.map(r=>r.area),[17.4,17.1])
 assert.equal(rooms.find(r=>r.name==='Кладовая').area,2.66)
 const {coll}=makeHouse(new T.Scene(),()=>new T.Texture(),144,level)
 const cm=coll.map(r=>r.map(v=>Math.round(100*v)))
 for(const box of [[841,268,49,54],[862,60,28,148],[620,39,89,218],[890,20,10,330],[995,95,90,190],[920,460,255,45]]){
  assert.ok(cm.some(rect=>rect.every((n,i)=>n===box[i])),String(box))
 }
 for(let x=720;x<1150;x+=5){
  assert.ok(!cm.some(([a,b,w,d])=>Math.hypot(Math.max(0,a-x,x-a-w),Math.max(0,b-400,400-b-d))<17),'Перекрыт путь '+x)
 }
 const config=placements(144).config()
 assert.ok(config.conflict({table:[0,180,0]}))
 assert.equal(config.conflict({table:[0,5,0]}),'')
})
