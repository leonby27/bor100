import test from 'node:test'
import assert from 'node:assert/strict'
import {interior} from '../interior.js'
import indirect from './indirect.js'
import materials from './materials.js'

test('every opaque vertex has baked RGB illumination',()=>{
  let count=0
  for(const {geometry,material} of interior().children){
    const {position,normal,uv}=geometry.attributes
    for(const attr of [position,normal,uv]){
      assert.equal(attr.count,position.count)
      assert.ok(attr.array.every(Number.isFinite),material.name)
    }
    if(!material.transparent)count+=position.count
  }
  assert.equal(Buffer.from(indirect,'base64').length,3*count)
})

test('offline colour and normal maps are present',()=>{
  for(const name of ['oak_veneer_01','wood_floor','poly_wool_herringbone','rough_linen','marble_01','white_plaster_02'])
    for(const type of ['diff','nor_gl'])
      assert.ok(materials[name+'_'+type+'_1k.jpg']?.startsWith('data:image/jpeg;base64,/9j/'))
})
