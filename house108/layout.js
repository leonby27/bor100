import {hasLeft,hasRight,left,right,span,deckWidth,activeRoom} from './stage.js'
// Coordinates in centimetres, +Z points towards the street. x=0 on the left facade.
export const entryDeck=[600,600,360,180]
export const entryStep=[600,entryDeck[1]+entryDeck[3],170,37]
export const rooms=[
 ['Комната у сада',20,20,580,260,346,178,115,148],
 ['Рабочее место у сада',360,20,240,260,412,182,530,48],
 ['Спальня у дороги',20,290,340,290,267,327,60,441],
 ['Кладовая',370,415,230,165,480,448,488,540],
 ['Левый холл',370,290,230,115,540,335,355,320],
 ['Кухня-гостиная',620,20,560,385,1080,330,729,103],
 ['Прихожая',620,415,320,165,687,518,860,493],
 ['Холл',1200,288,285,112,1315,345,1480,338],
 ['Мастер-спальня',1495,20,285,380,1530,345,1705,164],
 ['Кабинет',1200,20,285,258,1415,191,1265,116],
 ['Ванная',1295,410,205,170,1338,449,1470,538],
 ['Гардероб',1510,410,270,170,1555,447,1690,558],
 ['Кухня',950,405,230,175,980,375,1110,489],
 ['Терраса',635,-300,deckWidth,300,735,-125,1075,-490],
 ['Вход',...entryDeck,685,730,685,380],
 ['Туалет',1200,410,85,170,1242.5,444,1242.5,550]
]
if(!hasRight){
 rooms[6]=['Прихожая',620,415,125,165,684,518,745,480]
 rooms[10]=['Санузел',755,415,185,165,830,475,900,546]
}
// axis, origin, length, thickness, openings [position, width, sill, height, type]
const pass=(p,w)=>[p,w,0,222,'pass']
// Swing side is +Z/-Z for horizontal walls, +X/-X for vertical walls.
// The hinge is at the lower wall coordinate unless reversed.
// Overall width includes 5 cm of trim on each side of the door leaf.
const door=(p,width,side,reverse=false)=>[p,width+10,0,206,'pass',{width,side,reverse}]
export const suiteDoor=[1516,102.5,0,234,'terrace']
// The long edge of the hob follows the oven front.
export const hob={
 x:1124.5,z:454.5,depth:51,width:59,
 zones:[[1140,470,10],[1163,470,8],[1140,498,8],[1163,498,10]]
}
export const tiledRooms=[4,6,10,15].filter(activeRoom).map(i=>rooms[i].slice(1,5))
export const walls=[
 ['x',left,0,span,20,[
  ...(hasLeft?[[81,158,83,151],[469,122,93,141]]:[]),
  [651,100,0,234,'open'],[910,224,0,234],
  ...(hasRight?[[1245.5,179,93,141],suiteDoor]:[])]],
 ['x',left,580,span,20,[...(hasLeft?[[78,175,88,146]]:[]),[635,100,0,228,'entry'],[1023,60,105,129]]],
 ['z',left,20,560,20,[]],['z',right-20,20,560,20,hasRight?[[326,70,0,234]]:[]],
 ...(hasLeft?[['z',600,20,560,20,[pass(292,110)]]]:[]),
 ...(hasRight?[['z',1180,20,560,20,[pass(294,94)]]]:[]),
 ...(hasLeft?[
  ['z',360,280,300,10,[door(297.5,70,-1)]],['x',20,280,340,10,[]],
  ['x',370,280,230,10,[door(379.5,70,-1)]],['x',370,405,230,10,[door(427.5,70,1)]]
 ]:[]),
 ['x',620,405,320,10,[pass(635,100)]],['z',940,405,175,10,[]],
 ...(hasRight?[
  ['x',1200,278,285,10,[door(1372.5,80,-1,true)]],
  ['x',1200,400,580,10,[door(1207.5,60,1),door(1297.5,60,1),door(1521,70,1)]],
  ['z',1485,20,380,10,[door(296,80,-1,true)]],
  ['z',1285,410,170,10,[]],['z',1500,410,170,10,[]]
 ]:[['z',745,415,165,10,[door(435,60,1)]]])
]
export const portals=walls.flatMap(([axis,x,z,len,t,opens])=>opens.flatMap(([p,w,s,h,kind,leaf])=>{
 if(!kind||kind==='pass'&&!leaf)return []
 const vertical=axis==='z'
 const {width,side,reverse=false}=leaf??{width:w-10,side:kind==='entry'?1:-1}
 const hinge=p+w/2+(reverse?1:-1)*width/2
 const center=(vertical?x:z)+t/2
 return [{vertical,p,w,h,kind,center,width,side,reverse,hinge}]
}))

// Clearance at the fully open position, shared by walking and furniture placement.
export const openLeaves=portals.map(({vertical,hinge,width,side,center})=>{
 const start=center+Math.min(side*width,0)
 return vertical?[start,hinge-2,width,4]:[hinge-2,start,4,width]
})
export function wallBlocks(layout,glazed=true){
 const solids=[]
 for(const [axis,x,z,len,t,opens] of layout){
  let v=axis==='z',start=v?z:x,end=start+len
  const span=(p,w)=>v?[x,p,t,w]:[p,z,w,t]
  for(const [p,w,s,h,k] of [...opens,[end,0]]){
   if(p>start)solids.push(span(start,p-start))
   if(w&&!k&&(s||glazed))solids.push(span(p,w))
   start=p+w
  }
 }
 return solids
}
const bays=hasRight?4:2
export const deckPosts=Array.from({length:bays+1},(_,i)=>650+i*(deckWidth-30)/bays)
export const solids=wallBlocks(walls),fixtures=[]
export function block(x,z,w,d){fixtures.push([x,z,w,d])}
export function roomAt(x,z){
 const i=rooms.findIndex(([,a,b,w,d],i)=>activeRoom(i)&&x>=a&&x<=a+w&&z>=b&&z<=b+d)
 if(i>=0)return i
 return z<0||z>600||x<left||x>right?-1:hasLeft&&x<620?4:hasRight&&x>1190?7:5
}
export const lamps=[
 ...(hasLeft?[[146,86],[301,136],[485,96],[144,348],[246,505],[491,345],[481,472]]:[]),
 [707,166],[858,141],[755,362],[1075,351],...(hasRight?[[869,497],[704,482]]:[[687,497],[846,460]]),[1059,449],
 ...(hasRight?[[1337,145],[1384,342],[1242,465],[1537,114],[1660,353],[1391,469],[1650,473]]:[])]
export const extra=[...(hasLeft&&hasRight?[[784,160,192],[650,248,161],[1225,72,160],[1225,122,118],[1469,475,135],[1745,57,125],[1745,293,125],[51,328,131],[51,543,131],[53,55,123],[53,259,123],[817,437,189],[863,684,224]]:[]),[1082,130,166],[824,85,54],[1118,485,138],[648,147,213],[984,482,139],[642,498,195],
 ...(hasLeft?[[45,327,79],[45,543,79],[45,55,79],[45,259,79],[541,311,185],[491,526,166],[482,42,104]]:[]),
 ...(hasRight?[[1755,57,79],[1755,293,79],[1395,553,183],[1640,523,190],[1242,545,137],[1450,436,165],[1285,250,184],[1290,318,176],[1284,46,103],[1520,172,129],[1752,467,186]]:[[912,449,178],[862,554,159]])]
