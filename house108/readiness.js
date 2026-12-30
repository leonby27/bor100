import {left,span} from './stage.js'
import {walls,portals,openLeaves,fixtures,wallBlocks,deckPosts} from './layout.js'
import {wallAt} from './windows.js'
import {applied} from './placement.js'

// Keep the editor's complete layout independent of the visible construction work.
export const levels=[
 ['box','Коробка','Без окон и дверей, проёмы открыты'],
 ['warm','Тёплый контур','Обшивка OSB, окна и наружные двери'],
 ['partitions','Контур с перегородками','Стены, пол и потолок в OSB'],
 ['rough','Под чистовую','Гипсокартон, электрика и выводы труб'],
 ['finished','Чистовая отделка','Готовые помещения без мебели'],
 ['full','Полный дом','Чистовая отделка, мебель и декор']
].map(([id,title,description],i)=>({
 id,title,description,
 label:id==='warm'?'Тёплый контур без перегородок':id==='partitions'?'Тёплый контур с перегородками':title,
 glazed:i>=1,divided:i>=2,osb:i<3,rough:i===3,finished:i>=4,furnished:i===5
}))
export let level
export function setLevel(id){
 level=levels.find(l=>l.id===id)??levels.at(-1)
}
setLevel(typeof location==='undefined'?null:new URLSearchParams(location.search).get('finish'))

export const openRoom={
 i:5,name:'Свободная планировка',x:left+20,z:20,w:span-40,d:560,
 area:(span-40)*560/10000,size:((span-40)/100).toFixed(2).replace('.',',')+' × 5,60 м',
 path:`M${left+20} 20h${span-40}v560h-${span-40}Z`
}
export function visibleWalls(){
 return walls.slice(0,level.divided?walls.length:4).map((_,i)=>wallAt(applied,i))
}
export const installed=door=>door.kind==='pass'?level.finished:level.glazed
export const visibleDoors=()=>portals.filter(installed)

// Rebuild only when changing the model, never while stepping through the walk.
export function walkBounds(){
 const blocks=wallBlocks(visibleWalls(),level.glazed)
 const objects=level.furnished?fixtures:[
  ...openLeaves.filter((_,i)=>installed(portals[i])),
  ...deckPosts.map(x=>[x-6,-293,12,12])
 ]
 return [blocks,objects]
}
