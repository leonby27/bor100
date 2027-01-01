import * as T from 'three'
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js'
import {home} from './layout.js'
import {annexes,bath,shed} from './annexPlan.js'

const pi=Math.PI, dark=0x252c2c,brass=0xb48b58,iron=0x696e69,cream=0xeee8d8,
 oak=0xe0b584,ash=0xf5d1a1,cedar=0xbf8656,sage=0x758578,rust=0xb85430
const cube=new T.BoxGeometry(),cylinder=new T.CylinderGeometry(.5,.5,1,24),
 pebble=new T.IcosahedronGeometry(.5,1),pillow=new RoundedBoxGeometry(1,1,1,2,.1)
const fabrics={wood:['oak_veneer_01',[1.42,1.9,2.7]],linen:['rough_linen',[1.55,1.42,1.26]],
 stone:['marble_01',[1.24,1.24,1.22]],paint:['white_plaster_02',[1.18,1.18,1.18]]}

// Merge each finish into one draw call, keeping moving doors separate.
function builder(parent,load){
 const groups=new Map(),tmp=new T.Object3D(),v=new T.Vector3(),n=v.clone(),nm=new T.Matrix3(),c=new T.Color()
 function shape(g,k,col,x,y,z,w,h,d,rotation){
  if(!groups.has(k))groups.set(k,{pos:[],normal:[],uv:[],rgb:[],idx:[]})
  const b=groups.get(k),base=b.pos.length/3,{position,normal}=g.attributes
  tmp.position.set(x,y,z);tmp.scale.set(w,h,d)
  if(rotation?.isQuaternion)tmp.quaternion.copy(rotation)
  else tmp.rotation.set(...(rotation||[0,0,0]))
  tmp.updateMatrix();nm.getNormalMatrix(tmp.matrix)
  c.setHex(col)
  for(let i=0;i<position.count;i++){
   v.fromBufferAttribute(position,i).applyMatrix4(tmp.matrix)
   n.fromBufferAttribute(normal,i).applyMatrix3(nm).normalize()
   b.pos.push(v.x,v.y,v.z);b.normal.push(n.x,n.y,n.z)
   const top=Math.abs(n.y)>.65,u=!top&&Math.abs(n.x)>Math.abs(n.z)?v.z:v.x,t=top?v.z:v.y
   const vertical=top?d>w:h>Math.max(w,d)
   b.uv.push((vertical?u:t)/133,(vertical?t:u)/218)
   const shade=k==='lit'?1:(.83+.17*n.y)*(.74+.26*Math.min(1,Math.max(0,v.y)/44))
   b.rgb.push(c.r*shade,c.g*shade,c.b*shade)
   if(!g.index)b.idx.push(base+i)
  }
  if(g.index)for(const j of g.index.array)b.idx.push(base+j)
 }
 const box=(...a)=>shape(cube,...a),disc=(...a)=>shape(cylinder,...a),soft=(...a)=>shape(pillow,...a)
 function rod(col,a,b,r,k='metal'){
  const p=new T.Vector3(...a),dir=new T.Vector3(...b).sub(p)
  const length=dir.length()
  disc(k,col,...p.addScaledVector(dir,.5).toArray(),r,length,r,new T.Quaternion().setFromUnitVectors(new T.Vector3(0,1,0),dir.normalize()))
 }
 function finish(){
  for(const [k,b] of groups){
   const geo=new T.BufferGeometry()
   for(const [name,arr,size] of [['position',b.pos,3],['normal',b.normal,3],['uv',b.uv,2],['color',b.rgb,3]])
    geo.setAttribute(name,new T.Float32BufferAttribute(arr,size))
   geo.setIndex(b.idx)
   const m=new T.MeshStandardMaterial({vertexColors:true,roughness:.8})
   m.name='annex-'+k
   if(fabrics[k]){
    const [asset,tint]=fabrics[k]
    m.map=load(asset+'_diff_1k.jpg')
    m.normalMap=load(asset+'_nor_gl_1k.jpg',false)
    m.normalScale.setScalar(.32);m.color.fromArray(tint)
   }
   if(k==='ceramic')m.roughness=.26
   if(k==='metal')Object.assign(m,{metalness:.38,roughness:.48})
   if(k==='glass')Object.assign(m,{opacity:.19,transparent:true,depthWrite:false,roughness:.14,metalness:.3})
   if(k==='lit')m.emissive.set(0xffbf73).multiplyScalar(2.6)
   if(k==='coal')m.emissive.set(0xff4a0a).multiplyScalar(1.7)
   if(k==='frost')m.emissive.set(0xffe6c6).multiplyScalar(.31)
   const o=new T.Mesh(geo,m)
   o.castShadow=k!=='glass';o.receiveShadow=true
   parent.add(o)
  }
 }
 return {shape,box,disc,rod,soft,finish}
}

