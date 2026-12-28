import {bathtub} from './bath.js'
import * as T from 'three'
import {walls as originalWalls,lamps,tiledRooms} from './layout.js'
const {cos,sin,PI}=Math
export function build({walls=originalWalls,furnishing,facade,layer,piece,block,box,cyl,add,plant,vase,piping,curtain,books,solid,pillow,blanket,rand}){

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
  add(new T.PlaneGeometry(w-12,h-12),warm?'dunes':'hills',x+sin(ang)*1.8,z+cos(ang)*1.8,y,0,ang)
 }
 // Structure, continuous reveals and glazing
 add(solid(1800,30,600,0,60),'stone',900,300,-15.3)
 plane(0,0,1800,600,0,'floor')
 plane(0,0,1800,600,270,'top',false)
 for(const [x,z,w,d] of tiledRooms){
  for(let i=0;i<w;i+=60)for(let j=0;j<d;j+=60)plane(x+i,z+j,Math.min(w-i,60)-.26,Math.min(d-j,60)-.26,.29,'tile')
 }
 function buildWall([axis,x,z,len,t,opens],index){
  facade(index<4?index:null)
  const v=axis==='z',p0=v?z:x,end=p0+len,ext=x===0&&v||x===1780&&v||!v&&(z===0||z===580),sign=(v?x:z)===0?-1:1
  const part=(p,w,y,h,u=0,d=t,k='paint',r=0)=>{if(w>0&&h>0)return v?box(x+u,p,y,d,w,h,k,r):box(p,z+u,y,w,d,h,k,r)}
  function span(p,w,y,h){
   if(h<=0||w<=0)return
   part(p,w,y,h)
   if(!y){for(const u of [-1.1,t])part(p,w,.2,7,u,1.1,'cream')}
   if(ext){
    const u=sign>0?t:-2
    part(p,w,y,h,u,2,'exterior')
    for(let i=p+3;i<p+w-1;i+=11)part(i,2.1,y,h,u+(sign>0?2:-2),2,'shade')
   }
  }
  let last=p0
  for(const [p,w,s,h,kind] of [...opens,[end,0]]){
   span(last,p-last,0,270);last=p+w;if(!w)break
   span(p,w,0,s);span(p,w,s+h,270-s-h)
   if(kind==='pass'){
    for(let a of [p,p+w-2.3])part(a,2.3,0,h,-.7,t+1.4,'oak')
    part(p,w,h-3,3,-.7,t+1.4,'oak')
    continue
   }
   for(let a of [p,p+w-5])part(a,5,s,h,4,11,'metal')
   part(p,w,s+h-5,5,4,11,'metal');part(p,w,s,1.7,4,11,'metal')
   if(s)part(p-1,w+2,s-3,3,-3,t+6,'oak')
   if(kind)continue
   const bath=index===3&&p>=410
   const n=w>118&&!bath?2:1
   for(let i=0;i<n;i++){
    const a=p+i*w/n,b=w/n
    if(bath){
     const opaque=Math.min(h-5,Math.max(0,160-s-2))
     part(a+3,b-6,s+2,opaque,9,1,'privacy')
     part(a+3,b-6,s+2+opaque,h-5-opaque,9,1,'glass')
    }else part(a+3,b-6,s+2,h-5,9,1,'glass')
    for(let j of [a+2,a+b-4])part(j,2,s,h,7,5,'metal')
    if(s&&w>90&&!bath)part(a+7,2.1,s+h*.5,14,sign>0?3:12,5,'brass')
   }
  }
 }
 walls.forEach(buildWall)
 facade(null)
 // Timber door leaf standing outside, and living-room terrace door
 box(926,600,0,4,96,226,'oak',.55);box(921,675,101,5,14,2,'metal')
 box(651,-97,0,3,97,228,'glass')
 for(const z of [-97,-4])box(650,z,0,5,4,230,'metal')
 for(const h of [1,225])box(650,-96,h,5,96,5,'metal')
 block(925,601,5,94);block(650,-96,5,96)
 // Low base and two simple roof pitches, gable ends and edge trim
 layer('Roof')
 const rise=147,angle=Math.atan2(rise,300)
 box(-7,-8,271.5,1814,616,9,'roof')
 for(const s of [-1,1]){
  const D=342/cos(angle),a=s*angle
  add(solid(1880,10,D,0,42),'roof',900,300+s*171,427-171*rise/300,a)
  for(let i=-38;i<1841;i+=46)add(solid(2.4,2.2,D,0,80),'metal',i,300+s*171,427-171*rise/300+6.6,a)
  for(const xx of [1,1797]){
   for(let j=0;j<50;j++)box(xx,s<0?294-j*6:300+j*6,277,2,6,147-j*2.94,'exterior')
  }
 }
 for(const [x,z,w,d] of [[635,-240,1120,240],[760,600,245,140]]){
  layer(z<0?'Deck':'')
  box(x,z,-28,w,d,23,'shade')
  for(let j=0;j<d;j+=15)box(x,z+j,-5,w,Math.min(14.55,d-j),4,'deck',.5)
 }
 box(760,740,-28,245,37,13,'deck')
 layer('Deck')
 box(644,-278,-28,190,38,13,'deck')
 layer('')
 box(758,601,243,250,134,9,'roof')
 for(let x=762;x<1005;x+=9)box(x,604,240,7,128,3,'exterior')
 for(const x of [784,982]){
  cyl(x,669,239,6,1.5,'led')
  box(x-4,604,128,8,7,39,'metal',1)
  box(x-3,611,132,6,1,31,'led')
 }
 for(let z=609;z<696;z+=10)box(930,z,1,1,1,224,'walnut')
 box(930,681,87,2,2,44,'metal')
 furnishing?.()
 // Architectural accents
 for(const [x,z] of lamps){cyl(x,z,268,6.8,2,'cream');cyl(x,z,267.6,5.6,.4,'led')}
 function drapes(opens){
  facade(0)
  for(const [a,w] of [opens[0],opens[3],opens[4]]){
  const b=a+w
  const left=Math.max(a-31,a<600?20:a<1200?851:1450)
  const right=Math.min(b+31,b<600?356:b<1200?1180:1780)
  box(left,28,265,right-left,3,3,'metal')
  for(let xx of [Math.max(a-9,left+15),Math.min(b+10,right-15)])curtain(xx,29,30,265)
  }
  facade(null)
 }
 drapes(walls[0][5])
 function slats(x,z,d,sign=1,h=270){
  box(x,z,0,2,d,h,'walnut')
  for(let n=0;n<d-2;n+=4.5)box(x+(sign===1?2:-2),z+n,0,2,3.55,h,'oak')
 }
 function lamp(x,z,y){
  cyl(x,z,y,8,2,'brass');cyl(x,z,y+2,1.1,17,'brass')
  orb(x,z,y+25,10,10,10,'led')
 }
 function suiteDecor([p,w,s,h]){
  facade(3)
  for(const [a,b] of (s>132?[[64,346]]:[[64,Math.min(346,p-2)],[Math.max(64,p+w+2),346]])){
   if(b-a<4)continue
   slats(1778,a,b-a,-1,130)
   box(1775,a,130,3,b-a,1,'led')
  }
  if(p>269||p+w<151||s>226||s+h<148)art(1778,210,187,115,74,-PI/2,false)
  facade(null)
 }
 function bed(x,z,d,right=false,child=false){
  const id=child?'child':right?'master':'guest'
  piece(id,child?'Кровать · 120 × 200':right?'Кровать · 180 × 200':'Кровать · 160 × 200')
  block(x,z,200,d)
  const c=z+d/2,s=right?-1:1,x0=right?x+200:x,px=v=>x0+s*v
  box(x,z,8,200,d,24,'oak',2)
  box(x,z,31,200,d,21,'linen',6)
  box(x0+(right?-9:0),z-2,12,9,d+4,91,'upholstery',4)
  for(let i of child?[0]:[-1,1])add(pillow(46,child?65:71,19,i),'linen',px(35),c+i*d*.242,61,0,i*.05,-s*.2)
  add(blanket(143,d,32,1.8),'linen',px(129),c,60)
  add(blanket(48,d+6,32,3.7),child?'sage':'basket',px(159),c,65)
  if(child){
   piece('childA','Прикроватная тумба',id)
   block(24,73,40,40);box(24,73,5,40,40,44,'walnut',1.5);lamp(44,93,49)
   piece();return
  }
  box(x+7,z-33,.28,218,d+66,1,'rug')
  for(const Z of [z-28,z+d+(right?23:28)]){
   const X=px(25)
   piece(id+(Z<z?'A':'B'),'Прикроватная тумба',id)
   block(X-21,Z-20,42,40);box(X-21,Z-20,5,42,40,44,'walnut',1.5)
   box(X-21,Z-20,31,42,40,.75,'metal');lamp(X,Z,49)
  }
  piece()
  if(right){suiteDecor(walls[3][5][0]);return}
  slats(20,z-56,d+112,s,130)
  box(22,z-56,130,3,d+112,1,'led')
  art(right?1778:22,c,187,115,74,s*PI/2,!right)
 }
 bed(20,335,160);bed(1575,120,180,true);bed(20,120,120,false,true)
 function cabinet(x,z,w,d,h=238,side=false,reverse=false){
  block(x,z,w,d);box(x,z,1,w,d,h,'oak')
  const n=Math.max(1,Math.round((side?d:w)/49))
  for(let i=0;i<n;i++){
   if(side){
    const fx=reverse?x+w:x-2
    box(fx,z+i*d/n,4,2,d/n-.65,h-5,'cream',.3);box(fx+(reverse?2:-2),z+(i+.85)*d/n,79,2,2,53,'brass')
   }else{
    const fz=reverse?z-2:z+d
    box(x+i*w/n,fz,4,w/n-.6,2,h-5,'cream',.3);box(x+(i+.86)*w/n,fz+(reverse?-2:2),79,2,2,53,'brass')
   }
  }
 }
 piece('closet','Шкаф у сада');cabinet(235,180,125,60,224,false,true)
 piece('wardrobe','Шкаф в спальне');cabinet(300,396,60,180,238,true)
 piece('entryCloset','Шкаф в прихожей');cabinet(620,432,60,146,250,true,true);piece()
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
  for(let j=6;j<w-34;j+=40){box(x+j,z+3,202,33,45,27,'basket',1);box(x+j+10,z+48,217,12,1,4,'cream')}
  box(x+3,z+51,198,w-6,1,1,'led')
 }
 rack(1264,21,174);block(1201,21,60,174)
 for(let y=5;y<243;y+=34){box(1201,21,y,60,174,3,'oak')
  for(let j=0;j<3;j++){
   if(y>175||y<10){box(1205,23+j*57,y+3,52,54,24,'basket',2);box(1257,44+j*57,y+16,1,12,4,'ivory');continue}
   for(let n=0;n<2+(j+y)%3;n++)box(1206,27+j*57+rand()*5,y+3+n*6,46+rand()*5,41,6,['sage','mat','linen','upholstery'][(n+j+y)%4],2.4)
  }}
 box(1201,193,0,60,2,246,'oak')
 // Living room
 piece('sofa','Угловой диван',null,823.5,205)
 block(725,198,197,72);block(850,140,72,61)
 box(699,125,.2,218,156,1.1,'rug')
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
 add(pillow(40,38,15,2),'sage',868,223,62,-1,-.38)
 piece('tv','ТВ и тумба')
 box(620,63,19,21,155,25,'walnut',1.2);block(620,63,21,155)
 box(625,69,69,4.7,144,82,'black',1.3);box(629.8,70,70,.25,142,80,'screen')
 plant(630,80,44,7,30);vase(631,201,44,7,17,'ceramic')
 piece()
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

 cyl(1082,130,189,.45,81,'black')
 cyl(1082,130,178,6,13,'brass',21)
 cyl(1082,130,177.6,20,.4,'led')
 piece('fig','Напольное растение')
 plant(1150,53,0,16,138);block(1135,35,32,32)
 piece()
 art(1178,129,148,70,96,-PI/2,true)
 function desk(x,z,study=false){
  const id=study?'study':'desk'
  piece(id,study?'Стол у сада':'Стол с монитором')
  const w=study?140:180,d=study?60:62
  block(x,z,w,d);box(x,z,72,w,d,4,'oak',1.2)
  for(let X of [x+6,x+w-6])for(let Z of [z+6,z+d-6])cyl(X,Z,0,2.4,72,'walnut')
  if(study){
   piece('smallSeat','Стул у сада',id);chair(x+70,z+95,0);piece(id)
   const X=x+70
   box(X-12,z+8,76,24,16,2,'steel',.5);cyl(X,z+15,78,2,23,'steel')
   box(X-31,z+16,88,62,4,37,'steel',1.3);box(X-30,z+19.9,89,60,.32,35,'screen')
   box(X-20,z+32,76,40,11,1,'metal',.45);orb(X+30,z+38,77,3,5,1.6,'metal')
   books(x+7,z+20,76);plant(x+120,z+36,76,7,28)
  }else{
   const X=x+90
   piece('seat','Рабочий стул',id);chair(X,z-32,PI);piece(id);box(X-12,z+37,76,24,16,2,'steel',.5)
   cyl(X,z+45,78,2,23,'steel')
   box(X-32,z+40,88,64,4,38,'steel',1.3);box(X-31,z+39.7,89,62,.32,36,'screen')
   box(X-19,z+11,76,38,13,1.2,'metal',.45)
   for(let j=0;j<4;j++)for(let i=0;i<13;i++)box(X-18+i*2.78,z+12+j*2.9,77.2,2.4,2.45,.35,'cream')
   orb(X-28,z+18,77,3,5,1.6,'metal')
   books(x+7,z+20,76);lamp(x+157,z+40,76)
  }
 }
 desk(1218,516);desk(460,20,true)
 piece()
 art(22,171,160,91,73,PI/2,true)
 piece('shelves','Книжный стеллаж')
 block(1401,336,37,134)
 for(let j=0;j<6;j++){
  const y=j*38
  box(1401,336,y,37,134,3,'oak')
  if(j===5)break
  for(let i=0;i<16;i++)box(1405+rand()*6,340+i*4.4,y+3,23,4,19+rand()*12,['clay','linen','sage','mat','basket','cream'][Math.floor(rand()*6)])
  if(j%2)plant(1418,443,y+3,8,32)
  else vase(1418,439,y+3,9,23,'ivory')
 }
 for(let Z of [336,467])box(1401,Z,0,37,3,193,'oak')
 piece()
 art(1372,332,145,79,93,0)
 art(528,187,153,100,83,0,true);art(1322,210,151,110,70,0)
 // A front-loading washer and wall-mounted water heater share the same bay.
 block(530,350,70,70)
 {
  const z=385
  box(535,z-30,1,62,60,85,'ceramic',1.25)
  cyl(534,z,45,22,4,'steel',22,0,PI/2)
  add(new T.TorusGeometry(18,2,10,36),'metal',531,z,47,0,PI/2)
  cyl(531,z,46.5,17,1,'greenGlass',17,0,PI/2)
  box(534,z-22,72,1,28,8,'device');cyl(534,z+15,74.5,4,3,'steel',4,0,PI/2)
  box(530,351,88,69,68,4,'oak',1)
  box(590,368,129,10,34,81,'steel',2)
  cyl(570,z,121,24,96,'ceramic')
  for(const y of [121,214])cyl(570,z,y,24.3,3,'steel')
  box(545,378,152,2,14,18,'device',.7)
  cyl(544,z,158,4,3,'steel',4,0,PI/2)
  for(const dz of [-9,9])tube([[570,z+dz,121],[570,z+dz,106],[575,z+dz,101],[600,z+dz,101]],1.2,'steel')
 }
 // Kitchen and washrooms
 function basin(x,z,k='ceramic'){
  box(x-22,z-16,89,44,32,1,k);cyl(x,z,90.01,2.35,.2,'metal')
  for(let dx of [-22,20])box(x+dx,z-16,89,2,32,8,k,.8)
  for(let dz of [-16,14])box(x-21,z+dz,89,42,2,8,k,.8)
  tube([[x,z+21,89],[x,z+21,114],[x,z+5,115],[x,z+4,109]],1.3,'steel')
 }
 block(950,520,60,60);block(1010,520,170,60);block(1120,310,60,60);block(1120,370,60,60);block(1120,430,60,90)
 box(950,521,6,170,58,79,'oak');box(1120,370,6,60,210,79,'oak')
 for(const y of [7,33,59]){
  box(1119,370.5,y,2,59,25.4,'cream')
  box(1117,383,y+21,2,34,1.2,'metal')
 }
 for(let i of [1011,1065])box(i,520,6,53,2,79,'cream')
 for(let i of [7,33,59])box(1119,431,i,2,88,25.4,'cream')
 for(const y of [7,33,59]){
  box(951,520,y,58,2,25.4,'cream');box(963,518,y+21,34,2,1.2,'metal')
 }
 box(950,520,85,170,60,4,'stone',.5);box(1120,370,85,60,210,4,'stone',.5)
 basin(1054,550,'steel')
 box(1125,449,89,51,32,1,'device',.45)
 for(let z of [1138,1163])add(new T.TorusGeometry(9,.3,5,32),'steel',z,465,90.1,PI/2)
 box(1120,310,0,59,60,219,'steel',1.5)
 for(let y of [76,169])box(1119,311,y,1,58,1,'metal')
 box(1143,370,148,37,207,101,'oak')
 box(1141,370.5,149,2,59,99,'cream')
 for(let i=0;i<3;i++)box(1141,431+i*49,149,2,48.5,99,'cream')
 box(1143,373,147,2,199,1,'led');box(1135,440,144,45,51,4,'steel')
 for(let z of [500,516,532])cyl(1165,z,89,7,14+rand()*8,'ivory')
 plant(1100,557,89,9,37)
 function vanity(x,w){
  block(x,536,w,44)
  box(x,536,30,w,43,55,'oak',1);box(x,535,85,w,44,4,'stone',.6)
  box(x,535,60,w,1,1,'walnut');basin(x+w*.5,554)
  box(x,577,119,w,2,95,'metal',1)
  box(x,575,118,w,1,1,'led')
 }
 vanity(1461,84)
 block(370,367,45,80)
 box(371,367,30,43,80,55,'oak',1);box(370,367,85,45,80,4,'stone',.6)
 box(414,368,60,1,78,1,'walnut')
 box(380,380,89,32,54,1,'ceramic')
 for(const x of [380,410])box(x,380,89,2,54,8,'ceramic',.8)
 for(const z of [380,432])box(381,z,89,30,2,8,'ceramic',.8)
 cyl(395,407,90,2,.4,'metal')
 tube([[375,407,89],[375,407,114],[393,407,115],[394,407,109]],1.3,'steel')
 box(371,367,119,2,80,95,'metal',1);box(373,367,118,1,80,1,'led')
 function wc(x,z,a){
  const X=x+sin(a)*21,Z=z+cos(a)*21
  box(X-18,Z-8,0,36,16,80,'ceramic',3,0,a)
  add(new T.CylinderGeometry(17,12,39,32,5).scale(1,1,1.32),'ceramic',x,z,19.5,0,a)
  add(new T.CylinderGeometry(17.5,17.5,3,44).scale(1,1,1.36),'ceramic',x-sin(a)*7,z-cos(a)*7,41,0,a)
  cyl(X,Z,80,2.8,.4,'steel')
  block(x-(a?31:18),z-(a?18:31),a?62:36,a?36:62)
 }
 wc(540,549,0);wc(1605,549,0)
 // The shower opens towards the free space in front of the vanity.
 block(370,480,110,100)
 box(370,480,.5,110,100,4,'stone',1)
 box(479,481,4,1,98,204,'glass')
 box(372,481,4,54,1,204,'glass')
 box(374,483,4,52,1,204,'glass')
 for(const z of [481,579])cyl(479,z,4,.9,204,'metal')
 for(const y of [5,206])box(371,481,y,108,2,2,'metal')
 cyl(374,543,90,1.4,117,'steel');rod([374,543,207],[406,543,207],1.2,'steel')
 cyl(406,543,203,12,4,'metal')
 box(371,530,101,6,26,4,'steel',1)
 cyl(425,530,4.5,4,.4,'steel')
 bathtub({add,box,rod,tube,cyl,block})
 box(840,490,.4,80,77,1.2,'mat')
 // Linen rails, soap dispensers and shelves.
 {
   const X=376,Z=506
   box(X-5,Z-10,134,10,20,2,'steel',.6)
   for(let j=0;j<2;j++){
    const bx=X+3,bz=Z-5+j*10
    cyl(bx,bz,136,3.8,14+j*3,j?'amber':'cream')
    cyl(bx,bz,150+j*3,2,3,'black')
    cyl(bx,bz,143,3.86,5,'ivory')
   }
 }
 for(const x of [1652]){
   const z=578
   rod([x-19,z-4,141],[x+19,z-4,141],1,'metal')
   for(const a of [-19,19])rod([x+a,z-4,141],[x+a,z+2,141],1,'metal')
   box(x-14,z-7,83,28,2,59,'sage',.95)
   box(x-14,z-7.15,87,28,.25,1,'linen')
 }
 for(const [x,z] of [[394,440],[1534,570]]){
   cyl(x,z,89,3.1,10,'amber');cyl(x,z,99,1.3,3,'metal')
   box(x-1,z-5,102,2,6,1,'metal',.3)
 }
 // Entry mirror faces the bench and wardrobe.
 box(938,455,87,2,96,116,'oak',1)
 box(937,459,91,1,88,108,'steel')
 piece('bench','Банкетка с обувницей')
 for(const y of [4,40])box(686,537,y,123,43,4,'oak',1)
 for(const x of [687,805])box(x,537,4,3,43,36,'oak')
 box(686,537,44,123,43,6,'sage',2.8)
 block(686,537,123,43)
 piece()
 for(let x=704;x<805;x+=30){
  box(x,573,158,3,7,3,'brass');box(x,573,158,3,2,7,'brass')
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
 for(let x of [1020,1074])box(x,518,79,34,2,1.25,'metal')
 for(let y of [28,54,80])box(1117,446,y,2,56,1.2,'metal')
 box(1117,323,82,2,2,63,'metal')
 // Terrace chairs and coffee table
 layer('Deck')
 for(let x of [960,1185]){
  piece('patio'+x,'Кресло на террасе')
  block(x-40,-190,80,80)
  for(let X of [x-34,x+34])for(let Z of [-185,-118])cyl(X,Z,-1,3,56,'oak')
  box(x-38,-190,32,76,78,6,'oak',2)
  box(x-34,-182,38,68,66,12,'linen',5)
  box(x-36,-191,40,72,14,54,'upholstery',6,-.13)
  for(let X of [x-38,x+32])box(X,-190,55,6,79,4,'oak',1)
 }
 piece('coffee','Столик на террасе')
 block(1040,-177,63,63);cyl(1071,-146,0,13,38,'walnut',19);cyl(1071,-146,38,32,4,'oak')
 plant(1071,-146,42,7,27)
 for(let x of [694,1700]){piece("pot"+x,"Кашпо");plant(x,-186,0,22,152);block(x-23,-209,46,46)}
 piece()
 return (index,wall)=>{
  buildWall(wall,index)
  if(index===0)drapes(wall[5])
  if(index===3)suiteDecor(wall[5][0])
  facade(null)
 }
}
