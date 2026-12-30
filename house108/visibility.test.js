import test from 'node:test'
import assert from 'node:assert/strict'
import {Box3,BufferGeometry,Float32BufferAttribute,Group,Mesh,Vector3,Scene,PerspectiveCamera,DirectionalLight} from 'three'
import {covered,partitionRooms,roomVisibility} from './visibility.js'

test('occlusion requires complete coverage, including oblique corners and the far side',()=>{
  const box=new Box3(new Vector3(20,0,20),new Vector3(60,200,40))
  const eye=new Vector3(0,160,0)
  assert.ok(covered(eye,box,'z',10,'x',5,30))
  assert.ok(!covered(eye,box,'z',10,'x',6,30))
  assert.ok(!covered(eye,box,'z',10,'x',5,29))
  assert.ok(!covered(eye,box,'z',25,'x',0,100))
  assert.ok(!covered(eye,box,'z',-10,'x',0,100))
  eye.z=60
  assert.ok(covered(eye,box,'z',50,'x',5,30))
})

test('partitioning preserves every triangle, winding, vertex lighting and cross-room faces',()=>{
  const house=new Group(),g=new BufferGeometry()
  const positions=[-800,50,-200,-760,10,-200,-760,50,-160,300,50,-200,340,10,-200,340,50,-160]
  g.setAttribute('position',new Float32BufferAttribute(positions,3))
  g.setAttribute('bounce',new Float32BufferAttribute(positions,3))
  const indices=[]
  for(let i=0;i<4200;i++)indices.push(0,1,2,3,4,5)
  indices.push(0,4,5)
  g.setIndex(indices)
  const mesh=new Mesh(g)
  house.add(mesh)
  partitionRooms(house)
  assert.equal(house.children.length,3)
  const got=[]
  for(const part of house.children){
    assert.equal(part.material,mesh.material)
    assert.equal(part.geometry.attributes.bounce,g.attributes.bounce)
    const a=part.geometry.index.array
    if(part.layers.mask===1)assert.deepEqual([...a],[0,4,5])
    for(let i=0;i<a.length;i+=3)got.push(a.slice(i,i+3).join())
  }
  assert.deepEqual(got.sort(),['0,4,5',...Array(4200).fill('0,1,2'),...Array(4200).fill('3,4,5')].sort())
})

test('roof toggle, warm-up, mirrors and shadow cameras have independent visibility',()=>{
  const scene=new Scene(),house=new Group(),sun=new DirectionalLight()
  house.scale.setScalar(.01)
  scene.add(house,sun)
  scene.updateMatrixWorld(true)
  let roof=true
  const activate=roomVisibility(scene,house,()=>roof)
  const camera=new PerspectiveCamera(65,1,.04,230)
  camera.position.set(0,45,.01);camera.lookAt(0,0,0);camera.updateMatrixWorld()
  const renderer={isWebGLRenderer:true,shadowMap:{needsUpdate:false}}
  const render=c=>{scene.onBeforeRender(renderer,scene,c);return c.layers.mask}
  const all=render(camera)
  activate(camera)
  const closed=render(camera)
  assert.notEqual(closed,all)
  assert.equal(render(camera.clone()),all)
  assert.equal(camera.layers.mask,closed)
  assert.equal(sun.shadow.camera.layers.mask,all)
  roof=false
  assert.equal(render(camera),all)
  roof=true
  renderer.shadowMap.needsUpdate=true
  assert.equal(render(camera),all)
})