function envelope(b,{box,disc}){
 const {w,d}=b,sauna=b===bath
 box('paint',0x594e45,w/2,-8.5,d/2,w,16,d)
 box('wood',0x996c4a,w/2,226,d/2,w,6,d)
 for(let x=20;x<w-20;x+=12)box('wood',sauna?oak:ash,x+6,222,d/2,11.67,2,d-40)
 // Stoneware flooring with narrow grout joints.
 const nx=sauna?13:7,nz=sauna?7:9,W=(w-40)/nx,D=(d-40)/nz
 for(let i=0;i<nx;i++)for(let j=0;j<nz;j++)
  box('stone',sauna?(i<7?0x908679:0xc2b5a1):0x989992,20+W*(i+.5),-.34,20+D*(j+.5),W-.34,.68,D-.34)
 const wall=(x,z,a,l,y=0,h=224)=>box('paint',sauna?0xeee1cb:0xd9d3be,x+a/2,y+h/2,z+l/2,a,h,l)
 for(const [x,z,a,l] of b.walls){
  if(z===0||z===d-20)continue
  wall(x,z,a,l)
  box('wood',0x856342,x+a/2,4,z+l/2,a+1,8,l+1)
 }
 function facade(z,holes){
  let start=0
  const face=z===0?-.8:d+.8
  function fill(x,a,y,h){
   if(a<=0||h<=0)return
   wall(x,z,a,20,y,h)
   const count=Math.ceil(a/14.5),pitch=a/count
   for(let i=0;i<count;i++)box('wood',[cedar,0xb98551,0xc7915b][i%3],x+(i+.5)*pitch,y+h/2-(y?0:8),face,pitch-.48,h+(y?0:16),2)
  }
  for(const [x,a,sill,head,kind] of holes){
   fill(start,x-start,0,224);fill(x,a,0,sill);fill(x,a,head,224-head)
   const cz=z+10,h=head-sill
   for(const X of [x,x+a])box('metal',dark,X,sill+h/2,cz,4,h,24)
   box('metal',dark,x+a/2,head,cz,a,4,24)
   if(kind){
    box(kind,0xacc4bc,x+a/2,sill+h/2,cz,a-2,h,1)
    box('wood',oak,x+a/2,sill,cz,a+6,4,28)
    if(a>140)box('metal',dark,x+a/2,sill+h/2,cz,4,h,6)
   }
   start=x+a
  }
  fill(start,w-start,0,224)
 }
 facade(0,b.facades[0])
 facade(d-20,b.facades[1])
 for(const [x,z,width,type] of b.doors){
  if(['gate','entry'].includes(type))continue
  const side=type==='steam',mid=width/2,a=Math.abs(width)
  wall(side?x-5:x+mid-a/2,side?z+mid-a/2:z-5,side?10:a,side?a:10,203,21)
  for(const k of [0,width])box('wood',cedar,x+(side?0:k),102,z+(side?k:0),side?13:3,204,side?3:13)
  box('wood',cedar,x+(side?0:mid),204,z+(side?mid:0),side?13:a,4,side?a:13)
 }
 for(const [x,z] of sauna?[[328,339],[554,218],[671,368],[325,112],[693,163]]:[]){
  disc('metal',dark,x,220,z,13,2,13);disc('lit',cream,x,218.8,z,10,1,10)
 }
}

