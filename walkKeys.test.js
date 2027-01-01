import test from 'node:test'
import assert from 'node:assert/strict'
import {bindWalkKeys} from './walkKeys.js'
import {initialLight,presets} from './daylight.js'

test('interrupted walks stay stopped on key repeats until a fresh press',t=>{
  globalThis.window=new EventTarget()
  globalThis.document=new EventTarget()
  t.after(()=>{delete globalThis.window;delete globalThis.document})
  const keys=new Set()
  let starts=0
  bindWalkKeys({keys,enabled:()=>true,start:()=>starts++,stop:()=>keys.clear(),release:e=>keys.delete(e.code)})
  const down=(code,fields={})=>window.dispatchEvent(Object.assign(new Event('keydown'),{code,...fields}))
  const up=code=>window.dispatchEvent(Object.assign(new Event('keyup'),{code}))
  down('ShiftLeft')
  down('KeyW')
  down('KeyW',{repeat:true})
  assert.equal(starts,1)
  down('KeyD')
  up('KeyW')
  assert.deepEqual([...keys],['ShiftLeft','KeyD'])
  down('MetaLeft',{metaKey:true})
  up('MetaLeft')
  down('KeyD',{repeat:true})
  assert.equal(keys.size,0)
  for(const [target,event] of [[window,'blur'],[window,'contextmenu'],[window,'pagehide'],[document,'visibilitychange'],[document,'fullscreenchange']]){
    down('ArrowUp')
    assert.ok(keys.has('ArrowUp'))
    target.dispatchEvent(new Event(event))
    down('ArrowUp',{repeat:true})
    assert.equal(keys.size,0,event)
  }
})

test('light links select all five times of day and preserve renderer defaults',()=>{
  assert.deepEqual(presets.map(p=>p.title),['Утро','День','Закат','Сумерки','Ночь'])
  for(const [i,p] of presets.entries())assert.equal(initialLight('day','?light='+p.id),i)
  assert.equal(presets[initialLight('sunset','?light=unknown')].id,'sunset')
  assert.equal(presets[initialLight('day','')].id,'day')
})

test('night leaves moonlight only and dusk keeps the lights on',()=>{
  const night=presets[initialLight('day','?light=night')]
  assert.equal(night.lamp,0)
  assert.ok(night.power>0)
  assert.ok(presets[initialLight('day','?light=dusk')].lamp>0)
})
