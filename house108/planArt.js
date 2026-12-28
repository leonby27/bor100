import {windows,opening,windowPoint} from './windows.js'
import {items,fixed,rectangles,transform} from './placement.js'
import {walls,solids,tiledRooms} from './layout.js'
const ink='#29423d',mint='#acc6b7',paper='#fffdf6',wood='#dfbd91',line='#536960'
const rect=(x,z,w,d,c,r=0,s='none',t=1.6)=>`<rect x="${x}" y="${z}" width="${w}" height="${d}" rx="${r}" fill="${c}" stroke="${s}" stroke-width="${t}"/>`
const dot=(x,z,r,c,s='none')=>`<circle cx="${x}" cy="${z}" r="${r}" fill="${c}" stroke="${s}" stroke-width="1.5"/>`
const path=(d,c=line,t=1.5)=>`<path d="${d}" fill="none" stroke="${c}" stroke-width="${t}"/>`
const label=(x,y,text,size=18,c=line)=>`<text x="${x}" y="${y}" text-anchor="middle" fill="${c}" font-size="${size}" font-weight="570" letter-spacing="1">${text}</text>`
function drawing({id,boxes}){
 const [x,Z,w,d]=boxes[0],z=id==='sofa'?boxes[1][1]:Z,cx=x+w/2,cz=z+d/2
 const b=(a,u,v,h,c,r=4)=>rect(x+a,z+u,v,h,c,r,line)
 const pillow=(a,u,v,h)=>b(a,u,v,h,paper,6)
 const home=b(0,0,w,d,wood)
 if(['guest','master','child'].includes(id)){
  const s=id==='master',n=id==='child'?1:2
  return b(0,0,w,d,paper,6)+b(s?0:61,0,139,d,id==='master'?'#bdd0c5':'#d7e2d5',5)+b(s?23:141,0,36,d,mint,3)+
   Array.from({length:n},(_,i)=>pillow(s?151:8,8+i*d/n,41,d/n-16)).join('')
 }
 if(id==='sofa')return b(0,58,197,72,mint,9)+b(125,0,72,78,mint,9)+[4,66,128].map(u=>b(u,61,60,50,'#c7dccf',6)).join('')+b(128,5,50,54,'#c7dccf',6)+b(5,113,187,13,mint,6)+b(180,4,13,105,mint,6)+b(143,80,24,24,paper,5)
 if(id==='table')return b(0,0,w,d,'#e6c399',12)+[x+30,x+90].map(u=>[z+18,z+57].map(v=>dot(u,v,12,paper,line)).join('')).join('')+dot(cx,cz,9,ink)
 if(id.startsWith('chair')||id==='seat'||id==='smallSeat')return b(0,0,w,d,mint,8)+b(0,z<90||id==='seat'?-2:d-4,w,6,wood)
 if(id==='desk')return home+b(58,42,64,5,ink)+b(71,12,38,12,paper)+dot(x+157,z+40,10,paper,line)+b(6,19,23,29,mint)
 if(id==='study')return home+b(39,12,62,6,ink)+b(50,32,40,11,paper)+dot(x+120,z+36,7,mint,line)+b(6,19,23,29,mint)
 if(id==='coffee')return dot(cx,cz,31,wood,line)+dot(cx,cz,10,line)
 if(id.startsWith('patio'))return home+b(6,6,68,68,mint,10)+b(4,4,72,16,'#cee1d6',7)
 if(id.startsWith('pot')||id==='fig')return dot(cx,cz,w*.52,ink)+Array.from({length:7},(_,i)=>dot(cx+Math.cos(i)*w*.28,cz+Math.sin(i)*w*.28,w*.21,i%2?mint:'#749979')).join('')
 if(id==='bench')return home+b(4,4,w-8,d-8,mint,6)
 if(id==='tv')return home+b(6,5,6,d-10,ink)
 if(id.endsWith('A')||id.endsWith('B'))return home+dot(cx,cz,11,paper,line)
 return b(0,0,w,d,wood)+path(`M${x+4} ${z+4}l${w-8} ${d-8}m0 ${8-d}l${8-w} ${d-8}`)
}
export function planArt({furn=true,poses,editor=true}={}){
 let floor=`<defs><pattern id="fp-grid" width="50" height="50" patternUnits="userSpaceOnUse"><path d="M50 0H0V50" fill="none" stroke="#667366" stroke-opacity=".14" stroke-width="1.5"/></pattern>
 <pattern id="fp-deck" width="15" height="15" patternUnits="userSpaceOnUse"><rect width="15" height="15" fill="#ecdfca"/><path d="M0 0V15" stroke="#d3ba96" stroke-width="1.6"/></pattern></defs>`
 floor+=rect(635,-240,1120,240,'url(#fp-deck)')+rect(760,600,245,140,'url(#fp-deck)')+rect(0,0,1800,600,'#fffcf4')
 for(const [x,z,w,d] of tiledRooms)floor+=rect(x,z,w,d,'#e1e9e9')
 floor+=rect(0,0,1800,600,'url(#fp-grid)')
 for(const [axis,x,z,len,t,opens] of walls){
  const v=axis==='z',base=v?z:x
  const part=(p,w,c)=>v?rect(x,p,t,w,c):rect(p,z,w,t,c)
  let a=base
  for(const [p,w,s,h,k] of [...opens,[base+len,0]]){
   if(p>a)floor+=part(a,p-a,ink)
   if(w&&!k)floor+=part(p,w,ink)
   if(k==='terrace'){
    const l=w-10
    floor+='<g data-plan-label="Стеклянная дверь · '+String(w).replace(".",",")+' × '+h+' см">'+
     rect(p+3,-l,5,l,'#bde3e5',0,'#246f77',1.8)+path(`M${p+5} ${-l}a${l} ${l} 0 0 1 ${l} ${l}`,'#678781')+'</g>'
   }
   a=p+w
  }
 }
 if(!editor){
  floor+=path('M360 255H275M275 255A85 85 0 0 0 360 340','#81968e',1.8)
  for(const [x,z,width,dir] of [[377,180,85,1],[425,345,85,1],[815,425,110,-1]]){
   const mid=x+width/2
   floor+=rect(x+dir*width,z-2,width,4,wood)+path(`M${x} ${z}h${width}`,'#9b9686',1)
   floor+=path(`M${mid-14*dir} ${z}h${28*dir}l${-6*dir} -4m${6*dir} 4l${-6*dir} 4`,'#ae512e',1.7)
  }
  floor+=rect(644,-278,190,38,'#d7c3a6')+rect(760,740,245,37,'#d7c3a6')
  floor+=path('M651 -96V0 M651 -96A96 96 0 0 1 747 0 M928 696V600 M928 696A96 96 0 0 1 832 600','#7e938c',2)
 }
 if(!furn)return floor
 for(const [x,z,w,d] of fixed){
  if(!editor&&w===5&&(z===601||z===-96))continue
  floor+=rect(x,z,w,d,'#dddcd2',3,'#93998e')
  if(w===70&&d===170){
   floor+=rect(x,z,w,d,paper,4,line)+rect(x+7,z+10,56,d-20,'#d7e9e9',20,'#8da5a2')+
    rect(x+12,z+20,46,d-41,'#e5f1ef',19,'#bccdcb')+dot(x+35,z+d-32,3,line)+
    path('M'+(x+24)+' '+(z+d-7)+'h22m-11 0v-14',line,3)
  }
  if(x===1120&&z===310)floor+='<g data-plan-label="Холодильник">'+rect(x,z,w,d,'#c5cecb',3,line)+label(x+30,z+36,'Х',17)+'</g>'
  if(x===1120&&z===370)floor+='<g data-plan-label="Кухонный шкаф · 60 × 60 см">'+rect(x,z,w,d,'#f3e7d2',2,line)+rect(x+3,z+13,3,34,line)+'</g>'
  if(x===950&&z===520)floor+='<g data-plan-label="Кухонный шкаф · 60 × 60 см">'+rect(x,z,w,d,'#f3e7d2',2,line)+rect(x+13,z+3,34,3,line)+'</g>'
  if(x===370&&z===480)floor+='<g data-plan-label="Душ · 110 × 100 см">'+rect(x,z,w,d,paper,2,line)+path(`M${x} ${z}l${w} ${d}m0 -${d}l-${w} ${d}`,'#a9b5b4')+dot(425,530,4,line)+path('M372 482H478V578M372 486H426','#648d8b',2)+'</g>'
  if(x===370&&z===367)floor+='<g data-plan-label="Раковина · 80 × 45 см">'+rect(x,z,w,d,wood,3,line)+rect(x+6,z+8,34,64,paper,6,line)+dot(395,407,2,line)+path('M373 407h12',line,3)+'</g>'
  if(x===530&&z===350)floor+='<g data-plan-label="Стиральная машина и настенный бойлер · 70 × 70 см">'+rect(x,z,w,d,wood,3,line)+rect(x+5,z+5,61,60,paper,3,line)+path('M534 362V408',ink,4)+label(566,382,'СМ',14)+label(566,400,'+ Б',14)+'</g>'
  if(w===36&&d===62)floor+='<g data-plan-label="Унитаз">'+rect(x,z,w,56,paper,17,line)+rect(x+5,z+6,w-10,32,'#d7e9e9',13)+rect(x-1,z+46,w+2,16,paper,2,line)+dot(x+18,z+54,2,line)+'</g>'
  if(z===536)floor+=rect(x+w/2-21,z+6,42,30,paper,6,line)
 }
 floor+=rect(781,23,86,103,'#dedbd0',3)+dot(824,51,24,ink)+rect(808,64,32,6,'#eb7033')+rect(1029,534,48,32,paper,4,line)
 floor+=rect(1124,449,51,32,ink,3)+dot(1137,465,9,ink,paper)+dot(1162,465,9,ink,paper)
 if(editor){
 floor+=label(282,-87,'САД  /  ЗАПАД')+label(1195,-258,'ТЕРРАСА   11,2 × 2,4 м')+label(886,693,'↑  ВХОД')+label(1450,688,'ДОРОГА  /  ВОСТОК')
 floor+=label(300,660,'СПАЛЬНИ',17)+label(1460,652,'КАБИНЕТ  /  МАСТЕР-СПАЛЬНЯ',17)
 floor+=path('M0 -34H600 M0 -44V-24 M600 -44V-24 M-38 0V600 M-48 0H-28 M-48 600H-28')+label(300,-45,'6 000',16)+'<g transform="translate(-49 300)rotate(-90)">'+label(0,0,'6 000',16)+'</g>'
 }
 return floor+Array.from(items.values(),o=>{
  const [dx,dz,r]=transform(o,poses?.[o.id])
  const hit=o.boxes.map(([x,z,w,d])=>rect(x-2,z-2,w+4,d+4,'transparent',5)).join('')
  return `<g transform="translate(${dx} ${dz}) rotate(${90*r})" data-piece="${o.id}" aria-label="${o.name}" data-plan-label="${o.name}">${hit}${drawing(o)}</g>`
 }).join('')
}