function door(b,data,root,load){
 const [x,z,width,type]=data
 const hinge=new T.Group(),s=Math.sign(width),w=Math.abs(width),h=type==='steam'||type==='wash'||type==='wc'?201:205
 hinge.position.set(x,0,z)
 if(type==='steam')hinge.rotation.y=-pi/2
 root.add(hinge)
 const {box,finish}=builder(hinge,load)
 const exterior=type==='gate'||type==='entry',gate=type==='gate',glass=type==='steam'
 const mid=width/2
 if(exterior){
  const n=gate?13:7,a=w/n
  for(let i=0;i<n;i++){
   const X=s*(i+.5)*a
   for(const [y,H] of [[70,138],[198,14]])box('wood',gate?0x98633f:cedar,X,y,0,a-.32,H,5)
  }
  for(const y of [140,190])box('metal',dark,mid,y,0,w,5,6)
  box('glass',0xaabdc1,mid,165,0,w,49,1)
  for(let i=0;i<=(gate?3:1);i++)box('metal',dark,width*i/(gate?3:1),165,0,4,54,6)
  for(const y of [29,116,195])box('metal',dark,s*18,y,3.8,36,5,2)
 }else box(glass?'glass':'wood',glass?0x766050:oak,mid,h/2+1,0,w-2,h,glass?1:4)
 for(const k of [-1,1]){
  const X=width-s*10
  box(glass?'wood':'metal',glass?ash:dark,X,100,k*7,3,exterior?34:24,3)
  for(const y of [91,109])box('metal',dark,X,y,k*3.5,2,2,7)
 }
 finish()
 hinge.name='Door-'+type
 hinge.userData.portal={x:b.x+x,z:b.z+z,width,type}
}

export function operateAnnexes(scene){
 const leaves=[]
 scene.traverse(o=>{if(o.userData.portal)leaves.push(o)})
 let last
 return (X,Z,now=performance.now())=>{
  let running=false
  const dt=last===undefined?1:Math.min(.12,(now-last)/1000)
  last=now
  for(const o of leaves){
   const {x,z,width,type}=o.userData.portal
   const vertical=type==='steam',out=type==='gate'||type==='entry'
   const u=vertical?Z-z:X-x,v=(vertical?X-x:Z-z)*(type==='wc'?-1:1)
   const tangent=out?Math.abs(u-width)-Math.abs(width):Math.abs(u-width/2)-Math.abs(width/2)
   const dist=Math.hypot(Math.max(0,tangent)*2.1,Math.max(-v,v-Math.abs(width)))
   const threshold=out?104:48
   const goal=dist<threshold?1:0
   const a=o.userData.a??0
   const next=Math.max(1-T.MathUtils.smoothstep(dist,15,threshold),T.MathUtils.clamp(goal,a-dt*2.7,a+dt*3.4))
   if(next!==goal)running=true
   o.userData.a=next
   const direction=(vertical||type==='wc'?1:-1)*Math.sign(width)
   o.rotation.y=(vertical?-pi/2:0)+direction*next*pi/2
  }
  return running
 }
}

