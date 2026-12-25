import * as T from 'three'
const {cos,sin,PI,abs,pow}=Math

// A sewn cushion with rounded corners, compressed seams and small tension folds.
// The two broad faces lie parallel to the XZ plane before rotation.
export function pillow(w,d,h,phase=0){
  const g=new T.SphereGeometry(1,48,22),p=g.attributes.position
  const soft=(n,t)=>Math.sign(n)*pow(abs(n),t)
  for(let i=0;i<p.count;i++){
    const u=p.getX(i),v=p.getY(i),f=p.getZ(i)
    const x=soft(u,.42),z=soft(f,.42)
    const pinch=1-.048*Math.exp(-v*v*24)
    const wave=sin(x*14+phase)*cos(z*7)+.5*sin(z*18+phase)
    const folds=wave*(x*x+z*z)*.046
    p.setXYZ(i,x*w*.5*pinch,h*.5*(soft(v,.77)+folds-.055*cos(3*z+x)),z*d*.5*pinch)
  }
  g.computeVertexNormals()
  return g
}

// Woven cover with a different roll along each edge and a folded top seam.
export function blanket(w,d,overhang,phase){
  const g=new T.PlaneGeometry(1,1,55,64).rotateX(-PI/2)
  const p=g.attributes.position
  for(let j=0;j<p.count;j++){
    const u=p.getX(j)+.5,v=p.getZ(j)*2
    const a=abs(v),t=Math.max(0,(a-.77)/.23)
    const z=Math.sign(v)*(Math.min(a/.77,1)*d*.5+sin(t*1.5)*5)
    const fall=overhang*(1-cos(t*1.55))
    const fold=sin(u*32+v*4+phase)*1.12+cos(23*v+u*5)*.49+sin(v*10+u*15)*.71
    const binding=2.3*Math.exp(-((u-.055)**2)*400)
    p.setXYZ(j,(u-.5)*w+1.5*sin(v*4+phase)+.74*cos(11*v+u),fold*(.5+a*.55)+binding-fall,z+Math.sign(v)*t*fold*.68)
  }
  g.computeVertexNormals()
  return g
}

