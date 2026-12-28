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
 assert.equal(routes(defaults).stops.length,15)
 let removed,stored
 globalThis.localStorage={
  getItem:k=>k.endsWith('.2')?stored:null,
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
 assert.equal(removed,'bor108.01v.layout.2')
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
test('legacy saves cannot put the old TV across the opening or restore deleted windows',()=>{
 const data={plan:'108-01V',version:1,poses:{'win.shared':[682,68,149,81],tv:[0,-55,0],dresser:[-5,-10,0],desk:[10,0,0],'win.office':[1214,78,100,130]}}
 assert.deepEqual(parse(JSON.stringify(data)),{...defaults,desk:[10,0,0],'win.office':[1214,78,100,130]})
 assert.throws(()=>parse(serialize(data.poses)))
})
