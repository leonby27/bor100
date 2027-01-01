import {washrooms} from './washrooms.js'
import {woodLeaf,doorMaterials} from '../house108/doors.js'
import {layout,kids,dining,diningCabinet,entryCenter,deckStart} from './layout.js'
import {bathtub} from '../house108/bath.js'
import * as T from 'three'
import {solid,craft} from '../house108/craft.js'
import {decor} from '../house108/decor.js'
import {applyPatterns} from '../house108/patterns.js'
import {pillow,blanket} from '../house108/furnishing.js'
const PI=Math.PI,{sin,cos}=Math, cream=0xf5eddc,oak=0xd6b180,ink=0x323838,white=0xfffaf0,sage=0x729384,clay=0xbb7049,gold=0xd9ac68,wal=0x97633f,green=0x375850,linen=0xe7d9be
export function makeHouse(scene,load,A,level,cut=false,edit={}){
const small=A===48,L=small?600:0,full=A===144,W=A*12.5,R=L+W
const {divided,finished,furnished,glazed,osb,rough}=level
const root=new T.Group(),shell=new T.Group(),upper=new T.Group(),coll=[],gates=[],batch=new Map(),moving=[],shadows=[],lights=[]
root.scale.setScalar(.01);scene.add(root);root.add(shell,upper)
const mat={},tex=(key)=>load(key+'_diff_1k.jpg')
for(let [k,path,tint] of [['oak','oak_veneer_01',[1.54,1.92,2.4]],['floor','wood_floor',[1.65,1.82,2.1]],['wall','white_plaster_02',[1.2,1.21,1.24]],['stone','marble_01',[1.25,1.28,1.26]],['cloth','rough_linen',[1.51,1.47,1.38]],['rug','poly_wool_herringbone',[1.5,1.5,1.5]],['m'],['black'],['glass'],['lamp'],['steel']]){
 let m=mat[k]=new T.MeshStandardMaterial({vertexColors:true,roughness:.72})
 if(path){m.map=tex(path);m.color.fromArray(tint);m.normalMap=load(path+'_nor_gl_1k.jpg',false);m.normalScale.setScalar(k==='wall'?.16:.36)}
 if(k==='wall'){m.map=null;m.normalScale.setScalar(.12);m.color.setRGB(.91,.91,.91)}
 if(k==='lamp'){m.emissive.set(0xffcc88);m.emissiveIntensity=1.35}
 if(k==='black'||k==='steel'){m.metalness=k==='black'?.15:.52;m.roughness=.32}
 if(k==='glass')Object.assign(m,{transparent:true,opacity:.155,roughness:.09,metalness:.2,depthWrite:false,envMapIntensity:2.5})
}

for(const k of ['loom','weave','herbarium','hills','dunes','forestArt','plaid','ceramic','osb','drywall','leaf','fabric']){
 const m=mat[k]=new T.MeshStandardMaterial({name:k,vertexColors:true,roughness:.82})
 if(k==='leaf')m.side=T.DoubleSide
 if(k==='fabric'){m.map=tex('poly_wool_herringbone');m.normalMap=load('poly_wool_herringbone_nor_gl_1k.jpg',false);m.normalScale.setScalar(.65);m.color.setRGB(2.58,2.58,2.58)}
}
for(const [k,m] of Object.entries(mat))m.name=k
mat.ceramic.roughness=.26
mat.wall.map=tex('white_plaster_02')
mat.oak.color.setRGB(1.09,1.58,2.38)
mat.floor.color.setRGB(1.89,2.73,4.13)
mat.stone.color.setRGB(1.04,1.53,2.39)
mat.cloth.color.setRGB(2.16,1.67,1.24)
mat.cloth.side=T.DoubleSide
mat.floor.roughness=.47;mat.oak.roughness=.5;mat.stone.roughness=.34
const fixtures=[]
const terrace=new T.Group();root.add(terrace)
let rotation=null
function piece(id,draw,frame){
 const [x,z,r]=edit.transforms?.[id]||[0,0,0]
 if(!frame&&!x&&!z&&!r)return draw()
 rotation=new T.Matrix4().makeRotationY(-r*PI/2).setPosition(x,0,z)
 const [dx,dz,turn]=frame||[0,0,0]
 if(frame)rotation.multiply(new T.Matrix4().makeRotationY(-turn*PI/2).setPosition(dx,0,dz))
 const start=coll.length,ao=shadows.length,lamps=fixtures.length
 draw()
 for(let j=start;j<coll.length;j++){
  const [a,b,w,d]=coll[j],q=new T.Vector3(a*100,0,b*100).applyMatrix4(rotation)
  const e=new T.Vector3((a+w)*100,0,(b+d)*100).applyMatrix4(rotation)
  coll[j]=[Math.min(q.x,e.x)/100,Math.min(q.z,e.z)/100,Math.abs(q.x-e.x)/100,Math.abs(q.z-e.z)/100]
 }
 for(let j=ao;j<shadows.length;j++){
  const [a,b,w,d,y]=shadows[j],q=new T.Vector3(a,0,b).applyMatrix4(rotation)
  shadows[j]=[q.x,q.z,(r+turn)%2?d:w,(r+turn)%2?w:d,y]
 }
 for(let j=lamps;j<fixtures.length;j++)fixtures[j]=new T.Vector3(...fixtures[j]).applyMatrix4(rotation).toArray()
 rotation=null
}
let target=shell,seed=361
const rnd=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296),tmp=new T.Object3D(),v=new T.Vector3(),n=v.clone(),nm=new T.Matrix3(),color=new T.Color(),cube=new T.BoxGeometry(1,1,1),cylinder=new T.CylinderGeometry(1,1,1,24),ball=new T.SphereGeometry(1,14,9)
function obj(g,k,c,x,y,z,w=1,h=1,d=1,ry=0,rx=0,rz=0){
 if(cut&&y>115)return
 if(k==='cloth'&&[sage,green,clay,0x87a397,0xc3b9a2].includes(c))k='fabric'
 let id=target.id+k;if(!batch.has(id))batch.set(id,{target,k,p:[],n:[],uv:[],rgb:[],ix:[]})
 let b=batch.get(id),at=b.p.length/3,att=g.attributes
 tmp.position.set(x,y,z);tmp.rotation.set(rx,ry,rz,'YXZ');tmp.scale.set(w,h,d);tmp.updateMatrix();if(rotation)tmp.matrix.premultiply(rotation);nm.getNormalMatrix(tmp.matrix);color.set(c)
 const scale=({cloth:46,fabric:54,osb:240,drywall:240,oak:145,wall:215,floor:205,stone:173,rug:64})[k]||150
 for(let j=0;j<att.position.count;j++){
 v.fromBufferAttribute(att.position,j).applyMatrix4(tmp.matrix);n.fromBufferAttribute(att.normal,j).applyMatrix3(nm).normalize()
 b.p.push(v.x,v.y,v.z);b.n.push(n.x,n.y,n.z)
 let a=Math.abs(n.x)>.66?v.z:v.x,t=Math.abs(n.y)>.68?v.z:v.y
 if(k==='oak'&&g===cube&&h<=Math.max(w,d))[a,t]=[t,a]
 if(['leaf','plaid','hills','dunes','herbarium','forestArt','loom','weave'].includes(k))b.uv.push(att.uv.getX(j),att.uv.getY(j))
 else b.uv.push(a/scale,t/scale)
 b.rgb.push(color.r,color.g,color.b)
 if(!g.index)b.ix.push(at+j)
 }if(g.index)for(let q of g.index.array)b.ix.push(at+q)
}
function box(x,z,y,w,d,h,c=cream,k='m',r=0,ry=0,rx=0,rz=0){
 if(cut){if(y>=115)return;h=Math.min(h,115-y)}
 const step=k==='floor'||k==='rug'?6:k==='wall'||k==='stone'?8:k==='oak'&&h>240?16:12
 const g=r||Math.max(w,h,d)>step?solid(w,h,d,r,step):cube
 obj(g,k,c,x+w/2,y+h/2,z+d/2,g===cube?w:1,g===cube?h:1,g===cube?d:1,ry,rx,rz)
}
function cyl(x,z,y,r,h,c,k='m',rt=r){if(cut){if(y>=115)return;h=Math.min(h,115-y)}obj(new T.CylinderGeometry(rt,r,h,r<1.6?8:r<7?16:36,Math.ceil(h/10)),k,c,x,y+h/2,z)}
function ell(x,z,y,w,d,h,c,k='m',a=0,rx=0,rz=0){obj(ball,k,c,x,y,z,w,h,d,a,rx,rz)}
function shade(x,z,w,d,y=.37){shadows.push([x+w/2,z+d/2,w,d,y])}
function stop(x,z,w,d,ao=true){coll.push([x/100,z/100,w/100,d/100]);if(ao)shade(x,z,w,d)}
function light(x,z,y,power,r=3.5){let l=new T.PointLight(0xffdcaa,power,r);l.position.set(x/100,y/100,z/100);scene.add(l);lights.push([l,power])}
function slab(x,z,w,d,y=0,c=0xdfbd96,k='floor'){box(x,z,y-8,w,d,8,c,k)}
slab(L,0,W,800,0,osb?0xffffff:rough?0xb2aba1:0xc4a684,osb?'osb':rough?'wall':'floor')
if(finished)for(const [x,z,w,d] of [[310,515,180,265],[500,515,100,265],...full?[[840,640,340,140],[900,515,280,125],[1200,640,190,140]]:[[840,640,160,140],[900,515,100,125],[1010,515,170,265]]]){
 if(x<L)continue;box(x,z,0,w,d,.19,0xa99f8d)
 for(let i=0;i<w;i+=60)for(let j=0;j<d;j+=60)box(x+i,z+j,.18,Math.min(w-i,60)-.36,Math.min(d-j,60)-.36,.1,0xd3cfc0,'stone')
}
const entranceLights=[entryCenter-75,entryCenter+75]
const doorFinish=doorMaterials()
function door(x,z,v,spec,side,rev){
 const {leaf:w,entry,height}=spec
 const pivot=new T.Group()
 root.add(pivot)
 pivot.name=entry?'EntranceDoor':'InteriorDoor'
 pivot.position.set(x,1.5,z)
 const base=v?-PI/2:0
 pivot.rotation.y=base
 if(!cut){
  const leaf=woodLeaf(w/100,height/100,entry,doorFinish)
  leaf.scale.setScalar(100)
  leaf.rotation.y=rev?PI:0
  leaf.position.z=-(v?-1:1)*side*(entry?2.85:1.9)
  leaf.traverse(o=>{if(o.isMesh)o.receiveShadow=true})
  pivot.add(leaf)
 }
 const offset=(rev?-1:1)*w/2
 gates.push({pivot,base,side,w,rev,delta:(v?1:-1)*side*(rev?-1:1)*PI/2,x:x+(v?0:offset),z:z+(v?offset:0),v,progress:0})
}
function wall(x,z,l,t,v,exterior,holes=[],finish=cream){
 const B=(u,y,o,w,h,d,c,k,r)=>v?box(x+o,z+u,y,d,w,h,c,k,r):box(x+u,z+o,y,w,d,h,c,k,r)
 function panel(u,w,y,h){
 if(w<=0||h<=0)return;B(u,y,0,w,h,t,osb||rough?0xffffff:finish,osb?'osb':rough?'drywall':'wall')
 if(exterior&&finished){let j=Math.ceil(w/13.8),r=w/j,off=exterior<0?-3:t
 B(u,y,off,w,h,3,wal,'oak')
 for(let m=0;m<j;m++)B(u+m*r,y,off+(exterior<0?-1.5:2.5),r-.55,h,2, [0xc89160,0xbe8253,0xcf945f,0xc38955][m%4],'oak')}
 if(y===0){for(let q of [-1,1])if(q!==exterior)B(u,0,q<0?-1:t,w,7,1,0xb8a789,'oak')
 if(v)stop(x,z+u,t,w,false);else stop(x+u,z,w,t,false)
 if(v)shade(x-5,z+u,t+10,w);else shade(x+u,z-5,w,t+10)}
 }
 let last=0
 for(let [a,w,s,h,kind,q,rev,,spec] of [...holes,[l,0]]){
 panel(last,a-last,0,270);last=a+w;if(!w)break;panel(a,w,s+h,270-s-h)
 if(s>0)panel(a,w,0,s)
 if(kind==='gap'||!glazed||!exterior&&!finished)continue
 if(kind==='door'){
 const edge=(w-spec.leaf)/2,over=(spec.trim-w)/2
 const frame=spec.entry?ink:oak,material=spec.entry?'black':'oak'
 const top=spec.height+1.8
 // The structural opening includes the installation seam behind the trim.
 const seam=(w-spec.frame)/2
 const frameDepth=t+(exterior?4.5:0)
 for(const k of [a,a+w-seam])B(k,0,0,seam,h,t,ink,'m')
 for(const k of [a+seam,a+w-edge+.3])B(k,0,0,edge-seam-.3,top,frameDepth,frame,material)
 B(a+seam,top,0,spec.frame,spec.frameHeight-top,frameDepth,frame,material)
 B(a+seam,spec.frameHeight,0,spec.frame,h-spec.frameHeight,t,ink,'m')
 const trim=(spec.trim-spec.leaf)/2-.3
 for(const n of [-1,1]){
  const face=n<0?-1:exterior?t+4.5:t
  for(const k of [a-over,a+w+over-trim])B(k,0,face,trim,top,1,frame,material)
  B(a-over,top,face,spec.trim,trim,1,frame,material)
 }
 const pivot=a+w/2+(rev?1:-1)*spec.leaf/2
 const face=q===1?t+(exterior?5.5:1):-1
 door(x+(v?face:pivot),z+(v?pivot:face),v,spec,q,rev)
 for(const k of [a,a+w-edge])if(v)stop(x,z+k,t,edge,false);else stop(x+k,z,edge,t,false)
 continue}
 if(kind==='patio'){
  const leaf=w-10
  for(const u of [a,a+w-5])B(u,0,0,5,h,t,ink,'black')
  B(a+5,h-5,0,leaf,5,t,ink,'black')
  B(a+5,0,0,leaf,1.6,t,0x959b99,'steel')
  for(const u of [x+a,x+a+w-5])stop(u,z,5,t,false)
  const pivot=new T.Group()
  pivot.name='TerraceDoor'
  pivot.position.set(x+a+5,0,z-1)
  root.add(pivot);target=pivot
  box(5,2,10,leaf-10,1,h-21,0xc2e0eb,'glass')
  for(const u of [0,leaf-5])box(u,0,2,5,5,h-7,ink,'black')
  box(5,0,2,leaf-10,5,8,ink,'black')
  box(5,0,h-11,leaf-10,5,6,ink,'black')
  for(const at of [-4,5]){
   box(leaf-4,at,100,2.4,4,3,ink,'steel',.4)
   box(leaf-15,at<0?-5:8,100,13,2,2.6,ink,'steel',.6)
  }
  for(const y of [20,114,208])cyl(.2,-.4,y,1,9,ink,'steel')
  target=shell
  gates.push({pivot,x:x+a+w/2,z:z+10,w:leaf,v:false,side:-1,rev:false,base:0,delta:PI/2,progress:0})
  continue
 }
 for(let p of [a,a+w-5])B(p,s,1,5,h,t-2,ink,'black')
 for(let b of [s,s+h-5])B(a,b,1,w,5,t-2,ink,'black')
 if(s>0)B(a-3,s-3,-3,w+6,3,t+6,oak,'oak')
 if(w>=118)B(a+w/2-2,s,5,4,h,9,ink)
 B(a+4,s+3,9,w-8,h-7,1,kind==='mist'?0xd5e1dc:0xc2e0eb,kind==='mist'?'m':'glass')
 }
}
for(const {x,z,l,t,v,exterior,holes} of layout(A,divided,edit.poses))wall(x,z,l,t,v,exterior,holes)
// A walking visitor always opens the door. Keep the parked leaf solid.
for(const {pivot,v,side,rev,w} of gates){
 const {x,z}=pivot.position
 const thickness=pivot.name==='EntranceDoor'?5.7:pivot.name==='TerraceDoor'?5:3.8
 const start=Math.min(0,side*w),inset=rev?-thickness:0
 if(v)stop(x+start,z+inset,w,thickness,false)
 else stop(x+inset,z+start,thickness,w,false)
}
const wallCount=coll.length
target=upper
box(L,0,270,W,800,17,osb?0xffffff:0xf4f0e2,osb?'osb':'wall')
const angle=Math.atan(204/440),slope=Math.hypot(440,204)
for(let s of [-1,1]){
 let z=400+220*s
 box(L-40,z-slope/2,356,W+80,slope,16,ink,'black',0,0,s*angle)
 for(let j=L-38;j<=R+38;j+=46)box(j,z-slope/2,369,2,slope,6,0x292f32,'black',0,0,s*angle)
 box(L-40,400+s*440-5,248,W+80,10,23,ink,'black')
 for(let x of [L-39,R+29])box(x,z-slope/2,347,10,slope,22,ink,'black',0,0,s*angle)
}
box(L-41,392,465,W+82,16,8,ink,'black')
for(let x of [L-4,R-20])for(let i=0;i<60;i++){let h=188-Math.abs(29.5-i)*6.18;box(x,i*800/60,270,24,13.2,h,0xc18852,'oak')}
for(let z of [-29,829])for(let x=L+37;x<R-24;x+=115){cyl(x,z,248,4,4,ink);cyl(x,z,247.8,3,.4,white,'lamp')}
box(840,800,246,218,162,15,ink,'black')
for(let x of [847,1043]){box(x,933,0,9,9,248,ink,'black');stop(x,933,9,9,false)}
target=shell
box(L+2,2,-31,W-4,796,24,0x343936,'black')
function deck(x,z,w,d,y=0){box(x,z,y-20,w,d,17,ink);for(let i=0;i<d;i+=13)box(x,z+i,y-3,w,Math.min(12.45,d-i-.3),3,0xc08d60,'oak')}
deck(845,800,208,156);deck(889,956,120,33,-15);target=terrace;deck(deckStart(A),-300,1160-deckStart(A),300);deck(894,-334,170,34,-15);target=shell
for(let z of [790,10])for(let x of [L-6,R+6])cyl(x,z,-30,4.7,288,ink,'black')
// Shared objects from the 6 m house, using the same centimetre coordinates.
const palette={cream:[cream],mat:[0x584339],walnut:[wal,'oak'],oak:[oak,'oak'],olive:[0x819650,'leaf'],foliage:[0x527035,'leaf'],
 linen:[linen,'cloth'],brass:[gold,'steel'],metal:[ink,'steel'],led:[cream,'lamp'],parchment:[0xffe6bc,'cloth'],
 sageGlaze:[0x5d786f,'steel'],pine:[green],sage:[sage,'cloth'],clay:[clay,'cloth'],coffee:[0x351e11],ivory:[white],steel:[0xa2a4a4,'steel']}
