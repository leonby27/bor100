import {defaults,sameLayout} from './defaults.js'
import {windows,fits} from './windows.js'
import {rooms,solids,walls,fixtures} from './layout.js'

// Reference rectangles are collected before the 3D meshes are merged. Each
// pose is a translation in cm plus clockwise quarter turns about a fixed pivot.
export const items=new Map(),fixed=[]
const legacyKey='bor108.01v.layout.1',key='bor108.01v.layout.2'
export const identity=[0,0,0]
export function serialize(poses,custom=false){return JSON.stringify({plan:'108-01V',version:2,poses,...(custom?{custom:true}:{})},null,2)}
export function parse(text){return readPoses(JSON.parse(text))}
function readPoses(data){
 if(data?.plan!=='108-01V'||![1,2].includes(data.version)||!data.poses||typeof data.poses!=='object'||Array.isArray(data.poses))throw Error('Нужен файл расстановки «Бор 108 · 01В».')
 // Only the suite and deck still share origins with the first revision.
 const poses=data.version===1?{...defaults}:{}
 for(const [id,p] of Object.entries(data.poses)){
  if(data.version===1&&!/^(win\.(office|suite|bath)|desk|seat|shelves|master[AB]?|coffee|patio\d+|pot\d+)$/.test(id))continue
  if(windows.has(id)){
   if(!fits(windows.get(id),p))throw Error('Проверьте размеры окна.')
   poses[id]=p;continue
  }
  if(!items.has(id)||!Array.isArray(p)||p.length!==3||!p.every(Number.isFinite)||p.some(n=>Math.abs(n)>2000)||![0,1,2,3].includes(p[2]))throw Error('Повреждены координаты мебели.')
  poses[id]=p
 }
 return poses
}
export let applied={}
let initialized=false
export function save(poses){
 applied=poses
 if(typeof window==='undefined')return false
 try{
  if(sameLayout(poses)&&!localStorage.getItem(legacyKey))localStorage.removeItem(key)
  else localStorage.setItem(key,serialize(poses,true))
  return true
 }catch{return false}
}
export const turn=([x,z],r)=>[[x,z],[-z,x],[-x,-z],[z,-x]][r]
export function transform(o,pose=identity){
 const [x,z,r]=pose,[a,b]=turn([o.cx,o.cz],r)
 return [o.cx+x-a,o.cz+z-b,r]
}
export function rectangles(o,pose){
 const [dx,dz,r]=transform(o,pose)
 return o.boxes.map(([x,z,w,d])=>{
  const [u,v]=turn([x,z],r),[a,b]=turn([w,d],r)
  return [dx+u+Math.min(0,a),dz+v+Math.min(0,b),Math.abs(a),Math.abs(b)]
 })
}
export function moved(poses,id,dx,dz,rot,linked){
 const o=items.get(id),[x,z]=poses[id]||identity,copy={...poses}
 const cx=o.cx+x,cz=o.cz+z
 for(const q of items.values()){
  if(q!==o&&!(linked&&q.parent===id))continue
  const [a,b,r]=poses[q.id]||identity
  const [u,v]=turn([q.cx+a-cx,q.cz+b-cz],rot)
  const p=[cx+dx+u-q.cx,cz+dz+v-q.cz,(r+rot)%4]
  if(p.some(Boolean))copy[q.id]=p
  else delete copy[q.id]
 }
 return copy
}
// Read only after furniture and its fixed obstacles have been registered.
export function loadLayout(){
 try{
  const data=JSON.parse(localStorage.getItem(key)??localStorage.getItem(legacyKey))
  if(data){
   const saved=readPoses(data)
   // An empty legacy save meant “original”. A deliberate import of that
   // layout after the default changed is a personal choice.
   if((Object.keys(saved).length||data.custom===true)&&!conflict(saved)&&!routes(saved).error)return saved
  }
 }catch{}
 return defaults
}
export function catalogue(){
 let owner
 items.clear();fixed.length=0
 function piece(id,name,parent,cx,cz){
  owner=id?(items.get(id)||{id,name,parent,cx,cz,boxes:[]}):null
  if(owner)items.set(id,owner)
 }
 function block(x,z,w,d){
  if(owner){
   owner.cx??=x+w/2;owner.cz??=z+d/2
   owner.boxes.push([x,z,w,d])
  }else fixed.push([x,z,w,d])
 }
 function finish(){
  if(!initialized&&typeof window!=='undefined'){
   initialized=true
   applied=loadLayout()
  }
  fixtures.splice(0,fixtures.length,...obstacles(applied))
 }
 return {piece,block,finish,owner:()=>owner}
}
export function obstacles(poses){return fixed.concat(...Array.from(items.values(),o=>rectangles(o,poses[o.id])))}
const doors=walls.flatMap(([axis,x,z,len,t,opens])=>opens.flatMap(([p,w,s,h,k])=>{
 if(!k)return []
 return [axis==='z'?[x-35,p,t+70,w]:[p,z-35,w,t+70]]
}))
const overlaps=([x,z,w,d],[u,v,a,b])=>x<u+a&&x+w>u&&z<v+b&&z+d>v
function intersection([x,z,w,d],[u,v,a,b]){
 return Math.max(0,Math.min(x+w,u+a)-Math.max(x,u))*Math.max(0,Math.min(z+d,v+b)-Math.max(z,v))
}
export function conflict(poses){
 for(const o of windows.values())if(poses[o.id]&&!fits(o,poses[o.id]))return 'Проверьте размеры проёма'
 const list=[]
 for(const o of items.values()){
  const id=o.id,pose=poses[id]||identity
  if(id==='tv'&&(pose[0]||pose[2]))return 'ТВ перемещается вдоль стены'
  for(const b of rectangles(o,pose)){
   const [x,z,w,d]=b
   const onDeck=x>=635&&x+w<=1755&&z>=-240&&z+d<=0
   if(o.cz<0?!onDeck:x<20||x+w>1780||z<20||z+d>580)return 'За границей помещения'
   if(solids.some(a=>overlaps(a,b)))return 'Здесь стена'
   if(fixed.some(a=>overlaps(a,b)))return 'Здесь стационарное оборудование'
   if(doors.some(a=>overlaps(a,b)&&!o.boxes.some(orig=>intersection(a,orig)>=intersection(a,b))))return 'Оставьте проход у двери'
   for(const [q,a] of list)if(q!==o&&overlaps(a,b))return 'Предметы пересекаются'
   list.push([o,b])
  }
 }
 return ''
}
// Flood-fill from the front door using the same body radius as the walk.
// Choose the nearest reachable place in each room if furniture covers a stop.
export function routes(poses){
 const barriers=[...solids,...obstacles(poses)]
 const W=361,H=197,map=new Uint8Array(W*H),idx=(i,j)=>i+j*W
 for(const [x,z,w,d] of barriers){
  for(let i=Math.max(0,Math.floor((x-17)/5));i<=Math.min(W-1,(x+w+17)/5);i++)
  for(let j=Math.max(0,Math.floor((z+223)/5));j<=Math.min(H-1,(z+d+257)/5);j++){
   const X=i*5,Z=j*5-240
   if(Math.max(0,x-X,X-x-w)**2+Math.max(0,z-Z,Z-z-d)**2<289)map[idx(i,j)]=1
  }
 }
 const stops=[]
 function flood(deck){
  const first=deck?idx(140,47):idx(176,177),queue=[first]
  if(map[first])return false
  map[first]=2
  for(let n=0;n<queue.length;n++){
   const k=queue[n],i=k%W,j=Math.floor(k/W)
   for(const t of [k+1,k-1,k+W,k-W]){
    const a=t%W,b=Math.floor(t/W)
    if(map[t]||Math.abs(i-a)>1||a<4||a>356||b>=H||b<0)continue
    if(deck?(b>47||a<127||a>351):(b<49||(b>168&&(a<152||a>201))))continue
    map[t]=2;queue.push(t)
   }
  }
  return true
 }
 flood(false)
 if(map[idx(140,49)]!==2||map[idx(303,49)]!==2)return {error:'Нужен проход к обоим выходам на террасу'}
 for(const [i,[name,,,,,X,Z]] of rooms.entries()){
  if(i===13&&(!flood(true)||map[idx(303,47)]!==2||map[idx(140,47)]!==2))return {error:'Оставьте выход на террасу'}
  let best=Infinity,point
  if(i===14){stops.push([X,Z]);continue}
  const target=i===12?5:i
  const [,a,b,u,v]=rooms[target]
  for(let j=Math.ceil(b/5)*5;j<=b+v;j+=5)for(let k=Math.ceil(a/5)*5;k<=a+u;k+=5){
   const dist=(X-k)**2+(Z-j)**2
   if(dist<best&&map[idx(k/5,(j+240)/5)]===2){best=dist;point=[k,j]}
  }
  if(!point)return {error:'Нет прохода в помещение «'+name+'»'}
  const blocked=barriers.some(([x,z,w,d])=>Math.max(0,x-X,X-x-w)**2+Math.max(0,z-Z,Z-z-d)**2<289)
  stops.push(!blocked&&best<=13?[X,Z]:point)
 }
 return {stops}
}
