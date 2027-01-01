// Supply the wide series to the same project views and controls.
import * as T from 'three'
import {flame} from '../house108/flame.js'
import {level} from '../house108/readiness.js'
import {assets} from '../sceneAssets.js'
import {R} from '../drawing.js'
import {plan as draw} from './plan.js'
import {layout,solids,hallCenter,entryCenter,terraceAxis,deckStart,bedroomAxis} from './layout.js'
import {makeHouse} from './house.js'
import {indirect,prepare,reflections} from './lighting.js'
import {placements} from './editing.js'
import {spots} from '../walkPlan.js'
export const area=+new URLSearchParams(location.search).get('stage'),stage=String(area)
const small=area===48,full=area===144,i=area/48-1,L=small?600:0
export const span=area*12.5,mid=L+span/2,floorBox=[full?-665:-65,-360,span+130,1400].join(' ')
const furniture=placements(area)
export const plan=options=>draw(i,level,{...options,...furniture.edit()}).content
export const planBox=dims=>dims===false?[L-24,-217,span+48,1375].join(' '):[L-24,-283,span+100,1510].join(' ')
// The drawing faces the street at the top. On the site, north is +X
// and the street is east. These two views differ by a half turn.
export const shownRooms=()=>draw(i,level).rooms.map(r=>({...r,boxes:r.boxes.map(([x,z,w,d])=>[x,800-z-d,w,d])}))
export const walls=()=>layout(area,level.divided,furniture.edit().poses)
export const corners=()=>solids(walls()).flatMap(([x,y,w,d])=>[[x,800-y],[x+w,800-y],[x,800-y-d],[x+w,800-y-d]])
export const aliases={...full?{dining:83}:{},bedroomDoor:82,master:8,shower:10,hall:4,child:0,child2:1,pantry:3,corridor:7,gardenroom:0,toilet:2,front:14,car:80,beds:81}
const positions={
 'Спальня':small?[9.54,3.8,11.27,1.67,.31]:[4.18,2.88,1.8,1.84,.23],
 'Кухня-гостиная':full?[7.01,4.84,7.89,1.52,.23]:small?[8.06,5.25,7.53,1.54,.26]:[6.91,5.09,7.74,1.61,.26],
 'Прихожая':[9.56,7.44,9.42,5.63,.18],
 'Кладовая':full?[13.12,6.67,12.85,7.59,.32]:[10.44,6.42,11.55,5.92,.28],'Санузел с душем':[10.45,6.57,11.63,5.64,.36],
 'Детская 1':[12.92,2.14,16.81,1.32,.24],'Детская 2':[14.87,4.22,16.69,6.22,.31],'Детский холл':[13.23,5.93,12.61,3.22,.14],
 'Детская':[9.57,3.85,10.76,1.65,.3],
 'Кабинет':[1.68,4.89,1.22,6.68,.27],'Холл':[5.69,hallCenter/100,3.77,hallCenter/100],
 'Ванная':[3.69,5.52,4.23,7.48,.41],'Туалет':[5.58,5.66,5.57,7.65,.5],
 'Свободная планировка':[10.6,6.68,small?7:2,1.5]
}
export function tour(){
 const spaces=draw(i,level).rooms,points=[]
 function stop(key,[x,z,X,Z,down=.16]){
  points[key]=[1200-100*x,100*z,Math.atan2(x-X,z-Z)*180/Math.PI,.16-down]
 }
 for(const r of spaces)stop(r.i,positions[r.name])
 if(full)stop(83,[9.58,4.12,10.48,1.66,.25])
 stop(12,[7.91,5.42,6.92,7.16,.28])
 stop(13,[8.14,-1.74,5.25,-8.6,.12])
 stop(spots.lawn,[8.94,-2.5,5.2,-9.21,.17])
 stop(14,[entryCenter/100,10.54,entryCenter/100,7.12,.08])
 stop(18,[8.79,-4.78,small?9:6,1,-.11])
 stop(82,[bedroomAxis(area)/100,.91,bedroomAxis(area)/100,-3.3,.16])
 stop(22,[terraceAxis/100,.91,terraceAxis/100,-3.3,.17])
 stop(spots.porch,[7.65,12.58,9.55,7.03,-.08])
 stop(80,[2.66,14.87,-2.41,11.34,.04])
 stop(81,[19.63,8.66,22.65,4.91,.08])
 const at=(x,z)=>spaces.find(r=>r.boxes.some(([a,b,w,h])=>x>=a&&x<a+w&&z>=b&&z<b+h))?.i??-1
 const title=id=>spaces.find(r=>r.i===id)?.name
 const mapped=spaces.map(r=>({...r,boxes:r.boxes.map(([x,z,w,d])=>[1200-x-w,z,w,d])}))
 return {points,spaces:mapped,at:(x,z)=>at(1200-x,z),title}
}
export function map(){
 return '<g transform="translate(1200 0) scale(-1 1)">'+R(845,800,208,156,'#e1d3c1')+R(deckStart(area),-300,1160-deckStart(area),300,'#e1d3c1')+
 draw(i,level).rooms.map(r=>r.boxes.map(([x,z,w,d])=>'<polygon data-space="'+r.i+'" data-visit="'+r.i+'" points="'+[[x,z],[x+w,z],[x+w,z+d],[x,z+d]].join(' ')+'"/>').join('')).join('')+
 solids(walls()).map(r=>R(...r,'#465753')).join('')+
 (level.glazed?walls().slice(0,4).flatMap(({x,z,holes,v})=>holes.filter(h=>h[2]>0).map(([a,w,,,kind])=>R(...(v?[x,z+a,20,w]:[x+a,z,w,20]),'#77c3c6'))).join(''):'')+'</g>'
}
let data
export async function load(){
 const [inside,outside,light]=await Promise.all([import('../lighting/materials.js'),import('../garden/surfaces.js'),level.furnished?indirect(area):null])
 assets.textures={...outside.default,...inside.default}
 if(light)data=light
}
export function model(load){
 const group=new T.Group()
 group.position.set(3,0,-3)
 group.scale.x=-1
 const h=makeHouse(group,load,area,level,false,furniture.edit())
 if(level.furnished){
  const fire=flame()
  fire.rotation.y=-Math.PI/2
  fire.position.set(8.399,.659,2.95)
  fire.scale.set(1.19,1.42,1)
  group.add(fire)
 }
 const tint=prepare(h,area,level.furnished&&!Object.keys(furniture.edit().poses).length?data:null)
 const boxes=h.coll.map(([x,z,w,d])=>[(12-x-w)*100,z*100,w*100,d*100])
 const bounds=[boxes.slice(0,h.wallCount),boxes.slice(h.wallCount)]
 let last
 function doors(x,z,now=performance.now()){
  const dt=last===undefined?1:Math.min(.1,(now-last)/1000)
  last=now
  return h.update(12-x/100,z/100,dt)
 }
 function light(p,open=false){h.sunset(p.lamp);tint(p,open)}
 return {group,doors,bounds,light,roof:h.upper,deck:h.terrace}
}
export const porchLights=[-75,75].map(offset=>[(300-entryCenter-offset)/100,1.75,5.25,3.8,3.5])
export const mirrors=scene=>reflections(scene,area)
export function overview(state){
 const group=new T.Group()
 const substitute={...level,furnished:level.furnished&&state.furn}
 const h=makeHouse(group,()=>new T.Texture(),area,substitute,state.cut&&!state.roof,furniture.edit())
 h.upper.visible=state.roof
 h.update(-100,-100,1,!state.roof)
 for(const m of Object.values(h.mat)){
  if(m.map&&!m.map.image){m.map=null;m.color.set(0xffffff)}
  m.normalMap=null
 }
 group.position.set(-9,0,4)
 group.scale.z=-1
 group.traverse(o=>{if(o.isPointLight||o.isInstancedMesh)o.visible=false})
 return group
}