function add(g,k,x,z,y,rx=0,ry=0,rz=0){
 if(cut&&k==='linen')return
 const [c,m='m']=palette[k];obj(g,m,c,x,y,z,1,1,1,ry,rx,rz)
}
function detailBox(x,z,y,w,d,h,k,r=0,rx=0,ry=0,rz=0){
 const [c,m='m']=palette[k];box(x,z,y,w,d,h,c,m,r,ry,rx,rz)
}
function detailCyl(x,z,y,r,h,k,b=r){add(new T.CylinderGeometry(r,b,h,24),k,x,z,y+h/2)}
function tube(points,r,k){
 const curve=new T.CatmullRomCurve3(points.map(([x,z,y])=>new T.Vector3(x,y,z)))
 add(new T.TubeGeometry(curve,points.length*4,r,7),k,0,0,0)
}
const fine=craft({add,box:detailBox,cyl:detailCyl,rand:rnd})
const detail=decor({box:detailBox,add,cyl:detailCyl,rod:(a,b,r,k)=>tube([a,b],r,k),tube,vase:fine.vase,orb:(x,z,y,w,d,h,k)=>add(ball.clone().scale(w,h,d),k,x,z,y),pillow})
function plant(x,z,y,h){fine.plant(x,z,y,h*.155,h)}
function drape(x,z,width){
 for(const q of [-1,1])fine.curtain(x+width/2+q*(width/2-3),z,33,261)
 box(x-22,z-1,264,width+44,2,2,wal)
}
if(furnished){
 const windows=layout(A,divided,edit.poses).slice(0,2)
 for(const id of ['win.study','win.child','win.child2','win.lounge','patio']){
  for(const {x,z,holes} of windows)for(const h of holes)if((h[7]||h[4])===id)drape(x+h[0],z?771:26,h[1])
 }
}
function art(x,z,y,w,h,vertical=false,reverse=false){
 const frame=(u,t,c)=>vertical?box(x+t,z+u,y+u,2,w-2*u,h-2*u,c,'oak'):box(x+u,z+(reverse?2-t:t),y+u,w-2*u,2,h-2*u,c,'oak')
 frame(0,0,wal);frame(2,1,white)
 const k=!vertical?'forestArt':x===361?'herbarium':z>480||x===620?'dunes':'hills'
 obj(new T.PlaneGeometry(w-12,h-12,16,12),k,0xffffff,x+(vertical?3.1:w/2),y+h/2,z+(vertical?w/2:reverse?.9:3.1),1,1,1,vertical?PI/2:reverse?PI:0)
}
const chalk=0xfffcf4,sand=0xeadfce,carcass=0xcabda9
function wardrobe(x,z,w,d,front=1,h=239){
 box(x,z,0,w,d,h,carcass);stop(x,z,w,d)
 const side=front===2||front===-2,len=side?d:w,num=Math.ceil(len/56),q=len/num
 for(let i=0;i<num;i++){
 if(side){let X=front===2?x+w:x-2;box(X,z+q*i,6,2,q-1,h-7,i%2?chalk:sand,'m',.7);box(X+(front===2?2:-2),z+q*i+5,91,2,1.3,36,gold,'steel')}
 else {let Z=front===1?z+d:z-2;box(x+q*i,Z,6,q-1,2,h-7,i%2?chalk:sand,'m',.7);box(x+q*i+6,Z+(front===1?2:-2),91,1.3,2,36,gold,'steel')}
 }}