function sauna({box,disc,rod,soft,shape}){
 // Aspen lining, continuous light in the reveal behind the backrest.
 for(let i=0;i<35;i++){
  const z=26+i*12,col=[oak,0xd3a373,0xdcae7c,0xe3b98a][i%4]
  box('wood',col,21,111,z,2,220,11.67)
  if(z<148||z>228)box('wood',col,207,111,z,2,220,11.65)

 }
 for(let i=0;i<16;i++){
  const x=25.875+i*11.75
  box('wood',oak,x,111,21,11.44,220,2)
  if(x<66||x>194)box('wood',oak,x,111,439,11.44,220,2)
 }
 for(const y of [114,126,138]){
  box('wood',ash,25,y,134,4,10,218)
  box('wood',ash,115,y,25,178,10,4)
 }
 for(const y of [82,144])box('lit',cream,23.5,y,134,1.9,1.6,216)
 for(const [x,z,w,d,k] of bath.objects.filter(r=>['bench','step'].includes(r[4]))){
  const h=k==='step'?44:x<208?89:46
  const side=w<d,count=Math.floor(Math.min(w,d)/9),a=Math.min(w,d)/count
  for(let i=0;i<count;i++)box('wood',ash,x+(side?a*(i+.5):w/2),h-2,z+(side?d/2:a*(i+.5)),side?a-.8:w-1,4,side?d-1:a-.8)
  for(const X of [x+6,x+w-6])for(const Z of [z+7,z+d-7])box('wood',cedar,X,h/2-2,Z,5,h-4,5)
  for(const H of [h-10,h-22])box('wood',oak,x+(side?w-2:w/2),H,z+(side?d/2:d-2),side?3:w,10,side?d:3)
  box('lit',cream,x+w-5,h-16,z+d/2,1.5,2,d-7)
 }
 // Flue axis follows the existing roof stack.
 box('stone',0x5d5c56,125,1,298,80,2,80)
 box('metal',dark,125,36,298,54,68,54)
 for(let i=0;i<15;i++)for(const x of [97,153])box('metal',iron,x,43,274+i*3.4,1.6,56,1.3)
 disc('metal',dark,125,152,298,15,160,15)
 disc('metal',iron,125,218,298,29,6,29)
 for(let i=0;i<48;i++){
  const r=10+16*((i*.618)%1)
  shape(pebble,'paint',[0x343632,0x535553,0x76746c][i%3],125+r*Math.sin(i*2.4),75+Math.sin(i)*4,298+r*Math.cos(i*2.4),13,12,16,[i,i*.62,0])
 }
 box('metal',iron,125,33,270,43,39,4);box('metal',0x201c15,125,33,267,36,30,3)
 for(let i=0;i<10;i++)shape(pebble,'coal',rust,111+i*3,22+Math.sin(i)*2,265,5,4,3)
 for(let i=0;i<3;i++)rod(0x684331,[112,24+4*i,264],[137,25+5*i,264],3,'wood')
 for(let i=0;i<7;i++)box('metal',dark,111+i*4.6,24,263,.8,11,1)
 box('glass',dark,125,33,262,35,29,1)
 box('metal',brass,146,34,265,2,23,3)
 disc('wood',cedar,56,18,402,46,36,46)
 for(const y of [6,30])disc('metal',dark,56,y,402,47,3,47)
 disc('metal',0x61523c,56,36.4,402,41,1,41)
 rod(ash,[49,35,402],[74,71,390],3,'wood')
 // Shower with a rain head, linear drain, glass screen and towel shelf.
 for(const x of [218.8,424.2])for(let j=0;j<4;j++)
  for(const [z,d] of x<300?[[20,64],[84,64],[228,22]]:[[20,58],[78,57],[135,57],[192,58]])
   box('stone',0xb7ae9d,x,j*55+28,z+d/2,1.6,54.7,d-.3)
 for(let i=0;i<4;i++)for(let j=0;j<4;j++)
  box('stone',0xb7ae9d,244+i*51.5,28+j*55,20.8,51.25,54.7,1.6)
 box('metal',dark,271,.5,39,78,1,6)
 box('glass',0x9caea6,317,102,62,1,204,82)
 for(const y of [2,204])box('metal',dark,317,y,62,2,2,82)
 box('metal',dark,317,102,103,2,205,2)
 box('metal',dark,269,101,28,34,6,9)
 rod(dark,[269,103,27],[269,204,27],2.7);rod(dark,[269,204,27],[269,204,70],2.7)
 disc('metal',dark,269,201,70,30,3,30)
 for(let i=0;i<3;i++){
  disc('metal',i===1?sage:0x855937,345+i*13,120,31,8,21,8)
  disc('metal',dark,345+i*13,132,31,4,4,4)
 }
 box('wood',oak,358,108,31,58,4,17)
 for(const x of [402,406,410])soft('linen',cream,x,50+(x-402)*2,72,29,8,49)
 for(const z of [151,192]){box('metal',dark,419,163,z,10,3,4);soft('linen',z===151?sage:cream,416,128,z,6,74,32)}
 // Changing bench, hanging rails and a full-height mirror.
 for(let i=0;i<4;i++){
  const x=231+i*19
  box('metal',dark,x,162,265,3,6,9)
  if(i<2)soft('linen',i?sage:cream,x,124,269,16,79,9)
 }
 box('wood',cedar,417,116,261,34,173,3)
 box('metal',0xa8b5ae,417,116,263,30,168,2)
 // Four seats, linen cushions, woven rug and low tea table.
 box('linen',0xb4a68f,588,.64,142,232,1.2,165)
 for(let i of [-1,1])for(let j=0;j<3;j++)box('linen',0x65594d,588,1.3,142+i*(77-3*j),228,.3,1.3)
 for(const [x,z,w,d] of bath.objects.filter(r=>r[4]==='sofa')){
  box('wood',cedar,x+w/2,18,z+d/2,w,22,d)
  box('wood',0x47382d,x+w/2,4,z+d/2,w-9,8,d-9)
  const n=w>150?3:1
  for(let i=0;i<n;i++)soft('linen',sage,x+(i+.5)*w/n,37,z+d/2,w/n-1,19,d-1)
 }
 for(let i=0;i<3;i++)soft('linen',sage,503+i*81,60,35,80,56,19,[-.11,0,0])
 soft('linen',sage,473,56,108,19,55,132)
 soft('linen',sage,697,47,62,18,42,72)
 for(const [i,x] of [504,551,664].entries())soft('linen',[cream,0xbb7449,cream][i],x,65,57,43,42,19,[-.23,.14,i===1?.26:-.14])
 soft('wood',oak,613,45,156,116,6,60)
 for(const x of [567,659])for(const z of [136,176])box('metal',dark,x,23,z,4,43,4)
 disc('wood',cedar,610,49,155,44,2,44)
 for(const x of [598,622])for(const z of [147,163]){
  disc('paint',cream,x,54,z,9,8,9);disc('paint',0x52342a,x,58.1,z,7,1,7)
 }
 for(const x of [477,721])for(let j=0;j<7;j++)box('linen',cream,x+j*3,111,29+Math.sin(j*3.8)*3,5,213,5)
 for(const y of [84,92])box('wood',oak,600,y,22,244,3,6)
 // Tea station and pendant.
 box('wood',cedar,755,45,186,48,88,174)
 for(let i=0;i<4;i++)box('wood',oak,730,46,121+i*43.5,3,82,42.6)
 box('stone',cream,754,91,186,52,5,176)
 for(const h of [146,182]){
  box('wood',oak,766,h,182,28,4,156)
  for(let i=0;i<6;i++)disc('paint',i%2?cream:sage,764,h+8,124+i*14,10,12,10)
  for(const z of [225,248])disc('wood',cedar,765,h+11,z,17,18,17)
 }
 disc('metal',dark,748,105,155,22,24,22);disc('wood',cedar,748,119,155,15,4,15)
 disc('paint',sage,749,105,236,16,23,16)
 for(let i=0;i<6;i++){
  rod(0x567451,[749,116,236],[748+Math.sin(i)*14,130+i*3,236+Math.cos(i)*20],1)
  soft('paint',0x557752,748+Math.sin(i)*14,130+i*3,236+Math.cos(i)*20,9,17,4,[i,0,i])
 }
 disc('metal',dark,613,199,156,1,43,1);disc('lit',cream,613,172,156,22,9,22)
 for(let i=0;i<10;i++)disc('wood',cedar,613,170+i*2,156,46-i*3,1.6,46-i*3)
 // WC with slim corner basin, wall-hung pan and concealed cistern.
 box('wood',oak,766,61,377,27,122,122)
 soft('ceramic',0xf3efe7,743,33,375,32,28,37)
 disc('ceramic',0xf3efe7,731,34,375,40,26,37)
 disc('ceramic',0xffffff,733,49,375,44,4,38)
 box('ceramic',0xffffff,745,49,375,23,4,38)
 box('metal',dark,752,101,375,2,15,24)
 box('wood',oak,614,57,414,36,54,48)
 soft('ceramic',cream,614,87,414,38,12,49)
 soft('ceramic',0xd1cdc6,614,93,414,27,2,38)
 disc('metal',iron,614,94,414,4,1,4)
 rod(dark,[601,94,414],[601,111,414],2.7);rod(dark,[601,111,414],[615,111,414],2.7)
 disc('metal',0xacc2bf,596,151,408,52,3,52,[0,0,pi/2])
}

