import * as T from 'three'
import {hasLeft,hasRight} from './stage.js'
const {PI,sin,cos}=Math

// All dimensions are in cm. Functions for movable pieces run while that piece
// owns the geometry, so a change of position carries its accessories with it.
export function decor({box,add,cyl,rod,tube,plant,vase,orb,pillow}){
 function turned(x,z,y,profile,finish,count=32){
  add(new T.LatheGeometry(profile.map(([r,h])=>new T.Vector2(r,h)),count),finish,x,z,y)
 }
 function bowl(x,z,y,r,k){
  turned(x,z,y,[[0,0],[.45,0],[.53,.1],[.89,.32],[1,.55],[.95,.58],[.8,.35],[.44,.12],[0,.12]].map(([u,v])=>[u*r,v*r]),k)
 }
 function cup(x,z,y,k='ivory'){
  turned(x,z,y,[[0,0],[3.3,0],[4,2],[4.3,8.5],[3.9,8.5],[3.6,2],[0,1.3]],k,24)
  cyl(x,z,y+7,3.8,.12,'coffee')
  tube([[x+4,z,y+7.5],[x+6.6,z,y+7.1],[x+6.5,z,y+3.7],[x+4,z,y+2.6]],.55,k)
 }
 function journal(x,z,y,k){
  box(x,z,y,15,20,.35,k,.1)
  box(x+.25,z+.4,y+.35,14.4,19.2,1.45,'ivory')
  box(x,z,y+1.8,15,20,.35,k,.1)
  box(x,z,y,.5,20,2,k)
  box(x+11,z,y+2.15,.42,20,.1,'walnut')
 }
 function runner(x,z,w,d,y,k='loom'){
  box(x,z,y,w,d,.72,'rug')
  add(new T.PlaneGeometry(w,d,Math.ceil(w/8),Math.ceil(d/8)).rotateX(-PI/2),k,x+w/2,z+d/2,y+.76)
 }
 function shade(x,z,y,r,h,finish){
  // Pinched pleats change the silhouette and catch side light.
  const g=new T.CylinderGeometry(.76*r,r,h,80,3,true),p=g.attributes.position
  for(let i=0;i<p.count;i++){
   const k=i%81%2 ? .94 : 1
   p.setX(i,p.getX(i)*k);p.setZ(i,p.getZ(i)*k)
  }
  g.computeVertexNormals()
  add(g,finish,x,z,y+h/2)
  cyl(x,z,y,r,.55,'brass')
  cyl(x,z,y-.12,r*.9,.2,'led')
  cyl(x,z,y+h,r*.76,.5,'brass')
 }
 function nightstand(x,z,s,width){
  const front=x+s*width/2
  for(const y of [10,33]){
   box(front+(s>0?0:-1),z-17,y,1,34,13,'oak',.35)
   box(front+(s>0?1:-2.3),z-5,y+5,1.3,10,1.5,'brass',.4)
  }
  const X=x-s*5
  if(hasLeft&&hasRight&&(x>1500||z<300)&&rod&&orb){
   vase(X,z,49,6.6,13,'sageGlaze')
   for(let j=0;j<4;j++){
    const a=2.4*j
    const u=X+7*cos(a),v=z+7*sin(a),h=82+5*sin(j)
    rod([X,z,59],[u,v,h],.18,'olive')
    for(let i=0;i<5;i++)orb(u+1.6*cos(i*2.4),v+1.6*sin(i*2.4),h+.8*sin(i),1.85,1.8,1.3,'ivory')
   }
  }else{
  cyl(X,z,49,7,1,'brass')
  vase(X,z,50,6.8,15,'sageGlaze')
  cyl(X,z,63,1.1,9,'brass')
  shade(X,z,70,12,16,'parchment')
  }
  if(z<160||z>410)journal(x+s*12-7.5,z-10,49,'pine')
  else bowl(x+s*13,z,49,6,'clay')
 }
 function bed(x,z,d,right,garden){
  const c=z+d/2,k=garden?'sage':right?'linen':'clay'
  // Individually upholstered flutes, on the inner face of the headboard.
  const n=right?9:8
  for(let j=0;j<n;j++){
   box(right?x+186:x+8,z+j*d/n+.3,51,6,d/n-.6,54,k,2.9)
  }
  for(const i of [-1,1])add(pillow(31,35,12,i+.35),i>0?'pineFabric':'honey',x+(right?145:55),c+i*d*.327,69,0,.12*i,right ? .64 : -.64)
  const edge=right?x+13:x+181
  box(edge,z+3,19,6,d-6,9,'walnut',1)
  runner(right?x-23:x+5,z-32,218,d+64,.3,'weave')
 }
 function tvWall(){
  box(620.1,63,8,2,155,234,'pine')
  for(let i=0;i<30;i++)box(622.1,65+5*i,13,1.6,3.8,227,'walnut',.35)
  for(const y of [16,238])box(623.7,66,y,.9,149,1,'led')
  for(let i=0;i<3;i++){
   box(641,64+i*51,21,.8,49,21,'oak')
   box(642,80+i*51,38,.9,16,1.1,'brass')
  }
  box(625,64,44,16,153,1,'stone')
  for(let i=0;i<2;i++)box(627,168+i,45+3*i,12,19,3,i?'ivory':'clay')
  box(627,102,45,8,61,5,'device',1)
 }
 function dining(){
  cyl(1082,130,266,8,4,'brass')
  cyl(1082,130,206,.52,60,'metal')
  cyl(1082,130,197,3.3,11,'brass')
  // An opal diffuser sits below three overlapping turned timber rings.
  for(let i=0;i<3;i++){
   const r=[29,24,16][i]
   turned(1082,130,177+i*7,[[r-2,0],[r,0],[r,.9],[r*.89,3.4],[r*.55,9],[r*.49,9],[r*.49,8],[r-2,0]],i===1?'walnut':'oak',56)
  }
  orb(1082,130,180,17,17,6,'led')
  for(const x of [1052,1112])for(const z of [111,150]){
   box(x-20,z-9,74.55,7,18,.5,'sage',.22)
   box(x-17.5,z-8,75,.9,15,.3,'brass')
   for(let i=0;i<3;i++)box(x-18.2+i*.93,z-9,75,.38,4,.3,'brass')
   const X=x+19,Z=z+(z<130?10:-10)
   turned(X,Z,74.1,[[0,0],[3.2,0],[3.65,8],[3.25,8],[3,.6],[0,.6]],'greenGlass',20)
  }
 }
 function kitchen(surfacesOnly=false){
  // Backsplash sits below the sill and on the fixed return, away from moving windows.
  for(let i=0;i<13;i++)for(let j=0;j<3;j++){
   box(1178.7,448+10*i,89+j*19,1.2,9.78,18.75,(i+2*j)%5?'pool':'seaGlass',.11)
  }
  box(1177.5,448,145,1.2,130,1,'brass')
  for(let i=0;i<2;i++)box(950.5,520+i*29,89,1,28.7,55,'stone')
  if(surfacesOnly)return
  for(const y of [145,188]){
   box(950,520,y,22,57,3,'oak',.45)
   box(967,522,y-.8,1.4,53,.8,'led')
  }
  for(let i=0;i<4;i++)bowl(961,531,148+i*2.7,9,'ivory')
  for(let i=0;i<2;i++){
   const z=549+i*16
   cyl(960,z,148,6,14+i*2,i===1?'sageGlaze':'ivory')
   cyl(960,z,162+i*2,6.3,1.8,'walnut')
  }
  plant(961,532,191,7,26)
  vase(961,553,191,8,29,'sageGlaze')
  vase(963,569,191,6,19,'clay')
  // Bread boards, a small espresso tray and a bowl of pears.
  for(let i=0;i<2;i++){
   const X=953+i*3,Z=555-i*14,H=30-i*6
   box(X,Z-10,89,2,20,H,i?'oak':'walnut',.9)
   box(X,Z-2,89+H,2,4,8,i?'oak':'walnut',.9)
   cyl(X,Z,94+H,1,2.2,'metal',1,0,PI/2)
  }
  bowl(988,550,89,13,'sageGlaze')
  for(let i=0;i<4;i++){
   const x=988+5*cos(1.57*i),z=550+5*sin(1.57*i)
   orb(x,z,96+i%2,4,4,4.6,i%2?'pear':'ochre')
   rod([x,z,100],[x+1,z,102],.32,'walnut')
  }
  runner(976,365,117,145,.24,'loom')
  box(1118.5,451,16,1.4,66,60,'black',.6)
  box(1118,455,21,1,58,37,'screen')
  for(const z of [464,504])cyl(1117,z,65,3,2,'brass',3,0,PI/2)
  box(1114,456,56,4,56,2,'steel',.6)
 }
 function desk(x,z,small){
  box(x+38,z+27,76,71,29,.28,small?'sage':'pine',.12)
  const X=x+17,Z=z+11
  cyl(X,Z,76,7,.8,'brass')
  rod([X,Z,77],[X-5,Z,109],.78,'metal')
  rod([X-5,Z,109],[X+8,Z+9,122],.83,'brass')
  orb(X-5,Z,109,2,2,2,'brass')
  cyl(X+8,Z+9,113,3,9,'pine',8)
  cyl(X+8,Z+9,112.7,6.9,.45,'led')
  cup(x+118,z+51,76,small?'clay':'ivory')
  for(let i=0;i<6;i++)box(x+54+i*5,z+35,77.04,4.25,5,.15,'steel')
 }
 function pantryShelf(x,z,w,d,y,j){
  const X=x+(w>d?j:4),Z=z+(w>d?4:j)
  if(y!==92&&y!==134){
   box(X,Z,y+3,32,32,24,(j+y)%3?'basket':'cream',1)
   if(w>d){
    box(X+10,Z-.3,y+13,12,.5,6,'walnut')
    box(X+11,Z-.65,y+14,10,.4,4,'ivory')
   }
   return
  }
  for(let i=0;i<2;i++){
   const u=X+8+(w>d?16*i:8),v=Z+8+(w>d?8:16*i),h=17+((j+i+y)%3)*4
   cyl(u,v,y+3,6.4,h,['amber','ivory','sageGlaze'][(j+i+y)%3])
   cyl(u,v,y+3+h,6.6,2,'oak')
   cyl(u,v,y+9,6.48,6,'cream')
   cyl(u,v,y+15,6.51,.5,'brass')
  }
 }
 function wardrobe(){
  box(1512,575,1,266,4,245,'walnut')
  for(const x of [1514,1601,1688,1774]){
   box(x,519,8,2.4,56,235,'oak')
   box(x+.5,518.8,48,1.5,.4,147,'led')
  }
  for(let j=0;j<3;j++){
   const X=1518+j*86
   for(let i=0;i<2;i++){
    box(X,520,11+i*15,79,51,14.4,'oak',.45)
    box(X+26,519,20+i*15,27,1.4,1.3,'brass')
   }
  }
  box(1777,419,18,3,88,215,'walnut',.8)
  box(1776.6,422,21,.4,82,209,'steel')
  for(const z of [420,505])box(1776,z,19,1,1.2,213,'led')
  runner(1538,423,211,79,.32,'weave')
 }
 function entry(){
  box(620,451,82,1.3,104,126,'walnut')
  for(const z of [455,549])box(622.35,z,87,1.3,1,116,'led')
  box(621,454,211,11,98,2,'oak')
  box(628,457,210,1.2,92,.8,'led')
 }
 function bench(left,w){
  box(left,578,51,w,1.8,160,'pine')
  for(let i=0;i<12;i++)box(left+1+i*(w-6)/11,575,52,4,3,159,'oak')
  for(const x of [left+11,left+w/2,left+w-11]){
   box(x-1.5,569,158,3,7,3,'brass');box(x-1.5,569,158,3,2,7,'brass')
  }
  box(left,551,211,w,28,4,'oak',.65)
  box(left+4,555,210,w-8,1,.8,'led')
  box(left+4,555,215,35,23,23,'basket',1.8)
  plant(left+w-15,564,215,7,30)
  box(left+5,538,48,27,38,3,'clay',1)
  for(let i=0;i<3;i++)box(left+9+i*6,537,49,1.5,39,2.4,'linen',.45)
  for(let i=0;i<4;i++){
   const x=left+10+i*13
   box(x,542,8,11,26,3,'ivory',1.4)
   box(x,544,11,11,24,6,i<2?'walnut':'sage',2.8)
   for(const z of [552,555,558])box(x+2,z,16.9,7,.8,.42,'linen')
  }
 }
 function pictureLight(x,z,y,dir){
  for(const offset of [-11,11])rod([x+offset,z,y],[x+offset,z+dir*9,y+3],.65,'brass')
  box(x-21,z+dir*9-1.6,y+1,42,3.2,3,'brass',1)
  box(x-20,z+dir*9-1,y+.9,40,2,.4,'led')
 }
 function walls(surfacesOnly=false){
  // A quiet mineral surround behind the stove, with a thin bronze reveal.
  box(764,20.2,6,124,1.5,262,'travertine')
  for(const x of [765,886])box(x,21.7,7,1,1,260,'brass')
  box(766,21.7,146,120,.5,.5,'walnut')
  if(hasLeft){
   box(20.1,21,6,1.4,258,263,'moss')
   for(let i=0;i<14;i++)box(21.5,23+18.2*i,9,1,1.1,114,'oak')
   box(21.6,23,124,2,254,1.4,'brass')
   box(21.7,23,125.5,1,254,.8,'led')
   box(20.1,291,130,1.2,288,139,'plasterRose')
   if(!surfacesOnly){
    pictureLight(528,290,203,1)
    runner(387,311,190,71,.48,'loom')
    runner(423,433,124,87,.3,'weave')
    box(374,541,174,221,1.2,1.5,'led')
   }
  }
  if(hasRight){
   box(1495.1,21,8,1.3,266,258,'moss')
   for(const z of [48,57,66,75,84,255,264,273])box(1496.4,z,10,1.5,3.4,254,'oak')
   for(const z of [98,248])box(1496.6,z,64,1.1,1.6,117,'led')
   box(1496.5,106,65,1.4,138,4,'walnut')
   box(1202,276.6,6,169,1.2,263,'moss')
   if(surfacesOnly)return
   pictureLight(1285,276,202,-1)
   pictureLight(1282,289,197,1)
   runner(1212,309,246,64,.28,'weave')
   // Pinboard on the solid office wall, out of the window and door reveals.
   if(!hasLeft){
   box(1200.1,39,110,2.3,121,81,'walnut')
   box(1202.4,41,112,1,117,77,'basket')
   for(const [z,y,w,h,k] of [[48,148,24,32,'ivory'],[79,151,35,25,'sage'],[122,143,24,37,'cream'],[65,119,38,21,'linen'],[119,119,23,18,'clay']]){
    box(1203.5,z,y,.35,w,h,k)
    orb(1204,z+w/2,y+h-2,1,1,1,'brass')
    for(let i=0;i<3;i++)box(1203.9,z+3,y+3+i*2,.18,w-7-i*2,.45,'walnut')
   }
   }
   wardrobe()
  }
 }
 function washrooms(){
  if(hasRight){
   // A narrow brass towel warmer and a pair of folded bath sheets.
   for(const x of [1376,1424])cyl(x,415,65,1,137,'brass')
   for(let j=0;j<12;j++)rod([1376,415,74+j*11],[1424,415,74+j*11],.8,'brass')
   for(const [x,y,k] of [[1379,140,'linen'],[1401,162,'sage']]){
    box(x,417,y-54,20,2.8,56,k,1.2)
    box(x,419.8,y-49,20,.2,1.4,'basket')
    box(x,414,y,20,5.8,2.5,k,1)
   }
   box(1200.2,411,8,1.1,166,107,'travertine')
   box(1283.5,411,8,1.3,166,107,'travertine')
   for(const x of [1200.3,1283.4])box(x,411,115,1.4,166,1.4,'brass')
   for(const x of [1376,1414]){
    rod([x,579,228],[x,569,228],1.2,'brass')
    orb(x,567,228,6.8,6.8,6.8,'led')
   }
   for(const x of [1214,1271]){
    cyl(x,564,149,1,3,'brass')
    orb(x,564,146,3.3,3.3,3.3,'led')
   }
  }else{
   for(const z of [422,477])box(936,z,119,1.2,1.3,94,'led')
   box(758,578,8,88,.8,87,'travertine')
   for(const z of [556,571]){
    rod([755,z,151],[762,z,151],.9,'brass')
    box(761,z-6,101,2,12,51,z===556?'sage':'linen',.9)
    box(763,z-6,105,.24,12,1,'ochre')
   }
  }
 }
 function terraceSeat(x,id){
  add(pillow(47,32,12,id),'linen',x,-135,62,-1.05,PI)
  add(pillow(33,31,11,id+1),id===960?'clay':'sage',x-13,-149,58,-.87,PI-.25)
 }
 function coffee(x){
  cup(x-18,-137,42,'ivory');cup(x+14,-157,42,'sageGlaze')
  cyl(x+13,-131,42,7,1,'brass')
  for(let i=0;i<4;i++)cyl(x+13+6*cos(i*PI/2),-131+6*sin(i*PI/2),43,.45,16,'metal')
  cyl(x+13,-131,43,3.6,10,'ivory')
  orb(x+13,-131,54,1.1,1.1,2.2,'led')
  cyl(x+13,-131,59,7.3,2,'metal')
 }
 return {nightstand,bed,tvWall,dining,kitchen,desk,pantryShelf,entry,bench,walls,washrooms,terraceSeat,coffee,runner}
}
