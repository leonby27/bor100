import test from 'node:test'
import assert from 'node:assert/strict'
import {PerspectiveCamera} from 'three/webgpu'
import {pixelRatio,setLens} from './lens.js'

test('walk framing matches the chosen horizontal angle across landscape sizes',()=>{
  const camera=new PerspectiveCamera()
  for(const angle of [108,114])for(const [w,h] of [[1280,800],[1920,1080],[2560,1080]]){
    assert.equal(setLens(camera,w,h,angle,false),angle)
    const p=camera.projectionMatrix.elements
    assert.ok(Math.abs(2*Math.atan(1/p[0])*180/Math.PI-angle)<1e-8)
    assert.ok(Math.abs(p[9]+.17)<1e-8)
  }
})
test('portrait limits vertical distortion and the orbit view drops lens shift',()=>{
  const camera=new PerspectiveCamera()
  const angle=setLens(camera,390,844,108,false)
  assert.ok(angle>50&&angle<60)
  assert.ok(camera.fov<=108)
  setLens(camera,1280,800,108,true)
  assert.equal(camera.fov,54)
  assert.equal(camera.projectionMatrix.elements[9],0)
  assert.equal(setLens(camera,1280,800,124,false),124)
})
test('quality controls increase the sample density with a cap for large displays',()=>{
  for(const [w,h,dpr] of [[1280,800,1],[1440,900,2],[3840,2160,2]]){
    const [fast,balanced,fine]=['fast','balanced','fine'].map(m=>pixelRatio(m,w,h,dpr))
    assert.ok(fast<balanced&&balanced<fine)
    assert.ok(fine*fine*w*h<=6200001)
    if(dpr===2&&w===1440)assert.equal(balanced,1.65)
  }
})
