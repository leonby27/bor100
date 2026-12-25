import test from 'node:test'
import assert from 'node:assert/strict'
import {Box3,Scene} from 'three'
import {steps} from '../assemblySteps.js'
import {buildModel} from './model.js'
import {story,shot,locate,duration} from './story.js'

test('Каждый этап начинается с последнего ракурса предыдущего',()=>{
 assert.equal(story.length,steps.length)
 for(const [i,s] of story.entries()){
  assert.deepEqual(locate(s.start),[i,0])
  assert.equal(s.cues[0][0],0)
  if(i){
   const prev=shot(i-1,1)
   shot(i,0).forEach((value,k)=>{
    const delta=value-prev[k]
    assert.ok(Math.abs(k===4?delta%360:delta)<1e-8)
   })
  }
  for(let n=0;n<=100;n++){
   const camera=shot(i,n/100)
   assert.ok(camera.every(Number.isFinite)&&camera[3]>0)
  }
 }
 assert.deepEqual(locate(duration),[story.length-1,1])
})
test('Обратная прокрутка возвращает те же детали на те же места',()=>{
 const scene=new Scene(),model=buildModel(scene)
 function state(i,t){
  model.update(i,t)
  scene.updateMatrixWorld()
  const pieces=[]
  scene.traverseVisible(p=>{
   if(p.isMesh)pieces.push([p.id,...p.matrixWorld.elements,p.material.opacity])
  })
  return pieces
 }
 const samples=story.map((_,i)=>state(i,.49))
 for(let i=story.length-1;i>=0;i--){
  state(i,1)
  assert.deepEqual(state(i,.49),samples[i])
 }
})
test('Гидроизоляция появляется между оголовком и балкой до опускания балки',()=>{
 const {update,levels,featured}=buildModel(new Scene())
 update(1,1)
 assert.equal(levels[2].visible,false)
 update(2,.442)
 const [a,b]=levels[2].children.slice(44,46)
 assert.ok(a.visible&&b.visible&&!featured.girder.visible)
 update(2,.68)
 const bounds=m=>new Box3().setFromObject(m)
 const close=(x,y)=>assert.ok(Math.abs(x-y)<1e-6)
 close(bounds(a).max.y,bounds(b).min.y)
 close(bounds(b).max.y,bounds(featured.girder).min.y)
})
test('У широкого проёма перемычка садится на обе стойки',()=>{
 const {update,featured:{jambs,lintel}}=buildModel(new Scene())
 update(8,.42)
 assert.ok(jambs.visible&&!lintel.visible)
 update(8,.55)
 const frame=new Box3().setFromObject(jambs)
 assert.ok(new Box3().setFromObject(lintel).min.y>frame.max.y)
 update(8,.68)
 const beam=new Box3().setFromObject(lintel)
 assert.ok(Math.abs(frame.max.y-beam.min.y)<1e-6)
 assert.equal(frame.min.x,beam.min.x)
 assert.equal(frame.max.x,beam.max.x)
})
