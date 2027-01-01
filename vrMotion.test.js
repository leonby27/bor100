import test from 'node:test'
import assert from 'node:assert/strict'
import {Group,Vector3,Quaternion} from 'three'
import {clearPath,landing,vrMotion} from './vrMotion.js'
import {walkBounds} from './house108/readiness.js'
import {interior} from './house108/interior.js'

const empty=[[],[]]
const pose=(x=0,z=0)=>({position:new Vector3(x,1.64,z),orientation:new Quaternion()})
const close=(a,b)=>assert.ok(Math.abs(a-b)<1e-6,`${a} vs ${b}`)

test('physical tracking and snap turns pivot around the visitor, including nonzero origins',()=>{
  const rig=new Group(),person={x:900,z:300,yaw:Math.PI/2}
  const move=vrMotion(person,empty,rig),start=pose(.7,-.3)
  move(start,0,null,0)
  const eye=()=>start.position.clone().applyMatrix4(rig.matrixWorld)
  close(eye().y,1.64)
  for(const turn of [1,1,1])move(start,.04,null,turn)
  close(eye().x,0);close(eye().z,0);close(person.yaw,Math.PI*2/3)
  move(start,.04,null,0)
  move(start,.04,null,-1)
  move(pose(.7,-.4),.04,null,0)
  close(person.x,910);close(person.z,300)
  move(pose(1.7,-.4),.04,null,0)
  close(person.x,910)
})

test('thumbstick dead zone, capped time delta, direction and collisions',()=>{
  const person={x:900,z:300,yaw:0}
  const move=vrMotion(person,[[[800,230,200,10]],[]],new Group())
  move(pose(),1,[0,0,.1,.1],0)
  close(person.z,300)
  move(pose(),1,[0,0,0,-1],0)
  close(person.z,294)
  for(let i=0;i<20;i++)move(pose(),.05,[0,0,0,-1],0)
  close(person.z,257)
})

test('teleport checks the entire route including walls, furniture and the terrace door',()=>{
  const home=interior(),bounds=walkBounds()
  assert.ok(clearPath({x:694,z:108},694,-120,bounds))
  assert.ok(!clearPath({x:1020,z:80},1020,-120,bounds))
  assert.ok(!clearPath({x:884,z:370},884,60,bounds))
  const origin=new Vector3(0,1.2,0),aim=new Vector3(0,-1,-1).normalize()
  const p={x:900,z:300}
  assert.equal(landing(p,origin,aim,empty).valid,true)
  assert.equal(landing(p,origin,aim,[[],[[850,205,100,10]]]).valid,false)
  assert.equal(landing(p,origin,new Vector3(0,0,-1),empty),null)
  home.clear()
})

test('VR keeps the original baked vertex and UV order while reducing triangle count',()=>{
  const standard=interior(),vr=interior(false,false,null,true)
  assert.equal(standard.children.length,vr.children.length)
  let full=0,compact=0
  for(const [i,mesh] of vr.children.entries()){
    const a=standard.children[i].geometry,b=mesh.geometry
    for(const key of ['position','uv','normal'])assert.deepEqual(a.attributes[key].array,b.attributes[key].array)
    assert.ok(b.index.array.every(v=>v<b.attributes.position.count))
    full+=a.index.count;compact+=b.index.count
  }
  assert.ok(compact<full*.55)
})
