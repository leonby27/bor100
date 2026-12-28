import {spaces} from './roomHover.js'
import {rooms} from './layout.js'
import {applied} from './placement.js'
import {planArt,windowArt} from './planArt.js'
import {ensureCatalogue} from './interior.js'
import {P,R,T} from '../drawing.js'
import {fmt} from '../geometry.js'

// The kitchen niche is part of the living room. The deck and porch are outside.
export const indoor=spaces.slice(0,12).filter(r=>r.i!==1)
export const total=indoor.reduce((sum,r)=>sum+r.area,0)
export const corners=rooms.slice(0,13).flatMap(([,x,y,w,h])=>[[x,y],[x+w,y],[x,y+h],[x+w,y+h]])
  .concat([[0,0],[1800,0],[0,600],[1800,600]])
export const planBox=dims=>dims?'-118 -370 2036 1280':'-38 -308 1876 1115'
const shortNames=['У сада','','У дороги','Санузел','Холл','Кухня-гостиная','Прихожая','Холл','Мастер-спальня','Гардероб','Кабинет','Санузел']
const centers=[[171,76],null,[150,536],[476,443],[498,250],[901,343],[801,483],[1320,262],[1615,300],[1338,140],[1306,403],[1563,498]]
function tag(r){
 const [x,y]=centers[r.i],name=shortNames[r.i]
 const size=r.i===3?21:r.w<220?24:27,width=Math.min(r.w-12,Math.max(138,name.length*size*.61+20))
 return '<g class="tag" pointer-events="none">'+R(x-width/2,y-35,width,70,'#fffefa',9)+
   T(x,y-5,name,size,'#263b34',600)+T(x,y+24,fmt(r.area,2)+' м²',23,'#51665f',500)+'</g>'
}
function dimensions(){
 const line=d=>P(d,'#78847f',1.8)
 return line('M0 -20V-328M1800 -20V-328M-10 -309H1810M-20 0H-72M-20 600H-72M-55 -10V610')+
   T(900,-322,'18 000',28)+
   '<g transform="translate(-69 300)rotate(-90)">'+T(0,0,'6 000',28)+'</g>'+
   line('M0 620V691M600 620V691M1200 620V691M1800 620V691M-10 678H610M1190 678H1810')+
   T(300,665,'6 000',25)+T(1500,665,'6 000',25)
}
export function plan({names=true,dims=true,furn=true,sel=-1}={}){
 ensureCatalogue()
 const base=planArt({furn,poses:applied,editor:false})+windowArt(applied,null,1)
 const outside=names?T(255,-108,'САД  /  ЗАПАД',23,'#657970')+T(1210,-51,'Терраса',26)+T(910,731,'↑  Вход',24):''
 return base+outside+(dims?dimensions():'')+indoor.map(r=>
  '<g class="room'+(r.i===sel?' chosen':'')+'" data-room="'+r.i+'">'+
  '<path d="'+r.path+'" fill="transparent"/>'+(names?tag(r):'')+'</g>').join('')
}
