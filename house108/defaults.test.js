import test from 'node:test'
import assert from 'node:assert/strict'
import {interior} from './interior.js'
import {defaults,restored,sameLayout} from './defaults.js'
import {conflict,routes,parse,serialize,applied,save,loadLayout} from './placement.js'

test('shared plan loads with no personal changes and has working routes',()=>{
 globalThis.window={}
 globalThis.localStorage={getItem:()=>null}
 interior()
 assert.deepEqual(applied,defaults)
 assert.deepEqual(parse(serialize(defaults)),defaults)
 assert.equal(conflict(defaults),'')
 assert.equal(routes(defaults).stops.length,16)
 let removed,stored
 globalThis.localStorage={
  getItem:()=>stored,
  removeItem:key=>{removed=key;stored=null},
  setItem:(_,s)=>{stored=s}
 }
 for(stored of ['{}','invalid',serialize({}),serialize({sofa:[105,0,0]})]){
  assert.deepEqual(loadLayout(),defaults)
 }
 const personal={sofa:[0,-10,0]}
 stored=serialize(personal)
 assert.deepEqual(loadLayout(),personal)
 assert.ok(save({}))
 assert.deepEqual(loadLayout(),{})
 assert.ok(save(defaults))
 assert.equal(removed,'bor108.01v.layout.1')
 assert.deepEqual(loadLayout(),defaults)
 delete globalThis.window
 delete globalThis.localStorage
})
test('restoring selected items uses the shared snapshot, not zero positions',()=>{
 const base={table:[10,5,0],'win.lounge':[920,204,10,220]}
 const edits={sofa:[10,10,0],table:[5,5,0]}
 const reset=restored(edits,['win.lounge','table'],base)
 assert.deepEqual(reset,{...base,sofa:edits.sofa})
 assert.ok(sameLayout(restored(reset,['sofa'],base),base))
 assert.deepEqual(edits.table,[5,5,0])
})
