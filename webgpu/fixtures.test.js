import test from 'node:test'
import assert from 'node:assert/strict'
import {Scene,PointLight,Group} from 'three/webgpu'
import {groupFixtures} from './fixtures.js'

test('fixed lights preserve parent transforms, range and live intensities',()=>{
 const scene=new Scene(),parent=new Group(),light=new PointLight(0xff0000,4,3)
 parent.scale.setScalar(.01)
 parent.position.set(1,2,3)
 light.position.set(100,200,300)
 parent.add(light);scene.add(parent)
 const refresh=groupFixtures(scene,{library:{addLight(){}}})
 refresh()
 const {centres,radiance}=scene.children.find(o=>o.table).table
 assert.deepEqual(centres.array[0].toArray(),[2,4,6,3])
 assert.equal(radiance.array[0].x,4)
 light.intensity=2;refresh()
 assert.equal(radiance.array[0].x,2)
})
