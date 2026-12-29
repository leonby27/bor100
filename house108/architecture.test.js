import test from 'node:test'
import assert from 'node:assert/strict'
import {Box3,Vector3} from 'three'
import {indoor,plan,total} from './plan.js'
import {overview} from './overview.js'
import {save,items,obstacles} from './placement.js'
import {interior} from './interior.js'
import {cad} from '../cad.js'

test('plan and walk share a furniture catalogue and count the kitchen once',()=>{
 const svg=plan()
 assert.equal(indoor.length,12)
 assert.equal(total.toFixed(3),'93.140')
 assert.equal(indoor.find(r=>r.i===5).area.toFixed(2),'25.59')
 assert.equal((svg.match(/data-room=/g)||[]).length,12)
 assert.match(svg,/>18 000</)
 assert.equal(items.size,32)
 const before=obstacles({})
 interior()
 assert.deepEqual(obstacles({}),before)
 assert.doesNotMatch(plan({furn:false,names:false,dims:false}),/data-piece=|class="tag"|18 000/)
})

test('overview uses the 18 × 6 m shell and respects furniture, roof and cut',()=>{
 const cut=overview({furn:false,roof:false,cut:true})
 const shapes=cut.children[0].children
 const floor=shapes.find(m=>m.material.name==='floor')
 cut.updateMatrixWorld(true)
 const size=new Box3().setFromObject(floor).getSize(new Vector3())
 assert.ok(size.distanceTo(new Vector3(18,0,6))<1e-6)
 assert.equal(new Box3().setFromObject(cut).max.y,115*.01)
 assert.ok(!shapes.some(m=>m.name==='Roof'||m.material.name==='upholstery'))
 const full=overview({furn:true,roof:true,cut:true})
 assert.ok(full.getObjectByName('Roof'))
 assert.ok(full.children[0].children.some(m=>m.material.name==='upholstery'))
 assert.ok(new Box3().setFromObject(full).max.y>4)
})

test('saved window and furniture positions propagate to SVG and DXF',()=>{
 save({'win.office':[1237,179,93,141],desk:[20,0,0]})
 try{
  const svg=plan(),dxf=cad()
  assert.match(svg,/data-win="win.office" transform="translate\(1326.5 10\)/)
  assert.match(svg,/translate\(20 0\) rotate\(0\)" data-piece="desk"/)
  assert.ok(dxf.includes('WINDOW\n10\n12370\n20\n6000\n'))
  assert.ok(dxf.includes('FURNITURE\n10\n12850\n20\n5780\n'))
 }finally{save({})}
})