// For each compass direction find the shortest straight translation before
// any part of the footprint hits an obstacle. A sofa has two rectangles.
export function guides(selected,poses,scale,linked){
 const group=[...items.values()].filter(o=>o.id===selected||linked&&o.parent===selected)
 const bodies=group.flatMap(o=>rectangles(o,poses[o.id]))
 const other=[...items.values()].filter(o=>!group.includes(o)).flatMap(o=>rectangles(o,poses[o.id]))
 const edges=group[0].cz<0?[[635,-240,0,240],[635,-240,1120,0],[1755,-240,0,240],[635,0,1120,0]]:[]
 const limits=[...solids,...fixed,...other,...edges]
 let out=''
 const gaps=[]
 for(const [axis,s] of [[0,-1],[1,-1],[0,1],[1,1]]){
  const t=1-axis
  let best=Infinity,from,across
  for(const a of bodies)for(const b of limits){
   const lo=Math.max(a[t],b[t]),hi=Math.min(a[t]+a[t+2],b[t]+b[t+2])
   if(hi<=lo)continue
   const start=a[axis]+(s>0?a[axis+2]:0),end=b[axis]+(s<0?b[axis+2]:0)
   const gap=(end-start)*s
   if(gap<0||gap>=best)continue
   best=gap;from=start;across=(lo+hi)/2
  }
  gaps.push(Number.isFinite(best)?best:'–')
  if(!Number.isFinite(best)||best*scale<39)continue
  const p=1/scale,mid=from+s*best/2,c='#a44422'
  const [x,y]=axis?[across,mid]:[mid,across]
  out+='<g transform="translate('+x+' '+y+') rotate('+(axis?-90:0)+')">'+
    path('M'+(-best/2)+' 0h'+best+'m0 '+(-4*p)+'v'+(8*p)+'m'+(-best)+' 0v'+(-8*p),c,p*1.25)+
    rect(-17*p,-8*p,34*p,16*p,'#fffaf1',4*p)+label(0,4*p,best,11*p,c)+'</g>'
 }
 return {out,gaps}
}

