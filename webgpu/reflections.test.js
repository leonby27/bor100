import test from 'node:test'
import assert from 'node:assert/strict'
import {PerspectiveCamera,Scene,DirectionalLight,Lighting} from 'three/webgpu'
import {createReflections} from './reflections.js'

test('the main view keeps its own camera uniforms while reflections update',()=>{
  const reflections=createReflections()
  const main=new PerspectiveCamera()
  const floor=reflections.create({resolutionScale:.38}).reflector
  const pond=reflections.create({resolutionScale:.6}).reflector
  const mirror=reflections.cameraFor(main)
  assert.notEqual(mirror,main)
  assert.equal(floor.bounces,false)
  assert.equal(pond.bounces,false)
  assert.equal(floor.getVirtualCamera(main),mirror)
  assert.equal(pond.getVirtualCamera(main),mirror)
  assert.notEqual(floor.getRenderTarget(mirror),pond.getRenderTarget(mirror))
  mirror.position.y=-1.69
  assert.equal(main.position.y,0)
  const scene=new Scene(),lights=new Lighting(),sun=new DirectionalLight()
  const key=camera=>lights.getNode(scene,camera).setLights([sun]).getCacheKey(true)
  assert.notEqual(key(main),key(mirror))
  reflections.dispose()
})
