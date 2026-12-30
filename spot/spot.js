import {stage,lerp,clamp,smooth,out} from './stage.js'
import {qr} from './qr.js'
const photos=Array.from(document.images)
const render=stage(photos)
const paper='#f8f6f0',ink='#222522',accent='#ec5628'
const canvas=document.createElement('canvas'),W=canvas.width=1920,H=canvas.height=1080,g=canvas.getContext('2d',{alpha:false})
g.imageSmoothingQuality='high'
function rect(x,y,w,h,c){g.fillStyle=c;g.fillRect(x,y,w,h)}
function line(x,y,x1,y1,c,width=2,f=1){
 g.strokeStyle=c;g.lineWidth=width;g.beginPath();g.moveTo(x,y);g.lineTo(lerp(x,x1,f),lerp(y,y1,f));g.stroke()
}
function dot(x,y,r,c){g.beginPath();g.arc(x,y,r,0,Math.PI*2);g.fillStyle=c;g.fill()}
function crop(x,y,w,h,fn){g.save();g.beginPath();g.rect(x,y,w,h);g.clip();fn();g.restore()}
function alpha(a,fn){g.save();g.globalAlpha*=clamp(a);fn();g.restore()}
function text(msg,x,y,s,c,weight=490,spacing=-.059,align='left'){
 g.font=weight+' '+s+'px Inter';g.fillStyle=c;g.textAlign=align;g.letterSpacing=(s*spacing)+'px';g.fillText(msg,x,y)
}
function rise(msg,x,y,s,c,f,weight,spacing){
 if(f<=0)return
 crop(x-9,y-s,W,s*1.25,()=>text(msg,x,y+(1-f)*s*1.21,s,c,weight,spacing))
}
function logo(x,y,z,c,f=1){
 g.save();g.translate(x,y);g.scale(z,z)
 for(let j=0;j<9;j++){
  const h=(40-3.45*Math.abs(4-j))*smooth(f,0.06*j,.5+.06*j)
  rect(j*5+.5,41-h,3.7,h,c)
 }
 alpha(out(f,.29,.88),()=>text('бор',56,39,55,c,675,-.075));g.restore()
}
function photo(id,zoom=1,x=0,y=0){
 const img=photos[id],s=Math.max(W/img.width,H/img.height)*zoom
 const w=img.width*s,h=img.height*s
 g.drawImage(img,(W-w)*(.5+x),(H-h)*(.5+y),w,h)
}
function wash(x,y,a,b,colors){
 const gr=g.createLinearGradient(x,y,a,b)
 colors.forEach(([p,c])=>gr.addColorStop(p,c));rect(0,0,W,H,gr)
}
function tick(x,y,c,len=12){line(x-len,y,x+len,y,c);line(x,y-len,x,y+len,c)}
function arrow(x,y,l,c,f){
 line(x,y,x+l,y,c,4,f)
 if(f>.6)for(let s of [-1,1])line(x+l*f,y,x+l*f-18,y+s*18,c,4,(f-.6)/.4)
}
function top(t,c=ink){logo(91,70,1.08,c)}
function flag(msg,x,y,c,f){
 rect(x,y-20,21,21*f,accent)
 rise(msg,x+40,y,28,c,f,570,.063)
}
function intro(t){
 photo(0,1.01+.062*(t/2)+.046*(1-out(t,0,.68)),.32,-.15)
 wash(0,0,1460,0,[[0,'#0e160fe8'],[.46,'#12160c4f'],[1,'#0e140e00']])
 wash(0,690,0,1080,[[0,'#08080000'],[1,'#08100580']])
 logo(94,77,1.21,paper,1)
 flag('ОДНОЭТАЖНЫЙ СИП-ДОМ',100,698,paper,out(t,.09,.7))
 rise('Бор',81,936,249,paper,out(t,0,.68),520,-.08)
 rise('100',567,936,249,paper,out(t,.09,.75),450,-.076)
}
function plan(t,s){
 top(t)
 const a=out(t,2,2.77),b=out(t,2.18,2.95),f=1-smooth(t,5.37,5.93)
 alpha(f,()=>{
  flag('ПЛАНИРОВКА',96,349,ink,a)
  rise('100 м²',82,550,166,ink,b,500,-.073)
  rise('По внешнему контуру',94,621,40,'#585a53',out(t,2.31,2.99),440,-.032)
  line(95,711,556,711,'#20241b5c',2,out(t,2.66,3.64))
  rise('Две спальни',94,800,62,ink,out(t,3.29,3.98))
  rise('и кабинет',94,867,62,ink,out(t,3.42,4.14))
 })
 const p=s.project
 alpha(1-smooth(t,3.02,3.47),()=>{
   for(const [x,z,label] of [[0,5,'12,5 м'],[-7.25,0,'8 м']]){
    const [a,b]=p(x,0,z)
    rect(a-66,b-25,132,50,'#f1efe9')
    text(label,a,b+12,36,ink,500,-.03,'center')
   }
 })
 for(const [i,[x,z]] of [[-4.1,1.82],[-.65,1.82],[-4.37,-2.36]].entries()){
  const [a,b]=p(x,.92,z),u=t-3.68-i*.22,f=out(u,0,.5)
  alpha(f*(1-smooth(t,5.17,5.6)),()=>{
    const r=1+u*1.4%1;dot(a,b,24*r,'#ee592928');dot(a,b,18,paper);dot(a,b,12,accent)
  })
 }
}
function macro(t,s){
 const a=out(t,5.98,6.65),b=out(t,6.08,6.84)
 wash(0,0,740,0,[[0,'#141616ad'],[1,'#14161600']])
 top(t,paper)
 flag('СИП-ПАНЕЛЬ',96,430,paper,a)
 rise('174 мм',84,621,169,paper,b,490,-.071)
 rise('12 + 150 + 12 мм',97,716,46,'#f2eadc',out(t,6.38,7.17),430,-.018)
 line(97,655,543,655,'#ffffff70',2,b)
 const e=out(t,6.41,7.23)
 const [x,y]=s.anchor
 alpha(e*(1-smooth(t,7.34,7.84)),()=>{
   const r=740+(x-740)*.54
   line(663,708,r,708,'#f9f8f2ab',2,e)
   line(r,708,x,y,'#f9f8f2ab',2,out(t,6.58,7.29))
   dot(x,y,17,paper);dot(x,y,11,accent)
 })
}
function architecture(t,s){
 const close=t<9.5
 if(close){
  wash(0,550,0,1080,[[0,'#14161600'],[1,'#10100ccf']])
  flag('НАРУЖНЫЕ СТЕНЫ',98,788,paper,out(t,8,8.52))
  rise('33 детали',85,956,154,paper,out(t,7.97,8.68),495,-.068)
 }else{

  const f=1-smooth(t,10.43,11.05)
  alpha(f,()=>{
   for(const [i,[msg,y]] of [['Кровля',8.55],['Стены',2.24],['Основание',-1.6]].entries()){
     const [a,b]=s.project(-6.19,y,3.8)
     const x=100, u=out(t,9.52+i*.085,10.08+i*.085)
     alpha(u,()=>{
       text(msg,x,b-18,33,ink,490,-.023)
       line(x,b,a,b,'#272e3088',2,u)
       dot(a,b,13,paper);dot(a,b,8,accent)
     })
   }
   for(let x of [-6.25,6.25])for(let z of [-4,4]){
    const p=s.project(x,-3.15,z),q=s.project(x,7.9,z)
    g.setLineDash([6,9]);line(...p,...q,'#393c3655',1.8);g.setLineDash([])
    tick(...p,accent,10)
   }
  })
 }
}
function lifestyle(t){
 if(t<14.3){
   photo(2,1.13-.1*out(t,11.98,14.48),.15,-.1)
 }
 const garden=()=>photo(3,1.03+.072*smooth(t,13.7,16.6),-.05,.05)
 if(t>13.82&&t<14.3){
  for(let i=0;i<3;i++){
    const a=out(t,13.82+i*.056,14.18+i*.056)
    crop(i*640,0,640,H*a,garden)
  }
 }else if(t>=14.3)garden()
 wash(0,510,0,1080,[[0,'#0b100b00'],[1,'#101712dd']])
 alpha(1-smooth(t,15.63,15.99),()=>logo(93,74,1.1,paper))
 const f=out(t,12.15,12.88)
 flag('КУХНЯ-ГОСТИНАЯ',98,787,paper,f)
 rise('С выходом в сад',86,948,144,paper,out(t,12.33,13.15),500,-.066)
}
function outro(t){
 photo(1,1+.043*out(t,15.95,21.69),.49,0)
 wash(0,0,1170,0,[[0,'#081729f2'],[.57,'#071625a5'],[1,'#07162500']])
 const u=t-16
 logo(90,78,1.42,paper,out(u,-.2,.65))
 rise('Бор 100',78,501,184,paper,out(u,-.22,.75),505,-.072)
 rise('Пройдите по дому в 3D',92,609,57,paper,out(u,0,.93),460,-.034)
 const a=out(u,.12,.87)
 alpha(a,()=>{
  const size=(qr.length+8)*6;rect(96,725,size,size,paper)
  qr.forEach((s,y)=>[...s].forEach((v,x)=>{if(v==='1')rect(120+x*6,749+y*6,6,6,'#0a1322')}))
  g.save();g.translate(493,818);g.scale(-1,1);arrow(0,0,99,'#ff713d',a);g.restore()
  text('leonby27.github.io/bor100',389,901,37,paper,470,-.025)
 })
}
function draw(t){
 if(t<2)intro(t)
 else if(t<12.02){
  const s=render(t<9.5?t:9.5+(t-9.5)*2.85/2.52);g.drawImage(s.pic,0,0)
  if(t<6)plan(t,s)
  else if(t<8)macro(t,s)
  else architecture(t,s)
 }else if(t<16)lifestyle(t)
 else outro(t)
}
window.frame=t=>{
 draw(t)
 // The nine vertical boards of the brand mark turn into a curtain.
 if(t>1.61&&t<2.36){
   for(let j=0;j<9;j++){
    const offset=Math.abs(4-j)*.033
    const f=smooth(t,1.61+offset,1.86+offset),u=smooth(t,2+offset,2.21+offset)
    const x=Math.floor(j*W/9),w=Math.ceil((j+1)*W/9)-x
    if(f>u)rect(x,H*(1-f),w,H*(f-u),'#efede7')
    if(f<1&&f>0)rect(x,H*(1-f),w,7*Math.sin(Math.PI*f),accent)
   }
 }
 if(t>5.72&&t<6.28){
  const u=t<6?smooth(t,5.72,6):smooth(t,6,6.28)
  g.save();g.transform(1,0,-.34,1,0,0)
  const x=t<6?2350*(1-u):-2350*u
  rect(x,0,2350,H,'#202323')
  rect(x+2314,0,36,H,accent)
  g.restore()
 }
 if(t>11.85&&t<12.24){
   const f=t<12.02?smooth(t,11.85,12.02):1-smooth(t,12.02,12.24)
   alpha(f,()=>wash(0,100,1820,980,[[0,'#ffdfaa'],[.65,'#fff6dc'],[1,'#fffdf4']]))
 }
 if(t>15.69&&t<16){
    const u=smooth(t,15.69,16)
    crop(W*(1-u),0,W*u,H,()=>outro(16))
 }
 return canvas.toDataURL('image/jpeg',.973).split(',')[1]
}
