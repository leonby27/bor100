import {transform,rectangles} from '../house108/placement.js'
import {fits} from '../house108/windows.js'
import {windowArt} from '../house108/planArt.js'
import {sameLayout,restored} from '../house108/defaults.js'
import {layout,solids,kids,dining,diningCabinet,deckStart} from './layout.js'

export function placements(area){
 const full=area===144,small=area===48,items=new Map(),windows=new Map()
 const add=(id,name,x,z,w,d,room)=>items.set(id,{id,name,cx:x+w/2,cz:z+d/2,boxes:[[x,z,w,d]],room})

 add('table','Стол со стульями',...dining(area).bounds,5)
 add('sofa','Диван',620,small?36:39,89,small?191:218,5)
 add('patio960','Кресла террасы',small?647:1037,-240,72,205,13)
 if(small){
  add('guest','Кровать с тумбами',978,83,202,246,8)
 }else{
  if(full){
   kids.forEach(({head:[x,z],work:[a,b,side],bed,desk,name},j)=>{
    add(bed,name+' · кровать с тумбой',x-202,z-183,202,183,j)
    add(desk,name+' · стол',a,side===1?b:b-96,130,96,j)
   })
  }else{
  add('guest','Детская кровать с тумбой',978,147,202,183,0)
  add('childDesk','Стол в детской',977,35,130,96,0)
  }
  add('office','Стол в кабинете',20,528,96,130,9)
  add('study','Диван в кабинете',211,511,89,166,9)
  add('master','Кровать с тумбами',52,168,266,202,8)
 }
 const specs={
  study:['Кабинет',9,20,300,1,80],
  child:['Детская',0,900,1180,2,80],
  sink:['Кухня',12,620,830,2,103]
 }
 if(full){
  specs.lounge=['Столовая',5,900,1180,2,80]
  kids.forEach(({room:[x,,w],window,name},j)=>{specs[window]=[name,j,x,x+w,3,80]})
 }
 const walls=layout(area)
 for(const [wall,{holes,x}] of walls.slice(0,2).entries())for(const [a,w,s,h,,,,id] of holes)if(id){
  const [name,room,origin,end,zone,sill]=specs[id.slice(4)]
  windows.set(id,{id,name,room,origin,zone,wall,sill,min:origin+5,max:end-5,length:end-origin,base:[a+x,w,s,h]})
 }
 const key='bor-wide-'+area+(full?'-08':'-07'),defaults={}
 const opening=(poses,id)=>poses[id]||windows.get(id).base
 const windowPoint=(o,[p,w])=>[p+w/2,o.wall?790:10]
 const blocked=[...solids(walls),[620,536,61,244],[681,719,149,61],[862,60,28,148],[841,268,49,54],...(small?[]:[[970,-176,70,70]]),
  ...full?[diningCabinet,[1120,640,60,140],[1008,721,112,59],...kids.map(k=>k.closet)]:[[1008,445,172,60]],[840,640,56,140],...(small?[]:[[20,380,182,60],[540,145,60,225],[510,20,90,120]])]
 for(const {holes,x,z,v,t} of walls)for(const [a,w,,,kind,q] of holes){
  if(kind==='patio'){
   blocked.push([x+a,z-110,w,t+205])
  }else if(kind==='gap'||kind==='door'){
   const over=kind==='gap'?30:w
   blocked.push(v?[x-(q===1?22:over),z+a,t+over+22,w]:[x+a,z-(q===1?22:over),w,t+over+22])
  }
 }
 const overlap=([x,z,w,d],[a,b,c,e])=>x<a+c&&a<x+w&&z<b+e&&b<z+d
 function conflict(poses){
  for(const [id,p] of Object.entries(poses)){
   const win=windows.get(id)
   if(win){
    if(!fits(win,p)||p[2]<win.sill)return 'Проверьте границы окна. Подоконник от '+win.sill+' см.'
    continue
   }
   if(!items.has(id)||!Array.isArray(p)||p.length!==3||!p.every(Number.isFinite)||![0,1,2,3].includes(p[2]))return 'Проверьте положение мебели'
   const o=items.get(id),[r]=rectangles(o,p),[x,z,w,d]=r
   const [a,b,c,e]=limits(o)
   if(x<a||z<b||x+w>c||z+d>e)return 'Оставьте предмет в пределах комнаты'
   if(blocked.some(box=>overlap(box,r)))return 'Здесь стена, дверь или встроенная мебель'
   for(const other of items.values())if(o!==other&&overlap(rectangles(other,poses[other.id])[0],r))return 'Предметы пересекаются'
  }
  return ''
 }
 function limits(o){
  if(full){
   if(o.room===5)return [620,20,1180,505]
   if(o.room===0||o.room===1){const [x,z,w,d]=kids[o.room].room;return [x,z,x+w,z+d]}
  }
  return ({0:[900,20,1180,505],5:[620,20,890,630],8:small?[900,20,1180,505]:[20,20,600,370],9:[20,380,300,780],13:[deckStart(area),-300,1160,0]})[o.room]
 }
 const serialize=poses=>JSON.stringify({plan:key,poses},null,2)
 function parse(src){
  const data=JSON.parse(src)
  if(data?.plan!==key||!data.poses||typeof data.poses!=='object'||Array.isArray(data.poses))throw Error('Выберите расстановку для дома '+area+' м²')
  // Older saves used an ordinary window here. Keep the remaining edits.
  if(!full)delete data.poses['win.lounge']
  delete data.poses[small?'win.child':'win.garden']
  const error=conflict(data.poses)
  if(error)throw Error(error)
  return data.poses
 }
 let applied={}
 try{applied=parse(localStorage.getItem(key))}catch{}
 function save(state){
  applied=state
  try{localStorage.setItem(key,serialize(state));return true}catch{return false}
 }
 function edit(state=applied){
  const transforms={}
  for(const [id,o] of items)if(state[id])transforms[id]=transform(o,state[id])
  return {poses:state,transforms}
 }
 function moved(state,id,x,z,r){
  const [a,b,c]=state[id]||[0,0,0],next={...state},p=[a+x,b-z,(c+4-r)%4]
  if(p.some(Boolean))next[id]=p
  else delete next[id]
  return next
 }
 function guides(id,poses){
  const o=items.get(id),[[x,z,w,d]]=rectangles(o,poses[id]),[a,b,c,e]=limits(o)
  return {out:'',gaps:[x-a,e-z-d,c-x-w,z-b]}
 }
 const fields={windows,opening,windowPoint}
 const onPlan={windows,opening,windowPoint:(o,[p,w])=>[p+w/2,o.wall?10:790],reverseDepth:true}
 return {edit,config:()=>({...fields,items,applied,save,moved,conflict,parse,serialize,defaults,guides,
  hasLeft:!small,hasRight:full,stage:area,area,depth:800,
  sameLayout:(a,b={})=>sameLayout(a,b),restored:(state,ids)=>restored(state,ids,defaults),
  windowArt:(...args)=>windowArt(...args,onPlan),
  zones:[[small?900:area*6.25,500,area*12.5+170,1440],[300,400,700,860],[900,400,700,860],[1490,400,660,860],[small?900:710,940,1000,425]],
  focus:(z,win)=>win?(z===1?'win.study':full?(z===3?'win.child':'win.lounge'):small?'win.sink':'win.child'):({1:'master',3:'guest',4:'patio960'})[z]||'sofa'
 })}
}
