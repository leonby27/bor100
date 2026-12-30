import {test} from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {makeAssembly} from '../assemblyModel.js'
import {panels,floors} from '../kit/layout.js'
import {walls} from '../geometry.js'
import {calculations} from './tour/calculations.js'

test('the interactive kit has each of the 33 wall and 30 floor panels once',()=>{
 const {levels}=makeAssembly({film:true,complete:true})
 const ids=levels.flatMap(level=>level.children.map(part=>part.userData.id)).filter(Boolean)
 for(const {id} of [...panels,...floors])assert.equal(ids.filter(n=>n===id).length,1,id)
 assert.equal(levels[0].children.length,24)
})
test('the compiled ray test and JS fallback agree for all floor samples',()=>{
 const wasm=readFileSync(new URL('./tour/sun.wasm',import.meta.url))
 const compute=calculations()
 for(const day of [1,81,172]){
  const data={task:'sun',walls,day,azimuth:day===1?45:0,aperture:300}
  const {grid,accelerated}=compute({...data,wasm})
  assert.ok(accelerated)
  assert.deepEqual(grid,calculations()(data).grid)
  assert.ok(grid.some(value=>value>0))
  assert.ok(grid.filter(Boolean).length<9000)
  assert.equal(grid[0],0)
 }
})
test('closed walls admit no direct rays',()=>{
 const closed=walls.map(w=>[...w.slice(0,5),[]])
 const result=calculations()({task:'sun',walls:closed,day:172,azimuth:0,aperture:300})
 assert.equal(result.grid.some(Boolean),false)
})
test('sheet search respects the kerf, width, length and identifiers',()=>{
 for(const length of [2800,3200])for(const kerf of [0,10]){
  const sheets=calculations()({task:'pack',panels,length,kerf})
  assert.deepEqual(sheets.flat().map(p=>p.id).sort(),panels.map(p=>p.id).sort())
  for(const sheet of sheets){
   assert.ok(sheet.every(p=>p.w<=1250))
   assert.ok(sheet.reduce((n,p)=>n+p.h,0)+kerf*(sheet.length-1)<=length)
  }
  assert.ok(sheets.length<=29)
 }
})

test('landing assembly follows the 108 m² plan and finishes every movement',async()=>{
 const {kit}=await import('./tour/render.js')
 const {lines,boxes,piles,trees}=kit()
 assert.deepEqual(lines.slice(0,12),[-9,.035,-3,9,.035,-3,9,.035,-3,9,.035,3])
 assert.equal(piles.filter(([start])=>start<.3).length,24)
 assert.equal(boxes.filter(([, , , , ,z, ,height])=>z===-5.87&&height>2).length,5)
 for(const piece of [...boxes,...piles,...trees]){
  assert.ok(piece.every(Number.isFinite))
  assert.ok(piece[0]+piece[1]<=1)
  assert.ok(piece.slice(6,9).every(n=>n>0))
 }
})
