import {edge,buildings,lotWidth,lotDepth,footprint} from './layout.js'
import test from 'node:test'
import assert from 'node:assert/strict'
import {garden} from './scene.js'
import {borders} from './borders.js'

test('outdoor finishes have complete texture coordinates and finite geometry',()=>{
  const plot=garden(true)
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

test('both open boundaries use fine wire, with birches and pines outside the plot',()=>{
 const plot=garden(true)
 const fence=plot.getObjectByName('Fence_wire')
 assert.ok(fence.material.transparent&&!fence.castShadow)
 const p=fence.geometry.attributes.position
 for(let i=0;i<p.count;i++)assert.ok(p.getX(i)===edge||p.getZ(i)===-25)
 const foliage=plot.userData.clusters.filter(o=>o.X>edge&&Math.abs(o.Z)<25)
 assert.ok(foliage.some(o=>o.birch&&o.drop))
 assert.ok(foliage.some(o=>o.pine&&o.y>10))
})

test('35 × 50 site keeps the forest outlook and just one sauna',()=>{
 const plot=garden(true)
 assert.deepEqual([lotWidth,lotDepth],[35,50])
 assert.equal(edge-footprint[0]-footprint[2]/2,3.5)
 assert.deepEqual(buildings.map(b=>b.id),['Workshop','Sauna'])
 assert.deepEqual(buildings[1].rect,[3.6,-18.7,8,4.6])
 assert.ok(plot.getObjectByName('Sauna_tint'))
 assert.ok(!plot.children.some(o=>o.name.startsWith('Guesthouse')))
 const facade=plot.getObjectByName('Sauna_timber').geometry
 facade.computeBoundingBox()
 assert.ok(facade.boundingBox.min.x>-.6&&facade.boundingBox.max.x<8)
})