export function windowArt(poses,selected,scale){
 let out=''
 for(const o of windows.values()){
  const [p,w,s,h]=opening(poses,o.id),[x,y]=windowPoint(o,[p,w])
  const active=o.id===selected,color=active?'#ce4c20':'#246f77'
  const handle=Math.max(4,Math.min(w/4,8/scale))
  out+='<g data-win="'+o.id+'" transform="translate('+x+' '+y+') rotate('+(o.vertical?90:0)+')" class="'+(o.vertical?'vertical':'horizontal')+(active?' chosen':'')+'">'
  out+='<title>'+o.name+' · '+w+' × '+h+' см</title>'
  out+=rect(-w/2,-10,w,20,active?'#ffe4cd':'#bde3e5',0,color,1.8)
  out+=path('M'+(-w/2)+' -3h'+w+'M'+(-w/2)+' 3h'+w+((w>118&&o.id!=='win.bath')?'M0 -10v20':''),color,1.8)
  out+=rect(-w/2,-14,w,28,'transparent')
  if(active){
   for(const side of [-1,1]){
    const a=side*w/2
    out+='<g data-edge="'+(side===-1?'start':'end')+'">'+dot(a,0,handle,color,paper)+path('M'+a+' '+(-handle*.5)+'v'+handle,paper,1.6)+dot(a,0,handle*1.65,'transparent')+'</g>'
   }
   const sign=o.wall===1||o.wall===2?1:-1
   const dy=sign*(14+15/scale)
   for(const [side,gap] of [[-1,p-o.origin],[1,o.origin+o.length-p-w]]){
    if(gap*scale<56)continue
    const a=side*w/2,b=a+side*gap,center=(a+b)/2
    out+='<g pointer-events="none">'+path('M'+a+' '+dy+'H'+b+'m0 '+(-4/scale)+'v'+(8/scale),color,1/scale)+
      rect(center-21/scale,dy-8/scale,42/scale,16/scale,paper,3/scale)+label(center,dy+4/scale,gap,11/scale,color)+'</g>'
   }
   out+='<g pointer-events="none">'+rect(-36/scale,dy-10/scale,72/scale,20/scale,color,6/scale)+label(0,dy+4/scale,w+' см',11/scale,paper)+'</g>'
  }
  out+='</g>'
 }
 return out
}
