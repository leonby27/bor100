import test from 'node:test'
import assert from 'node:assert/strict'
import * as T from 'three'
import {roomReflections} from '../roomFinishes.js'

test('reflections are isolated from virtual cameras and leave the terrace open',()=>{
  const scene=new T.Scene()
  const reflections=roomReflections(scene)
  scene.updateMatrixWorld()
  reflections.show(0)
  const active=scene.children.filter(m=>m.visible)
  assert.ok(active.length>1)
  for(const m of active){
    assert.ok(!m.layers.test(m.camera.layers))
    if(m.material.transparent)assert.match(m.material.fragmentShader,/normalize\(eye\)/)
  }
  const ray=new T.Raycaster()
  ray.layers.set(1)
  const hits=x=>{
    ray.set(new T.Vector3((x-625)/100,1.69,3.2),new T.Vector3(0,0,1))
    return ray.intersectObjects(active).length
  }
  assert.equal(hits(988),0)
  assert.ok(hits(891)>0&&hits(1088)>0)
  reflections.show('Настил')
  assert.ok(scene.children.every(m=>!m.visible))
  reflections.dispose()
})
