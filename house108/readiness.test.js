import test from 'node:test'
import assert from 'node:assert/strict'
import {execFileSync} from 'node:child_process'
import {fileURLToPath} from 'node:url'
import {level,levels,setLevel,walkBounds,visibleWalls,visibleDoors} from './readiness.js'
import {save,applied} from './placement.js'
import {plan} from './plan.js'
import {locationAt,moveBy} from '../walkPlan.js'

test('opening up the floor plan removes collisions without discarding editor poses',()=>{
 const poses={'win.office':[1237,179,93,141],desk:[20,0,0]}
 save(poses)
 try{
  for(const id of ['warm','box','partitions']){
   setLevel(id)
   const p={x:550,z:150}
   moveBy(p,160,0,walkBounds())
   assert.equal(p.x,id==='partitions'?583:710)
   assert.equal(locationAt(490,90),id==='partitions'?0:5)
   assert.equal(visibleWalls()[0][5][4][0],1237)
   assert.doesNotMatch(plan(),/data-piece=/)
  }
  setLevel('unknown')
  assert.equal(level.id,'full')
  assert.deepEqual(applied,poses)
  assert.match(plan(),/translate\(20 0\) rotate\(0\)" data-piece="desk"/)
 }finally{save({});setLevel('full')}
})

test('only the box has a walkable floor-level side opening',()=>{
 try{
  for(const {id} of levels.slice(0,5)){
   setLevel(id)
   const p={x:1740,z:360}
   moveBy(p,105,0)
   assert.equal(p.x>1800,id==='box')
   assert.equal(visibleDoors().length,id==='box'?0:id==='finished'?11:3)
  }
 }finally{setLevel('full')}
})

for(const stage of ['36','left','right','108'])test('six readiness levels agree in all views for '+stage,()=>{
 execFileSync(process.execPath,['--input-type=module','-','--stage='+stage],{
  cwd:fileURLToPath(new URL('../',import.meta.url)),input:`
   import assert from 'node:assert/strict'
   import {levels,setLevel,visibleWalls,visibleDoors} from './house108/readiness.js'
   import {hasRight,stage} from './house108/stage.js'
   import {walls,portals} from './house108/layout.js'
   import {plan,indoor} from './house108/plan.js'
   import {interior} from './house108/interior.js'
   import {doors,doorController} from './house108/doors.js'
   import {cad} from './cad.js'
   import {Scene} from 'three'
   assert.deepEqual(levels.map(l=>l.id),['box','warm','partitions','rough','finished','full'])
   for(const [i,{id}] of levels.entries()){
    setLevel(id)
    const svg=plan(),dxf=cad()
    const doorCount=i===0?0:i<4?portals.filter(o=>o.kind!=='pass').length:portals.length
    assert.equal(visibleDoors().length,doorCount)
    const leaves=doors()
    assert.equal(leaves.children.length,doorCount)
    doorController(new Scene().add(leaves))(685,590)
    assert.equal(visibleWalls().length,i<2?4:walls.length)
    assert.equal((svg.match(/data-room=/g)||[]).length,i<2?1:indoor.length)
    assert.equal((svg.match(/data-door=/g)||[]).length,doorCount)
    assert.equal(svg.includes('data-piece='),i===5)
    assert.equal(svg.includes('data-win='),i>=1)
    assert.equal(svg.includes('Электрощит'),i===3)
    for(const [key,yes] of [['PARTITION',i>=2],['WINDOW',i>=1],['DOOR',i>=1],['FURNITURE',i===5]])
     assert.equal(dxf.includes('8\\n'+key+'\\n10\\n'),yes,key+' '+id)
    const mesh=interior(true)
    const keys=new Set(mesh.children.map(o=>o.material.name))
    for(const [key,yes] of [['osb',i<3],['drywall',i===3],['hotPipe',i===3],['cable',i===3],
     ['glass',i>=1],['tile',i>=4],['floor',i>=4],['limestone',i>=4],['upholstery',i===5],['ember',i===5&&hasRight]])
     assert.equal(keys.has(key),yes,key+' '+id)
    for(const key of ['plaid','grove','ochreThrow','groveArt','forestArt','lake'])
     assert.equal(keys.has(key),stage==='108'&&id==='full',key+' '+id)
    assert.ok(mesh.getObjectByName('Roof'))
    for(const o of mesh.children)assert.ok(o.geometry.attributes.position.array.every(Number.isFinite))
   }
  `
 })
})
