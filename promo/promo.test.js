import {test} from 'node:test'
import assert from 'node:assert/strict'
import * as T from 'three'
import {readFileSync} from 'node:fs'
import {panels} from '../kit/layout.js'
import {panel} from './studio/panel.js'
import {home} from './studio/home.js'
import {seam} from './studio/seam.js'
import {lastFrame} from './studio/sequence.js'
import {estimate} from './budget.js'
test('Base packages align with the cost sheet, and all options add up',()=>{
 assert.deepEqual([0,1,2].map(n=>estimate(n).sum),[104800,139500,165800])
 for(const pack of [0,1,2])for(const options of [[],[0],[1],[0,1]]){
  const {rows,sum}=estimate(pack,options)
  assert.equal(sum,rows.reduce((v,r)=>v+r[1],0))
 }
})
function model(create,winter=false){
 const textures={grain:new T.Texture(),grass:new T.Texture()}
 for(const k of ['metal','glass','oak','osb','foam'])textures[k]=new T.MeshStandardMaterial()
 const ctx={createRadialGradient:()=>({addColorStop(){}}),fillRect(){}}
 const saved=globalThis.document
 globalThis.document={createElement:()=>({getContext:()=>ctx})}
 try{return create(new T.Scene(),textures,winter)}
 finally{if(saved)globalThis.document=saved;else delete globalThis.document}
}
test('Closed sandwich matches the specified 174 mm, and both faces move apart',()=>{
 const scene=model(panel)
 const span=t=>{
  scene.frame(t)
  const [back,,core,,front]=scene.root.children
  assert.equal(core.position.z,0)
  return front.position.z-back.position.z+.012
 }
 assert.ok(span(.4)>1.5)
 assert.ok(Math.abs(span(1)-.174)<1e-6)
 assert.equal(span(0),span(1))
})
test('Each of the 33 exterior wall parts is staged exactly once',()=>{
 const scene=model(home)
 const nodes=panels.map(p=>scene.root.getObjectByName(p.id))
 assert.equal(new Set(nodes).size,33)
 const count=t=>{scene.frame(t,1,1);return nodes.filter(n=>n.visible).length}
 assert.equal(count(0),0)
 assert.ok(count(.2)>0&&count(.2)<33)
 assert.equal(count(.49),33)
 assert.equal(count(1),33)
 assert.equal(count(0),0)
})
test('Rain follows folding, and the winter section opens through the facade',()=>{
 const roof=model(seam)
 assert.equal(roof.frame(.2,1).live,false)
 assert.equal(roof.frame(.94,1).live,true)
 const winter=model(home,true)
 const plane=winter.root.getObjectByName(panels[0].id).children[0].material.clippingPlanes[0]
 winter.frame(0,0,1);assert.ok(plane.constant>6)
 winter.frame(.94,0,1);assert.ok(plane.constant<2)
})
test('All four timelines are reversible with finite camera and geometry transforms',()=>{
 for(const scene of [model(panel),model(home),model(seam),model(home,true)]){
  const read=t=>{
   const f=scene.frame(t,1.35,1)
   const a=[...f.target,f.yaw,f.pitch,f.width,f.height]
   scene.root.updateMatrixWorld(true)
   scene.root.traverseVisible(node=>a.push(...node.matrixWorld.elements))
   assert.ok(a.every(Number.isFinite))
   return a
  }
  const mid=read(.43)
  read(.995);read(.01)
  assert.deepEqual(mid,read(.43))
 }
})
test('Every timeline frame is available without WebGL',()=>{
 for(const [i,n] of lastFrame.entries()){
  for(let j=0;j<=n;j++){
   const file=readFileSync(new URL('../dist/bor/assets/motion/'+i+'-'+j+'.webp',import.meta.url))
   assert.equal(file.toString('ascii',8,12),'WEBP')
   assert.ok(file.length>1000)
  }
 }
})
test('The four models are interleaved with content and all page links resolve',()=>{
 const page=readFileSync(new URL('./page.html',import.meta.url),'utf8')
 const ids=[...page.matchAll(/\bid="([^"]+)"/g)].map(m=>m[1])
 assert.equal(new Set(ids).size,ids.length)
 for(const [,target] of page.matchAll(/href="#([^"]+)"/g))assert.ok(ids.includes(target),target)
 const sections=[...page.matchAll(/<section\b[^>]*>/g)].map(m=>m[0])
 const models=sections.filter(s=>s.includes('data-scene='))
 assert.equal(models.length,4)
 for(let i=1;i<models.length;i++)assert.ok(sections.indexOf(models[i])-sections.indexOf(models[i-1])>1)
 assert.equal(estimate(0,[0]).sum,111600)
})
