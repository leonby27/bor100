import test from 'node:test'
import assert from 'node:assert/strict'
import {Scene} from 'three'
import {floors,ports,panels,spans,openings,pileX,pileY,screws,total} from './layout.js'
import {points} from './points.js'
import {story,locate,duration} from '../film/story.js'
import {frameAt} from '../film/details.js'
import {makeSample} from '../film/samples.js'
import {buildModel} from '../film/model.js'

test('Зоны пола и четырёх стен замыкаются без пересечений',()=>{
 assert.equal(floors.reduce((a,f)=>a+f.w*f.h,0),12400*7900)
 for(const side of [0,1,2,3]){
  let cursor=side<2?63:237
  const bands=[...spans.filter(s=>s.side===side&&s.height===2800),...openings.filter(o=>o.side===side).map(o=>({left:o.x-70,right:o.x+o.w+70}))]
  for(const band of bands.sort((a,b)=>a.left-b.left)){
   assert.equal(band.left,cursor)
   cursor=band.right
  }
  assert.equal(cursor,side<2?12437:7763)
 }
 for(const s of spans)assert.equal(s.panels.reduce((a,p)=>a+p.w,0),s.right-s.left)
 const {root}=buildModel(new Scene())
 const ids=[]
 root.traverse(o=>{if(o.userData.id)ids.push(o.userData.id)})
 for(const p of [...floors,...panels])assert.equal(ids.filter(id=>id===p.id).length,1,p.id)
})
test('Гильзы проходят внутри панели и вне проекций балок',()=>{
 for(const a of ports){
  const f=floors.find(p=>p.id===a.floor)
  const r=a.sleeve/2
  assert.ok(Math.min(a.x-f.x,f.x+f.w-a.x,a.y-f.y,f.y+f.h-a.y)>55+r)
  assert.ok(pileX.every(x=>Math.abs(a.x-x)>105+r))
  assert.ok(pileY.every(y=>Math.abs(a.y-y)>108+r))
 }
})
test('Координаты крепежа согласованы с ведомостью',()=>{
 const pins=points()
 assert.equal(pins.length,total)
 assert.equal(new Set(pins.map(p=>[p.x,p.y,p.h].join('|'))).size,total)
 for(const s of screws)for(const l of s.schedule){
  assert.equal(pins.filter(p=>p.code===s.code&&p.id===l.id).length,l.count)
  assert.equal(l.positions[0],l.length-l.positions.at(-1))
  assert.ok(l.positions[0]>=s.margin)
  for(const [k,v] of l.positions.entries())if(k)assert.equal(v-l.positions[k-1],s.pitch)
 }
})
test('Каждый узел доступен с обеих сторон шкалы. Проверка обратной анимации',()=>{
 const samples=story.flatMap(s=>s.inserts)
 assert.equal(samples.length,15)
 for(const clip of samples){
  const [i,t]=locate(clip.start+.5*clip.seconds)
  const f=frameAt(story[i],t)
  assert.equal(f.detail,clip)
  assert.ok(Math.abs(f.u-.5)<1e-8)
  const model=makeSample(clip)
  function state(u){
   const {pose,pin}=model.update(u)
   assert.ok([...pose,...pin.slice(1)].every(Number.isFinite))
   const result=[]
   model.root.updateMatrixWorld()
   model.root.traverseVisible(o=>{if(o.isMesh)result.push(o.matrixWorld.toArray())})
   return result
  }
  const snapshots=[0,.18,.4,.76,1].map(state)
  for(const [j,u] of [1,.76,.4,.18,0].entries())assert.deepEqual(state(u),snapshots[4-j])
 }
 assert.equal(duration,374)
})
