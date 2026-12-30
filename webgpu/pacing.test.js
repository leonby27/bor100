import test from 'node:test'
import assert from 'node:assert/strict'
import {FrameBudget} from './pacing.js'

test('motion and idle rates are stable across different display frequencies',()=>{
  for(const hz of [60,90,120,144])for(const moving of [false,true]){
    const budget=new FrameBudget()
    let count=0
    for(let i=0;i<4*hz;i++){
      const frame=budget.plan(i*1000/hz,{moving,animated:true,adaptive:true})
      if(!frame)continue
      assert.equal(frame.scale,1)
      if(moving)assert.ok(frame.contact&&frame.reflections)
      count++
    }
    assert.equal(count,moving?240:78,hz+' Hz, moving='+moving)
  }
})
test('rest reuses reflections and contact shading until a change',()=>{
  const budget=new FrameBudget()
  for(let i=0;i<8;i++){
    const frame=budget.plan(i*1000/30,{animated:true})
    assert.equal(frame.reflections,i%4===0)
    assert.equal(frame.contact,i%2===0)
    assert.ok(frame.keepGoing)
  }
  const stopped=budget.plan(240,{dirty:true,animated:false})
  assert.ok(stopped.reflections&&stopped.contact)
  assert.equal(stopped.keepGoing,false)
  budget.reset()
  const wake=budget.plan(10000,{moving:true})
  assert.ok(wake.keepGoing&&wake.dt<=1/60&&wake.reflections)
})
test('sustained slow movement can lower resolution, then restores it at rest',()=>{
  for(const adaptive of [true,false]){
    const budget=new FrameBudget()
    let frame
    for(let i=0;i<=20;i++){
      frame=budget.plan(i*34,{moving:true,adaptive})
      if(i<5)assert.equal(frame.scale,1)
    }
    assert.equal(frame.scale,adaptive?.87:1)
    const rest=budget.plan(1000,{moving:false,adaptive})
    assert.equal(rest.scale,1)
    assert.ok(rest.contact&&rest.reflections&&!rest.keepGoing)
  }
})
test('a slow walk reuses reflections but refreshes on scene changes and stops',()=>{
  const budget=new FrameBudget()
  const steps=Array.from({length:20},(_,i)=>budget.plan(i*34,{moving:true,adaptive:true}))
  const reduced=steps.filter(s=>s.scale<1)
  assert.deepEqual(reduced.slice(0,4).map(s=>s.reflections),[true,false,true,false])
  assert.ok(steps.every(s=>s.contact))
  assert.ok(budget.plan(680,{dirty:true,moving:true,adaptive:true}).reflections)
  assert.ok(budget.plan(715,{moving:false,adaptive:true}).reflections)
})
test('a resting view wakes on the next input, even between wind frames',()=>{
  const budget=new FrameBudget()
  budget.plan(0,{dirty:true,animated:true})
  const idle=budget.plan(1500,{animated:true})
  assert.equal(budget.rate,15)
  assert.ok(idle.keepGoing)
  assert.equal(budget.plan(1534,{animated:true}),null)
  const moving=budget.plan(1540,{moving:true,animated:true})
  assert.equal(budget.rate,60)
  assert.ok(moving.reflections&&moving.contact)
  const stop=budget.plan(1900,{dirty:true,animated:false})
  assert.equal(stop.keepGoing,false)
})
test('only blurred reflections skip alternate motion frames at normal speed',()=>{
  for(const adaptive of [true,false]){
    const budget=new FrameBudget()
    const steps=Array.from({length:6},(_,i)=>budget.plan(i*1000/60,{moving:true,adaptive}))
    assert.ok(steps.every(f=>f.active&&f.reflections&&f.contact))
    assert.deepEqual(steps.map(f=>f.soft),adaptive?[true,false,true,false,true,false]:Array(6).fill(true))
    assert.ok(budget.plan(100,{dirty:true,moving:true,adaptive}).soft)
    assert.ok(budget.plan(120,{adaptive}).soft)
  }
})
