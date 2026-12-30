import test from 'node:test'
import assert from 'node:assert/strict'
import {PerspectiveCamera,Frustum,Matrix4,WebGPUCoordinateSystem} from 'three'
import {setLens} from './lens.js'
import {openings,apertureTest} from './outside.js'
import {viewpoints} from '../walkPlan.js'
import {shed,bath} from '../garden/annexPlan.js'

const locate=openings({}),intersects=apertureTest()
function viewAt(id,turn=0){
  const [x,z,yaw,pitch]=viewpoints[id]
  const camera=new PerspectiveCamera(70,1,4,23000)
  camera.coordinateSystem=WebGPUCoordinateSystem
  setLens(camera,1512,844,114,false)
  camera.position.set(x,id>=24?156.5:169,z)
  camera.rotation.set(pitch,-yaw*Math.PI/180+turn,0,'YXZ')
  camera.updateMatrixWorld()
  const clip=new Matrix4().multiplyMatrices(camera.projectionMatrix,camera.matrixWorldInverse)
  const f=new Frustum().setFromProjectionMatrix(clip,camera.coordinateSystem)
  return locate(camera.position)?.some(box=>intersects(f,box))
}

test('wide gate behind the eye does not keep the shed rendering, turning restores the view',()=>{
  assert.equal(viewAt(29),false)
  assert.equal(viewAt(29,Math.PI),true)
  assert.equal(viewAt(26),false)
  assert.equal(viewAt(26,Math.PI),true)
})
test('outside stays available through bedroom and lounge windows and at transitions',()=>{
  for(const id of [2,5,8,24])assert.equal(viewAt(id),true)
  for(const {x,z,w,d} of [shed,bath]){
    assert.equal(locate({x:x+w/2,y:150,z:z+d-5}),null)
    assert.equal(locate({x:x+w/2,y:600,z:z+d/2}),null)
  }
  assert.equal(locate({x:683,y:169,z:592}),null)
})
test('window changes and all front/rear openings are used in the visibility model',()=>{
  const edited=openings({'win.lounge':[900,120,70,100]})
  const view=edited({x:870,y:169,z:280})
  assert.ok(view.some(b=>b.min.x===897&&b.max.x===1023&&b.min.y===68))
  for(const b of [shed,bath]){
    const holes=locate({x:b.x+100,z:b.z+120,y:150})
    assert.equal(holes.length,b.facades.flat().length)
  }
})
