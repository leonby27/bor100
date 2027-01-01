import {level,openRoom} from './readiness.js'
import {hasLeft,hasRight,mid,span,activeRoom,left,right} from './stage.js'
import {spaces} from './roomHover.js'
import {rooms} from './layout.js'
import {applied} from './placement.js'
import {planArt,windowArt} from './planArt.js'
import {ensureCatalogue} from './interior.js'
import {P,R,T} from '../drawing.js'
import {fmt} from '../geometry.js'

// The kitchen niche is part of the living room. The deck and porch are outside.
export const indoor=spaces.filter(r=>activeRoom(r.i)&&![1,12,13,14].includes(r.i))
export const total=indoor.reduce((sum,r)=>sum+r.area,0)
export const shownRooms=()=>level.divided?indoor:[openRoom]
export const corners=rooms.filter((_,i)=>activeRoom(i)&&![1,13,14].includes(i)).flatMap(([,x,y,w,h])=>[[x,y],[x+w,y],[x,y+h],[x+w,y+h]])
  .concat([[left,0],[right,0],[left,600],[right,600]])
export const planBox=dims=>dims?`${left-114} -435 ${span+195} 1295`:`${left-38} -355 ${span+76} 1190`
const shortNames=['У сада','','У дороги','Кладовая','Холл','Кухня-гостиная','Прихожая','Холл','Мастер-спальня','Кабинет','Ванная','Гардероб',null,null,null,'WC']
const centers=[[350,149],null,[166,544],[484,472],[511,345],[891,340],[808,472],[1331,343],[1644,336],[1330,159],[1363,461],[1662,465],null,null,null,[1242.5,464]]
if(!hasRight){
 centers[6]=[682,462];centers[10]=[828,453]
 shortNames[6]='Холл';shortNames[10]='Санузел'
}
function tag(r){
 if(r===openRoom)return '<g class="tag" pointer-events="none">'+R(mid-186,265,372,70,'#fffefa',9)+
   T(mid,295,r.name,25,'#263b34',600)+T(mid,324,fmt(r.area,2)+' м²',23,'#51665f',500)+'</g>'
 const [x,y]=centers[r.i],name=shortNames[r.i]
 const size=!hasRight&&[6,10].includes(r.i)?20:r.i===15?19:r.w<220?22:27,width=Math.min(r.w-12,Math.max(138,name.length*size*.61+20))
 return '<g class="tag" pointer-events="none">'+R(x-width/2,y-35,width,70,'#fffefa',9)+
   T(x,y-5,name,size,'#263b34',600)+T(x,y+24,fmt(r.area,2)+' м²',r.i===15?16:23,'#51665f',500)+'</g>'
}
function dimensions(){
 const line=d=>P(d,'#78847f',1.8)
 const width=span===600?'6 000':span===1200?'12 000':'18 000'
 let out=line(`M${left} -20V-390M${right} -20V-390M${left-10} -373H${right+10}M${left-20} 0h-52M${left-20} 600h-52M${left-55} -10V610`)+
   T(mid,-386,width,28)+`<g transform="translate(${left-69} 300)rotate(-90)">`+T(0,0,'6 000',28)+'</g>'
 for(const x of [0,1200])if(x>=left&&x<right){
  out+=line(`M${x} 620V691M${x+600} 620V691M${x-10} 678h620`)+T(x+300,665,'6 000',25)
 }
 return out
}
export function plan({names=true,dims=true,furn=true,sel=-1}={}){
 ensureCatalogue()
 const base=planArt({furn,poses:applied,editor:false})+(level.glazed?windowArt(applied,null,1):'')
 const outside=names?(!hasLeft?'':T(255,-108,'САД  /  ЗАПАД',23,'#657970'))+T(hasRight?1210:976,-51,'Терраса',26)+T(685,733,'↑  Вход',24)+T(859,732,'Терраса',22):''
 const annotations='<g class="annotations">'+outside+(dims?dimensions():'')+'</g>'
 return base+annotations+shownRooms().map(r=>
  '<g class="room'+(r.i===sel?' chosen':'')+'" data-room="'+r.i+'">'+
  '<path d="'+r.path+'" fill="transparent"/>'+(names?tag(r):'')+'</g>').join('')
}
