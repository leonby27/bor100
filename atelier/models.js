import * as T from 'three'
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js'
import {panels} from '../kit/layout.js'
import {walls} from '../geometry.js'
const pi=Math.PI,sin=Math.sin,cos=Math.cos,rad=pi/180
function ramp(t,l,r){const v=T.MathUtils.clamp((t-l)/(r-l),0,1);return v*v*(3-2*v)}
let seed=1609
function rand(){return (seed=(seed*16807)%2147483647)/2147483647}
function add(parent,obj,x=0,y=0,z=0){parent.add(obj);obj.position.set(x,y,z);return obj}
const group=(parent,...xyz)=>add(parent,new T.Group(),...xyz)
const mat=(color,p={})=>new T.MeshStandardMaterial({color,...p})
const chalk=mat(0xfaf5e9),warm=mat(0xe4ccaa),oak=mat(0xc59b68),paper=mat(0xe5e2d8),orange=mat(0xee501f),black=mat(0x171b1c),iron=mat(0x444849),silver=mat(0xa6aaab),blue=mat(0x344354),glass=mat(0x1a292b,{roughness:.18})
const shared=new T.BoxGeometry()
function part(p,geom,m,...xyz){
 const n=add(p,new T.Mesh(geom,m),...xyz)
 n.castShadow=n.receiveShadow=true;return n
}
function box(p,m,x,y,z,w,h,d,r=0){
 if(r)return part(p,new RoundedBoxGeometry(w,h,d,2,r),m,x,y,z)
 const n=part(p,shared,m,x,y,z);n.scale.set(w,h,d);return n
}
const cyl=(p,m,x,y,z,r,h,r2=r,n=32)=>part(p,new T.CylinderGeometry(r2,r,h,n),m,x,y,z)
function print(p,s,w,d,x,y,z,fg='#202020',bg='#fffdf4',size=.58){
 const cv=document.createElement('canvas');cv.width=768;cv.height=Math.round(768*d/w)
 const c=cv.getContext('2d');c.fillStyle=bg;c.fillRect(0,0,768,cv.height)
 c.fillStyle=fg;c.font='bold '+Math.floor(size*cv.height)+'px Arial';c.textAlign='center';c.textBaseline='middle'
 c.fillText(s,384,cv.height*.53,724)
 const tex=new T.CanvasTexture(cv);tex.anisotropy=8;tex.colorSpace=T.SRGBColorSpace
 const a=part(p,new T.PlaneGeometry(w,d),mat(0xffffff,{map:tex}),x,y,z)
 a.castShadow=false;a.rotation.x=-pi/2;return a
}
function shade(p,x,z,w,d,a,y=.01){
 const cv=document.createElement('canvas');cv.width=cv.height=128
 const ctx=cv.getContext('2d'),g=ctx.createRadialGradient(64,64,0,64,64,64)
 g.addColorStop(0,'#000');g.addColorStop(.52,'#0009');g.addColorStop(1,'#0000')
 ctx.fillStyle=g;ctx.fillRect(0,0,128,128)
 const m=new T.MeshBasicMaterial({map:new T.CanvasTexture(cv),transparent:true,opacity:a,depthWrite:false})
 const plane=add(p,new T.Mesh(new T.PlaneGeometry(w,d),m),x,y,z);plane.rotation.x=-pi/2
 return plane
}
const renderer=new T.WebGLRenderer({antialias:true,alpha:true,preserveDrawingBuffer:true})
renderer.setSize(1152,800);renderer.shadowMap.enabled=true;renderer.shadowMap.type=T.PCFSoftShadowMap
renderer.toneMapping=T.ACESFilmicToneMapping;renderer.toneMappingExposure=.96
const sun=new T.DirectionalLight(0xffeed9,3.8),fill=new T.HemisphereLight(0xf3f8ff,0xa49982,1.8),rim=new T.DirectionalLight(0xf0f6ff,1.55)
sun.castShadow=true;sun.shadow.mapSize.set(2048,2048);sun.shadow.bias=-.0002;sun.shadow.normalBias=.007
const scene=new T.Scene(),camera=new T.OrthographicCamera(-1,1,1,-1,.1,200)
scene.add(sun,fill,rim);rim.position.set(1,2,-4)
let root,frame,board
function aim(span,yaw,pitch,x=0,y=0,z=0){
 const h=span/2*800/1152
 Object.assign(camera,{left:-span/2,right:span/2,top:h,bottom:-h})
 camera.position.setFromSphericalCoords(70,pi/2-pitch*rad,yaw*rad).add(new T.Vector3(x,y,z))
 camera.lookAt(x,y,z);camera.updateProjectionMatrix()
}
function site(){
 const s=group(root,0,.61,0)
 const base=mat(0xe3dbc8),green=mat(0xa8a585),deck=mat(0xb78a60),leaf=[0x495841,0x59644b,0x758260,0x9b9d76,0xb6b590].map(c=>mat(c,{flatShading:true}))
 const roof=mat(0xc7ab83),wall=mat(0xdeb587),window=mat(0x62584d)
 box(s,base,0,-.31,0,21,.58,16,.08)
 box(s,green,0,-.038,0,20.98,.076,15.98,.02)
 for(let j=0;j<4;j++)box(s,oak,0,-.13*j-.12,0,21.005,.014,16.005)
 shade(root,0,0,34,25,.54)
 const h=group(s,0,.26,0)
 box(h,chalk,0,-.13,0,12.58,.26,8.06,.04)
 box(h,wall,0,1.42,0,12.5,2.84,8)
 const face=new T.Shape()
 face.moveTo(-4,0);face.lineTo(4,0);face.lineTo(0,1.95);face.closePath()
 part(h,new T.ExtrudeGeometry(face,{depth:12.5,bevelEnabled:false}),wall,-6.25,2.84,0).rotation.y=pi/2
 for(const sign of [-1,1]){
  const half=group(h,0,4.87,0);half.rotation.x=sign*26*rad
  box(half,roof,0,0,sign*2.445,13.23,.14,4.89,.025)
  for(let i=0;i<27;i++)box(half,wall,(i-13)*.5,.1,sign*2.445,.029,.064,4.9)
  box(half,window,0,-.07,sign*4.89,13.26,.15,.058)
 }
 for(let side=0;side<4;side++){
  const g=group(h,side<2?0:side===2?-6.25:6.25,0,side<2?side===0?-4:4:0)
  g.rotation.y=[pi,0,-pi/2,pi/2][side]
  const len=side<2?12.5:8
  for(let j=.08;j<len;j+=.145){
   const H=2.84+(side<2?0:Math.min(j,len-j)*.487)
   box(g,wall,j-len/2,H/2,.006,.136,H,.024)
  }
  for(const [x,w,sill,H] of walls[side][5]){
   const f=group(g,([0,3].includes(side)?-1:1)*((x+w/2)/100-len/2),(sill+H/2)/100,.04)
   box(f,window,0,0,0,w/100+.08,H/100+.08,.075)
   box(f,glass,0,0,.041,w/100-.09,H/100-.09,.02)
   if(w>200)for(const d of [-1,1])box(f,wall,d*w/600,0,.065,.037,H/100,.045)
  }
 }
 for(let i=0;i<18;i++)box(h,deck,3.8,-.138,4.08+.144*i,4.9,.23,.139)
 const pebble=new T.IcosahedronGeometry(1,1)
 for(const [x,z,r] of [[-8,-4,2.4],[-8.3,1,1.85],[-6.3,6.2,1.12],[-4,-6,1.7],[7.8,-5.7,2.55],[8.65,2.85,1.22],[7.95,5.7,1.7],[-8,4,1.04],[3.6,-6.3,1.42]]){
  const tree=group(s,x,0,z)
  cyl(tree,window,0,r,0,.115,2*r,.08)
  for(let i=0;i<40;i++){
   const yaw=rand()*pi*2,f=Math.sqrt(rand()),l=r*(.17+.28*rand())
   const cloud=part(tree,pebble,leaf[Math.floor(rand()*4)],cos(yaw)*r*f*.64,r*(2+.55*rand()-.6*f*f),sin(yaw)*r*f*.64)
   cloud.scale.set(l,l*1.35,l);cloud.rotation.y=yaw
  }
  shade(s,x,z,r*3.4,r*3,.32)
 }
 for(let i=0;i<164;i++){
  const r=rand()*.32+.09,x=rand()*11-9,z=rand()*1.28+4.38
  if(x>1.12)continue
  const shrub=part(s,pebble,leaf[Math.floor(rand()*5)],x,.03,z)
  shrub.scale.set(r,r*1.4,r)
 }
 for(let i=0;i<10;i++)box(s,base,-.16,.045,7.5-i*.32,.98,.068,.265,.022)
 for(let i=0;i<4;i++)box(s,base,.25+i*.27,.045,5.03,.22,.07,.87,.018)
 return t=>{
  const ang=(t-.5)*pi*.89,alt=(16+sin(pi*t)*43)*rad
  sun.position.set(46*cos(ang)*cos(alt),46*sin(alt),46*sin(ang)*cos(alt))
  sun.color.set(0xffba70).lerp(new T.Color(0xfff6e8),sin(pi*t))
  sun.intensity=2.95+sin(pi*t)*1.45
  fill.intensity=1.28+sin(pi*t)*.32
  rim.intensity=.46
  aim(30.1,37-14*t,31+sin(pi*t)*7,0,1.7,0)
 }
}
function sip(g,x,y,z,l,w){
 box(g,chalk,x,y,z,l,.15,w)
 for(const a of [-1,1])box(g,board,x,y+a*.081,z,l,.012,w)
}
function factory(){
 const p=panels.find(x=>x.id==='В01'),len=p.h/1000,width=p.w/1000,edge=width/2
 const bed=group(root)
 box(bed,black,0,.13,.06,3.54,.25,1.87,.045)
 for(let i=0;i<25;i++)box(bed,iron,0,.282,i*.059-.626,3.29,.055,.05,.006)
 for(const z of [-.78,.93]){
  box(bed,iron,0,.271,z,3.55,.18,.176,.02)
  box(bed,silver,0,.365,z,3.49,.025,.048,.005)
  for(let i=-11;i<12;i++)cyl(bed,black,i*.145,.37,z,.008,.018)
 }
 const gantry=group(bed)
 for(const z of [-.78,.93]){
  box(gantry,iron,0,.672,z,.197,.64,.154,.018)
  box(gantry,black,0,.426,z,.35,.105,.17,.012)
  box(gantry,orange,0,.78,z,.201,.028,.16)
 }
 box(gantry,silver,0,.99,.075,.159,.219,1.98,.012)
 for(const y of [.93,1.06])box(gantry,black,.084,y,.075,.03,.03,1.9)
 const tool=group(gantry,.167,0,edge)
 box(tool,black,0,1.003,0,.155,.33,.213,.015)
 box(tool,orange,.086,1,0,.12,.333,.184,.023)
 cyl(tool,iron,.09,.799,0,.072,.16)
 cyl(tool,silver,.09,.688,0,.031,.072,.06)
 cyl(tool,black,.09,.57,0,.01,.185)
 const lamp=mat(0xff6435,{emissive:0xff3602,emissiveIntensity:2})
 cyl(tool,lamp,.09,.756,0,.074,.012)
 print(tool,'БОР',.14,.06,.148,1.095,0,'white','#df451a').rotation.set(-pi/2,pi/2,pi/2)
 const stock=group(root,0,.4,0),off=group(root,0,.4,0)
 sip(stock,0,0,0,len,width);sip(off,0,0,edge+.142,len,.282)
 const tag=group(stock,-.72,.091,-.04)
 box(tag,chalk,0,0,0,.89,.006,.48)
 print(tag,p.id,.49,.28,-.158,.006,-.04,'#222','#fffdf4',.82)
 print(tag,'967 × 2800   /   БОР 100',.63,.081,-.08,.007,.123)
 for(let i=0;i<19;i++)box(tag,black,.131+i*.013,.006,-.04,rand()*.009+.003,.003,.218)
 box(tag,orange,-.427,.006,0,.038,.003,.475)
 const cut=box(root,black,0,.488,edge,1,.002,.013)
 const dust=[]
 for(let i=0;i<75;i++)dust.push([part(tool,new T.IcosahedronGeometry(rand()*.005+.002),oak),rand(),rand(),rand()])
 shade(root,0,0,5.4,3.3,.8)
 return t=>{
  const travel=ramp(t,.095,.64),lift=ramp(t,.59,.78),finish=ramp(t,.7,.98)
  const tip=-1.42+travel*2.91
  gantry.position.x=tip-.257
  tool.position.y=.065*(1-ramp(t,0,.12))-.15*ramp(t,0,.11)+.235*lift
  tag.scale.setScalar(Math.max(.001,ramp(t,.75,.91)))
  off.position.z=.215*lift;off.position.y=.4-.07*lift
  stock.position.y=.4+.23*finish
  cut.position.x=(tip-1.42)/2;cut.scale.x=Math.max(.001,tip+1.42);cut.visible=t<.68
  for(const [m,u,v,w] of dust){
   const a=(u+t*7)%1
   m.visible=t>.12&&t<.608
   m.position.set(.09-.31*a*v,.65+sin(a*pi)*.16*w,(w-.5)*.24*a)
  }
  aim(4.41-.7*finish,-24+39*t,31+finish*28,-.09,.51,.04)
 }
}
function delivery(){
 const truck=group(root),cab=group(truck,3.54,0,0),wheels=[],load=[]
 const rubber=mat(0x151618),chrome=mat(0x999891),stripe=mat(0xcb4415)
 box(truck,iron,0,.73,0,9,.41,1.52,.07)
 box(truck,chalk,-1.07,1.094,0,7.23,.25,2.52,.033)
 box(truck,oak,-1.07,1.23,0,7.2,.044,2.44)
 box(cab,chalk,.08,1.34,0,2.2,1.03,2.38,.114)
 box(cab,glass,.037,2.181,0,2.08,.923,2.27,.117)
 box(cab,chalk,-.53,2.22,0,.983,1.48,2.36,.059)
 box(cab,chalk,.032,2.753,0,2.13,.34,2.385,.145)
 box(cab,paper,-.13,3,0,1.61,.34,2.11,.15)
 box(cab,black,1.175,1.21,0,.052,.796,1.52,.022)
 for(let i=0;i<5;i++)box(cab,chrome,1.21,.97+.134*i,0,.025,.039,1.45)
 box(cab,iron,1.133,.613,0,.154,.321,2.296,.057)
 const lamp=mat(0xfff5dc,{emissive:0xffe6bc,emissiveIntensity:1.55})
 for(const a of [-1,1]){
  box(cab,lamp,1.203,1,a*.958,.068,.207,.375,.047)
  box(cab,chalk,.974,2.17,a*1.092,.085,1.03,.094)
  box(cab,black,.66,2.288,a*1.32,.08,.07,.45)
  box(cab,black,.66,2.09,a*1.48,.21,.53,.143,.05)
  box(cab,paper,.39,1.541,a*1.201,1.33,.55,.036,.012)
  box(cab,orange,.079,1.28,a*1.212,2.06,.105,.034)
  box(truck,black,-.31,.71,1.01*a,2.03,.664,.401,.086)
  box(truck,chrome,1.3,.74,a*.945,.9,.622,.52,.085)
  for(let i=0;i<12;i++)box(truck,orange,-4.43+.604*i,1.11,1.27*a,.152,.05,.024)
  const name=print(cab,'БОР',.714,.36,.423,1.55,1.227*a,'#162123','#eeeade',.85)
  name.rotation.set(0,a>0?0:pi,0)
  for(const x of [-3.714,-2.416,3.598]){
   const w=group(truck,x,.558,a*1.052);wheels.push(w)
   const disk=(r,d,z,m)=>cyl(w,m,0,0,z*a,r,d,r,46).rotation.x=pi/2
   disk(.557,.453,0,rubber);disk(.346,.46,0,chrome);disk(.291,.47,0,iron);disk(.213,.474,0,paper);disk(.125,.494,0,chrome)
   for(let j=0;j<8;j++)cyl(w,iron,.171*cos(j*pi/4),.171*sin(j*pi/4),.24*a,.028,.027).rotation.x=pi/2
  }
 }
 for(const x of [-2.745,.563]){
  const stack=group(truck,x,1.284,0)
  for(let i=-1;i<=1;i++)box(stack,oak,i*1.19,.07,0,.12,.14,2.17)
  for(let j=0;j<8;j++)for(const a of [-1,1])sip(stack,0,.241+j*.175,.538*a,2.86,1.056)
  box(stack,oak,0,1.568,0,2.88,.038,2.14)
  const bands=group(stack)
  for(const k of [-1,1]){
   const x=k*.91
   for(const a of [-1,1])box(bands,stripe,x,.768,1.082*a,.09,1.652,.019)
   box(bands,stripe,x,1.599,0,.09,.024,2.173)
  }
  print(stack,'БОР   /   100',1.25,.42,0,1.604,.274)
  load.push({stack,bands})
 }
 shade(truck,0,0,14.4,4.7,.73)
 for(const x of [-3.714,-2.416,3.598])shade(truck,x,0,2.8,4.7,.52)
 const road=group(root)
 for(let j=0;j<15;j++){
  box(road,mat(0xcac9c0),-12+j*1.7,-.018,2.225,1.02,.024,.08)
 }
 const rocks=[],rock=new T.IcosahedronGeometry(1,1)
 for(let i=0;i<9;i++){
  const g=group(root);rocks.push(g)
  const size=rand()*.65+.55
  cyl(g,oak,0,1,-3.04,.073,1.96,.053)
  const conifer=[0x4d5744,0x354338,0x7f8566,0x64735d,0x616d52].map(x=>mat(x,{flatShading:true}))
  for(let j=0;j<36;j++){
   const yaw=rand()*pi*2,f=Math.sqrt(rand()),l=size*(.18+.32*rand())
   const cloud=part(g,rock,conifer[Math.floor(rand()*5)],cos(yaw)*size*f*.77,.65+size*(1.9+1.15*rand()-1.15*f*f),sin(yaw)*size*f*.77-3.04)
   cloud.scale.set(l,1.72*l,l);cloud.rotation.y=yaw
  }
  shade(g,0,-3.04,3,2,.48)
 }
 return t=>{
  const go=ramp(t,.48,1),offset=go*16
  load.forEach(({stack,bands},i)=>{
   const a=ramp(t,.04+i*.125,.328+i*.125)
   stack.position.y=1.28+3.46*(1-a)
   stack.visible=a>.008
   bands.visible=a>.997
  })
  for(const w of wheels)w.rotation.z=-offset/.557
  road.position.x=-offset%1.7
  for(const [i,g] of rocks.entries()){
   g.position.x=-13+((i*3+13-offset+27)%27)
   const scale=ramp(t,.42,.6)*ramp(12-Math.abs(g.position.x),0,5)
   g.scale.setScalar(Math.max(scale,.001))
  }
  aim(13.55+go,30-10*go,21+6*sin(pi*t),-.08,2.14,0)
 }
}
window.create=async function(id){
 if(!board){
  const tex=await new T.TextureLoader().loadAsync(document.querySelector('img').src)
  tex.colorSpace=T.SRGBColorSpace;tex.anisotropy=8
  board=mat(0xf7dfc3,{map:tex,bumpMap:tex,bumpScale:.001})
 }
 if(root)scene.remove(root)
 root=group(scene);seed=1500
 const span=[17,2.9,10][id]
 Object.assign(sun.shadow.camera,{left:-span,right:span,top:span,bottom:-span,near:.1,far:90});sun.shadow.camera.updateProjectionMatrix()
 sun.shadow.normalBias=span*.00062
 sun.position.set(-5.6,11.4,5.6);sun.color.set(0xfff3e4);sun.intensity=3.64;fill.intensity=1.47;rim.intensity=1.6
 frame=[site,factory,delivery][id]()
}
window.paintScene=t=>{frame(t);renderer.render(scene,camera);return renderer.domElement}
window.render=t=>window.paintScene(t).toDataURL('image/webp',.86).split(',')[1]
