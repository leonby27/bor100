import test from 'node:test'
import assert from 'node:assert/strict'
import {decor} from './decor.js'
import {interior} from './interior.js'
import {windows,opening} from './windows.js'
import {save} from './placement.js'

test('both sizes of nightstand have drawer faces outside the carcass',()=>{
  for(const width of [40,42])for(const direction of [1,-1]){
    const boxes=[],skip=()=>{}
    decor({box:(...args)=>boxes.push(args),add:skip,cyl:skip,vase:skip}).nightstand(0,200,direction,width)
    const drawers=boxes.filter(b=>b[6]==='oak')
    assert.equal(drawers.length,2)
    for(const [x,,,w] of drawers)assert.equal(direction>0?x:-(x+w),width/2)
  }
})

test('oak sills stand above plaster on both window orientations',()=>{
  // The default side window goes down to floor level. Raise it in the
  // editor layout to exercise the perpendicular reveal too.
  const poses={'win.suite':[326,70,80,154]}
  save(poses)
  let house
  try{house=interior()}finally{save({})}
  const p=house.children.find(o=>o.material.name==='oak').geometry.attributes.position
  for(const {vertical,wall,id} of windows.values()){
    const [a,w,s]=opening(poses,id)
    if(!s)continue
    const depth=vertical?1777:wall===0?0:580
    let raised=false
    for(let i=0;i<p.count;i++){
      const along=vertical?p.getZ(i)+300:p.getX(i)+900
      const cross=vertical?p.getX(i)+900:p.getZ(i)+300
      if(Math.abs(p.getY(i)-s-.2)<.002&&Math.abs(cross-depth)<30&&along>=a-1.1&&along<=a+w+1.1){
        raised=true
        break
      }
    }
    assert.ok(raised,id)
  }
})