function storage({box,disc,rod,soft,shape}){
 for(const x of [115,315])for(const z of [136,397]){
  box('metal',iron,x,218,z,13,5,148)
  box('lit',cream,x,214,z,10,3,144)
 }
 // Shelves along two walls. Raised lip, label pulls and stackable boxes.
 const colors=[0x697f74,0xc39965,0xa9aea4,0xc2b7a3,0x59645f]
 for(const [x,z,w,d] of shed.objects.filter(r=>r[4]==='rack')){
  const side=w<d
  for(const X of [x+2,x+w-2])for(const Z of [z+2,z+d-2])box('metal',dark,X,105,Z,4,210,4)
  for(const [j,y] of [10,61,108,155,201].entries()){
   box('wood',oak,x+w/2,y,z+d/2,w,4,d)
   box('metal',iron,x+(side?w:w/2),y-2,z+(side?d/2:d),side?2:w,5,side?d:2)
   if(j===4)continue
   const count=j===0?4:j+4,L=(side?d:w)/count
   for(let i=0;i<count;i++){
    const X=x+(side?w/2:(i+.5)*L),Z=z+(side?(i+.5)*L:d/2),h=j===0?39:28+Math.sin(i*12+j)*6
    const a=side?42:L-6,l=side?L-6:42,col=colors[(i+2*j)%5]
    soft('paint',col,X,y+h/2+2,Z,a,h,l)
    box('metal',col,X,y+h+3,Z,a+2,3,l+2)
    box('metal',dark,X+(side?21:0),y+h-5,Z+(side?0:21),side?1:14,4,side?14:1)
    box('paint',cream,X+(side?21:0),y+11,Z+(side?0:21),side?1:16,7,side?16:1)
   }
  }
 }
 // Tool rail, spades, two rakes, broom and a coiled hose.
 for(const y of [63,153])box('wood',oak,406,y,141,7,13,218)
 for(let i=0;i<5;i++){
  const z=62+i*36,h=165+9*(i%3)
  rod(cedar,[391,39,z],[399,h,z],4,'wood')
  box('metal',dark,400,153,z,14,4,8)
  if(i<2){
   soft('metal',i?iron:sage,391,31,z,6,36,24)
   box('metal',rust,399,h,z,4,5,16)
   for(const k of [-6,6])box('metal',rust,399,h-5,z+k,4,11,3)
  }else if(i===4)box('wood',cedar,391,26,z,16,30,31)
  else{
   box('metal',dark,391,36,z,4,5,33)
   for(let k=-15;k<=15;k+=3)box('metal',iron,391,26,z+k,2,18,1)
  }
 }
 const hoop=new T.TorusGeometry(.5,.028,8,48)
 for(let i=0;i<6;i++)shape(hoop,'paint',0x476754,25+i*2,139,371,67,67,67,[0,pi/2,0])
 box('metal',dark,29,174,371,17,5,17)
 // Mower points toward the gate.
 soft('metal',rust,77,22,396,58,22,76)
 soft('metal',dark,77,43,398,41,26,47)
 for(let k=0;k<8;k++)box('metal',iron,77,56,384+4*k,27,1,1.8)
 soft('linen',0x45473c,77,32,339,52,47,63)
 for(const x of [47,107]){
  for(const z of [369,420]){
   disc('metal',dark,x,13,z,26,10,26,[0,0,pi/2])
   disc('metal',iron,x,13,z,15,12,15,[0,0,pi/2])
  }
  rod(iron,[x,27,360],[x,99,298],3)
 }
 rod(dark,[47,99,298],[107,99,298],5)
 // Three floor-standing bicycles, staggered handlebars.
 const tyre=new T.TorusGeometry(.47,.032,8,56)
 for(const [i,[a,b]] of shed.objects.filter(r=>r[4]==='bike').entries()){
  const x=a+25,z=b+36,frame=[0xb55b32,0xc7b68b,0x406061][i]
  const link=(y,u,Y,U,r=3,col=frame)=>rod(col,[x,y,z+u],[x,Y,z+U],r)
  for(const Z of [z,z+109]){
   shape(tyre,'paint',0x202221,x,35,Z,70,70,70,[0,pi/2,0])
   shape(hoop,'metal',iron,x,35,Z,60,60,60,[0,pi/2,0])
   for(let j=0;j<20;j++)rod(iron,[x+(j%2?2:-2),35,Z],[x,35+30*Math.cos(j*pi/10),Z+30*Math.sin(j*pi/10)],.42)
   disc('metal',iron,x,35,Z,9,13,9,[0,0,pi/2])
  }
  link(35,0,30,45);link(35,0,78,32);link(30,45,91,29,4)
  link(75,33,81,91,4);link(30,45,69,95,5);link(35,109,96,86,4,dark)
  soft('metal',dark,x,92,z+30,17,6,26)
  rod(iron,[x-23,97,z+86],[x+23,97,z+86],2.7)
  for(const s of [-1,1]){
   rod(dark,[x+s*17,97,z+86],[x+s*24,97,z+86],3.7)
   rod(iron,[x+s*4,30,z+45],[x+s*6,30+s*12,z+45],2)
   box('metal',dark,x+s*10,30+s*12,z+45,10,2,7)
   box('metal',iron,x+s*5,10,z,3,20,36)
  }
  disc('metal',dark,x,30,z+45,18,6,18,[0,0,pi/2])
  box('metal',iron,x,1,z,45,2,43)
 }
}

