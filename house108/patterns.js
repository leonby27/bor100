import {boardMap} from './boards.js'
import {edition} from './editions.js'
import * as T from 'three'
import {printTexture} from './roomFinishes.js'

// Local artwork and loom patterns use a single UV square per frame or rug.
function print(name){
 const sheet=document.createElement('canvas'),c=sheet.getContext('2d')
 const n=512
 sheet.width=sheet.height=n
 let seed=217
 const random=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)
 function rect(x,y,w,h,fill){c.fillStyle=fill;c.fillRect(x,y,w,h)}
 function ellipse(x,y,rx,ry,a,fill){
  c.beginPath();c.ellipse(x,y,rx,ry,a,0,Math.PI*2);c.fillStyle=fill;c.fill()
 }
 function polygon(coords,fill){
  c.beginPath();c.moveTo(...coords[0]);for(const p of coords.slice(1))c.lineTo(...p)
  c.closePath();c.fillStyle=fill;c.fill()
 }
 const paper='#fff7e2',fern='#566c58',pine='#2f4846',ochre='#ce9552',clay='#b65d40',sage='#8e9c83'
 const textile=name==='loom'||name==='weave'
 rect(0,0,n,n,textile?'#f5e7cc':paper)
 if(name==='loom'){
  for(const [inset,width,color] of [[4,4,pine],[13,1,clay],[22,3,sage],[34,1,pine]]){
   c.lineWidth=width;c.strokeStyle=color;c.strokeRect(inset,inset,n-2*inset,n-2*inset)
  }
  for(let i=0;i<5;i++)for(let j=0;j<4;j++){
   const x=86+i*85,y=97+j*106
   for(const [r,color] of [[38,(i+j)%2?sage:clay],[31,paper],[21,(i+j)%2?pine:ochre],[8,paper]]){
    polygon([[x-r,y],[x,y-r*1.27],[x+r,y],[x,y+r*1.27]],color)
   }
  }
  for(let x=45;x<495;x+=85)for(let y=150;y<470;y+=106){
   rect(x-1,y-6,2,12,pine);rect(x-6,y-1,12,2,pine)
  }
 }else if(name==='weave'){
  for(const a of [1,-1]){
   c.save();if(a<0){c.translate(n,0);c.scale(-1,1)}
   for(const [x,w,k] of [[8,3,fern],[18,10,fern],[32,4,ochre],[45,1,pine],[64,2,fern]])rect(x,0,w,n,k)
   for(let j=0;j<n;j+=14)rect(50,j,9,6,sage)
   c.restore()
  }
  for(let i=0;i<32;i++)rect(0,8+16*i,n,3,'#b49a7830')
 }else if(name==='herbarium'){
  ellipse(344,170,116,124,0,'#e1a564')
  ellipse(167,300,111,179,.26,'#d7dbc5')
  for(let j=0;j<4;j++){
   const a=[-.48,-.19,.33,.62][j],len=[350,430,418,290][j]
   c.save();c.translate(231+j*16,527);c.rotate(a)
   c.strokeStyle=pine;c.lineWidth=2.1
   c.beginPath();c.moveTo(0,0);c.quadraticCurveTo(-26,-len*.53,0,-len);c.stroke()
   for(let i=1;i<=13;i++){
    const t=i/14,u=-52*t*(1-t),y=-len*t,side=(i%2?1:-1),r=24+14*random()
    ellipse(u+side*r*.7,y-r*.66,r,8+random()*5,side*-.78,[fern,pine,sage,pine][j])
   }
   c.restore()
  }
 }else{
  ellipse(135,127,81,104,0,ochre)
  rect(94,206,176,226,clay);ellipse(182,206,88,123,0,clay)
  rect(287,148,118,123,pine);ellipse(346,270,59,81,0,pine)
  rect(269,372,163,61,sage)
  for(let j=0;j<8;j++){
   c.strokeStyle=paper;c.lineWidth=3.1;c.beginPath();c.arc(235,349,56+10*j,Math.PI,Math.PI*2);c.stroke()
  }
 }
 if(textile){
  for(let j=0;j<n;j+=3){rect(0,j,n,1,'#371d1225');rect(j,0,1,n,'#ffffff3b')}
 }
 const pixels=c.getImageData(0,0,n,n)
 for(let i=0;i<pixels.data.length;i+=4){
  const v=(random()-.5)*(textile?32:19)
  for(let j=0;j<3;j++)pixels.data[i+j]+=v
 }
 c.putImageData(pixels,0,0)
 const map=new T.CanvasTexture(sheet)
 map.colorSpace=T.SRGBColorSpace
 map.anisotropy=4
 return map
}
export function applyPatterns(house){
 if(typeof document==='undefined'||!document.createElement)return
 const cache=new Map()
 for(const {material:m} of house.children){
  if(['groveArt','forestArt','lake','plaid','grove','ochreThrow'].includes(m.name)){
   if(!cache.has(m.name))cache.set(m.name,edition(m.name))
   m.map=cache.get(m.name)
   m.color.set(0xffffff)
   continue
  }
  if(m.name==='osb'||m.name==='drywall'){
   if(!cache.has(m.name))cache.set(m.name,boardMap(m.name==='osb'))
   m.map=cache.get(m.name)
   continue
  }
  if(!['hills','dunes','herbarium','abstract','loom','weave'].includes(m.name))continue
  if(!cache.has(m.name))cache.set(m.name,['hills','dunes'].includes(m.name)?printTexture(m.name==='dunes'):print(m.name))
  m.map=cache.get(m.name)
  m.color.set(0xffffff)
 }
}
