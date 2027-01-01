import * as T from 'three'

// Shared shape for the backlit glass, brass bezel and real-time reflection.
export function oval(w,h){
 const shape=new T.Shape(),r=w/2,k=(h-w)/2
 shape.absarc(0,k,r,0,Math.PI,false)
 shape.absarc(0,-k,r,Math.PI,2*Math.PI,false)
 shape.closePath()
 return new T.ShapeGeometry(shape,32)
}
export function washrooms({small,box,cyl,ell,obj,tube,stop,plant,fixtures,fine,detail,basin,washer,cut}){
 const brass=0xd4aa6d,ivory=0xfffcf6,sand=0xe6d9c7,oat=0xdcc8ab,teal=0x456b65,amber=0xa35025
 const pi=Math.PI,disc=new T.CylinderGeometry(1,1,1,44)
 const lamp=(x,z,y)=>fixtures.push([x,y,z])
 const rod=(a,b,r=.95)=>tube([a,b],r,'brass')
 function tile(x,z,y,width,height,columns,rows){
  const glaze=[0x5c887e,0x73998d,0x668d83,0x568078,0x719487,0x678e84]
  const w=width/columns,h=height/rows
  box(x,z+.52,y,width,.5,height,0xc3c4af)
  for(let i=0;i<columns;i++)for(let j=0;j<rows;j++){
   const k=((i*43+j*13+7*i*j+i*i*3)%17)%glaze.length
   box(x+w*i+.09,z,y+h*j+.09,w-.18,.58,h-.18,glaze[k],'ceramic')
   box(x+w*i+.11,z-.04,y+h*j+.18,.11,.08,h-.36,0x8caa97,'ceramic')
  }
 }
 function stoneWall(x,z,length,height){
  box(x,z,0,1.35,length,height,0xbfb8a8)
  const n=Math.ceil(length/90)
  for(let i=0;i<n;i++)for(let j=0;j<Math.ceil(height/60);j++)
   box(x-.21,z+i*length/n,j*60,1.74,length/n-.22,Math.min(60,height-60*j)-.22,0xe6dccc,'stone')
  box(x-.4,z,height,2.1,length,1,brass,'steel')
 }
 function mirror(x,z,y,w,h){
  if(cut)return
  for(const [d,edge,mat,c] of [[2.3,4,'lamp',ivory],[2.65,2.6,'steel',brass],[3,0,'steel',0xadc2bb]])
   obj(oval(w+edge,h+edge),mat,c,x-d,y,z,1,1,1,-pi/2)
  lamp(x-14,z,y+h*.42)
 }
 function bottle(x,z,y,h,c){
  cyl(x,z,y,3.35,h-4,c,'ceramic')
  cyl(x,z,y+h-4,3.35,1.7,c,'ceramic',1.45)
  cyl(x,z,y+h-2.3,1.5,2.3,brass,'steel')
  cyl(x,z,y+3,3.39,h*.37,ivory)
  box(x-4,z-.65,y+h,5,1.3,1,brass,'steel')
 }
 function linen(x,z,y,w,d,n){
  for(let j=0;j<n;j++){
   const tone=[oat,ivory,teal][j%3]
   box(x,z,y+j*4.3,w,d,4.2,tone,'cloth',1.85)
   for(let p of [2.4,4])box(x+p,z-.1,y+j*4.3+.32,.64,d+.2,3.42,0xbca887,'cloth')
  }
 }
 function mat(x,z,w,d){
  box(x,z,.49,w,d,1.15,0xf2e5cf,'rug',.48)
  for(const k of [3,5,w-6,w-4])box(x+k,z+.8,1.64,.86,d-1.6,.1,teal,'rug')
  for(let a=1;a<d-1;a+=2.2)for(const k of [x-2,x+w])box(k,z+a,.68,2,.56,.4,ivory,'cloth')
 }
 function cabinet(x,z,y,w,d,h,n){
  box(x,z,y,w,d,h,sand)
  for(let i=0;i<n;i++)box(x+i*w/n+.23,z-1.6,y+.2,w/n-.46,1.8,h-.4,i%2?sand:ivory,'m',.45)
  box(x,z,y-1.5,w,d,1.5,0xc09465,'oak')
  box(x+2,z+2,y-2,w-4,1.35,.58,ivory,'lamp')
  lamp(x+w/2,z-3,y-8)
 }
 function vanity(x,z){
  const mid=z+30.5
  box(x-40,z,25,40,61,57,0xbca98a)
  for(const y of [26,54]){
   box(x-42,z,y,2,61,26,sand,'m',.55)
   for(let j=0;j<25;j++)box(x-42.6,z+.6+j*2.4,y+.6,.75,1.8,24.8,ivory,'m',.22)
   box(x-44,z+18,y+20,1.6,25,1.1,brass,'steel',.4)
  }
  box(x-43,z-.7,82,43,62.4,7,ivory,'stone',.9)
  box(x-35,z,24,1,61,1,ivory,'lamp')
  lamp(x-31,mid,19)
  basin(x-23,mid)
  stop(x-43,z,43,61)
  tube([[x-5,mid,89],[x-5,mid,104],[x-7,mid,109],[x-18,mid,109],[x-19,mid,106]],1.37,'brass')
  box(x-9,mid-1,111,6,2,1.2,brass,'steel')
  bottle(x-10,z+5,89,15,amber)
  detail.bowl(x-12,z+55,89,4.8,'sageGlaze')
  mirror(x,mid,158,56,95)
 }
 const cx=small?1058:550,x0=cx-49
 // Concealed cistern, stone ledge and recessed shelf with wall lighting.
 box(x0,766,0,98,14,112,teal)
 tile(x0,765,0,98,112,14,4)
 box(x0,762,112,98,18,3,oat,'stone',.5)
 stop(x0,765,98,15,false)
 box(cx-11,764,73,22,1,14,brass,'steel',.45)
 for(const i of [-1,1])obj(disc,'steel',0xe8c698,cx+i*4.4,80,763.26,i<0?3.5:2.5,1,i<0?3.5:2.5,0,pi/2)
 // Suspended pan with a tapered underside and slim soft-close lid.
 stop(cx-18,716,36,49)
 box(cx-17,717,14,34,48,25,ivory,'ceramic',12)
 box(cx-18,715,33,36,50,7,ivory,'ceramic',3.3)
 ell(cx,735,40,17,20,.85,0x656359)
 box(cx-17.5,716,40.5,35,46,3,ivory,'ceramic',1.45)
 box(cx-16.5,716,43.6,33,45,2,ivory,'ceramic',.95)
 cabinet(x0,756,184,98,24,85,3)
 box(x0,778,115,98,2,67.5,0xdfbb8e,'oak')
 box(cx-19,773,115,38,2.4,51,0x83573d,'oak',.5)
 box(cx-17.7,772.6,116.3,35.4,.5,48.4,ivory)
 obj(new T.PlaneGeometry(29,40,8,10),'herbarium',0xffffff,cx,140.5,772.15,1,1,1,pi)
 plant(cx+33,770,115,38)
 fine.vase(cx-35,771,115,6.1,21,'sageGlaze')
 fine.vase(cx-24,769,115,4.9,13,'ivory')
 const wall=small?1010:500
 rod([wall+1,697,68],[wall+10,697,68]);rod([wall+10,697,68],[wall+10,711,68])
 obj(disc,'cloth',ivory,wall+10,68,704,5.9,11,5.9,0,pi/2)
 box(wall+15.6,699,57,.38,10,11,ivory,'cloth')
 if(small){
  washer(1118,718)
  vanity(1180,620)
  cabinet(1112,740,146,67,40,123,2)
  box(1110,717,86,70,62,3.5,0xd3ae80,'oak')
  linen(1126,733,89.5,31,26,3)
  bottle(1167,753,89.5,20,teal)
  tile(1092,517.6,6,87,261,12,9)
  mat(1035,550,48,65)
  return
 }
 stoneWall(500,516,249,115);stoneWall(598.5,516,249,115)
 // Compact hand basin and mirror on the WC side wall.
 stop(574,663,26,38)
 box(575,663,35,24,38,43,sand,'m',1)
 box(574,663,78,26,38,7,ivory,'stone',1.4)
 const bowl=new T.LatheGeometry([[0,0],[7,0],[10,1],[10.6,6],[9.9,6],[9,2],[0,2]].map(p=>new T.Vector2(...p)),40)
 obj(bowl,'ceramic',ivory,585,85,682,1,1,1.37)
 cyl(585,682,87,1.35,.3,brass,'steel')
 tube([[595,670,85],[595,670,101],[585,670,102],[585,672,99]],1,'brass')
 bottle(594,696,85,13,teal)
 mirror(600,682,153,39,82)
 rod([598,615,128],[594,615,128]);rod([594,615,128],[594,644,128])
 box(591,619,87,3.4,22,42,teal,'cloth',1)
 for(const y of [90,93])box(590.8,619,y,.3,22,1,oat,'cloth')
 mat(518,629,50,66)
 box(500,633,139,4,47,63,0xa47748,'oak',.35)
 box(504,634.5,140.5,.4,44,60,ivory)
 obj(new T.PlaneGeometry(37,52,10,10),'hills',0xffffff,504.5,170.5,656.5,1,1,1,pi/2)
 vanity(490,621);washer(428,515,true)
 box(426,515,86,64,63,3.5,0xd5ab75,'oak')
 linen(436,526,89.5,30,30,3)
 bottle(478,543,89.5,22,teal)
 box(426,516,145,64,31,123,sand)
 for(let i=0;i<2;i++)box(426+i*32,547,145,31.6,2,123,ivory,'m',.5)
 box(426,546,144,64,2,1,ivory,'lamp')
 lamp(453,553,137)
 stoneWall(310,515,263,112);stoneWall(488.5,515,263,112)
 // Glazed ceramic behind the bath, with an illuminated full-length recess.
 for(const [y,h] of [[56,54],[155,114]]){
  box(311,768,y,178,12,h,teal)
  tile(311,767,y,178,h,25,y===56?2:4)
 }
 box(311,778,110,178,2,45,0xf1dfc2,'stone')
 box(311,765,110,178,15,3,ivory,'stone',.45)
 box(311,767,153,178,13,2,brass,'steel')
 box(312,769,152.4,176,1.4,.7,ivory,'lamp')
 for(const x of [344,404,460])lamp(x,765,148)
 for(let i=0;i<3;i++)bottle(345+10*i,772,113,[18,22,16][i],[teal,amber,ivory][i])
 fine.vase(429,771,113,5.5,18,'sageGlaze')
 fine.vase(443,772,113,4.6,12,'ivory')
 plant(468,772,113,30)
 // Rain head, exposed riser, shower hose and fixed bath screen.
 rod([320,744,74],[320,744,226],1.27)
 rod([320,744,225],[356,744,225],1.23)
 cyl(356,744,220,12,4,brass,'steel')
 cyl(356,744,219.6,11,.5,0x534735,'steel')
 tube([[319,740,71],[326,729,61],[329,719,93],[327,727,139]],.75,'brass')
 rod([327,727,139],[327,727,161],1.5)
 for(const h of [95,192])rod([311,744,h],[320,744,h],1.5)
 box(311,709,55,72,1.2,151,0xa6c8c0,'glass')
 for(const x of [312,382])box(x,708.7,55,1.25,2,152,brass,'steel',.36)
 box(312,708.7,206,71,2,1.3,brass,'steel')
 box(310,709,0,10,70,56,oat,'stone')
 mat(339,630,94,58)
 for(const z of [607,657])cyl(316,z,65,1,137,brass,'steel')
 for(let j=0;j<12;j++)rod([316,607,74+j*11],[316,657,74+j*11],.8)
 for(const [z,y,c] of [[609,91,teal],[631,103,ivory]]){
  box(317,z,y,3,21,62,c,'cloth',1.3)
  box(313.6,z,y+43,4,21,19,c,'cloth',1.5)
  for(const h of [y+4,y+7])box(320,z,h,.3,21,1,oat,'cloth')
 }
}