function chair(x,z,a,c=sage){
 stop(x-20,z-20,40,40)
 for(let q of [-1,1])for(let j of [-1,1])cyl(x+q*16,z+j*16,0,1.9,45,wal)
 box(x-22,z-21,43,44,42,7,c,'cloth',3,a)
 for(let s of [-1,1])cyl(x+sin(a)*18+s*cos(a)*16,z+cos(a)*18-s*sin(a)*16,43,1.4,32,wal)
 box(x+sin(a)*19-22,z+cos(a)*19-3,62,44,6,21,oak,'oak',2,a)
}
function desk(x,z,s){
 let Z=z+(s===1?0:-56);box(x,Z,74,130,56,4,oak,'oak',1);stop(x,Z,130,56)
 for(let a of [x+3,x+122])box(a,Z,0,5,55,74,wal,'oak')
 chair(x+65,z+76*s,s===1?0:PI);let t=z+22*s
 box(x+61,t-2,78,8,4,20,ink,'steel');box(x+36,t-2,89,61,4,36,ink,'black',1.8);box(x+38,t+2*s-.2,91,57,.4,32,0x314655,'black')
 box(x+45,z+42*s-6,78,41,12,2,0xdfd7ca,'metal' in mat?'metal':'steel',1)
 for(let i=0;i<12;i++)for(let j=0;j<4;j++)box(x+46+i*3.25,z+42*s-5+j*2.6,80,2.9,2.25,.25,cream)
 plant(x+112,t,78,34)
 const X=x+19
 cyl(X,t,78,7,.8,gold,'steel')
 tube([[X,t,79],[X-6,t,111],[X+8,t+8*s,124]],.85,'brass')
 cyl(X+8,t+8*s,115,8,9,green,'m',3);cyl(X+8,t+8*s,114.7,7,.45,white,'lamp')
 detail.cup(x+107,z+45*s,78)
 fixtures.push([X+8,110,t+8*s])
}
function pend(x,z,y){
 target=upper
 fixtures.push([x,y-9,z])
 cyl(x,z,266,7,4,gold,'steel');cyl(x,z,y+15,.55,251-y,ink);cyl(x,z,y+20,3,11,gold,'steel')
 for(let i=0;i<3;i++){
 const r=[29,24,16][i]
 const profile=[[r-2,0],[r,0],[r,.9],[r*.89,3.4],[r*.55,9],[r*.49,9],[r*.49,8],[r-2,0]]
 obj(new T.LatheGeometry(profile.map(p=>new T.Vector2(...p)),56),'oak',i===1?wal:oak,x,y+i*7,z)
 }
 ell(x,z,y+3,17,17,6,white,'lamp');target=shell
}
function runner(x,z,w,d,y,k='weave'){
 obj(new T.PlaneGeometry(w,d,Math.ceil(w/8),Math.ceil(d/8)).rotateX(-PI/2),k,0xffffff,x+w/2,y,z+d/2)
}

