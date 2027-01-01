import {test} from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync as read} from 'node:fs'
import {wallMap,elevation} from './drawings.js'
import {panels} from '../kit/layout.js'
const file=f=>read(new URL('../dist/atelier/'+f,import.meta.url))
test('landing uses the current facade and only two lazy video clips',()=>{
 const html=file('../index.html').toString()
 assert.deepEqual([...html.matchAll(/data-scene="(\d)"/g)].map(m=>m[1]),['1','2'])
 assert.doesNotMatch(html,/Смотреть сборку|Что изменится|Свет на террасе|Всё на одном этаже|id="study"|class="t-nav"/)
 for(const i of [1,2]){
  const clip=file('assets/scene-'+i+'.mp4')
  assert.equal(clip.toString('ascii',4,8),'ftyp')
  assert.ok(html.includes('data-src="atelier/assets/scene-'+i+'.mp4"'))
 }
 for(const time of ['morning','evening']){
  const name='assets/bor108-'+time+'.webp'
  assert.equal(file(name).toString('ascii',8,12),'WEBP')
  assert.ok(html.includes('src="atelier/'+name+'"'))
 }
 for(const [,id] of html.matchAll(/href="#([^"]+)"/g))assert.ok(html.includes('id="'+id+'"'))
})
test('The elevation shows Bor 108 and the factory example retains panel B01',()=>{
 const wall=panels.filter(p=>p.side===0)
 assert.equal(wall.length,12)
 const {id,w,h,t}=wall[0]
 assert.deepEqual([id,w,h,t],['В01',967,2800,174])
 const map=wallMap()
 for(const piece of wall)assert.ok(map.includes('>'+piece.id+'<'))
 assert.match(elevation(),/18 м/)
 assert.match(elevation(),/>6 м</)
})
test('Shared navigation connects the landing, floor plan and calculator in one tab',()=>{
 const html=file('../index.html').toString()
 const archive=file('index.html').toString()
 const link=archive.match(/<a class="project-link" [^>]+>/g)
 assert.equal(link.length,1)
 assert.match(link[0],/href="\.\.\/project.html#plan"/)
 assert.doesNotMatch(link[0],/target=/)
 assert.ok(archive.includes('href="../project.html#plan">План</a>'))
 assert.ok(file('assets/terrace.jpg').length>0)
 assert.ok(html.includes('href="#plans">Планировки</a>'))
 assert.ok(html.includes('id="project"')&&html.includes('id="plan"'))
 assert.ok(html.includes('href="project.html?stage=36#plan"'))
 assert.doesNotMatch(html,/target=|\.\.\/project.html|terrace\.jpg|detail\.jpg/)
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
 const entry=file('../bundle.js').toString()
 const lazy=(source,name,prefix='')=>{
  const imports=[...source.matchAll(/import\(['"]\.\/([^'"]+\.js)['"]\)/g)].map(m=>m[1])
  const path=imports.find(p=>p.startsWith(prefix+name+'-'))
  assert.ok(path,'Missing dynamic import for '+name)
  return file('../modules/'+path.slice(prefix.length)).toString()
 }
 const app=lazy(entry,'app','modules/')
 const wide=lazy(entry,'view','modules/')
 for(const area of [48,96,144])assert.ok(lazy(wide,'light'+area).length>0)
 const graphics=lazy(app,'graphics')
 const shared=[...app.matchAll(/chunk-[A-Z0-9]+\.js/g)].map(m=>m[0]).filter(name=>graphics.includes(name))
 assert.doesNotMatch(home,/modules\/graphics-|bundle\.js/)
 assert.match(project,/import\(['"]\.\/bundle\.js/)
 assert.match(project,/Bor-100\.html/)
 assert.ok(shared.length>0)
 for(const name of shared)assert.ok(file('../modules/'+name).length>0)
 assert.doesNotMatch(graphics,/data:image\/jpeg;base64,/)
})