export function editing(){
 const t=tour(),config=furniture.config()
 function routes(state){
  const error=config.conflict(state)
  if(error)return {error}
  if(!Object.keys(state).length)return {}
  // Flood the floor from the entrance with the same 17 cm clearance as the walk.
  const scene=new T.Scene()
  const {coll}=makeHouse(scene,()=>new T.Texture(),area,level,false,furniture.edit(state))
  scene.traverse(o=>{o.geometry?.dispose();o.material?.dispose()})
  const seen=new Set(),queue=[[190,165]],key=(u,v)=>u+v*400
  while(queue.length){
   const [u,v]=queue.pop()
   if(u<L/5-10||u>(L+span)/5+10||v< -66||v>196||seen.has(key(u,v)))continue
   const x=u/20,z=v/20
   if(coll.some(([a,b,w,d])=>Math.hypot(Math.max(0,a-x,x-a-w),Math.max(0,b-z,z-b-d))<.17))continue
   seen.add(key(u,v))
   queue.push([u+1,v],[u-1,v],[u,v+1],[u,v-1])
  }
  for(const id of [...t.spaces.map(r=>r.i),12,13,22,82,...full?[83]:[]]){
   const [x,z]=t.points[id]
   if(!seen.has(key(Math.round((1200-x)/5),Math.round(z/5))))return {error:'Освободите проход или точку обзора · '+(t.title(id)??(id===83?'Столовая':id===12?'Кухня':'Выход на террасу'))}
  }
  return {}
 }
 return {...config,spaces:t.spaces,span,mid,roomAt:(x,z)=>t.at(1200-x,z),routes,
  planArt:()=>draw(i,level,{editor:true,names:false,dims:false}).content}
}
