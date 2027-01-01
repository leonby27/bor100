import {roughIn} from './roughIn.js'
import {studio} from './studio.js'
import {decor} from './decor.js'
import {hasLeft,hasRight,left,right,mid,span,deckWidth} from './stage.js'
import {bathtub} from './bath.js'
import * as T from 'three'
import {walls as originalWalls,lamps,tiledRooms,hob,deckPosts,entryDeck,entryStep} from './layout.js'
const {cos,sin,PI}=Math
export function build({level,walls=originalWalls,furnishing,facade,layer,piece,block,box,cyl,add,plant,vase,piping,curtain,books,solid,pillow,blanket,rand}){

 const plane=(x,z,w,d,y,k,up=true)=>add(new T.PlaneGeometry(w,d,Math.ceil(w/6),Math.ceil(d/6)).rotateX(up?-PI/2:PI/2),k,x+w/2,z+d/2,y)
 const orb=(x,z,y,w,d,h,k)=>add(new T.SphereGeometry(1,20,12).scale(w,d===0?w:h,d||w),k,x,z,y)
 const rod=(a,b,r,k)=>{
  let A=new T.Vector3(a[0],a[2],a[1]),B=new T.Vector3(b[0],b[2],b[1]),v=B.clone().sub(A),m=A.add(B).multiplyScalar(.5)
  add(new T.CylinderGeometry(r,r,v.length(),10).applyQuaternion(new T.Quaternion().setFromUnitVectors(new T.Vector3(0,1,0),v.normalize())),k,m.x,m.z,m.y)
 }
 const tube=(pts,r,k)=>add(new T.TubeGeometry(new T.CatmullRomCurve3(pts.map(([x,z,y])=>new T.Vector3(x,y,z))),22,r,9),k,0,0,0)
 const art=(x,z,y,w,h,ang,warm=false)=>{
  const panel=(size,key,off)=>box(x+sin(ang)*off-(w-size)/2,z+cos(ang)*off-1,y-(h-size)/2,w-size,2,h-size,key,0,0,ang)
  panel(0,'walnut',0);panel(2.6,'ivory',.65)
  const print=home&&x>1700?'forestArt':x===22&&z<280?'herbarium':x===1285?'abstract':x===1322||x===1283?'herbarium':warm?'dunes':'hills'
  add(new T.PlaneGeometry(w-12,h-12),print,x+sin(ang)*1.8,z+cos(ang)*1.8,y,0,ang)
 }
 const home=hasLeft&&hasRight?studio({box,add,cyl,rod,tube,vase,plant,block,orb}):null
 const finish=decor({box,add,cyl,rod,tube,plant,vase,orb,pillow})
 const osb=level?.osb,rough=level?.rough,finished=!level||level.finished
 // Structure, continuous reveals and glazing
 add(solid(span,30,600,0,60),'stone',mid,300,-15.3)
 plane(left,0,span,600,0,osb?'osb':rough?'screed':'floor')
 if(!finished)layer('Roof')
 plane(left,0,span,600,270,osb?'osb':rough?'drywall':'top',false)
 if(!finished)layer('')
 if(finished)for(const [x,z,w,d] of tiledRooms){
  for(let i=0;i<w;i+=60)for(let j=0;j<d;j+=60)plane(x+i,z+j,Math.min(w-i,60)-.26,Math.min(d-j,60)-.26,.29,'tile')
 }
 function buildWall([axis,x,z,len,t,opens],index){
  facade(index<4?index:null)
  const v=axis==='z',p0=v?z:x,end=p0+len,ext=index<4,sign=index===0||index===2?-1:1
  const part=(p,w,y,h,u=0,d=t,k='paint',r=0)=>{if(w>0&&h>0)return v?box(x+u,p,y,d,w,h,k,r):box(p,z+u,y,w,d,h,k,r)}
  function span(p,w,y,h){
   if(h<=0||w<=0)return
   part(p,w,y,h,0,t,osb?'osb':rough?'drywall':'paint')
   if(!y&&finished){for(const u of [-1.1,t])part(p,w,.2,7,u,1.1,'cream')}
   if(ext&&!osb){
    const u=sign>0?t:-2
    part(p,w,y,h,u,2,'exterior')
    for(let i=p+3;i<p+w-1;i+=11)part(i,2.1,y,h,u+(sign>0?2:-2),2,'shade')
   }
  }
  let last=p0
  for(const [p,w,s,h,kind,leaf] of [...opens,[end,0]]){
   span(last,p-last,0,270);last=p+w;if(!w)break
   span(p,w,0,s);span(p,w,s+h,270-s-h)
   if(level&&(!level.glazed||kind==='pass'&&!finished))continue
   if(kind==='pass'){
    const jamb=leaf?(w-leaf.width)/2-.3:2.3,head=leaf?4:3
    for(const a of [p,p+w-jamb])part(a,jamb,0,h,-.7,t+1.4,'oak')
    part(p,w,h-head,head,-.7,t+1.4,'oak')
    continue
   }
   for(let a of [p,p+w-5])part(a,5,s,h,4,11,'metal')
   part(p,w,s+h-5,5,4,11,'metal');part(p,w,s,1.7,4,11,'metal')
   // The oak cap sits 2 mm above the plaster and cladding, under the frame.
   if(s&&finished)part(p-1,w+2,s-2.8,3,-3,t+6,'oak')
   if(kind)continue
   const n=w>118?2:1
   for(let i=0;i<n;i++){
    const a=p+i*w/n,b=w/n
    part(a+3,b-6,s+2,h-5,9,1,'glass')
    for(let j of [a+2,a+b-4])part(j,2,s,h,7,5,'metal')
    if(s&&w>90)part(a+7,2.1,s+h*.5,14,sign>0?3:12,5,'brass')
   }
  }
 }
 walls.forEach(buildWall)
 facade(null)
 // Low base and two simple roof pitches, gable ends and edge trim
 layer('Roof')
 const rise=147,angle=Math.atan2(rise,300)
 box(left-7,-8,271.5,span+14,616,9,'roof')
 for(const s of [-1,1]){
  const D=342/cos(angle),a=s*angle
  add(solid(span+80,10,D,0,42),'roof',mid,300+s*171,427-171*rise/300,a)
  for(let i=left-38;i<right+41;i+=46)add(solid(2.4,2.2,D,0,80),'metal',i,300+s*171,427-171*rise/300+6.6,a)
  for(const xx of [left+1,right-3]){
   for(let j=0;j<50;j++)box(xx,s<0?294-j*6:300+j*6,277,2,6,147-j*2.94,osb?'osb':'exterior')
  }
 }
 for(const [x,z,w,d] of [[635,-300,deckWidth,300],entryDeck]){
  layer(z<0?'Deck':'')
  box(x,z,-28,w,d,23,'shade')
  for(let j=0;j<d;j+=15)box(x,z+j,-5,w,Math.min(14.55,d-j),4,'deck',.5)
 }
 const [sx,sz,sw,sd]=entryStep
 box(sx,sz,-28,sw,sd,13,'deck',.5)
 layer('Deck')
 box(644,-338,-28,190,38,13,'deck')
 // The deck runs 3 m out into the garden. Keep the stair bay unobstructed.
 const bays=deckPosts.length-1
 for(const x of deckPosts){
  block(x-6,-293,12,12)
  box(x-6,-293,-1,12,12,231,'oak',.6)
  box(x-6.5,-293.5,0,13,13,12,'metal',.3)
 }
 layer('Canopy')
 box(635,-294,219,deckWidth,14,15,'oak')
 box(635,-16,247,deckWidth,12,13,'oak')
 const pitch=-Math.atan2(28,286),width=deckWidth+16
 for(let i=0;i<=bays*5;i++){
  const x=635+i*deckWidth/(bays*5)
  box(x-3,-310,247,6,314,10,'oak',0,pitch)
  if(finished&&i%5===2)cyl(x,-156,245,5,2,'led')
 }
 box(627,-314,257,width,316,5,'roof',0,pitch)
 for(let x=631;x<627+width;x+=46)box(x,-314,262,2,316,2,'metal',0,pitch)
 box(627,-315,237,width,4,13,'metal')
 layer('')
 const [ex,ez,ew]=entryDeck
 layer('Roof')
 box(ex-2,ez+1,243,ew+4,142,9,'roof')
 if(finished)for(let x=ex+2;x<ex+ew-6;x+=9)box(x,604,240,7,136,3,'exterior')
 if(finished)for(const x of [615,755,895])cyl(x,671,239,6,1.5,'led')
 layer('')
 if(finished)for(const x of [615,755]){
  box(x-4,604,128,8,7,39,'metal',1)
  box(x-3,611,132,6,1,31,'led')
 }
 if(rough)roughIn({box,rod,tube,cyl})
 if(!finished)return
 if(!level||level.furnished)furnishing?.()
 // Fixed bench and planter to the right of the outward-opening door.
 if(!level||level.furnished){
  block(778,611,122,46)
  for(const x of [789,885]){
   for(const z of [613,650])box(x,z,-1,4,4,41,'metal',.4)
   box(x,611,39,4,46,3,'metal',.4)
   box(x,611,42,4,3,40,'metal',.3)
  }
  for(let i=0;i<5;i++)box(778,611+i*9.3,42,122,8.5,3,'oak',.6)
  for(let i=0;i<3;i++)box(778,614,52+i*11,122,3,10,'oak',.6)
  block(910,617,38,38)
  plant(929,636,-1,19,116)
 }
 // Architectural accents
 for(const [x,z] of lamps){cyl(x,z,268,6.8,2,'cream');cyl(x,z,267.6,5.6,.4,'led')}
 if(level&&!level.furnished){
  finish.walls(true)
  finish.kitchen(true)
  return
 }
 function drapes(opens){
  facade(0)
  for(const [a,w] of opens.filter(([a,w,s,h,k])=>a<360||a>=850&&a<1180||k==="terrace")){
  const b=a+w
  const left=Math.max(a-31,a<600?20:a<1200?851:1495)
  const right=Math.min(b+31,b<600?356:b<1200?1180:1780)
  box(left,28,265,right-left,3,3,'metal')
  for(let xx of [Math.max(a-9,left+15),Math.min(b+10,right-15)])curtain(xx,29,30,265)
  }
  facade(null)
 }
 drapes(walls[0][5])
 if(home){facade(1);home.rear(walls[1][5],curtain);facade(null)}
 function slats(x,z,d,sign=1,h=270){
  box(x,z,0,2,d,h,'walnut')
  for(let n=0;n<d-2;n+=4.5)box(x+(sign===1?2:-2),z+n,0,2,3.55,h,'oak')
 }
 function suiteDecor([p,w,s,h]){
  facade(3)
  for(const [a,b] of (s>132?[[31,319]]:[[31,Math.min(319,p-2)],[Math.max(31,p+w+2),319]])){
   if(b-a<4)continue
   slats(1778,a,b-a,-1,130)
   box(1775,a,130,3,b-a,1,'led')
  }
  if(home)for(const [a,b] of (s>269||s+h<131?[[32,317]]:[[32,Math.min(p,317)],[Math.max(p+w,32),317]])){
   if(b>a)box(1778.5,a,131.4,1.35,b-a,138.4,'moss')
  }
  if(home?(p>253||p+w<97||s>231||s+h<144):(p>234||p+w<116||s>226||s+h<148))art(home?1777.8:1778,175,187,home?153:115,home?85:74,-PI/2,false)
  facade(null)
 }
 function bed(x,z,d,right=false,id=right?'master':'guest'){
  const garden=id==='child'
  piece(id,right?'Кровать · 180 × 200':'Кровать · 160 × 200')
  block(x,z,200,d)
  const c=z+d/2,s=right?-1:1,x0=right?x+200:x,px=v=>x0+s*v
  box(x,z,8,200,d,24,'oak',2)
  box(x,z,31,200,d,21,'linen',6)
  box(x0+(right?-9:0),z-2,12,9,d+4,91,'upholstery',4)
  for(let i of [-1,1])add(pillow(46,71,19,i),'linen',px(35),c+i*d*.242,61,0,i*.05,-s*.2)
  add(blanket(143,d,32,1.8),'linen',px(129),c,60)
  add(blanket(home?64:48,d+6,32,3.7),home?(right?'plaid':garden?'grove':'ochreThrow'):garden?'sage':right?'clay':'basket',px(159),c,65)
  add(pillow(37,54,15,3),garden?'clay':'sage',px(59),c,65,0,0,-s*.44)
  home?.sleep(x,z,d,right,garden)
  finish.bed(x,z,d,right,garden)
  for(const Z of garden?[55,259]:[z-28,z+d+28]){
   const X=px(right?20:25),w=garden?40:42
   piece(id+(Z<z?'A':'B'),'Прикроватная тумба',id)
   block(X-w/2,Z-20,w,40)
   // Recess the carcass by 1 mm so the metal reveal has its own surface.
   box(X-w/2+.1,Z-19.9,5,w-.2,39.8,44,'walnut',1.5)
   box(X-w/2,Z-20,31,w,40,.75,'metal');finish.nightstand(X,Z,s,w)
  }
  piece()
  if(right){suiteDecor(walls[3][5][0]);return}
  if(garden){art(22,c,176,112,71,PI/2,true);return}
  slats(20,z-56,d+112,s,130)
  box(22,z-56,130,3,d+112,1,'led')
  art(22,c,187,115,74,PI/2,true)
 }

 if(hasLeft||hasRight){
  if(hasLeft)bed(20,355,160)
  if(hasRight)bed(1575,85,180,true)
  if(hasLeft)bed(20,78,160,false,'child')
  if(hasRight){
   // Wall-mounted 55-inch screen opposite the bed, centred at 120 cm.
   block(1495,113,6,124)
   box(1495,154,107,3,42,26,'metal',.5)
   box(1498,113,84.5,2.7,124,71,'black',.8)
   box(1500.7,114,85.5,.3,122,69,'screen')
  }
  function cabinet(x,z,w,d,h=238,side=false,reverse=false,front='cream'){
   block(x,z,w,d);box(x,z,1,w,d,h,'oak')
   const n=Math.max(1,Math.round((side?d:w)/49))
   for(let i=0;i<n;i++){
    if(side){
     const fx=reverse?x+w:x-2
     box(fx,z+i*d/n,4,2,d/n-.65,h-5,front,.3);box(fx+(reverse?2:-2),z+(i+.85)*d/n,79,2,2,53,'brass')
    }else{
     const fz=reverse?z-2:z+d
     box(x+i*w/n,fz,4,w/n-.6,2,h-5,front,.3);box(x+(i+.86)*w/n,fz+(reverse?-2:2),79,2,2,53,'brass')
    }
   }
  }
  if(hasLeft){
   piece('closet','Шкаф у сада');cabinet(475,220,125,60,224,false,true)
   piece('wardrobe','Шкаф в спальне');cabinet(300,396,60,180,238,true,false,home?'pine':'cream');piece()
  }
  if(hasRight){piece('entryCloset','Шкаф в прихожей');cabinet(880,432,60,146,250,true);piece()}
  function rack(x,z,w){
   block(x,z,w,56)
   for(const y of [6,43,199,244])box(x,z,y,w,56,3,'oak')
   for(const xx of [x,x+w-2])box(xx,z,0,2,56,246,'oak')
   cyl(x+w/2,z+29,181-w/2,1.5,w,'brass',1.5,0,PI/2)
   for(let i=10;i<w-6;i+=9+rand()*5){
    const H=80+rand()*41
    tube([[x+i,z+30,183],[x+i,z+27,184],[x+i,z+26,179],[x+i,z+29,175]],.55,'brass')
    const m=['clothes','linen','sage','walnut','upholstery','mat'][Math.floor(rand()*6)]
    rod([x+i,z+29,175],[x+i,z+9,164],1,'oak')
    rod([x+i,z+29,175],[x+i,z+49,164],1,'oak')
    const coat=new T.CylinderGeometry(1,1,1,28,14),p=coat.attributes.position
    for(let j=0;j<p.count;j++){
     const t=.5-p.getY(j),u=p.getX(j),v=p.getZ(j),q=Math.min(1,t*7)
     p.setXYZ(j,u*(2.3+t*1.1)+.75*sin(12*v+t*3+i)+.6*t*sin(i),-t*H+1.55*sin(v*4+i)*t,v*(8+13*q+t*1.5)+.6*sin(i+t*5))
    }
    coat.computeVertexNormals();add(coat,m,x+i,z+29,175,0,.06*sin(i))
    const L=H*(rand()<.4?.28:.59)
    for(let sign of [-1,1]){
     const Z=z+29+sign*20
     add(new T.CylinderGeometry(5,3.6,L,14,8).scale(.7,1,1),m,x+i,Z,164-L/2,-sign*.09,0,sin(i)*.035)
     orb(x+i,Z-sign*2,163,3.6,5.2,5,m)
    }
   }
   for(let j=6;j<w-34;j+=40){box(x+j,z+3,202,33,45,27,'basket',1);box(x+j+10,z+2,217,12,1,4,'cream')}
   box(x+3,z+4,198,w-6,1,1,'led')
  }

  if(hasRight)rack(1511,519,268)
  if(hasLeft)for(const [x,z,w,d] of [[370,540,230,40],[370,415,40,125],[560,415,40,125]]){
   block(x,z,w,d)
   for(const a of [x,x+w-3])for(const b of [z,z+d-3])box(a,b,0,3,3,222,'walnut')
   for(let y=8;y<220;y+=42){
    box(x,z,y,w,d,3,'oak')
    for(let j=6;j<Math.max(w,d)-34;j+=44){
     if((j+y)%6===0)continue
     finish.pantryShelf(x,z,w,d,y,j)
    }
   }
  }
 }
 // Living room
 piece('sofa',home?'Угловой диван и столик':'Угловой диван',null,823.5,205)
 block(725,198,197,72);block(850,140,72,61)
 finish.runner(667,126,259,168,.21,'loom')
 for(const [x,z,w,d] of [[725,198,197,72],[850,140,72,65]]){
  for(const u of [x+6,x+w-6])for(const v of [z+7,z+d-7])cyl(u,v,0,3,14,'walnut')
  box(x,z,10,w,d,21,'upholstery',4)
 }
 for(let i=0;i<3;i++){
  const x=725+i*65.6
  box(x,198,28,65,58,18,'upholstery',6);piping(x+32,227,38,64,56)
  box(x,253,22,65,17,50,'upholstery',5)
  box(x+1,240,42,63,18,40,'linen',8,-.165)
 }
 box(850,141,28,58,57,18,'upholstery',6)
 box(906,140,21,16,115,53,'upholstery',5)
 box(891,141,43,17,65,41,'linen',8,0,0,-.17)
 add(pillow(42,43,16,1),'clay',759,225,61,-1,.3)
 add(pillow(35,47,14,3),'basket',817,231,58,-1.1,-.15)
 add(pillow(40,38,15,2),'sage',868,223,62,-1,-.38)
 for(let i=0;i<4;i++)box(732+i*5,195,46.6,5.2,38,1.2,i===1?'basket':'sage',.5)
 box(732,194,16,20,1.6,31,'sage',.65)
 for(let i=0;i<12;i++)cyl(733+i*1.6,194,12,.35,5,'linen')
 home?.sofa()
 piece('tv','ТВ и тумба')
 finish.tvWall()
 box(620,63,19,21,155,25,'walnut',1.2);block(620,63,21,155)
 box(625,69,69,4.7,144,82,'black',1.3);box(629.8,70,70,.25,142,80,'screen')
 plant(631,80,45,7,30);vase(632,201,45,7,17,'ceramic')
 piece()
 home?.living()
 box(781,23,.4,86,103,3,'stone',.7)
 block(793,27,61,52)
 cyl(824,51,3.4,22,74,'black',22,0,0,.92)
 box(805,68,22,38,6,40,'black',3)
 box(808,74,26,32,.6,32,'device',.15)
 for(const y of [5,17,75])cyl(824,51,y,22.3,1.3,'metal',22.3,0,0,.93)
 box(805,73,30,1,2,24,'steel');box(804,75,31,2,2,21,'metal',.8)
 box(817,71,13,14,2,1.8,'steel')
 for(let j=0;j<3;j++)rod([810,75.2,28+3*j],[837,75.2,32-j],1.6,'walnut')
 cyl(824,51,76,7.8,386,'black')
 cyl(824,51,461,13,4,'metal');cyl(824,51,264,12,6,'metal')
 function chair(x,z,a){
  block(x-20,z-20,40,40)
  for(const i of [-1,1])for(const j of [-1,1])cyl(x+i*15,z+j*15,0,2,43,'walnut',1.45,-j*.12,i*.12)
  box(x-20,z-20,40,40,40,5,'oak',2)
  box(x-20,z-20,44,40,40,6,'upholstery',2.9)
  for(let i of [-1,1])cyl(x+sin(a)*17+cos(a)*i*15,z+cos(a)*17-sin(a)*i*15,43,1.4,32,'walnut')
  const g=solid(44,20,5,2.4,3),p=g.attributes.position
  for(let j=0;j<p.count;j++){let u=p.getX(j)/22;p.setZ(j,p.getZ(j)-u*u*7)}
  g.computeVertexNormals();add(g,'oak',x+sin(a)*21,z+cos(a)*21,75,-.13,a)
 }
 piece('table','Обеденный стол')
 box(1022,93,70,120,75,4,'oak',1.95);block(1022,93,120,75)
 for(let i of [1032,1132])for(let j of [103,158])cyl(i,j,0,3.4,70,'walnut',2.5)
 for(let x of [1052,1112])for(let z of [72,189]){
  piece('chair'+x+z,'Обеденный стул','table')
  chair(x,z,z<130?PI:0)
  piece('table')
  const Z=z<130?111:150
  cyl(x,Z,74.1,16,.3,'basket')
  cyl(x,Z,74.4,12,1.6,'ivory',9)
  cyl(x,Z,76,8,4,'sageGlaze',5);cyl(x,Z,80,7.3,.14,'ivory')
  box(x+14,Z-9,74.6,1.3,18,.5,'steel',.2)
 }
 vase(1082,130,74,8,19,'ceramic')
  // Spreading stems, paired eucalyptus leaves and small ivory blossoms.
  for(let i=0;i<11;i++){
    const a=2.4*i,r=12+8*sin(i*3.6),height=29+9*cos(i*2.7)
    const at=t=>[1082+cos(a)*(2+r*t*t),130+sin(a)*(2+r*t*t),91+height*t]
    tube([at(0),at(.36),at(.75),at(1)],.168,'olive')
    for(let j=1;j<=6;j++){
      const [x,z,y]=at(.16+.12*j)
      const b=a+(j%2?1:-1)*1.3
      const leaf=new T.PlaneGeometry(1,1,4,6),p=leaf.attributes.position
      for(let l=0;l<p.count;l++){
        const t=p.getY(l)+.5,u=p.getX(l)
        p.setXYZ(l,u*4.4*(.01+sin(t*PI)**.63),t*6.8,sin(t*PI)*.91-u*u*.9)
      }
      leaf.computeVertexNormals()
      add(leaf,j%3?'olive':'foliage',x,z,y,.85+.4*cos(j+i),b,j*.09)
    }
    const [x,z,y]=at(1)
    if(i%3)for(let f=0;f<3;f++){
      const u=x+cos(2.1*f)*1.34,v=z+sin(2.1*f)*1.34,h=y+.67*f
      for(let k=0;k<6;k++){
        const b=k*PI/3
        add(new T.SphereGeometry(1,6,4).scale(.57,.24,1.08),'ivory',u+sin(b)*.98,v+cos(b)*.98,h,-.51,b)
      }
      cyl(u,v,h,.48,.56,'ochre')
    }
  }

 finish.dining()
 piece('fig','Напольное растение')
 plant(1150,53,0,16,138);block(1135,35,32,32)
 piece()
 art(1178,129,148,70,96,-PI/2,true)
 function desk(x,z,study=false){
  const id=study?'study':'desk'
  piece(id,study?'Стол у сада':'Стол с монитором')
  const w=140,d=60
  block(x,z,w,d);box(x,z,72,w,d,4,'oak',1.2)
  for(let X of [x+6,x+w-6])for(let Z of [z+6,z+d-6])cyl(X,Z,0,2.4,72,'walnut')
  piece(study?'smallSeat':'seat','Рабочий стул',id);chair(x+70,z+(study?95:84),0);piece(id)
  const X=x+70
  box(X-12,z+8,76,24,16,2,'steel',.5);cyl(X,z+15,78,2,23,'steel')
  box(X-31,z+16,88,62,4,37,'steel',1.3);box(X-30,z+19.9,89,60,.32,35,'screen')
  box(X-20,z+32,76,40,11,1,'metal',.45);orb(X+30,z+38,77,3,5,1.6,'metal')
  if(home)add(new T.PlaneGeometry(59.6,34.6),'forestArt',X,z+20.26,106.5)
  finish.desk(x,z,study)
  books(x+7,z+20,76);plant(x+120,z+36,76,7,28)
 }
 if(hasLeft){
  desk(460,20,true);piece()
  art(528,290,153,100,83,0,true)
 }
 if(hasRight){
  desk(1265,22)
  piece('shelves','Низкая тумба · 120 × 35 см')
  block(1448,27,35,120)
  for(const y of [5,36,68])box(1448,27,y,35,120,3,'oak')
  for(const z of [27,85,144])box(1448,z,0,35,3,70,'oak')
  for(let i=0;i<11;i++)box(1452,31+i*4.4,39,23,4,18+rand()*9,['clay','linen','sage','mat'][i%4])
  plant(1465,51,71,10,43);vase(1465,122,71,9,24,'ivory')
  piece('studySofa','Диван · 160 × 80 см')
  finish.runner(1209,163,159,108,.3,'weave')
  block(1205,196,160,80)
  for(const x of [1214,1356])for(const z of [205,267])cyl(x,z,0,3,15,'walnut')
  box(1205,196,12,160,80,19,'pineFabric',5)
  box(1205,259,22,160,17,58,'pineFabric',6)
  for(const x of [1205,1352])box(x,196,22,13,72,41,'pineFabric',5)
  for(const x of [1218,1285]){
   box(x,196,29,67,61,17,'pineFabric',6)
   box(x,241,43,67,18,40,'linen',7,-.165)
  }
  add(pillow(39,38,16,2),'honey',1241,225,61,-1,-.38)
  add(pillow(32,32,14,1),'clay',1320,226,60,-.94,.28)
  piece()
  art(1285,276,158,108,68,PI)
  art(1282,290,151,110,70,0)
  block(1300,520,60,60)
  box(1300,520,1,60,60,85,'ceramic',1.25)
  cyl(1330,519,44,22,4,'steel',22,PI/2)
  add(new T.TorusGeometry(18,2,10,36),'metal',1330,516,46)
  cyl(1330,516,45.5,17,1,'greenGlass',17,PI/2)
  box(1308,519,72,28,1,8,'device');cyl(1346,517,74.5,4,3,'steel',4,PI/2)
 }
 // Kitchen and washrooms
 function basin(x,z,k='ceramic'){
  box(x-22,z-16,89,44,32,1,k);cyl(x,z,90.01,2.35,.2,'metal')
  for(let dx of [-22,20])box(x+dx,z-16,89,2,32,8,k,.8)
  for(let dz of [-16,14])box(x-21,z+dz,89,42,2,8,k,.8)
  tube([[x,z+21,89],[x,z+21,114],[x,z+5,115],[x,z+4,109]],1.3,'steel')
 }
 block(950,520,230,60);block(1120,388,60,60);block(1120,448,60,72)
 box(950,521,6,170,58,79,'oak');box(1120,448,6,60,132,79,'oak')
 for(let i of [1011,1065])box(i,520,6,53,2,79,'putty',.3)
 box(1119,449,7,2,70,78,'putty',.3)
 for(const y of [7,33,59]){
  box(951,520,y,58,2,25.4,'putty',.3);box(963,518,y+21,34,2,1.2,home?'brass':'metal')
 }
 box(950,520,85,170,60,4,'limestone',.5);box(1120,448,85,60,132,4,'limestone',.5)
 basin(1053,550,'steel')
 box(hob.x,hob.z,89,hob.depth,hob.width,1,'device',.45)
 for(const [x,z,r] of hob.zones){
  add(new T.TorusGeometry(r,.21,6,56),'steel',x,z,90.05,PI/2)
  box(x-1.6,z-.1,90.01,3.2,.2,.05,'steel')
  box(x-.1,z-1.6,90.01,.2,3.2,.05,'steel')
 }
 for(const z of [466,473,495,502])cyl(1127.5,z,90.01,.7,.08,'steel')
 box(1127.3,478,90.01,.4,12,.06,'steel')
 box(1120,388,0,59,60,219,'steel',1.5)
 for(let y of [76,169])box(1119,389,y,1,58,1,'metal')
 box(1143,448,148,37,129,101,'cream')
 for(let i=0;i<3;i++)box(1141,448+i*43,149,2,42.5,99,'ivory',.3)
 box(1143,451,147,2,123,1,'led');box(1135,454,144,45,60,4,'steel')
 plant(1100,557,89,9,37)
 function vanity(x,w){
  block(x,535,w,45)
  box(x,536,30,w,43,55,'oak',1);box(x,535,85,w,44,4,'stone',.6)
  box(x,535,60,w,1,1,'walnut');basin(x+w*.5,554)
  box(x,577,119,w,2,95,'metal',1)
  box(x,575,118,w,1,1,'led')
 }
 if(hasRight)vanity(1365,60)
 function wc(x,z,a){
  const X=x+sin(a)*21,Z=z+cos(a)*21
  box(X-18,Z-8,0,36,16,80,'ceramic',3,0,a)
  add(new T.CylinderGeometry(17,12,39,32,5).scale(1,1,1.32),'ceramic',x,z,19.5,0,a)
  add(new T.CylinderGeometry(17.5,17.5,3,44).scale(1,1,1.36),'ceramic',x-sin(a)*7,z-cos(a)*7,41,0,a)
  cyl(X,Z,80,2.8,.4,'steel')
  block(x-(a?31:18),z-(a?18:31),a?62:36,a?36:62)
 }
 if(hasRight){
  wc(1242.5,549,0)
  bathtub({add,box,rod,tube,cyl,block})
  for(const [x,z] of [[1419,570]]){
    cyl(x,z,89,3.1,10,'amber');cyl(x,z,99,1.3,3,'metal')
    box(x-1,z-5,102,2,6,1,'metal',.3)
  }
 }
 if(!hasRight){
  wc(802,549,0)
  block(895,420,45,60)
  box(896,420,28,43,60,57,'oak',1);box(895,420,85,45,60,4,'stone',.6)
  box(900,425,89,33,50,2,'ceramic',1)
  for(const x of [900,931])box(x,425,90,2,50,6,'ceramic',.7)
  for(const z of [425,473])box(900,z,90,33,2,6,'ceramic',.7)
  cyl(915,450,91,2,.4,'metal')
  tube([[936,450,89],[936,450,114],[916,450,115],[915,450,110]],1.3,'steel')
  box(937,420,119,2,60,95,'metal',1);box(936,420,118,1,60,1,'led')
  block(850,490,90,90)
  box(850,490,0,90,90,6,'ivory',2)
  box(850,491,6,1,88,198,'glass')
  box(851,490,6,88,1,198,'glass')
  for(const x of [851,896,938])cyl(x,491,6,1,198,'metal')
  for(const y of [6,202]){
   box(850,490,y,90,2,2,'steel');box(850,490,y,2,90,2,'steel')
  }
  box(892,488,98,1.6,3,22,'metal')
  cyl(920,559,6,4,.5,'steel');cyl(935,525,90,1.5,117,'steel')
  rod([935,525,207],[903,525,207],1.3,'steel')
  cyl(903,525,203,12,4,'metal');box(934,514,95,5,22,6,'steel',1)
 }
 box(644,490,.4,80,77,1.2,'mat')
 // Entry mirror faces the bench and wardrobe.
 box(620,455,87,2,96,116,'oak',1)
 box(622,459,91,1,88,108,'steel')
 if(hasRight){
  // Keep the entire unit 60 cm clear of the closet handles at x=876.
  piece('bench','Банкетка с обувницей и вешалкой')
  const x=746,w=70
  for(const y of [4,40])box(x,537,y,w,43,4,'oak',1)
  for(const side of [x+1,x+w-4])box(side,537,4,3,43,36,'oak')
  box(x,537,44,w,43,6,'sage',2.8)
  home?.bag()
  finish.bench(x,w)
  block(x,537,w,43)
  piece()
 }
 home?.hall()
 home?.bedrooms()
 home?.office()
 home?.bath()
 finish.entry()
 finish.walls()
 finish.washrooms()
 // Warm oak, glazed tile and linen in the wet rooms.
 function tileWall(x,z,length,side=false){
  const n=Math.ceil(length/15)
  for(let i=0;i<n;i++)for(let j=0;j<5;j++){
   const a=i*length/n,w=length/n-.28
   const k=(i+j*3)%7===0?'sage':'sageGlaze'
   if(side)box(x,z+a,7+j*31,1,w,30.75,k,.12)
   else box(x+a,z,7+j*31,w,1,30.75,k,.12)
  }
  if(side)box(x-.2,z,162,1.3,length,1,'brass')
  else box(x,z-.2,162,length,1.3,1,'brass')
 }
 function towelStack(x,z,y){
  for(let i=0;i<3;i++){
   box(x,z,y+i*5,29,18,5,i===1?'sage':'linen',2)
   box(x+3,z-.2,y+i*5+1,1.5,.4,3,'basket')
  }
 }
 function bottles(x,z,y){
  for(let i=0;i<3;i++){
   const h=[12,16,10][i]
   cyl(x+i*8,z,y,3,h,['amber','ivory','sageGlaze'][i])
   cyl(x+i*8,z,y+h,1.6,2.4,'brass')
   cyl(x+i*8,z,y+3,3.05,4,'cream')
  }
 }
 if(hasRight){
  // WC: recessed-looking open shelf between the cistern and wall cupboard.
  tileWall(1200,578.8,85)
  box(1201,557,153,83,22,92,'oak',1)
  for(const x of [1202,1243]){
   box(x,555,154,40,2,90,'oak',.5)
   for(let i=0;i<9;i++)box(x+2+i*4.25,554,155,1,1,88,'walnut')
  }
  box(1201,555,151,82,2,1.3,'led')
  box(1201,557,108,83,22,4,'oak',.8)
  plant(1217,567,112,7,30);vase(1242,567,112,7,20,'amber')
  for(const x of [1261,1272])cyl(x,567,112,5,11,'linen')
  art(1283,490,165,48,64,-PI/2,true)
  rod([1202,490,72],[1210,490,72],1,'brass')
  rod([1210,490,72],[1210,505,72],1,'brass')
  cyl(1210,498,66.5,5.6,11,'linen',5.6,PI/2)
  box(1215,493,58,.65,10,14,'linen')
  cyl(1273,554,.5,5,23,'metal');cyl(1273,554,23,1,22,'brass')
  box(1219,467,.6,47,45,1.3,'rug',.6)
  // Bath: tall accent wall, brass fittings and lit vanity.
  tileWall(1498.9,410,170,true)
  box(1296,519,86.5,67,61,3,'oak',.8)
  towelStack(1302,544,89.5);plant(1348,562,89.5,7,33)
  for(const y of [145,190]){
   box(1297,557,y,63,22,3,'oak',.5)
   box(1300,559,y-1,57,1,1,'led')
  }
  bottles(1305,567,148);vase(1344,567,148,7,21,'ivory')
  towelStack(1314,559,193)
  for(const x of [1366,1423])box(x,575,118,1.5,1.5,96,'led')
  box(1365,574,214,60,3,2,'brass')
  box(1365,541,28,60,1.4,1,'led')
  box(1354,431,.55,62,81,1.4,'rug',.55)
  for(const z of [436,504])box(1356,z,1.96,58,1.7,.1,'sage')
  rod([1489,569,74],[1489,569,211],1.3,'brass')
  rod([1489,569,211],[1465,569,211],1.3,'brass')
  cyl(1465,569,208,10,3,'metal')
  tube([[1471,571,74],[1483,561,62],[1487,557,146],[1488,564,164]],1,'steel')
  box(1431,514,55,68,16,2.5,'oak',.6)
  cyl(1481,522,57.5,4,8,'ivory')
  cyl(1481,522,65.6,.6,1.3,'ember')
 }else{
  tileWall(755,578.8,94)
  box(756,559,145,92,21,76,'oak',1)
  for(const x of [757,803])box(x,557,146,45,2,74,'cream',.5)
  box(759,558,143,87,2,1.2,'led')
  box(756,558,106,92,22,3,'oak')
  bottles(766,568,109);plant(830,568,109,6,26)
  box(935,420,214,4,60,1,'led')
  box(936,499,162,1,65,1.5,'brass')
  box(920,541,131,19,37,2,'oak')
  bottles(921,560,133)
  art(840,417,159,61,51,0,true)
 }
 // Coffee machine, mugs and handle profiles on the kitchen run.
 box(1137,532,89,38,33,33,'device',1.8)
 box(1134,533,115,5,31,7,'steel',.8)
 box(1125,533,89,18,31,2,'metal',.7)
 for(let z of [541,555]){
   cyl(1132,z,91,4.7,8,'ceramic',3.3)
   cyl(1132,z,99,4,.2,'coffee')
   cyl(1133,z,111,1.2,5,'steel')
   add(new T.TorusGeometry(2.5,.65,6,14),'ceramic',1132,z+4,95,0,PI/2)
 }
 for(let x of [1020,1074])box(x,518,79,34,2,1.25,home?'brass':'metal')
 home?.kitchen()
 finish.kitchen()
 box(1117,401,82,2,2,63,'metal')
 // Terrace chairs and coffee table
 layer('Deck')
 finish.runner(hasRight?885:822,-222,hasRight?369:353,145,-.82,'weave')
 for(const id of [960,1185]){
  const x=!hasRight?id-67:id
  piece('patio'+id,'Кресло на террасе')
  block(x-40,-190,80,80)
  finish.terraceSeat(x,id)
  // The backrest faces the house, the seat opens towards the garden (-Z).
  for(let X of [x-34,x+34])for(let Z of [-182,-115])cyl(X,Z,-1,3,56,'oak')
  box(x-38,-188,32,76,78,6,'oak',2)
  box(x-34,-184,38,68,66,12,'linen',5)
  box(x-36,-123,40,72,14,54,'upholstery',6,.13)
  for(let X of [x-38,x+32])box(X,-189,55,6,79,4,'oak',1)
 }
 piece('coffee','Столик на террасе')
 const coffeeX=!hasRight?1004:1071
 block(coffeeX-31,-177,63,63);cyl(coffeeX,-146,0,13,38,'walnut',19);cyl(coffeeX,-146,38,32,4,'oak')
 plant(coffeeX,-146,42,7,27)
 finish.coffee(coffeeX)
 for(let x of !hasRight?[694]:[694,1700]){piece("pot"+x,"Кашпо");plant(x,-186,0,22,152);block(x-23,-209,46,46)}
 piece()
 return (index,wall)=>{
  buildWall(wall,index)
  if(index===0)drapes(wall[5])
  if(home&&index===1){facade(1);home.rear(wall[5],curtain)}
  if(hasRight&&index===3)suiteDecor(wall[5][0])
  facade(null)
 }
}
