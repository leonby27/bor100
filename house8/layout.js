// Centimetres. All offsets are measured from the beginning of each wall.
// Keep leaf, outer frame, rough opening and visible casing separate.
// Slim trim as in the 6 m series. Dimensions are for the concept model.
export function doorSpec(leaf,entry=false){
 return {leaf,entry,height:200,frame:leaf+(entry?6:6.5),frameHeight:entry?205:204.3,
  opening:leaf+(entry?10:8.5),openingHeight:entry?210:205.5,trim:leaf+(entry?20:10)}
}
function D(center,leaf,side,reverse=false,entry=false){
 const spec=doorSpec(leaf,entry)
 return [center-spec.opening/2,spec.opening,0,spec.openingHeight,'door',side,reverse,null,spec]
}
// One full-height outward-opening glass door per room, in centimetres.
export const terraceAxis=800,bedroomAxis=A=>A===48?1050:425
export const deckStart=A=>A===48?633:260
export const hallCenter=445,entryCenter=944
// 144 m² dining room. Rotate the whole group, including chairs and pendant.
export const diningCabinet=[920,460,255,45]
export function dining(area){
 const [x,z,length,width,offset,turn]=area===144?[1085,95,190,90,6,1]:
  area===48?[620,345,120,80,21,0]:[750,395,140,80,6,0]
 const seats=area===144?[length/6,length/2,length*5/6]:[length/4,length*.75]
 const margin=offset+(turn?22:21)
 const bounds=turn?[x-width-margin,z,width+2*margin,length]:[x,z-margin,length,width+2*margin]
 return {x,z,length,width,offset,turn,seats,bounds}
}
export const kids=[
 {name:'Детская 1',room:[1200,20,580,300],label:[1455,194],closet:[1370,260,180,60],
  bed:'guest',head:[1780,250],desk:'childDesk',work:[1325,35,1],window:'child',rug:[1545,75,210,210],pot:[1240,56]},
 {name:'Детская 2',room:[1400,330,380,450],label:[1522,557],closet:[1400,330,180,60],
  bed:'guest2',head:[1780,615],desk:'childDesk2',work:[1530,765,-1],window:'child2',rug:[1545,442,210,210],pot:[1740,736]}
]
export function layout(A,divided=true,poses={}){
 const small=A===48,L=small?600:0,full=A===144,W=A*12.5,walls=[]
 function wall(x,z,l,t,v=false,exterior=0,holes=[]){walls.push({x,z,l,t,v,exterior,holes})}
 function win(name,center,w,s=83){
  const id='win.'+name,[p,width,sill,h]=poses[id]||[center-w/2,w,s,234-s]
  return [p-L,width,sill,h,'win',null,null,id]
 }
 const gap=a=>[a,100,0,229,'gap']
 const patio=center=>[center-55-L,110,0,234,'patio',-1,false]
 wall(L,0,W,20,false,-1,small?[patio(terraceAxis),patio(bedroomAxis(A))]:
  [patio(bedroomAxis(A)),patio(terraceAxis),...full?[win('lounge',1043,166),win(kids[0].window,kids[0].work[0]+65,184)]:[win('child',1043,166)]])
 wall(L,780,W,20,false,1,[...small?[]:[win('study',173,168)],win('sink',751,108,106),D(entryCenter-L,90,1,true,true),...full?[win(kids[1].window,kids[1].work[0]+65,184)]:[]])
 wall(L,20,760,20,true,-1,small?[]:[[91,150,83,151,'win'],[498,150,83,151,'win']])
 wall(L+W-20,20,760,20,true,1)
 if(divided){
  if(full){
   // The former pantry becomes an entry closet and a passage into the new wing.
   wall(890,505,290,10)
   wall(890,515,115,10,true,0,[gap(7.5)])
   wall(1000,630,180,10)
   wall(890,20,330,10,true)
   wall(1180,20,760,20,true,0,[gap(502.5)])
   wall(1200,320,580,10,false,0,[D(65,80,-1)])
   wall(1390,330,450,10,true,0,[D(215,80,1,true)])
   wall(1200,630,190,10,false,0,[D(95,80,1)])
  }else{
   wall(890,20,610,10,true,0,[gap(503)])
   wall(900,505,280,10,false,0,[D(50,80,-1)])
  }
  wall(840,630,60,10)
  wall(830,630,150,10,true)
  if(!full)wall(1000,515,265,10,true,0,[D(132,70,1,true)])
  if(!small){
   wall(600,20,760,20,true,0,[gap(hallCenter-70)])
   wall(20,370,580,10,false,0,[D(402,80,-1,true)])
   wall(300,380,400,10,true,0,[D(65,80,-1,true)])
   wall(310,505,290,10,false,0,[D(54,70,1),D(240,70,1)])
   wall(490,515,265,10,true)
  }
 }
 return walls
}
export function solids(walls){
 const parts=[]
 for(const {x,z,l,t,v,holes} of walls){
  let start=0
  for(const [a,w,s] of [...holes,[l,0,0]]){
   if(s>0)continue
   if(a>start)parts.push(v?[x,z+start,t,a-start]:[x+start,z,a-start,t])
   start=a+w
  }
 }
 return parts
}