// Local bed coordinates run from the headboard towards the foot.
function bed(width,col,child=false){
 const sides=[-1,1]
 const low=child?0:-43,total=width+(child?43:86)
 box(0,low,0,3,total,114,wal,'oak')
 for(let j=0;j<total-3;j+=6)box(3,low+j,0,3,3,114,oak,'oak')
 box(1,low,114,4,total,2,white,'lamp')
 box(5,0,12,197,width,21,oak,'oak',2);box(5,0,33,197,width,20,cream,'cloth',6);stop(0,0,202,width)
 obj(blanket(145,width,36,1.5),'cloth',linen,130,60,width/2)
 obj(blanket(62,width+2,36,2.4),'cloth',col,154,64,width/2)
 for(let i of sides){
  const z=width/2+i*width/4
  obj(pillow(45,64,19,i),'cloth',white,33,61,z,1,1,1,0,i*.05,-.28)
  obj(pillow(31,43,14,i),'cloth',col,56,63,z,1,1,1,0,i*.05,-.45)
  if(child&&i<0)continue
  const Z=i===-1?-23:width+23
  box(6,Z-19,6,36,38,42,chalk,'m',1);stop(6,Z-19,36,38)
  cyl(24,Z,48,9,3,gold,'steel');cyl(24,Z,51,1.4,20,ink);detail.shade(24,Z,64,14,18,'parchment')
  fixtures.push([24,62,Z])
  for(let y of [10,29]){box(42,Z-18,y,1,36,17,sand,'m',.44);box(43,Z-6,y+9,1,12,1,gold,'steel')}
 }

}
function carpet(x,z,w,d,k='weave'){
 box(x,z,.36,w,d,1.5,0xe2d6c1,'rug');runner(x,z,w,d,2.2,k)
}
function sofa(x,z,d,dep,c){
 box(x,z,9,dep,d,28,c,'cloth',7);stop(x,z,dep,d)
 box(x,z,24,16,d,60,c,'cloth',6)
 for(let X of [x+8,x+dep-8])for(let Z of [z+8,z+d-8])cyl(X,Z,0,3,10,wal,'oak')
 for(let i=0;i<3;i++){let Z=z+11+i*(d-22)/3
 box(x+16,Z,34,dep-16,(d-22)/3-1,15,c,'cloth',6)
 box(x+13,Z,47,19,(d-22)/3,42,c,'cloth',8,0,0,.14)}
 for(let j of [z,z+d-11])box(x,j,21,dep,11,45,c,'cloth',5)
 for(let i of [-1,1])obj(pillow(41,40,15,i),'cloth',i===1?clay:cream,x+38,64,z+d*.5+i*d*.31,1,1,1,.1*i,0,1.15)
}
function basin(x,z){
 const profile=[[0,0],[11,0],[14,.8],[15,5],[15.4,8],[14.5,8],[13,4],[10,2],[0,2]]
 const bowl=new T.LatheGeometry(profile.map(p=>new T.Vector2(...p)),48)
 obj(bowl,'ceramic',white,x,89,z,1,1,1.45)
 cyl(x,z,91,2.2,.35,ink,'steel')
}
function shelf(x,z,w,d,tiers=6){
 stop(x,z,w,d)
 for(let i=0;i<=tiers;i++)box(x,z,7+34*i,w,d,3,oak,'oak',.7)
 for(let j of [z+2,z+d-4])for(let k of [x+2,x+w-5])box(k,j,1,3,3,12+tiers*34,ink,'steel')
}

