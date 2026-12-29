import {hasLeft,activeRoom} from './stage.js'
import {walls,rooms} from './layout.js'

// Position along the wall, clear opening width, sill and height, in cm.
// Keep each window in its own room. The terrace doors are walkable openings.
export const windows=new Map()
for(const [id,name,wall,slot,room,min,max] of [
 ['garden','Комната у сада',0,0,0,24,356],
 ['study','Рабочее место · сад',0,1,1,364,596],
 ['lounge','Гостиная · сад',0,3,5,852,1176],
 ['road','Спальня у дороги',1,0,2,24,356],
 ['sink','Кухня',1,2,12,954,1176],
 ['office','Кабинет',0,4,9,1204,1481],
 ['suite','Мастер-спальня · лес',3,0,8,24,396]
]){
 if(!activeRoom(room))continue
 const index=hasLeft||wall>=2?slot:slot-(wall===0?2:1)
 const key='win.'+id
 const vertical=wall>=2,origin=rooms[room][vertical?2:1],length=rooms[room][vertical?4:3]
 windows.set(key,{id:key,name,wall,slot:index,room,min,max,vertical,origin,length,base:walls[wall][5][index]})
}
export function fits(o,v){
 if(!Array.isArray(v)||v.length!==4||!v.every(Number.isFinite))return false
 const [p,w,s,h]=v
 return p>=o.min&&p+w<=o.max&&w>=30&&h>=30&&s>=0&&s+h<=265
}
export const opening=(poses,id)=>poses[id]||windows.get(id).base
export function changedWindow(poses,o,value){
 const next={...poses}
 if(value.every((n,i)=>n===o.base[i]))delete next[o.id]
 else next[o.id]=value
 return next
}
export function slide(o,v,delta,handle){
 const [p,w,s,h]=v,clamp=(n,lo,hi)=>Math.max(lo,Math.min(hi,n))
 if(handle==='start'){
  const left=clamp(p+delta,o.min,p+w-30)
  return [left,p+w-left,s,h]
 }
 if(handle==='end')return [p,clamp(w+delta,30,o.max-p),s,h]
 return [clamp(p+delta,o.min,o.max-w),w,s,h]
}
export function wallAt(poses,index){
 const wall=walls[index],opens=wall[5].slice()
 for(const o of windows.values())if(o.wall===index&&poses[o.id])opens[o.slot]=poses[o.id]
 return [...wall.slice(0,5),opens]
}
export function windowPoint(o,v){
 const [,x,z]=walls[o.wall],c=v[0]+v[1]/2
 return o.vertical?[x+10,c]:[c,z+10]
}
