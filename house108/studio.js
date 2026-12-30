import * as T from 'three'
const {cos,sin,PI}=Math

// All dimensions are in plan centimetres. Furniture accessories are produced
// inside their owner's piece so they keep their pose in the layout editor.
export function studio({box,add,cyl,rod,tube,vase,plant,block,orb}){
 function ring(x,z,y,r,t,k='brass',stretch=1){
  add(new T.TorusGeometry(r,t,5,40).rotateX(PI/2).scale(1,1,stretch),k,x,z,y)
 }
 function panel(x,z,y,w,h,ang,k){
  const front=(v)=>[x+sin(ang)*v,z+cos(ang)*v]
  const frame=(size,off,mat)=>{const [a,b]=front(off);box(a-(w-size)/2,b-1,y-(h-size)/2,w-size,2,h-size,mat,0,0,ang)}
  frame(0,0,'walnut');frame(2,1,'brass');frame(2.6,1.3,'ivory')
  add(new T.PlaneGeometry(w-10,h-10,9,7),k,...front(2.38),y,0,ang)
 }
 // Each globe has a different horizontal profile and hand-bound hoops.
 function lantern(x,z,y,r,h){
  cyl(x,z,266,5.4,4,'metal')
  cyl(x,z,y+h/2,.34,267-y-h/2,'metal')
  const lathe=[],rad=f=>r*(.23+.77*Math.pow(Math.sin(PI*f),.62))
  for(let i=0;i<=36;i++){
   const f=i/36,R=rad(f)
   lathe.push(new T.Vector2(R*(i%2?.985:1),h*(f-.5)))
   if(i%2===0)ring(x,z,y+h*(f-.5),R,.14,i===0||i===36?'walnut':'basket')
  }
  add(new T.LatheGeometry(lathe,40),'parchment',x,z,y)
  cyl(x,z,y-h/2-.2,.23*r,.4,'ivory')
  cyl(x,z,y+h/2,.23*r,2,'brass')
 }
 function sconce(x,z,y,side=-1){
  cyl(x,z,y-8,8,2,'walnut',8,PI/2)
  rod([x,z,y],[x,z+side*13,y],1.2,'brass')
  cyl(x,z+side*12,y-11,2.1,22,'brass')
  for(const a of [-1,1])orb(x,z+side*12,y+a*16,6.6,6.6,7.8,'parchment')
 }
 function stacks(x,z,y,n,seed){
  let Z=z
  for(let i=0;i<n;i++){
   const h=21+5*cos(17*i+seed)+i%3,w=2.4+(i*3+seed)%5*.58
   const k=['ivory','mat','clay','moss','walnut','pine','basket','linen'][(i*3+seed)%8]
   box(x,Z,y,16,w,h,k)
   box(x+1,Z+.24,y+.28,14,w-.48,h-.21,'cream')
   box(x+16,Z+.18,y+h-5,.14,w-.36,.52,i%3?'brass':'pine')
   if(i%2)box(x+16,Z+.32,y+3,.14,w-.64,1.2,'cream')
   Z+=w+.25
  }
 }
 function library(x,z,w,office){
  const d=office?21:23,lo=office?83:7
  block(x,z,d,w)
  box(x,z,lo,1.4,w,247-lo,'walnut')
  for(const Z of [z,z+w-2])box(x,Z,lo,d,2,247-lo,'oak')
  if(office)box(x,z+w*.51,lo,d,2,247-lo,'oak')
  const heights=office?[83,124,165,206,244]:[7,53,92,130,168,206,244]
  for(const [i,y] of heights.entries()){
   box(x,z+2,y,d,w-4,2.7,'oak')
   if(i)box(x+d-4,z+3,y-.65,1.25,w-6,.64,'led')
   if(y===244)break
   const Y=y+2.7
   if(office){
    if(i===2){plant(x+11,z+19,Y,8,34);vase(x+10,z+45,Y,8,24,'ivory')}
    else stacks(x+3,z+5,Y,i===0?10:13,i+4)
    if(i%2)stacks(x+3,z+w*.51+5,Y,11,2+i)
    else{
     for(let q=0;q<3;q++)box(x+3,z+w*.51+7,Y+q*3,17,25,3,['clay','linen','pine'][q])
     vase(x+10,z+w-17,Y,8,i?23:28,i?'amber':'sageGlaze')
    }
   }else if(!i){
    box(x+1,z+2,Y,d-1,w-4,43,'oak')
    box(x+d,z+w/2-5,Y+33,1.4,10,1,'brass')
   }else if(i===2||i===4)stacks(x+5,z+6,Y,i===2?10:11,2*i)
   else if(i===3){plant(x+12,z+17,Y,8,35);vase(x+12,z+40,Y,6,19,'clay')}
   else{
    vase(x+11,z+19,Y,8,26,i===1?'sageGlaze':'ivory')
    vase(x+12,z+39,Y,7,16,i===1?'ivory':'amber')
   }
  }
 }
 function candle(x,z,y,r,h){
  cyl(x,z,y,r,h,'ivory')
  cyl(x,z,y+h,.24,1.5,'walnut')
  orb(x,z,y+h+1.9,.51,.5,1.16,'ember')
 }
 function sofa(){
  // Rounded reading table inside the L. Keep the terrace aisle clear.
  block(748,142,77,50)
  cyl(786,167,1,19,32,'walnut',23,0,0,.7)
  for(let i=0;i<32;i++){
   const a=i*PI/16
   rod([786+23*cos(a),167+16*sin(a),2],[786+19*cos(a),167+13.4*sin(a),32],.98,'oak')
  }
  cyl(786,167,32,38,3,'travertine',37,0,0,.66)
  ring(786,167,34.8,37.7,.45,'travertine',.66)
  for(const [i,k] of ['pine','ivory'].entries())box(762,156,35+i*2.7,18,23,2.7,k,.32,0,-.14+i*.2)
  cyl(799,167,35,12,1.1,'walnut')
  candle(796,163,36.1,3.8,10);candle(803,169,36.1,3.2,6)
  // Cloth follows the crown of the sofa before dropping down its back.
  const g=new T.PlaneGeometry(1,1,42,44),p=g.attributes.position
  for(let i=0;i<p.count;i++){
   const u=p.getX(i),v=p.getY(i)+.5
   const f=Math.max(0,(v-.31)/.69)
   const z=v<.31?250+21*sin(v/.31*PI/2):271+1.9*f
   const y=v<.31?74+1.4*sin(v/.31*PI):74-58*f
   const folds=1.38*sin(25*u+v)+.8*cos(44*u-v*3)+.3*cos(90*u+v)
   p.setXYZ(i,52*u+5*v+sin(v*4),y+folds*(1-f)+f*3*sin(7*u),z+folds*f)
  }
  g.computeVertexNormals();add(g,'plaid',844,0,0)
  for(let i=0;i<31;i++){
   const u=i/30-.5,x=848.24+52*u,z=272.9+1.38*sin(25*u+1)+.8*cos(44*u-3)+.3*cos(90*u+1),y=16+3*sin(7*u)
   rod([x,z,y],[x+sin(i)*.78,z+.51,y-5.8+cos(i)],.38,'basket')
  }
 }
 function living(){
  // Gallery wall faces north into the room, behind the sofa.
  box(737,403.6,7.3,202.8,1.3,262.5,'moss')
  box(737,402.4,7.4,202.8,1.2,83,'walnut')
  for(let i=0;i<17;i++)box(738+i*11.87,401.7,7.4,11.3,.7,82.5,'oak')
  box(737,399.8,90,202.8,4,2.4,'oak')
  panel(838,401.5,162,122,89,PI,'lake')
  for(const x of [756,920])sconce(x,402.8,162)
  library(620,220,58,false)
  lantern(784,154,222,34,40)
  lantern(816,224,234,17,28)
  // Firewood in an open steel cradle alongside the hearth.
  for(const x of [869,900])for(const z of [34,60])box(x,z,2,1.3,1.3,45,'metal')
  box(869,34,2,32,27,2,'metal')
  block(869,34,32,27)
  for(let j=0;j<4;j++)for(let i=0;i<3;i++){
   const x=874.4+i*10+sin(j)*.52,y=9+j*9.5+cos(i)*.4
   cyl(x,47,y-13,4.7,26,'walnut',4.6,PI/2)
   cyl(x,60.1,y-.16,4.1,.32,'oak',4.1,PI/2)
  }
 }
 function sleep(x,z,d,right,garden){
  const c=z+d/2
  // The headboard carries a full-width bound piping seam.
  const a=right?x+186:x+14
  rod([a,z+1,103],[a,z+d-1,103],.52,'honey')
  for(const s of [-1,1]){
   const X=right?x+158:x+42
   const Y=c+s*d*.248
   const b=new T.SphereGeometry(1,32,16),p=b.attributes.position
   for(let i=0;i<p.count;i++){
    const u=p.getX(i),v=p.getY(i),f=p.getZ(i)
    const round=a=>Math.sign(a)*Math.abs(a)**.53
    p.setXYZ(i,9*round(u),18*round(v),31*round(f))
   }
   b.computeVertexNormals();add(b,'linen',X+(right?17:-17),Y,75,0,0,right?-.21:.21)
  }
 }
 function bedrooms(){
  // The lateral reveal of the master window is kept clear.

  for(const z of [57,293])lantern(1746,z,150,12,39)
  for(const z of [55,255]){
   cyl(23,z,130,7,2,'brass',7,0,PI/2)
   rod([23,z,131],[42,z,143],1.1,'brass')
   cyl(42,z,137,2,7,'walnut')
   cyl(42,z,125,5,12,'pine',10)
   cyl(42,z,124.4,9,.6,'led')
  }
  // Small prints on the solid party wall of the garden bedroom.
  for(const [i,k] of ['abstract','lake'].entries())panel(88+i*78,277.8,161,66,85,PI,k)
  panel(157,292.3,162,106,78,0,'herbarium')
 }
 function rear(openings,curtain){
  const [a,w]=openings[0]
  const l=Math.max(21,a-29),r=Math.min(348,a+w+29)
  box(l,560,261,r-l,18,6,'oak')
  box(l+2,561,260,r-l-4,1,1,'led')
  curtain(l+16,565,24,259);curtain(r-16,565,24,259)
  const [p,W,s,h]=openings[2]
  for(let i=0;i<27;i++)for(let j=0;j<10;j++){
   const x=952+i*6.2,y=89.2+j*13.9
   if(x<p+W+1&&x+6.2>p-1&&y<s+h+2&&y+13.8>s-2)continue
   box(x,578.81,y,6,1.11,13.66,(i*3+j)%7?'seaGlass':'pool')
  }
  for(const [x,X] of [[952,p-1],[p+W+1,1119]])if(X>x)box(x,578.3,228.3,X-x,1.5,1.2,'brass')
  if(p<1018&&p+W>975&&s<142)return
  for(const x of [978,1014])rod([x,578,141],[x,570,141],.81,'brass')
  rod([975,570,141],[1017,570,141],.94,'brass')
  for(const x of [982,994,1007]){
   add(new T.TorusGeometry(2.5,.4,6,16),'brass',x,570,139,0,PI/2)
   rod([x,569,139],[x,569,116],.78,x===1007?'steel':'walnut')
   orb(x,569,114,3.1,1.2,5.1,x===1007?'steel':'oak')
  }
 }
 function bag(){
  // An everyday canvas bag suspended from a bench peg.
  for(const z of [558,567])tube([[765,z,125],[775,568,161],[781,568,164],[793,z,125]],.82,'walnut')
  box(760,555,91,39,13,36,'basket',4)
  box(761,554.2,117,37,1,2.7,'walnut')
  for(const x of [769,789])box(x,554,92,2.8,1.3,33,'walnut')
 }
 function hall(){
  panel(811,417.3,155,106,72,0,'groveArt')
  for(const x of [788,843])rod([x,418,201],[x,427,205],.75,'brass')
  box(784,426,204,62,3,3,'brass',.65)
  box(785,426,203.5,60,2,.48,'led')
  for(const x of [749,823,871])box(x,415.25,8,2.3,1.5,260,'oak')
 }
 function kitchen(){
  // Slim appliances retain the stainless carcass under a matte front.
  for(const [y,h] of [[1,74],[77,91],[170,48]])box(1119.25,389,y,.75,57.8,h,'graphite',.25)
  box(1118.8,413,126,.38,23,27,'ivory')
  add(new T.PlaneGeometry(19,15),'lake',1118.69,424.5,141,0,-PI/2)
  cyl(1118,424,150,1.65,1.3,'brass',1.65,0,PI/2)
  for(let i=0;i<3;i++){
   const z=448+i*43
   box(1140.87,z+1,150,.13,40.5,97,'walnut')
   for(const Z of [z+2,z+38])box(1140,Z,151,1,2,95,'oak')
   for(const y of [151,244])box(1140,z+4,y,1,34,2,'oak')
   for(let j=0;j<12;j++)box(1140.24,z+5+j*2.8,153,.76,1.86,91,'walnut')
   box(1138.8,z+35,155,2.1,1.2,18,'brass',.42)
  }
  box(1141,448,249,38,129,20,'walnut')
  for(const [x,w] of [[1011,53],[1065,53]]){
   for(const X of [x+2,x+w-5])box(X,519.1,8,3,.9,75,'sageGlaze')
   for(const y of [8,80])box(x+5,519.1,y,w-10,.9,3,'sageGlaze')
  }
  for(const [x,y,w] of [[951,7,58],[951,33,58],[951,59,58]]){
   for(const X of [x+2,x+w-4])box(X,519.2,y+2,2,.8,21,'sageGlaze')
   for(const Y of [y+2,y+21])box(x+4,519.2,Y,w-8,.8,2,'sageGlaze')
  }
  cyl(1085,562,89,3.6,13,'amber')
  cyl(1085,562,102,1,3,'brass');box(1084,558,105,2,5,1,'brass')
  box(970,514,47,19,3,32,'linen',1)
  for(let x of [973,975,984])box(x,513.8,47,1,.28,32,'pine')
  for(let x of [970,971,975,978,981,984,988])cyl(x,514.8,44,.3,4,'linen')
 }
 function office(){
  library(1200,33,126,true)
  panel(1202.6,218,159,78,100,PI/2,'groveArt')
  box(1201,162,85,1.4,110,2,'oak')
  box(1200.1,162,8,.95,110,77,'walnut')
  for(let j=0;j<10;j++)box(1201,163+11*j,9,.75,10,75,'oak')
 }
 function bath(){
  box(1429.3,412,6,1.4,165,46,'walnut')
  for(let i=0;i<43;i++)box(1428.6,413+i*3.79,6,.71,3.12,46,'oak')
  box(1428.5,413,5,1,163,1,'led')
  for(const y of [139,182]){
   box(1483,423,y,15,104,3,'oak',.5)
   box(1484,426,y-.6,1,98,.6,'led')
  }
  plant(1490,438,185,6,33)
  vase(1490,471,185,6,18,'ivory')
  for(let i=0;i<3;i++){
   cyl(1490,485+i*12,185,4,12+i*2,'amber')
   cyl(1490,485+i*12,197+i*2,4,2,'brass')
   box(1485.9,482+i*12,189,.5,6,5,'ivory')
  }
  for(let i=0;i<3;i++)box(1484,431,142+i*6,13,38,6,i===1?'sage':'linen',2.94)
  candle(1490,486,142,4,9);candle(1490,497,142,3,12)
  for(let j=0;j<6;j++)box(1447+j*3,516,57.5,1.5,12,.5,'walnut')
  box(1447,518,58,14,9,4.2,'ivory',1.8)
 }
 return {sofa,living,bedrooms,sleep,kitchen,bath,hall,bag,office,rear}
}