function washer(x,z,reverse=false){
 piece(null,()=>{
box(904,718,0,62,61,86,white,'steel',2);stop(904,718,62,61)
for(let [r,c,off] of [[23,ink,0],[20,0xa0b0b4,2],[16,0x2a373b,4]])obj(cylinder,'steel',c,935,39,717-off,r,2,r,0,PI/2)
obj(cylinder,'steel',0xd1d2c8,932,77,715,4,3,4,0,PI/2)
 for(let i=0;i<5;i++)box(943+i*3.3,715,75,1.8,.8,1.2,i>2?sage:white)
 box(941,716,73,20,2,8,ink);box(906,716,72,17,2,10,0xc3c6b9)

 },reverse?[x+966,z+779,2]:[x-904,z-718,0])
}
if(furnished){
 washrooms({small,box,cyl,ell,obj,tube,stop,plant,fixtures,fine,detail,basin,washer,cut})
 wardrobe(840,640,56,140,2);box(898.3,667,62,1,81,147,0x89a1a0,'steel')
 runner(910,685,80,87,.7,'loom')
 if(full){
  wardrobe(1120,640,60,140,-2)
  wardrobe(1008,721,112,59,-1)
 }else{
  wardrobe(1008,445,172,60,-1)
  plant(935,64,0,103)
 }
 if(small){
  piece('guest',()=>bed(160,sage),[1180,286,2])
  piece(null,()=>art(1,37,146,86,74,true),[1180,286,2])
  carpet(953,105,203,204)

  piece(null,()=>{
 box(782,690,0,1.5,90,248,0x768e88,'stone')
 box(782,778,0,89,1.5,248,0x768e88,'stone')
 stop(783,691,50,2,false);stop(870,690,2,89,false)
 for(let j=0;j<2;j++){cyl(799+j*10,764,7,3.8,19-j*4,j?sage:white);cyl(799+j*10,764,26-j*4,2,2,gold,'steel')}
 box(783,691,0,88,88,6,white,'stone');box(784,692,6,86,86,1,0xacc1b7)
 box(870,690,6,1,89,192,0xcce7e6,'glass');box(783,691,6,50,1,192,0xcce7e6,'glass')
 box(788,692,110,4,4,102,ink);cyl(807,707,211,12,2,ink);tube([[790,694,211],[806,694,215],[807,707,215],[807,707,211]],1.3,'metal')
 for(let q of [783,832,870])box(q,691,5,1.6,1.6,195,ink)
 for(let y of [5,199]){box(783,691,y,88,2,2,ink);box(870,691,y,2,88,2,ink)}
 tube([[791,696,112],[800,725,60],[792,734,115],[790,732,151]],.73,'metal')

  },[1962,1295,2])
 }else{
  if(full){
   for(const {closet,head,bed:id,desk:table,work,rug,pot} of kids){
    const first=id==='guest'
    wardrobe(...closet,first?-1:1)
    piece(id,()=>bed(140,first?clay:sage,true),[...head,2])
    carpet(...rug,first?'loom':'weave')
    piece(table,()=>desk(...work))
    piece(null,()=>art(1,0,145,86,74,true),[head[0],head[1]-27,2])
    plant(...pot,0,103)
   }
   shelf(1200,740,190,40)
   for(let i=0;i<6;i++)for(let n=0;n<4;n++){
    const x=1210+44*n,y=10+34*i
    if((n+i)%3===1)for(let k=0;k<3;k++)cyl(x+6+13*k,754,y,5,16+k*2,[sage,clay,green][k],'ceramic')
    else {box(x,745,y,37,30,24,n%2?linen:sage,'cloth',2);box(x+12,744,y+10,12,1,5,wal)}
   }
   shelf(1200,640,35,100);shelf(1355,640,35,100)
   art(1201,362,113,102,83,true)
   runner(1250,363,90,132,.75,'loom')
  }else{
  piece('guest',()=>bed(140,clay,true),[1180,330,2])
  carpet(950,161,200,198,'loom')
  piece('childDesk',()=>desk(977,35,1))
  piece(null,()=>art(1,0,145,86,74,true),[1180,303,2])
  shelf(1010,515,170,44);shelf(1144,559,36,180);shelf(1010,739,170,41)
  for(const z of [519,744])for(let i=0;i<6;i++)for(let j=0;j<4;j++){
   const x=1016+40*j,y=10+34*i
   if((i+j)%3===1)for(let k=0;k<3;k++)cyl(x+6+11*k,z+14,y,4.7,18+k*2,[sage,clay,green][k],'ceramic')
   else {box(x,z,y,36,30,24,j%2?linen:sage,'cloth',2);box(x+12,z+(z>600?-1:30),y+11,12,1,4,wal)}
  }
  for(let i=0;i<6;i++)for(let j=0;j<4;j++){
   const z=566+41*j,y=10+34*i
   if((i+j)%2)fine.books(1154,z,y)
   else for(let k=0;k<4;k++)box(1150,z,y+k*5,25,31,5,k%2?sage:cream,'cloth',2)
  }
  }
  piece('master',()=>bed(180,green),[95,370,3]);carpet(62,115,248,213)
  art(142,366,146,86,74,false,true)
  wardrobe(540,145,60,225,-2);plant(60,63,0,140)
  // Dressing table with a round mirror beside the garden window.
  box(551,20,66,49,120,11,oak,'oak',1);stop(551,20,49,120)
  for(const z of [24,134])box(554,z,0,46,3,66,wal,'oak')
  chair(532,80,-PI/2)
  obj(cylinder,'steel',gold,597,138,80,39,3,39,0,0,PI/2)
  obj(cylinder,'steel',0xc6dcd8,595,138,80,36,1,36,0,0,PI/2)
  plant(574,121,77,34);detail.journal(565,62,77,'pine');fine.vase(572,36,77,7,19,'ivory')
  wardrobe(20,380,182,60,1)
  piece('office',()=>desk(0,0,1),[20,658,3])
  piece('study',()=>sofa(0,0,166,89,green),[300,677,2])
  piece(null,()=>art(1,0,136,103,84,true),[300,645,2])
  carpet(58,474,182,180);plant(51,740,0,118)
Object.assign(palette,{shade:[wal,'oak'],stone:[0xe6ddce,'stone'],amber:[0x874624],ceramic:[white,'ceramic']})
const bathPoint=([x,z,y])=>[405-(z-495),744+x-1465,y]
bathtub({
 block:()=>stop(310,709,180,70),
 box:(x,z,y,w,d,h,k,r)=>detailBox(...bathPoint([x,z+d,y]),d,w,h,k,r),
 cyl:(x,z,y,...args)=>detailCyl(...bathPoint([x,z,y]),...args),
 add:(g,k,x,z,y)=>add(g,k,...bathPoint([x,z,y]),0,-PI/2),
 rod:(a,b,r,k)=>tube([bathPoint(a),bathPoint(b)],r,k),
 tube:(path,r,k)=>tube(path.map(bathPoint),r,k)
})

 }

 // L-shaped worktop, sink at the street window.
 stop(620,536,61,244);stop(681,719,149,61)
 box(620,536,0,57,61,215,0x56605b,'steel',2)
 for(let [y,height] of [[3,72],[78,136]])box(677,536,y,4,61,height,0x79817a,'steel',1)
 box(681,542,87,2,2,98,ink)
 box(620,597,5,58,182,84,carcass);box(678,722,5,152,57,84,carcass)
 for(let j=0;j<3;j++){
  box(681+50*j,719,7,49,3,78,sand,'m',1);box(696+50*j,717,78,18,2,1.3,gold,'steel')
  for(let z of [598,696])box(678,z,7+j*26,3,z===598?37:23,25,sand,'m',.85)
 }
 box(620,597,89,61,183,4,0xe6ddce,'stone',.9);box(681,719,89,149,61,4,0xe6ddce,'stone',.9)
 box(724,732,93,54,39,1,ink,'steel',1);box(727,735,94,48,33,.3,0x677979,'steel')
 cyl(751,774,93,1.7,30,gold,'steel');box(749,752,121,4,23,3,gold,'steel');cyl(751,753,116,1.5,6,gold)
 box(620,598,93,1.5,181,54,0xe4ddca,'stone')
 for(let j=0;j<3;j++)box(620,598+j*60,149,36,59,76,chalk,'m',1)
 box(620,598,147,36,181,2,white,'lamp')
 box(678,636,13,3,59,69,ink,'black',1);box(681,639,20,1,53,38,0x15191b,'steel')
 for(let z of [647,685])obj(cylinder,'steel',gold,683,72,z,3,2,3,0,0,PI/2)
 box(682,641,58,4,49,2,0xb7b9ba,'steel')
 box(625,640,93,51,52,1,ink,'black')
 for(let x of [638,663])for(let z of [653,679])cyl(x,z,94.1,9,.3,0x525755)
 plant(651,746,93,43);detail.bowl(655,615,93,13,'sageGlaze')
 for(let j=0;j<5;j++)ell(655+6*sin(1.31*j),615+6*cos(1.31*j),101,4.7,4.7,5,j%2?0xa9b54e:0xe49935)
 box(793,733,93,30,40,38,ink,'black',3);box(794,731,99,28,2,20,0xa8a99d,'steel')
 box(793,721,94,30,16,3,ink,'black',.8);detail.cup(807,727,97)
 for(let i=0;i<3;i++)box(799+7*i,731,124,3,2,1.4,gold,'steel')
 fixtures.push([666,134,666]);runner(697,550,99,154,.65,'loom')
 const {x:tx,z:tz,length:tw,width:td,offset:dist,turn,seats}=dining(A)
 piece('table',()=>{
  box(0,0,72,tw,td,5,oak,'oak',2);stop(0,0,tw,td)
  for(const x of [7,tw-7])for(const z of [8,td-8])cyl(x,z,0,3.8,72,wal)
  for(const X of seats)for(const a of [0,PI]){
   chair(X,td/2+(td/2+dist)*cos(a),a)
   const Z=td/2+(td/2-20)*cos(a)
   cyl(X,Z,77,14,.5,wal,'cloth');cyl(X,Z,77.5,11,2,cream,'m',12);detail.bowl(X,Z,79.5,8,'sageGlaze')
   const u=cos(a),v=-sin(a)
   box(X+18*u-3,Z+18*v-9,77,6,18,.4,linen,'cloth',.14,a)
   box(X+18*u-.5,Z+18*v-7,77.4,1,14,.4,gold,'steel',0,a)
   cyl(X-14*u-12*sin(a),Z-14*v-12*cos(a),77,3.3,8,0x496357,'steel',3.9)
  }
  plant(tw/2,td/2,77,32)
  pend(tw/2,td/2,167)
 },[tx,tz,turn])
 if(full){
  wardrobe(...diningCabinet,-1)
  piece(null,()=>art(1,0,112,112,88,true),[1180,245,2])
 }
 carpet(650,34,201,small?187:211,'loom')
 piece('sofa',()=>{sofa(620,small?36:39,small?191:218,89,0x87a397)
const throwMesh=new T.PlaneGeometry(54,128,26,52),tp=throwMesh.attributes.position
for(let j=0;j<tp.count;j++){
 const u=tp.getX(j),v=64-tp.getY(j),a=Math.min(1,Math.max(0,(v-54)/26))*PI
 const fold=1.3*sin(.52*u+v*.035)+.65*cos(u*.78)
 tp.setXYZ(j,629-7*cos(a)+fold,87-Math.max(0,54-v,v-80)+3.6*sin(a)+fold*.5,177+u)
}
throwMesh.computeVertexNormals();mat.plaid.side=T.DoubleSide
obj(throwMesh,'plaid',0xffffff,0,0,0)

 })
 art(621,88,126,116,92,true)

 box(886,59,0,4,165,270,green,'wall')
 for(let j=0;j<30;j++)box(884,60+j*5.4,8,2,3.7,244,wal,'oak',.45)
 for(let y of [8,252])box(883,60,y,1,162,1,white,'lamp')
 box(862,60,22,28,148,28,carcass,'m',2);stop(862,60,28,148)
 for(let j=0;j<3;j++){
  box(861,61+j*49,23,1,47,26,sand,'m',.4);box(860,76+j*49,40,1.2,17,1.2,gold,'steel')
 }
 box(879,65,76,5,138,80,ink,'black',1.8);box(878,67,78,1,134,76,0x1e2929,'black')
 box(864,102,50,9,62,6,ink,'black',1);fine.books(867,70,50);fine.vase(873,190,50,8,23,'sageGlaze')
 fixtures.push([865,193,142])
 // Wood stove with lower log compartment.
 stop(841,268,49,54);box(842,268,1,46,54,102,0x282e2e,'black',4)
 cyl(870,295,103,8,167,ink,'black')
 box(841,273,40,2,44,55,0x111515,'black',1)
 box(840.6,276,43,1,38,49,0x34251e)
 box(840,270,48,1.5,2,38,gold,'steel',.6)
 box(841,272,5,2,46,29,0x121412)
 for(const [z,y] of [[280,12],[295,12],[310,12],[287,24],[303,24]]){
  obj(cylinder,'oak',wal,841,y,z,6.8,8,6.8,0,0,PI/2)
  obj(cylinder,'oak',oak,836.9,y,z,5.7,.3,5.7,0,0,PI/2)
 }
 fixtures.push([825,57,295])
 if(!full)stop(1152,315,28,41)
 target=upper
 for(const [x,z,r,y] of [[750,129,21,206],[778,162,16,215]]){
  cyl(x,z,266,5,4,wal);cyl(x,z,y,.55,266-y,ink)
  const rings=[]
  for(let i=0;i<=42;i++){let a=PI*i/42;rings.push(new T.Vector2((r+(i%2?.54:0))*sin(a),-.91*r*cos(a)))}
  obj(new T.LatheGeometry(rings,40),'cloth',0xffe6bc,x,y,z)
  fixtures.push([x,y-r-2,z])
 }
 target=shell

}
target=upper
if(finished)for(const [x,z] of [...small?[]:[[192,179],[433,164],[167,587],[459,443],[398,640],[550,636]],[945,648],[755,615],...full?[[1100,565],[1040,380],[767,284],[1400,173],[1650,180],[1510,550],[1650,550],[1295,474],[1295,695]]:[[1095,639],[1040,214],[767,284]]]){
 fixtures.push([x,248,z]);cyl(x,z,265,11,5,ink);cyl(x,z,264,9,1,white,'lamp')}