export function addAnnexes(plot,load){
 const lights=[],diffusers=new Set()
 for(const b of annexes){
  const root=new T.Group()
  root.name=b.id+'Interior'
  root.position.set((b.x-900)/100+home[0],.165,(b.z-300)/100+home[1])
  root.scale.setScalar(.01)
  plot.add(root)
  const tools=builder(root,load)
  envelope(b,tools)
  if(b===bath)sauna(tools)
  else storage(tools)
  tools.finish()
  for(const data of b.doors)door(b,data,root,load)
  // Soft occlusion along the floor line, including the thin table legs.
  const data=new Uint8Array(64*64*4)
  for(let i=0;i<4096;i++){
   const x=(i%64-31.5)/32,z=(Math.floor(i/64)-31.5)/32
   data[i*4+3]=Math.floor(135*Math.max(0,1-x**4-z**4)**2)
  }
  const ao=new T.DataTexture(data,64,64)
  ao.magFilter=T.LinearFilter;ao.needsUpdate=true
  const shadows=new T.InstancedMesh(new T.PlaneGeometry(1,1).rotateX(-pi/2),
   new T.MeshBasicMaterial({transparent:true,map:ao,depthWrite:false}),64)
  const mat=new T.Matrix4()
  shadows.count=0
  function shade(x,z,w,d,y=.1){
   shadows.setMatrixAt(shadows.count++,mat.makeScale(w,1,d).setPosition(x,y,z))
  }
  for(const [x,z,w,d,k] of b.objects){
   if(['screen','drain','rail','tools'].includes(k))continue
   if(k==='table'){
    for(const X of [567,659])for(const Z of [136,176])shade(X,Z,20,20,1.52)
   }else if(k==='bike'){
    for(const Z of [z+36,z+145])shade(x+25,Z,30,54)
   }else shade(x+w/2,z+d/2,w+22,d+22,k==='sofa'?1.5:.12)
  }
  root.add(shadows)
  const points=b===bath?[[610,177,154,3.25,0xffd5a2],[118,146,133,2.1,0xffae5f],[322,115,192,2,0xffe6c6],[680,369,183,1.4,0xffdfa8]]:
   [[207,236,174,6.6,0xfff3dd]]
  for(const [x,z,y,p,color] of points){
   const light=new T.PointLight(color,p,b===bath?2.95:4.7,2)
   light.position.set(x,y,z);root.add(light)
   lights.push([light,p])
  }
  root.traverse(({material:m})=>{
   if(m?.name==='annex-lit'||m?.name==='annex-frost')diffusers.add(m)
  })
 }
 // Keep references even after the WebGPU renderer batches the point lights.
 return enabled=>{
  for(const [light,power] of lights)light.intensity=enabled?power:0
  for(const material of diffusers)material.emissiveIntensity=Number(enabled)
 }
}