export function fittings({add,box,cyl,plant,vase}){
  const lathe=(x,z,y,path,k)=>add(new T.LatheGeometry(path.map(([r,h])=>new T.Vector2(r,h)),36),k,x,z,y)
  const tube=(pts,r,k)=>{
    const [x,z,y]=pts[0]
    const path=new T.CatmullRomCurve3(pts.map(([a,b,c])=>new T.Vector3(a-x,c-y,b-z)))
    add(new T.TubeGeometry(path,24,r,8),k,x,z,y)
  }
  function cup(x,z,y,k){
    lathe(x,z,y,[[0,0],[3.3,0],[4.3,1],[4.55,8],[4.5,8.35],[4.12,8.35],[3.9,.8],[0,.8]],k)
    tube([[x+4,z,y+6.6],[x+7,z,y+7],[x+7.6,z,y+4.4],[x+4,z,y+1.3]],.51,k)
    cyl(x,z,y+6.8,4.14,.12,'coffee')
  }
  function frame(x,z,y,w,h,angle,k){
    const dx=sin(angle),dz=cos(angle)
    box(x-w/2,z-1.6,y-h/2,w,3.2,h,'walnut',.65,0,angle)
    box(x+dx*1.7-w/2+1.2,z+dz*1.7-.16,y-h/2+1.2,w-2.4,.32,h-2.4,'ivory',0,0,angle)
    add(new T.PlaneGeometry(w-12,h-12,9,10),k,x+dx*1.94,z+dz*1.94,y,0,angle)
  }
  frame(32,598,172,129,75,PI/2,'hills')
  frame(32,139,159,80,97,PI/2,'dunes')
  frame(718.4,562,157,49,66,-PI/2,'dunes')
  frame(718.4,621,157,49,66,-PI/2,'hills')
  frame(504,32,158,52,79,0,'hills')
  // Tableware and utensils on the dining table.
  for(let i=0;i<4;i++){
    const a=i*PI/2,x=983+cos(a)*36,z=401+sin(a)*36
    cyl(x,z,74.06,17,.32,'basket')
    lathe(x,z,74.4,[[0,0],[8,0],[13,1.8],[13,2.2],[11.3,2],[8,1],[0,1]],'ceramic')
    lathe(x,z,75.5,[[0,0],[5,0],[8.6,3.7],[8.4,4],[8,3.8],[5,.6],[0,.6]],'sageGlaze')
    const X=x-sin(a)*15,Z=z+cos(a)*15
    box(X-10,Z-.65,74.45,20,1.3,.55,'steel',.25,0,-a)
    const X2=x+sin(a)*14,Z2=z-cos(a)*14
    box(X2-9,Z2-3,74.4,18,6,.86,'linen',.38,0,-a)
  }
  cup(962,382,74.1,'ivory')
  cup(1004,420,74.1,'sageGlaze')
  // Timber shelf, concealed strip light, grooved fronts and splashback.
  box(1155,111,147,65,182,4,'oak',.7)
  box(1160,111,146.5,1.8,181,.55,'led')
  box(1216,102,89,3.6,189,57,'stone')
  for(let j=0;j<4;j++){
    box(1157,104+j*49.7,76,.88,40,1.4,'brass')
    box(1157.6,93+j*50,42,.73,48,.5,'walnut')
  }
  for(let i=0;i<5;i++){
    box(994+i*46,96,76,33,1.7,1.1,'brass')
    box(992+i*46,96,42,41,.8,.42,'walnut')
  }
  for(let i=0;i<4;i++){
    cyl(1180,142+19*i,151,7,18+(i%2)*6,i%2?'ceramic':'sageGlaze')
    cyl(1180,142+19*i,169+(i%2)*6,7.2,1.5,'oak')
  }
  plant(1183,259,151,13,56)
  box(1209,215,89,3.5,34,40,'oak',1.5,0,0,.13)
  box(1203,238,89,3.5,27,32,'walnut',1.5,0,0,.15)
  lathe(1183,245,89,[[0,0],[9,0],[15,9],[14.5,9.5],[13.7,9],[8,1],[0,1]],'ivory')
  for(let i=0;i<6;i++)add(new T.SphereGeometry(4.4,14,9),i%2?'pear':'ochre',1183+cos(2.4*i)*8,245+sin(2.4*i)*7,97+i*.42)


  for(const y of [122,155])box(1035,95,y,2,3,23,'steel',.8)
  // Office and bedroom accessories.
  for(const [x,z,side] of [[237,63,1],[594,733,-1]]){
    cup(x+9,z,76,'ceramic')
    add(new T.SphereGeometry(1,18,10).scale(3.6,1.75,5.7),'metal',x-24,z+side*13,77.4)
    cyl(x+13,z-side*16,76,3.8,10,'sageGlaze')
    for(let i=0;i<6;i++)cyl(x+13+cos(i)*2,z-side*16+sin(i)*2,79,.43,14+i*.7,i%2?'oak':'metal',.38,0,.08*cos(i))
  }
  plant(143,48,76,9,38)
  plant(498,755,76,7,32)
  box(34,184,139,21,79,3.1,'oak',.5)
  plant(45,236,142,8,47)
  for(let i=0;i<6;i++)box(36,189+i*4.6,142,16,4,19+(i%3)*3,['sage','clay','walnut'][i%3])
  for(const z of [489,711])box(34.1,z-8,73,1.1,16,8,'metal',.5)
  for(const [x,z] of [[361,260],[1219,344],[786,259],[349,229]]){
    box(x-1,z,100,2,8,8,'cream',.46)
    box(x-1.16,z+1,101,2.32,6,6,'ivory',.36)
  }
  // Travertine bathroom, shower hardware and an inset basin.
  box(565,30,.5,2.4,264.5,264,'tile')
  box(565,30,.5,220,1.9,146,'tile')
  box(782,30,.5,2.5,264.5,264,'tile')
  box(565,30,.5,220,265,.65,'tile')
  box(663,30,6,2.8,2,195,'metal')
  box(663,129,6,2.8,1.6,195,'metal')
  box(663,30,199,2.8,102,2,'metal')
  box(567,127,198,98,2,2,'metal')
  box(582,33,6.1,4,81,.32,'metal')
  tube([[580,35,96],[579,50,59],[574,78,60],[574,85,128]],1.03,'steel')
  cyl(574,85,128,1.75,27,'steel')
  cyl(574,85,151,4.7,3,'metal',4.7,0,PI/2)
  box(567.5,93,108,13,34,2,'metal',.6)
  for(let i=0;i<3;i++){
    cyl(573,99+10*i,110,3.3,14+i*2,i===1?'ivory':'amber')
    cyl(573,99+10*i,124+i*2,1.62,3,'metal')
  }
  for(let j=0;j<2;j++){
    box(568.8,176+j*37,120,6,34,2,'brass',.5)
    box(572,178+j*37,60,5.5,30,61,j?'linen':'sage',2)
    box(577,178+j*37,101,.8,30,20,j?'linen':'sage',.35)
  }
  tube([[773,224,89],[773,224,110],[769,224,113],[755,224,113],[752,224,108]],1.35,'brass')
  lathe(752,224,89,[[0,0],[13,0],[18.5,10],[18.4,11],[17.6,11],[16.5,10],[6,2],[0,2]],'ceramic')
  cyl(752,224,91.1,2.1,.4,'steel')
  cyl(757,258,89,3.9,15,'amber')
  cyl(757,258,104,1.8,3.8,'brass')
  box(757,257,107,6,1.7,1.4,'brass')
  box(778,184,112,3.5,85,85,'oak',1.3)
  box(777,184,197,4,85,1.5,'led')
  for(let i=0;i<3;i++)box(729,190,20+i*20,2,85,.5,'walnut')
  // Rubber seal, stainless drum rim and selector dial.
  for(const [radius,section,k] of [[19.2,1.35,'steel'],[15.6,2.4,'black'],[13.8,.46,'steel']])
    add(new T.TorusGeometry(radius,section,10,40),k,941,99.6,40)
  add(new T.TorusGeometry(4,.45,8,24),'steel',958,98.8,72)
  box(957.8,99,74,.4,.5,1.65,'ivory')
  // Laundry shelf and service details.
  box(907,33,136,68,33,3.5,'oak',.65)
  for(let i=0;i<3;i++)box(915,38,139.5+i*6,33,24,5.9,i%2?'sage':'linen',2.45)
  for(const x of [957,967]){
    cyl(x,53,139.5,4,17,'ivory')
    cyl(x,53,156.5,2,3,'sageGlaze')
  }
  for(const x of [819,845]){
    tube([[x,64,146],[x,64,162],[x,44,168],[x,34,168]],1.4,'steel')
    cyl(x,64,150,2.5,4,'brass')
  }
  for(const y of [8,137])cyl(833,64,y,26.35,1,'steel')
  box(821,89,91,24,3,14,'metal',1)
  box(825,92,95,10,1,5,'greenGlass')
  cyl(840,93,96,2.7,1.5,'steel',2.7,PI/2)
  for(const [radius,depth,k] of [[22,96,'steel'],[19,97,'black'],[15,98,'greenGlass']])
    cyl(941,depth,40,radius,2,k,radius,PI/2)
  for(let i=0;i<4;i++)cyl(941+i*3,96,69,1.05,1,'steel',1.05,PI/2)
  // Slender hooks, a shelf and a key dish by the entrance.
  box(360,158,218,58,80,3,'oak',.65)
  for(let j=0;j<3;j++)cyl(549,82+24*j,156,1.65,13,'metal',1.65,0,PI/2)
  vase(376,213,221,7,20,'sageGlaze')
}
