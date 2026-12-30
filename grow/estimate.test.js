import test from 'node:test'
import assert from 'node:assert/strict'
import {estimate} from './estimate.js'

test('01В — examples match the module calculator at 10% reserve, with and without partitions',()=>{
 for(const [stage,bare,divided,len] of [['36',65602,67484,6.6],['left',109403,114165,17.6],['right',110172,115743,20.8],['108',153102,161598,31.8]]){
  assert.equal(Math.round(estimate(stage,false,'all',10).total),bare)
  assert.equal(Math.round(estimate(stage,true,'all',10).total),divided)
  assert.equal(estimate(stage,true,'some',0).parts,len)
  for(const partitions of [false,true])for(const reserve of [0,5,10,15]){
   const totals=['all','some','none'].map(crew=>{
    const {rows,total}=estimate(stage,partitions,crew,reserve)
    assert.equal(rows.reduce((n,[,v])=>n+Math.round(v*100),0),Math.round(total*100))
    assert.equal(rows.at(-2)[1]===0,crew==='none')
    return total
   })
   assert.ok(totals[0]>totals[1]&&totals[1]>totals[2])
  }
 }
})
