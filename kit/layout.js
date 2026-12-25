// Б-100 Э1. Coordinates in mm from the north-east facade corner.
// Positions are design envelopes, not CNC dimensions or a structural schedule.
import {walls} from '../geometry.js'
export const version='Б-100 · Э1'
export const names=['Восток','Запад','Север','Юг']
const prefix=['В','З','С','Ю']
const mark=(code,i)=>code+String(i+1).padStart(2,'0')
export const floors=[], panels=[],openings=[],joints=[],runs=[]
export const pileX=[150,2590,5030,7470,9910,12350],pileY=[150,2717,5283,7850]
export const cuts=[50,pileY[1],pileY[2],7950]
export const ports=[
 {id:'В1',name:'Водопровод',x:9060,y:1150,d:32,sleeve:63,boot:140,type:'ROFLEX 30'},
 {id:'К1',name:'Канализация',x:6880,y:1430,d:110,sleeve:160,boot:200,type:'ROFLEX 100'}
]
for(let j=0;j<3;j++)for(let i=0;i<10;i++){
 const x=50+i*1240,y=cuts[j],w=1240,h=cuts[j+1]-y
 const p={id:mark('П',floors.length),x,y,w,h,t:224,i,j}
 p.port=ports.find(a=>a.x>x&&a.x<x+w&&a.y>y&&a.y<y+h)
 if(p.port)p.port.floor=p.id
 floors.push(p)
}
export const spans=[]
for(let side=0;side<4;side++){
 const a=side<2?63:237,b=side<2?12437:7763
 const holes=walls[side][5].map(([x,w,s,h])=>[10*x,10*w,10*s,10*h])
 let count=0,start=a,sill=a
 function split(left,right,base,height){
  // The north run ends with the two panels used in the close-up.
  const breaks=side===2?[237,1284,2331,3378,4425,5472,6520,7763]:
   Array.from({length:Math.ceil((right-left)/1250)+1},(_,i)=>i)
  if(side!==2)for(let k=0;k<breaks.length;k++)breaks[k]=Math.round(left+k*(right-left)/(breaks.length-1))
  const span={side,left,right,base,height,panels:[]}
  spans.push(span)
  for(let k=1;k<breaks.length;k++){
   const x=breaks[k-1],w=breaks[k]-x
   const item={id:mark(prefix[side],count++),side,x,w,y:base,h:height,t:174}
   if(k>1)joints.push({side,x,y:base,h:height,first:panels.at(-1).id,last:item.id})
   panels.push(item);span.panels.push(item)
  }
 }
 for(const [x,w,s,h] of [...holes,[b,0,0,0]]){
  const right=w?x-70:x
  if(start<right)split(start,right,0,2800)
  if(!w)break
  const id=mark('О',openings.length)
  openings.push({id,side,x,w,y:s,h,head:w+140,depth:2720-s-h,post:s+h-70})
  if(s)split(x,x+w,0,s-55)
  else {runs.push({side,x:sill,w:x-sill});sill=x+w}
  start=x+w+70
 }
 runs.push({side,x:sill,w:b-sill})
}
// The first and last centres refer to an illustrative row, not edge-distance rules.
// Given a step, fit a whole number of equal intervals and centre the spare length.
export function row(length,pitch,margin){
 const intervals=Math.floor((length-2*margin)/pitch)
 if(intervals<0)throw RangeError('Короткий участок')
 const start=(length-pitch*intervals)/2
 return Array.from({length:intervals+1},(_,i)=>start+i*pitch)
}
export const screws=[
 ['КР1','Торец пола','3,5 × 41',150,40,2,'floor',[
  ...floors.filter(p=>p.j!==1).map(p=>[p.id,p.w]),
  ...floors.filter(p=>p.i===0||p.i===9).map(p=>[p.id+' бок',p.h-2*55])]],
 ['КР2','Низ стены','3,5 × 41',160,40,2,'wall',panels.map(p=>[p.id,p.w])],
 ['КР3','Угол 174 мм','JD plus 8 × 240',400,120,1,'wall',['СВ','СЗ','ЮВ','ЮЗ'].map(id=>[id,2800])],
 ['КР4','Стык стены','3,8 × 41',150,45,4,'wall',joints.map(j=>[j.first+' / '+j.last,j.h===2800?2650:j.h-70])],
 ['КР5','Верх стены','3,5 × 41',150,40,2,'top',panels.filter(p=>p.h===2800).map(p=>[p.id,p.w])]
].map(([code,part,size,pitch,margin,rows,ref,lines])=>{
 const schedule=lines.map(([id,length])=>{
  const positions=row(length,pitch,margin)
  return {id,length,positions,count:positions.length*rows}
 })
 return {code,part,size,pitch,margin,rows,ref,schedule,total:schedule.reduce((s,p)=>s+p.count,0)}
})
export const sum=list=>list.reduce((x,v)=>x+v,0)
export const total=sum(screws.map(s=>s.total))
export const hero=['П21','З01','СЗ','С06 / С07','З01'].map((id,i)=>screws[i].schedule.find(p=>p.id===id))
