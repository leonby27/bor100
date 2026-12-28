import {test} from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync as read} from 'node:fs'
import {wallMap,elevation} from './drawings.js'
import {panels} from '../kit/layout.js'
const file=f=>read(new URL('../dist/atelier/'+f,import.meta.url))
test('Atelier has three independent stories with all 298 rendered frames',()=>{
 const html=file('../index.html').toString()
 assert.deepEqual([...html.matchAll(/data-scene="(\d)"/g)].map(m=>m[1]),['0','1','2'])
 for(const [i,n] of [86,94,115].entries()){
  for(let j=0;j<=n;j++){
   const f=file('assets/frames/'+i+'-'+j+'.webp')
   assert.equal(f.toString('ascii',8,12),'WEBP')
   assert.ok(f.length>1600)
  }
 }
 for(const [,id] of html.matchAll(/href="#([^"]+)"/g))assert.ok(html.includes('id="'+id+'"'))
})
test('The profile, elevation and factory mark correspond to the same kit',()=>{
 const wall=panels.filter(p=>p.side===0)
 assert.equal(wall.length,12)
 const {id,w,h,t}=wall[0]
 assert.deepEqual([id,w,h,t],['В01',967,2800,174])
 const map=wallMap()
 for(const piece of wall)assert.ok(map.includes('>'+piece.id+'<'))
 assert.match(elevation(),/12,5 м/)
 assert.match(elevation(),/>8 м</)
})
test('Shared navigation connects the landing, terrace and calculator in one tab',()=>{
 const html=file('../index.html').toString()
 const link=html.match(/<a class="project-link" [^>]+>/g)
 assert.equal(link.length,1)
 assert.match(link[0],/href="project.html#walk\/terrace"/)
 assert.doesNotMatch(link[0],/target=/)
 assert.ok(html.indexOf('id="plan"')<html.indexOf(link[0])&&html.indexOf(link[0])<html.indexOf('id="work"'))
 assert.ok(file('assets/terrace.jpg').length>0)
 const viewer=file('../project.html').toString()
 assert.ok(viewer.includes('href="index.html#project"'))
 assert.ok(viewer.includes('class="project-nav"'))
 for(const page of [html,viewer]){
  assert.ok(page.includes('class="site-head"'))
  assert.match(page,/class="site-price" href="(index.html)?#price"/)
  assert.doesNotMatch(page,/\{\{/)
 }
})
test('the project loads the walk renderer separately and shares the baked scene',()=>{
 const home=file('../index.html').toString()
 const project=file('../project.html').toString()
 const app=file('../bundle.js').toString()
 const graphicsFile=app.match(/import\(['"]\.\/(modules\/graphics-[A-Z0-9]+\.js)['"]\)/)[1]
 const shared=app.match(/modules\/chunk-[A-Z0-9]+\.js/)[0]
 const graphics=file('../'+graphicsFile).toString()
 assert.doesNotMatch(home,/modules\/graphics-|bundle\.js/)
 assert.match(project,/import\(['"]\.\/bundle\.js/)
 assert.match(project,/Bor-100\.html/)
 assert.ok(file('../'+shared).length>0)
 assert.ok(graphics.includes(shared.slice('modules/'.length)))
 assert.doesNotMatch(graphics,/data:image\/jpeg;base64,/)
})
