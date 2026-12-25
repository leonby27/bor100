import {rooms,fmt,walls,items} from '../geometry.js'
import {panels} from '../kit/layout.js'
const range=n=>Array.from({length:n},(_,i)=>i)
const path=(d,attrs='')=>'<path d="'+d+'" '+attrs+'/>'
const rect=(x,y,w,h,fill='none',r=0)=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+r+'" fill="'+fill+'"/>'
const line=(x,y,X,Y)=>path('M'+x+' '+y+' L'+X+' '+Y)
const text=(x,y,s)=>'<text x="'+x+'" y="'+y+'" text-anchor="middle" stroke="none">'+s+'</text>'
export function elevation(){
 const edges=[
 'M253 424L466 287L1321 222L1453 403L1436 405V649L1143 674L698 664L265 652V424Z',
 'M259 424L1099 398L1321 222M1099 398L1097 661M1122 675L1128 390L1319 240L1438 403',
 'M264 421L1099 395L1126 392M253 418L1094 388L1321 222',
 'M359 457L458 454V591L359 592ZM567 450L698 445V586L567 588Z',
 'M785 442L1086 432V654L786 651ZM888 439V652M989 436V653',
 'M1220 432L1396 449V653L1220 658ZM1284 438V656M1340 444V655',
 'M613 651L1087 654L1044 694L494 684V671L613 651M494 671L1045 680L1087 654M1045 680V694L1087 665V654'
 ]
 const roof=range(26).map(i=>line(264+i*32.1,417-i*1.14,472+i*32.5,289-i*2.5)).join('')
 const front=range(103).map(i=>line(264+8.08*i,423-i*.25,264+8.08*i,651+i*.05)).join('')
 const side=range(45).map(i=>line(1129+6.85*i,i<28?391-i*5.25:242+(i-28)*9.4,1129+6.85*i,673-i*.53)).join('')
 const guides='M181 654H1495 M230 281L1418 214 M1321 173V261 M266 417V755M1125 396V760M1437 404V736'
 return '<defs><mask id="siding">'+rect(0,0,1672,936,'white')+edges.slice(3).map(d=>path(d,'fill="black" stroke="black" stroke-width="8"')).join('')+'</mask></defs><g stroke="#262924" fill="none" stroke-width="3">'+
 edges.map(d=>path(d)).join('')+'<g stroke-width="1.25">'+roof+'</g><g stroke-width=".79" opacity=".58" mask="url(#siding)">'+front+side+'</g>'+
 path(guides,'stroke-dasharray="6 6" stroke-width="1" opacity=".6"')+'<g stroke="#c1431f" stroke-width="2">'+path('M252 724L1132 739L1451 709 M258 732l16 -16M1116 748l18 -18M1428 719l17 -19')+'</g></g><g font-size="29" fill="#a83415">'+text(690,716,'12,5 м')+text(1280,708,'8 м')+'</g>'
}
const timber='#21241f'
function wall([axis,start,at,end,thick,holes]){
 const X=axis==='x'
 const piece=(u,v,w,h,c)=>X?rect(u,v,w,h,c):rect(v,u,h,w,c)
 let pos=start,s=''
 for(const [x,w,sill,H,swing] of holes){
  s+=piece(pos,at,x-pos,thick,timber)
  if(!swing||swing==='patio'){
   s+=piece(x,at+thick/2-5,w,10,'#fff')+piece(x+w/2-1,at+thick/2-5,2,10,timber)
  }else{
   const up=swing.endsWith('u'),right=swing.startsWith('r'),origin=right?x+w:x,dir=up?-1:1,flip=right?-1:1
   const y=at+(up?0:thick)
   s+=path('M'+origin+' '+y+'v'+(dir*w)+'a'+w+' '+w+' 0 0 '+(dir*flip>0?1:0)+' '+(flip*w)+' '+(-dir*w),'stroke="#898a80"')
  }
  pos=x+w
 }
 return s+piece(pos,at,end-pos,thick,timber)
}
function furniture([kind,x,y,w,d]){
 const color=['plant','chair','night','coffee'].includes(kind)?'#ded9c8':'#f8f6f0'
 let a=rect(x,y,w,d,color,kind==='plant'?55:kind==='chair'?12:4)
 if(kind==='bed'||kind==='child'){
  const single=kind==='child'
  a+=rect(x+(single?w-47:8),y+9,38,single?70:65,'white',8)
  if(!single)a+=rect(x+8,y+86,38,64,'white',7)
  a+=rect(x+(single?0:53),y,w-53,d,'#e6e3db',6)
 }
 if(kind==='shower')a+=line(x,y,x+w,y+d)+line(x+w,y,x,y+d)
 if(kind==='sofa')a+=rect(x+14,y+16,w-18,d-32,'#e0dbcc',9)+line(x+14,y+d/2,x+w,y+d/2)
 if(kind==='kitchen'||kind==='cab')a+=line(x,y,x+w,y+d)
 return a
}
export function floor(){
 const svg=document.querySelector('.drawing svg'),list=document.querySelector('.rooms')
 const count=n=>String(n+1).padStart(2,'0')
 svg.innerHTML='<g stroke="#a3a293" fill="none" stroke-width="1.5" pointer-events="none">'+items.map(furniture).join('')+walls.map(wall).join('')+path('M0 -12V-65M1250 -12V-65M-10 -43H1260M1270 0H1314M1270 800H1314M1290 -12V812')+'</g><g font-size="25" fill="#5b594f">'+text(625,-55,'12,5 м')+'<g transform="translate(1323 400) rotate(-90)">'+text(0,-1,'8 м')+'</g></g>'+
 rooms.map(({p,i,name,x,y})=>'<g role="button" class="room" tabindex="0" aria-label="'+name+'"><polygon points="'+p.join(' ')+'"/><circle cx="'+x+'" cy="'+y+'" r="36"/>'+text(x,y+9,count(i))+'</g>').join('')
 list.innerHTML=rooms.map(({i,name,area})=>'<button><span>'+count(i)+'</span>'+name+'<span>'+fmt(area)+' м²</span></button>').join('')+'<p aria-live="polite"></p>'
 const details=['Два панорамных окна выходят на юг и запад. Из гостиной можно выйти на террасу.','В спальне есть место для кровати шириной 160 см, тумб и шкафа.','Стол стоит у западного окна. Кровать и хранение размещены вдоль стен.','Рядом с тамбуром. Есть место для стола и дивана, чтобы оставить гостей на ночь.','Метровая душевая, умывальник и туалет. Стиральная машина вынесена за стену.','Две двери между домом и улицей. У входа есть шкаф и скамья.','У кухни и санузла. Здесь поместятся водонагреватель и стиральная машина.','Проход шириной 1,15 м связывает все комнаты. В торце можно поставить шкаф.']
 const gs=svg.querySelectorAll('.room'),bs=list.querySelectorAll('button')
 const set=i=>{
  gs.forEach((v,j)=>{v.setAttribute('aria-pressed',j===i);bs[j].setAttribute('aria-pressed',j===i)})
  list.querySelector('p').textContent=details[i]
 }
 gs.forEach((v,j)=>{
  v.onclick=bs[j].onclick=()=>set(j)
  v.onkeydown=e=>{if([' ','Enter'].includes(e.key)){e.preventDefault();set(j)}}
 })
 set(0)
}
export function wallMap(){
 const parts=panels.filter(p=>p.side===0)
 return '<svg class="wallMap" viewBox="-80 -320 12660 3440" role="img" aria-label="Восточная стена с выделенной панелью В01"><g stroke="#f7f5ef" stroke-width="42">'+parts.map(({id,x,w,y,h})=>rect(x,2800-y-h,w,h,id==='В01'?'#d34821':'#d4d0c6')+'<g font-size="240" fill="'+(id==='В01'?'#fff':'#21241f')+'">'+text(x+w/2,2800-y-h/2+88,id)+'</g>').join('')+'</g></svg>'
}
