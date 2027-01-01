import test from 'node:test'
import {execFileSync} from 'node:child_process'
import {fileURLToPath} from 'node:url'

for(const [stage,area,rooms,windows] of [['36',36,3,2],['left',72,7,5],['right',72,8,4],['108',108,12,7]]){
 test('stage '+stage+' has matching plan, walk, door swings, deck and lighting',()=>{
  execFileSync(process.execPath,['--input-type=module','-','--stage='+stage],{
   cwd:fileURLToPath(new URL('../',import.meta.url)),input:`
    import assert from 'node:assert/strict'
    import {area,hasLeft,hasRight,activeRoom,deckWidth,stage} from './house108/stage.js'
    import {rooms,portals,openLeaves,hob} from './house108/layout.js'
    import {plan,indoor} from './house108/plan.js'
    import {interior} from './house108/interior.js'
    import {items,conflict,routes,obstacles} from './house108/placement.js'
    import {windows} from './house108/windows.js'
    import {terrace,planRect} from './garden/layout.js'
    assert.equal(area,${area})
    assert.equal(indoor.length,${rooms})
    assert.equal(windows.size,${windows})
    assert.equal((plan().match(/data-room=/g)||[]).length,${rooms})
    assert.equal(conflict({}),'')
    const result=routes({})
    assert.ok(!result.error,result.error)
    rooms.forEach((room,i)=>assert.equal(!!result.stops[i],activeRoom(i)))
    assert.equal(items.has('child'),hasLeft)
    if(hasLeft)assert.deepEqual(items.get('child').boxes,[[20,78,200,160]])
    assert.equal(items.has('master'),hasRight)
    assert.equal(rooms[10][0],hasRight?'Ванная':'Санузел')
    assert.deepEqual(planRect(terrace).map(Math.round),[635,-300,deckWidth,300])
    assert.equal(portals.filter(o=>o.width===60).length,hasRight?2:1)
    const fixtures=obstacles({}).filter(b=>!openLeaves.includes(b))
    for(const door of portals){
     const {width,hinge,side,center,reverse,vertical}=door
     assert.equal(door.w,width+10)
     for(let deg=0;deg<=90;deg+=3){
      const theta=deg*Math.PI/180
      for(let d=0;d<=width;d+=2){
       const u=hinge+(reverse?-1:1)*d*Math.cos(theta),v=center+side*d*Math.sin(theta)
       const x=vertical?v:u,z=vertical?u:v
       const hit=fixtures.find(([a,b,w,h])=>x>a-2&&x<a+w+2&&z>b-2&&z<b+h+2)
       assert.ok(!hit,'Swing at '+[hinge,center]+' overlaps '+hit)
      }
     }
    }
    const model=interior(true)
    assert.ok(model.getObjectByName('Canopy'))
    const hobPlan=plan().split('<g data-plan-label="Варочная панель')[1].split('</g>')[0]
    assert.equal(hobPlan.match(/<circle /g).length,4)
    assert.deepEqual([hob.width,hob.depth],[59,51])
    assert.ok(hob.x>1120&&hob.x+hob.depth<1180&&hob.z>448&&hob.z+hob.width<520)
    for(const [x,z,r] of hob.zones){
     assert.ok(x-r>hob.x&&x+r<hob.x+hob.depth&&z-r>hob.z&&z+r<hob.z+hob.width)
    }
    if(hasRight){
     const [x,z,,depth]=items.get('entryCloset').boxes[0]
     const [left,,width]=items.get('bench').boxes[0]
     const handles=x-4
     assert.ok(handles-left-width>=60)
     // Check the rail and shelf above the seat as well as the floor footprint.
     for(const m of model.children){
      const p=m.geometry.attributes.position
      for(let i=0;i<p.count;i++){
       const u=p.getX(i)+900,v=p.getZ(i)+300,y=p.getY(i)
       if(u>handles-60&&u<handles&&v>z&&v<z+depth&&y>=4&&y<=249)
        assert.fail('Closet clearance blocked by '+m.material.name)
      }
     }
    }
    // Both terrace backrests belong on the house side of their seats (+Z).
    const backs=model.children.find(m=>m.name==='Deck'&&m.material.name==='upholstery').geometry.attributes.position
    for(const id of ['patio960','patio1185']){
     const {cx,cz}=items.get(id)
     let nearest=Infinity
     for(let i=0;i<backs.count;i++){
      if(Math.abs(backs.getX(i)+900-cx)<40)nearest=Math.min(nearest,backs.getZ(i)+300-cz)
     }
     assert.ok(Number.isFinite(nearest)&&nearest>0,id)
    }
    const finishes=new Set(model.children.map(m=>m.material.name))
    for(const k of ['loom','weave','limestone','travertine'])assert.ok(finishes.has(k),k)
    if(hasLeft||hasRight){
     for(const k of ['parchment','herbarium','pineFabric'])assert.ok(finishes.has(k),k)
    }
    if(hasRight)assert.ok(finishes.has('abstract'))
    // The pantry shelves must stay in the pantry when the bedroom wardrobe moves.
    if(hasLeft)assert.equal(items.get('wardrobe').boxes.length,1)
    for(const m of model.children){
     for(const key of ['position','normal','uv']){
      const attr=m.geometry.attributes[key]
      if(attr)assert.ok(attr.array.every(Number.isFinite),m.material.name+' '+key)
     }
    }
    const prefix='./house108/lighting/'+(stage==='108'?'':stage==='36'?'starter-':stage+'-')
    const {default:rgb}=await import(prefix+'indirect.js')
    const {default:shell}=await import(prefix+'shell.js')
    const size=list=>list.reduce((n,m)=>n+m.geometry.attributes.position.count*3,0)
    assert.equal(size(model.children.filter(m=>!m.material.transparent)),Buffer.from(rgb,'base64').length)
    for(const [k,v] of Object.entries(shell))assert.equal(size(model.children.filter(m=>m.material.name===k)),Buffer.from(v,'base64').length,k)
   `
  })
 })
}
