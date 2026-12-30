import * as T from 'three'
import {panels,openings} from '../../kit/layout.js'
import {shape,box,group,surface,batch,ease,deg,mix,rng} from './parts.js'
import {ground,snowflakes} from './ground.js'

const slope=26*deg,rise=4.4*Math.tan(slope),ridge=2.88+rise
const mid=side=>side<2?6.25:4
function axis(parent,side,u,y,offset=0){
 const center=side<2?3.85:6.1
 const g=side<2?group(parent,u-6.25,y,(side===0?-1:1)*(center+offset)):group(parent,(side===2?-1:1)*(center+offset),y,u-4)
 g.rotation.y=[Math.PI,0,-Math.PI/2,Math.PI/2][side];return g
}
// Cross-section is illustrative. The colour field stays within the ceiling,
// insulated walls and floor. No temperature or heat flux is inferred here.
function thermal(root){
 const air=group(root)
 const mat=new T.ShaderMaterial({
  uniforms:{time:{value:0}},
  vertexShader:`varying vec2 v;void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
  fragmentShader:`
   varying vec2 v;
   uniform float time;
   void main(){
    vec2 p=v;
    float u=p.x*4.48;
    float wall=min(min(p.x,1.-p.x)*4.48,min(p.y,1.-p.y));
    float bands=sin(u*5.+sin(4.5*p.y+time*.78)+1.4*cos(2.4*u-1.6*time));
    float temp=.3+.27*bands+.15*p.y+.28*cos((p.y+.18*bands)*5.-time*1.6);
    vec3 c=mix(vec3(.48,.085,.018),vec3(1.,.52,.092),temp*.66+.33);
    c+=vec3(.62,.54,.22)*exp(-wall*8.);
    c+=vec3(.35,.25,.16)*smoothstep(.89,.99,cos((u+.04*sin(p.y*6.-time*1.1))*31.))*pow(max(0.,sin(3.14*p.y)),3.)*.28;
    gl_FragColor=vec4(c,1.);
    #include <colorspace_fragment>
   }`
 })
 const face=shape(air,new T.PlaneGeometry(11.9,2.59),mat,0,1.39,0)
 face.castShadow=face.receiveShadow=false
 const border=new T.MeshBasicMaterial({color:0xffdd8a})
 const inner=surface(0xffc66d,{emissive:0xd67429,emissiveIntensity:.7})
 const cap=surface(0x30445b)
 for(const a of [-1,1]){
  box(air,cap,a*6.1,1.4,0,.3,2.8,.028)
  box(air,border,a*5.96,1.38,.035,.057,2.62,.054)
 }
 for(const y of [.086,2.687])box(air,border,0,y,.034,12,.06,.05)
 for(const x of [-2.35,.95])box(air,inner,x,1.39,.017,.096,2.59,.035)
 for(const y of [0,2.795])box(air,cap,0,y,0,12.5,.143,.025)
 return {air,update(z,seconds){
  air.position.z=z+.01;mat.uniforms.time.value=seconds
 }}
}
export function home(parent,m,winter=false){
 const root=group(parent),house=group(root),random=rng(398)
 const plane=new T.Plane(new T.Vector3(0,0,-1),4.5)
 const stage=[]
 function install(node,start,end,dy=2.5,dz=0){
  if(!winter)stage.push([node,start,end,node.position.clone(),dy,dz])
  return node
 }
 const dark=surface(0x292c30),stud=surface(0xe4b87b),metal=m.metal,wood=m.oak,osb=m.osb
 const snow=surface(0xe2efff,{roughness:.93})
 const glass=winter?surface(0xf6a04d,{emissive:0xff7721,emissiveIntensity:1.6,metalness:.24,roughness:.17}):m.glass
 const facade=Array.from({length:6},(_,i)=>{
  const o=wood.clone();o.color.set([0xc37d45,0xd78c4a,0xdca15e,0xd39a5c,0xe3aa68,0xd8a05b][i])
  o.map=m.grain.clone();o.map.offset.set(.12*i,.085*i);return o
 })
 ground(root,m,winter)
 // This landing page prices the slab version of the house.
 const base=surface(0xb4b1a6)
 box(root,base,0,-.176,0,12.51,.326,8,.045)
 box(root,dark,0,-.038,0,12.55,.09,8.03,.012)
 box(house,wood,0,.004,0,12.38,.033,7.89)
 const finish=install(group(house),.795,.91,.65)
 function siding(parent,x,y,w,h,z){
  const n=Math.max(1,Math.round(w/.148))
  for(let j=0;j<n;j++)box(parent,facade[Math.floor(random()*6)],x-w/2+w*(j+.5)/n,y,z,w/n-.006,h,.045)
 }
 for(let side=0;side<4;side++){
  const skin=axis(finish,side,mid(side),0,.124)
  const holes=openings.filter(o=>o.side===side)
  let a=side<2?0:.25
  const seg=(start,end,bot,top)=>{
   if(end-start<.01)return
   const center=(side===0||side===3?-1:1)*((start+end)/2-mid(side))
   const w=end-start,h=top-bot
   box(skin,dark,center,(bot+top)/2,-.028,w,h,.032)
   siding(skin,center,(bot+top)/2,w,h,0)
  }
  for(const hole of holes){
   const x=hole.x/1000,b=x+hole.w/1000,bot=hole.y/1000
   seg(a,x,0,2.85)
   if(bot)seg(x,b,0,bot)
   seg(x,b,bot+hole.h/1000,2.85)
   a=b
  }
  seg(a,side<2?12.5:7.75,0,2.85)
  if(side>=2){
   for(let j=-27;j<=27;j++){
    const h=(4.4-Math.abs(j*.144))*Math.tan(slope)+.028
    box(skin,facade[Math.floor(random()*6)],j*.144,2.846+h/2,-.045,.14,h,.11)
   }
  }
  batch(skin)
 }
 for(const [i,p] of panels.entries()){
  const w=p.w/1000,h=p.h/1000
  const node=axis(house,p.side,(p.x+p.w/2)/1000,p.y/1000+h/2)
  node.name=p.id
  box(node,m.foam,0,0,0,w-.008,h,.15)
  for(const k of [-1,1])box(node,osb,0,0,k*.081,w-.007,h,.012)
  install(node,.012+i*.011,.108+i*.011,2.36)
 }
 for(const [i,p] of openings.entries()){
  const w=p.w/1000,h=p.h/1000
  const frame=axis(house,p.side,(p.x+p.w/2)/1000,p.y/1000+h/2)
  const post=p.post/1000
  for(const a of [-1,1])box(frame,stud,a*(w+.07)/2,(h-post)/2,0,.07,post,.16)
  box(frame,stud,0,h/2+p.depth/2000,0,p.head/1000,p.depth/1000,.169)
  if(p.y)box(frame,stud,0,-h/2-.027,0,w,.055,.16)
  batch(frame);install(frame,.35+.01*i,.444+.01*i,2)
  const win=axis(house,p.side,(p.x+p.w/2)/1000,p.y/1000+h/2,.016)
  const count=w>2?3:w>1.3?2:1
  for(const a of [-1,1])box(win,dark,0,a*(h/2-.04),0,w,.08,.23)
  for(let j=0;j<=count;j++)box(win,dark,(w-.065)*(j/count-.5),0,0,.065,h,.19)
  box(win,glass,0,0,0,w-.05,h-.08,.037)
  if(count===3)for(const k of [-1,1])box(win,metal,k*(w/2-.18),0,.028,.022,h-.09,.02)
  batch(win);install(win,.68+.012*i,.796+.01*i,.62)
 }
 const cap=install(group(house),.475,.549,.9)
 for(const a of [-1,1]){
  box(cap,wood,0,2.78,a*3.85,12.4,.119,.155)
  box(cap,wood,a*6.1,2.78,0,.166,.119,7.7)
 }
 for(let i=0;i<16;i++){
  const truss=group(house,-6.10+12.20*i/15,2.86,0)
  box(truss,wood,0,0,0,.073,.15,8.4)
  box(truss,stud,0,rise/2,0,.073,rise,.125)
  for(const a of [-1,1]){
   box(truss,wood,0,rise/2,a*2.2,.09,.16,4.4/Math.cos(slope)).rotation.x=a*slope
   box(truss,stud,0,rise/4,a*1.1,.07,.092,2.2/Math.cos(slope)).rotation.x=-a*slope
  }
  batch(truss);install(truss,.515+i*.009,.605+i*.009,2)
 }
 const rooftop=group(house)
 for(const sign of [-1,1]){
  const axis=group(rooftop,0,ridge+.084,0)
  axis.rotation.x=sign*slope
  const l=4.4/Math.cos(slope)
  for(let j=0;j<26;j++){
   const sheet=group(axis,(j-12.5)*13.3/26,0,sign*l/2)
   box(sheet,metal,0,0,0,13.3/26,.062,l)
   box(sheet,metal,.25,.049,0,.026,.057,l)
   if(winter)box(sheet,snow,0,.099,0,.514,.116,l,.019)
   install(sheet,.655+j*.006,.744+j*.006,1.28)
  }
  const flash=install(group(axis),.84,.93,.8)
  for(const a of [-1,1])box(flash,dark,a*6.65,-.011,sign*l/2,.07,.212,l)
  box(flash,dark,0,-.041,sign*l,13.38,.145,.093)
  batch(flash)
 }
 install(box(rooftop,winter?snow:metal,0,ridge+.14,0,13.41,.135,.225,.045),.874,.95,.6)
 const terrace=install(group(house),.87,.998,.72)
 box(terrace,wood,3.8,-.157,5.3,4.9,.222,2.6,.02)
 for(let i=0;i<18;i++)box(terrace,winter?snow:wood,3.8,-.033,4.079+i*.144,4.9,.032,.136)
 for(const x of [-6.19,6.19]){
  box(terrace,dark,x,1.416,4.055,.084,2.85,.084)
  box(terrace,dark,x,2.83,4.23,.084,.085,.37)
 }
 batch(terrace)
 let field,flakes
 if(winter){
  const stash=new Map()
  house.traverse(o=>{
   if(!o.isMesh)return
   if(!stash.has(o.material)){
    const c=o.material.clone()
    c.clippingPlanes=[plane];c.clipShadows=true
    stash.set(o.material,c)
   }
   o.material=stash.get(o.material)
  })
  field=thermal(root)
  flakes=snowflakes(root)
  box(house,surface(0x65523c,{clippingPlanes:[plane],clipShadows:true}),0,2.79,0,12.04,.22,7.56)
 }
 return {root,frame(t,seconds,density){
  if(winter){
   const cut=ease(t,.1,.76)
   const z=mix(6.6,1.11,cut)
   plane.constant=z
   field.air.visible=z<3.96
   field.update(z,seconds);flakes(seconds,density)
   return {yaw:mix(34,14,cut)*deg,pitch:mix(18,9,cut)*deg,height:mix(14,10.5,cut),width:mix(24.9,22.4,cut),target:[0,1.64,.3],live:true,
    pin:t<.42?['Холодный чердак',2.94,4.82,.8]:['Утепление потолка',2.6,2.75,z+.04]}
  }
  for(const [obj,a,b,start,dy,dz] of stage){
   const f=ease(t,a,b)
   obj.visible=f>0
   if(!obj.visible)continue
   obj.position.set(start.x,start.y+dy*(1-f),start.z+dz*(1-f))
  }
  const pin=t<.15?['Фундаментная плита',2.78,0,3.62]:t<.53?['Панели стен',-5.7,1.58,3.91]:t<.74?['Фермы',-3.66,4.4,1.13]:t<.91?['Кровля',-3.25,4.28,1.7]:['Дом собран',3.3,2.6,4]
  return {yaw:(-23+60*ease(t))*deg,pitch:mix(38,18,t)*deg,height:mix(17.2,13.2,t),width:24.65,target:[0,1.47,.34],pin}
 }}
}
