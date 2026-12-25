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
    assert.equal(count,moving?240:120,hz+' Hz, moving='+moving)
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