target=shell

if(finished){
 light(948,641,230,3.8,2.6);light(1095,full?570:627,215,3.9,3.2)
 if(!small){light(400,627,216,3,2.9);light(550,636,221,2.2,2.2)}
}
target=terrace
if(furnished){for(let x of small?[1124]:[298,682,1118])plant(x,-248,0,105)
piece('patio960',()=>{for(let z of [-205,-70]){
 box(715,z-35,8,66,70,30,wal,'oak',2);box(714,z-35,38,68,70,12,cream,'cloth',5);box(711,z-35,39,12,70,51,sage,'cloth',4);stop(712,z-35,70,70)}
for(let z of [-205,-70]){
 obj(pillow(37,43,14,z),'cloth',linen,733,67,z,1,1,1,.12,0,1.08)
 for(let Z of [z-34,z+31]){box(714,Z,52,68,4,4,oak,'oak',1);box(777,Z,1,4,4,53,oak,'oak')}
}
},small?[-64,0,0]:[1820,-275,2])
if(small){
 cyl(699,-137,1,14,44,ink);cyl(699,-137,45,27,3,oak,'oak')
 stop(672,-164,54,54);detail.cup(706,-131,48);detail.journal(686,-149,48,'pine')
}else{
 detail.cup(995,-125,48);detail.cup(1014,-156,48,'sageGlaze');detail.journal(994,-157,48,'pine')
cyl(1005,-141,1,16,44,ink);cyl(1005,-141,45,35,3,oak,'oak');stop(970,-176,70,70)
}
}
target=shell
if(finished){
 for(let x of entranceLights)fixtures.push([x,175,820])
 for(let x of small?[899,1165]:[302,899,1165])fixtures.push([x,175,-18])
 target=upper
 for(let x=846;x<1053;x+=8)box(x,801,243,7,144,3,oak,'oak')
 target=shell
 for(let x of [849,1045])for(let z of [937])box(x-3,z-5,0,11,11,14,ink,'steel')
}
if(finished)for(let z of [-4,803])for(let x of z<0?(small?[899,1165]:[302,899,1165]):entranceLights){
 box(x,z-5,172,9,10,26,ink);box(x,z-6,176,9,12,17,white,'lamp')}

