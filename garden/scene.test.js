import test from 'node:test'
import assert from 'node:assert/strict'
import {garden} from './scene.js'
import {borders} from './borders.js'

test('outdoor finishes have complete texture coordinates and finite geometry',()=>{
  const plot=garden(true,true)
  const finishes=new Set(['grass','gravel','timber','stone','bark','fabric'])
  for(const node of plot.children){
    const {position,uv}=node.geometry.attributes
    if(finishes.has(node.material.name)){
      assert.equal(uv?.count,position.count,node.name)
      assert.ok(uv.array.every(Number.isFinite),node.name)
    }
    assert.ok(position.array.every(Number.isFinite),node.name)
  }
  assert.ok(plot.children.some(o=>o.material.name==='fabric'))
  borders(plot,()=>{})
  for(const node of plot.children.filter(o=>o.isInstancedMesh)){
    assert.ok(node.count>0 && node.count<=node.instanceMatrix.count,node.name)
    assert.ok(node.instanceMatrix.array.every(Number.isFinite),node.name)
  }
})
