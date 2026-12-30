import test from 'node:test'
import assert from 'node:assert/strict'
import {pack} from './lighting/pack.mjs'
import {decode} from './lighting/decode.js'

test('all stage and edited-layout light maps round trip byte for byte',async()=>{
 for(const prefix of ['', 'starter-', 'left-', 'right-']){
  const {default:bake}=await import('./lighting/'+prefix+'indirect.js')
  const {default:shell}=await import('./lighting/'+prefix+'shell.js')
  for(const src of [bake,...Object.values(shell)]){
   assert.deepEqual(decode(pack(src)),decode(src))
  }
 }
})