if(rough){
 for(const [x,z] of [[1020,503],...full?[[1470,318],[1690,328]]:[],[689,777],[813,777],[916,22],...small?[]:[[150,368],[48,777],[370,22]]]){
  box(x,z,28,16,3,9,ink);box(x+6,z,34,2,2,236,ink)
 }
 for(const x of [742,752])cyl(x,765,0,1.4,61,x===742?clay:green)
}
const baked=[]
for(let b of batch.values()){
 let g=new T.BufferGeometry();for(let [name,a,k] of [['position',b.p,3],['normal',b.n,3],['uv',b.uv,2],['color',b.rgb,3]])g.setAttribute(name,new T.Float32BufferAttribute(a,k))
 g.setIndex(b.ix);let m=new T.Mesh(g,mat[b.k]);m.castShadow=!['glass','lamp','rug'].includes(b.k);m.receiveShadow=true;b.target.add(m);if((b.target===shell||b.target===upper||b.target===terrace)&&!m.material.transparent)baked.push(m)
}
batch.clear()
applyPatterns({children:baked})
const pix=new Uint8Array(64*64*4)
for(let i=0;i<4096;i++){let x=i%64,y=i>>6,f=Math.hypot(Math.max(0,Math.abs(x-31.5)-14),Math.max(0,Math.abs(y-31.5)-14));pix[i*4+3]=78*(1-T.MathUtils.smoothstep(f,0,18))}
const tx=new T.DataTexture(pix,64,64);tx.magFilter=T.LinearFilter;tx.needsUpdate=true
const ao=new T.InstancedMesh(new T.PlaneGeometry(1,1).rotateX(-PI/2),new T.MeshBasicMaterial({map:tx,depthWrite:false,transparent:true}),shadows.length)
shadows.forEach(([x,z,w,d,y],i)=>ao.setMatrixAt(i,new T.Matrix4().makeScale(w+40,1,d+40).setPosition(x,y,z)));shell.add(ao)
function update(x,z,dt,open=false){
 let run=false
 for(let g of gates){
 let u=g.v?z*100-g.z:x*100-g.x,v=g.v?x*100-g.x:z*100-g.z
 const lateral=Math.max(0,Math.abs(u)-g.w/2)
 const distance=Math.hypot(lateral*3,v)
 const swing=v*g.side>0?g.w:0
 const a=Number(open||distance<(g.progress>.5?113:97)+swing)
 const safety=1-T.MathUtils.smoothstep(distance,26+swing,79+swing)
 g.progress=Math.max(safety,T.MathUtils.clamp(a,g.progress-dt*2.7,g.progress+dt*3.4));run=run||g.progress!==a
 let t=T.MathUtils.smoothstep(g.progress,0,1)
 g.pivot.rotation.y=g.base+g.delta*t}
 return run
}
return {root,upper,gates,terrace,coll,wallCount,baked,fixtures,mat,update,sunset(v){for(let [l,p] of lights)l.intensity=p*v;mat.lamp.emissiveIntensity=v?v*2.3+.21:0}}
}
