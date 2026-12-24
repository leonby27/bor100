import * as T from 'three'
import {model} from '../model.js'

// Local x north, z east. At export rotate the ensemble to true north (-Z),, height y. Dimensions in metres. The site centre is the origin.
const {sin,cos,PI}=Math, tau=2*PI,V=T.Vector3
const cube=new T.BoxGeometry(), cyl=new T.CylinderGeometry(1,1,1,14), trunk=new T.CylinderGeometry(.62,1,1,7)
const rock=new T.IcosahedronGeometry(1,0),round=new T.IcosahedronGeometry(1,1)
const plane=new T.PlaneGeometry(1,1).rotateX(-PI/2)
const metal=0x32383b, board=0xbd8b58, frame=0x272b2c, bark=0x705038
export function garden(live=false){
 let seed=412,rand=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296),jitter=()=>rand()*2-1,
 pick=a=>a[Math.floor(rand()*a.length)]
 const clusters=[]
 const root=new T.Group(),buckets=new Map(),tmp=new T.Object3D(),v=new V(),n=new V(),nm=new T.Matrix3(),up=new V(0,1,0)
 const colors=new Map(), color=c=>{if(!colors.has(c))colors.set(c,new T.Color(c));return colors.get(c)}
 const wood=()=>pick([0xb47c49,0xc4905b,board,0xc59865,0xaf7949])
 let layer='Field'
 // Bake world transforms and colour into one buffer per landscape element and finish.
 function batch(kind='matte'){
   const key=layer+'_'+kind
   if(!buckets.has(key))buckets.set(key,{pos:[],normal:[],col:[],idx:[],uv:[],kind})
   return buckets.get(key)
 }
 function add(geo,c,x,y,z,w,h,d,rx=0,ry=0,rz=0,kind='matte',q=null){
   tmp.position.set(x,y,z);tmp.scale.set(w,h,d)
   if(q)tmp.quaternion.copy(q);else tmp.rotation.set(rx,ry,rz,'YXZ')
   tmp.updateMatrix();nm.getNormalMatrix(tmp.matrix)
   let b=batch(kind),offset=b.pos.length/3, a=geo.attributes,cc=color(c)
   for(let i=0;i<a.position.count;i++){
     v.fromBufferAttribute(a.position,i).applyMatrix4(tmp.matrix)
     n.fromBufferAttribute(a.normal,i).applyMatrix3(nm).normalize()
     b.pos.push(v.x,v.y,v.z);b.normal.push(n.x,n.y,n.z);b.col.push(cc.r,cc.g,cc.b)
     if(kind==='grass'||kind==='gravel') b.uv.push(v.x/5,v.z/5)
     if(!geo.index)b.idx.push(offset+i)
   }
   if(geo.index)for(const i of geo.index.array)b.idx.push(offset+i)
 }
 const box=(...a)=>add(cube,...a),blob=(...a)=>add(rock,...a),disc=(...a)=>add(cyl,...a)
 function rod(c,a,b,r,g=trunk){
   let dir=new V().subVectors(b,a),l=dir.length(),p=a.clone().lerp(b,.5)
   add(g,c,p.x,p.y,p.z,r,l,r,0,0,0,'matte',new T.Quaternion().setFromUnitVectors(up,dir.normalize()))
 }
 function flat(x,z,w,d,c,y=.012,kind='gravel'){add(plane,c,x,y,z,w,1,d,0,0,0,kind)}
 flat(0,0,290,290,0x899252,-.06,'grass')
 flat(0,0,40,50,0x82934e,0,'grass')
 flat(0,29,180,4.6,0xc0ad95,.005)
 flat(5,20.55,7.8,12.5,0xdac6a7)
 function path(points,width=1.08){
   let curve=new T.CatmullRomCurve3(points.map(([x,z])=>new V(x,0,z)))
   let pts=curve.getSpacedPoints(Math.ceil(curve.getLength()*3)),b=batch('gravel')
   pts.forEach((p,i)=>{
     let dir=pts[Math.min(pts.length-1,i+1)].clone().sub(pts[Math.max(0,i-1)]).normalize()
     let k=b.pos.length/3
     for(let side of [-1,1]){
       let x=p.x+dir.z*width*.5*side,z=p.z-dir.x*width*.5*side
       b.pos.push(x,.022,z);b.normal.push(0,1,0);b.uv.push(x/5,z/5);b.col.push(...color(0xd6c5a9).toArray())
     }
     if(i)b.idx.push(k-2,k,k-1,k,k+1,k-1)
   })
 }
 path([[-5.13,25],[-5.13,20]])
 path([[-5.13,21.4],[-1.5,20.9],[1,19],[1.6,12],[3.3,8.1],[3.2,3],[2,-1],[4,-5.7],[7.6,-7.6],[5,-11],[3.6,-15.8]])
 path([[-10.15,7.36],[-11.4,5.1],[-13,3],[-13,1],[-11.2,-4],[-10.5,-11.6],[-11,-15]])
 path([[-13,1],[-15,0]])
 path([[-10.5,-11.6],[-7,-13.1],[-2,-12.1],[3.8,-13.2]])
 path([[-8.9,7.47],[-6.5,6.1],[-2,6.75],[1.3,6.2],[3.25,4]])
 for(let z=25.3;z<27;z+=.52)box(0xcabda7,-5.13,.025,z,1.22,.08,.44)
 layer='Fence'
 function fence(x,z,length,side=false){
   let N=Math.ceil(length/.15),pitch=length/N
   for(let i=0;i<N;i++){
     let a=(i+.5)*pitch
     box(pick([0x826950,0x8c755e,0x776451]),x+(side?0:a),.79,z+(side?a:0),side?.065:pitch-.012,1.58,side?pitch-.012:.065)
   }
   for(let i=0;i<=Math.ceil(length/2.5);i++){
     let a=i*length/Math.ceil(length/2.5)
     box(0x625546,x+(side?0:a),.85,z+(side?a:0),.15,1.7,.15)
   }
 }
 fence(-20,-25,40);for(let x of [-20,20])fence(x,-25,50,true)
 fence(-20,25,14.17);fence(-4.43,25,6.93);fence(7.5,25,12.5)
 for(let [x,w] of [[-5.13,1.4],[3.75,2.5],[6.25,2.5]]){
   for(let y of [.13,1.45])box(frame,x,y,25,w,.08,.07)
   for(let a=-w/2;a<=w/2+.001;a+=.1)box(frame,x+a,.8,25,.03,1.4,.035)
   if(w>2)box(frame,x,.8,25,2.82,.05,.04,0,0,x<4?.48:-.48)
 }
 const siteLayers=new Set(buckets.keys())
 const home=model(true,true,false)
 home.position.set(-4,.29,-13.5);home.updateMatrixWorld(true)
 home.traverse(o=>{
   if(!o.isMesh)return
   layer=['Base','Walls','Roof','Interior'][home.children.indexOf(o.parent)]||'House'
   const p=new V(),s=new V(),q=new T.Quaternion()
   o.matrixWorld.decompose(p,q,s)
   let c=o.material.color.getHex()
   if(c===0xcc9965)c=board
   add(o.geometry,c,p.x,p.y,p.z,s.x,s.y,s.z,0,0,0,o.material.transparent?'glass':'matte',q)
 })
 layer='Trim'
 for(let z of [-17.9,-9.1]){
   box(frame,-4,2.92,z,13.32,.16,.12)
   for(let x of [-10.2,2.2])disc(frame,x,1.48,z,.055,2.94,.055)
 }
 // Ceiling, linen curtains and dining pendant behind the patio door.
 box(0xfff8ec,-4,3.015,-13.5,12,.08,7.5)
 for(let [x,z,width] of [[-8.15,-9.87,1.5],[-4.65,-9.87,1.5],[-.37,-9.87,3]]){
   for(let i=0;i<8;i++)for(let side of [-1,1])
     disc(0xe4d6c1,x+side*(width/2-.043*i),1.635,z+.02*(i%2),.034,2.59,.046)
 }
 disc(frame,-.42,2.61,-13.49,.012,.76,.012)
 add(new T.CylinderGeometry(.09,.28,.21,22),0xffd69a,-.42,2.2,-13.49,1,1,1,0,0,0,'light')
 function deck(x,z,w,d,y=.275){
   box(0x765034,x,y/2-.024,z,w-.08,y-.048,d-.04)
   let count=Math.ceil(d/.14)
   for(let i=0;i<count;i++)box(wood(),x,y-.025,z-d/2+(i+.5)*d/count,w,.05,d/count-.006)
 }
 layer='Porch';deck(-5.35,-18.9,3.5,2.8)
 box(board,-5.35,.067,-20.47,2,.134,.34)
 layer='Deck';deck(-.5,-8.2,4.9,2.6)
 box(board,-.37,.067,-6.72,2.45,.134,.36)
 function chair(x,z,angle,y=.28){
   const part=(c,xx,yy,zz,w,h,d,a=0)=>box(c,x+xx*cos(angle)+zz*sin(angle),y+yy,z-xx*sin(angle)+zz*cos(angle),w,h,d,a,angle)
   for(let i of [-1,1]){
     for(let k of [-1,1])part(board,i*.32,.19,k*.27,.05,.44,.052,k*.35)
     part(board,i*.32,.48,0,.052,.045,.71)
     part(board,i*.32,.407,0,.035,.15,.035)
   }
   part(board,0,.3,0,.71,.055,.72)
   part(0xeee3cc,0,.366,0,.61,.09,.63)
   part(board,0,.6,-.41,.7,.66,.05,-.28)
   part(0xe1d7be,0,.62,-.365,.603,.56,.085,-.28)
 }
 chair(-1.89,-7.94,.35);chair(.91,-7.94,-.35)
 disc(bark,-1.15,.49,-7.85,.19,.41,.19)
 disc(board,-1.15,.702,-7.85,.25,.04,.25)
 // Original plan north (entrance) now points east, the patio faces west.
 // Move the entire building including its fit-out together.
 for(let [key,b] of buckets)if(!siteLayers.has(key)){
   for(let i=0;i<b.pos.length;i+=3){
     b.pos[i]=-10.5-b.pos[i]; b.pos[i+2]=.5-b.pos[i+2]
     b.normal[i]*=-1;b.normal[i+2]*=-1
   }
 }
 function roof(x,z,y,w,d,slope=.42){
   const a=Math.atan(slope),len=(d/2+.24)/Math.cos(a)
   for(let k of [-1,1]){
     let zz=z+k*(d/2+.24)/2,yy=y+slope*(d/4-.12)
     box(metal,x,yy,zz,w+.42,.12,len,k*a)
     for(let i=-w/2;i<w/2+.1;i+=.46)box(0x505253,x+i,yy+.075,zz,.022,.042,len,k*a)
   }
 }
 function cabin(x,z,w,d){
   let y=2.48
   box(board,x,y/2,z,w,y,d)
   for(let i=-w/2+.04;i<w/2;i+=.145)box(wood(),x+i,y/2,z+d/2,.137,y,.04)
   for(let i=-d/2;i<d/2;i+=.14){
     let h=y+.42*(d/2-Math.abs(i))
     for(let k of [-1,1])box(wood(),x+k*w/2,h/2,z+i,.045,h,.137)
   }
   for(let i=0;i<Math.floor(w/2);i++){
     let xx=x+(i-(Math.floor(w/2)-1)/2)*2
     box(frame,xx,1.225,z+d/2+.04,1.72,2.15,.095)
     for(let k of [-1,1])box(0x343b37,xx+k*.406,1.23,z+d/2+.095,.75,1.99,.016,0,0,0,'tint')
   }
   roof(x,z,y,w,d);deck(x,z+d/2+.8,w,1.6,.165)
 }
 layer='Pavilion';cabin(3.6,-18.7,8,4.6)
 layer='Studio';cabin(-11,-18.7,4.6,4.8)
 layer='Sauna';cabin(-15.4,-4.2,4.3,5.4)
 layer='Carport';roof(5,17.4,2.54,7.6,5.8,.29)
 for(let x of [1.32,5,8.68]){
   for(let z of [14.62,20.18])box(board,x,1.25,z,.17,2.5,.17)
   box(board,x,2.4,17.4,.15,.22,5.8)
 }
 for(let z of [14.62,20.18])box(board,5,2.44,z,7.6,.18,.18)
 layer='Cars'
 for(let [x,c] of [[3.23,0xdedbd2],[6.81,0x353c3e]]){
   box(c,x,.625,17.65,1.81,.68,4.26)
   box(0x283134,x,1.12,17.92,1.64,.52,2.54)
   box(c,x,1.396,17.95,1.65,.079,2.42)
   for(let k of [-1,1]){
     box(0x92221c,x+k*.62,.76,19.79,.5,.136,.03)
     for(let a of [-1,1])disc(0x252326,x+k*.85,.35,17.65+a*1.36,.326,.216,.326,0,0,PI/2)
   }
 }
 layer='Potager'
 for(let z of [12,14,16]){
   box(bark,12.4,.22,z,3.55,.44,1.22);box(0x483325,12.4,.45,z,3.4,.025,1.09)
   for(let k=0;k<16;k++)blob(pick([0x657934,0x809341,0x52632d]),10.98+k%8*.4,.56,z+(k<8?-.24:.24),.24,.15+rand()*.16,.23)
 }
 function arch(i,z){return new V(16.9+1.22*cos(i*PI/14),.03+2.25*sin(i*PI/14),z)}
 for(let i=0;i<14;i++){
   let a=arch(i,14),b=arch(i+1,14),m=a.clone().lerp(b,.5)
   for(let j=0;j<=7;j++)rod(0xfaf2d7,arch(i,11.38+j*.75),arch(i+1,11.38+j*.75),.032,cyl)
   box(0xc0d4c9,m.x,m.y,14,a.distanceTo(b),.016,5.25,0,0,Math.atan2(b.y-a.y,b.x-a.x),'glass')
   if(i%3===1)box(0xeee4d0,a.x,a.y,14,.034,.034,5.25)
 }
 layer='Fire'
 disc(0xd1bfa5,7.6,.005,-7.6,3.46,.06,3.46,0,0,0,'gravel')
 for(let i=0;i<7;i++){
   let a=i*tau/7
   chair(7.6+sin(a)*2,-7.6+cos(a)*2,a+PI,.047)
 }
 disc(frame,7.6,.2,-7.6,.55,.34,.55)
 add(new T.CylinderGeometry(.76,.52,.25,32),0x554036,7.6,.422,-7.6,1,1,1)
 disc(0xff8d21,7.6,.55,-7.6,.5,.023,.5,0,0,0,'light')
 for(let i=0;i<9;i++)blob(0xffad33,7.6+.27*jitter(),.65,-7.6+.27*jitter(),.1,.14+rand()*.25,.11,0,0,jitter()*.44,'light')
 layer='Water'
 const shore=(t,r=1)=>[9.9+6.05*cos(t)*r,2.7+5.25*sin(t)*r]
 add(new T.CylinderGeometry(1,1,.045,90),0x406d72,9.9,.04,2.7,6.12,1,5.31,0,0,0,'water')
 for(let i=0;i<55;i++){
   let [x,z]=shore(i*tau/55,1+jitter()*.018)
   const underJetty=x<5 && Math.abs(z-2.7)<1.7
   add(round,pick([0x978c7a,0x827c73,0x797367,0xaaa18d]),x,underJetty?-.58:.096,z,.42+rand()*.35,.21+rand()*.36,.54,rand(),rand())
 }
 for(let i=0;i<56;i++){
   let t=i*2.399,r=Math.sqrt(i)*.185,s=.07+rand()*.085
   disc(pick([0x97a741,0x6a8632,0x78914b]),8+cos(t)*r,.068+rand()*.007,4.5+sin(t)*r*.77,s,.01,s)
 }
 layer='Jetty';deck(5,2.7,3.28,2.45,.38);chair(5.42,2.8,1.97,.38)
 // Beyond the actual fence. A 40 x 75 m meadow, cottages to the south.
 layer='Meadow';flat(0,-62.5,40,75,0xaf9e58,-.045,'grass')
 layer='Neighbors'
 for(let z of [-14,10]){
   box(0xe4cfae,-32,1.71,z,10,3.54,8);roof(-32,z,3.46,10,8,.59)
   for(let a of [-2.4,0,2.4])box(0x44443e,-26.96,1.82,z+a,.08,1.6,1.5)
   for(let a of [-3,0,3])box(0x635749,-32+a,1.82,z+4.05,1.5,1.6,.1)
   for(let j=0;j<57;j++){
     let zz=-4+j*.14,h=3.48+.59*(4-Math.abs(zz))
     box(0xdac6a7,-27,1.8+h/2,z+zz,.036,h-3.52+.08,.14)
   }
 }
 fence(-44,-2,24);fence(-44,25,24)
 // Sparse branch tips around a dense centre keep tree silhouettes irregular.
 function tree(x,z,h,pine=false,distant=false){
   let c=pick(pine?[0x304827,0x405e35,0x374b2a,0x4e602d]:[0x718530,0x869442,0x51682b,0x798431])
   const r=h*(pine?.135:.34)
   add(trunk,pine?bark:pick([0x745236,0xddd2b9]),x,h*.4,z,h*.019,h*.83,h*.019)
   for(let j=0;j<(distant?7:13);j++){
     let a=j*2.39,t=j/(distant?7:13),y=h*((pine?.46:.52)+t*.4),l=r*(1-t*.58)*(.68+rand()*.41)
     let X=x+cos(a)*l,Z=z+sin(a)*l
     if(!distant)rod(bark,new V(x,y-.12*h,z),new V(X,y,Z),h*.008)
     let s=r*(.48+rand()*.33),k=pine?1.52:1
     if(live){
       clusters.push({X,y,Z,s,k,c,a})
       if(!distant)for(let f=0;f<6;f++)rand()
       continue
     }
     blob(c,X,y,Z,s,s*k,s*.96,jitter()*.25,a)
     if(!distant)for(let f=0;f<6;f++){
       let v=jitter(),u=f*2.39,rr=s*Math.sqrt(1-v*v)
       blob(f%3?c:(pine?0x5b7135:0x9ca63e),X+rr*cos(u),y+s*v*k,Z+rr*sin(u),s*.39,s*.52,s*.43,0,u)
     }
   }
 }
 layer='Pines'
 for(let j=0;j<3;j++)for(let i=0;i<20;i++)tree(23.4+j*4.8+jitter()*1.23,26-i*4.3+jitter()*1.7,11+rand()*8,true,j>0)
 for(let i=0;i<39;i++)tree(-79+i*4.1,-104-rand()*12,12+rand()*10,true,true)
 // A lower layer of saplings fills the gaps at the forest edge.
 const beforeEdge=seed
 for(let j=0;j<28;j++)tree(22+rand()*2.5,23.2-j*1.93,2.4+rand()*3.5,false,true)
 seed=beforeEdge
 layer='Orchard'
 for(let p of [[-16.8,-14,6],[-6.3,-7.2,3.9],[-9.35,-.75,3.55],[-3.6,-2.5,2.88],[11.3,-14,4.7],[15,-19,4.2],[17,-12,3.3],[15.2,21.3,3.8],[-17,17.8,4.8],[-24,-6,5],[-23,13,6]])tree(...p)
 layer='Beds'
 function flowers(x,z,size,kind){
   let leaf=pick([0x516429,0x61732c,0x485a2c,0x637332])
   blob(leaf,x,size*.24,z,size*.88,size*.4,size*.89)
   for(let i=0;i<14;i++){
     let a=i*2.4,r=size*rand()*.84,H=size*(.52+rand()*.43),X=x+r*sin(a),Z=z+r*cos(a)
     blob(i%2?leaf:0x879040,X,H*.39,Z,size*.17,.49*H,size*.17,.38,a)
     if(kind===1||kind===0){
       blob(kind===1?pick([0xa081b9,0xc0a1c8,0x785086]):pick([0xfffaeb,0xe5e4bd,0xebeaca]),X,H*.87,Z,size*(kind?.056:.14),size*(kind?.28:.15),size*(kind?.054:.14),.16,a)
     }else if(kind===2)blob(0xc9ad6d,X,H,Z,.037,.26,.039,.41,a)
   }
 }
 for(let i=0;i<48;i++){
   let t=i*tau/48
   if((t>2.54&&t<3.92)||i%5===1)continue
   let [x,z]=shore(t,1.17);flowers(x,z,.49+rand()*.65,i%4)
 }
 for(let i=0;i<89;i++){
   let x=-18.7+rand()*37.4,z=-23.75+rand()*1.22
   if(i%3===0){x=18.7+jitter()*.46;z=-21+rand()*44}
   if(i%3===1){x=-18.7+jitter()*.46;z=-21+rand()*44}
   flowers(x,z,.54+rand()*.85,i%4)
 }
 for(let [x,z,w,d] of [[-13,22,12,2],[-1.8,23,4,1.3],[14.5,23,9.2,1.4],[-14.5,11,1.3,6],[-4,8.8,6,.86],[-16,2,3,1],[9.8,17,.4,6],[-8,-16,1.5,3],[12,-7,1.5,3],[-1.45,-17,1.25,4],[8.9,-17,.6,5],[-15,25.9,8,.8],[14,26,10,.7]]){
   for(let i=0;i<Math.max(w,d)*1.8;i++)flowers(x+w*jitter()*.5,z+d*jitter()*.5,.47+rand()*.72,i%4)
 }
 layer='Lighting'
 for(let [x,z] of [[-6,23],[-4.3,23],[.52,16],[2.5,10],[2.44,4.91],[1.45,.4],[4.18,-4.4],[5,-9.6],[-9,-13.1],[-12.68,-2.5],[-10.78,4.86],[-7.4,5.47],[-2.25,5.83],[9.7,21],[-12.7,7.06],[.23,21]]){
   disc(frame,x,.31,z,.066,.61,.066)
   disc(0xffcc79,x,.631,z,.063,.125,.063,0,0,0,'light')
   disc(frame,x,.714,z,.073,.042,.073)
 }
 for(let [name,b] of buckets){
   const geo=new T.BufferGeometry()
   for(let [a,values] of [['position',b.pos],['color',b.col],['normal',b.normal],['uv',b.uv]])if(values.length)geo.setAttribute(a,new T.Float32BufferAttribute(values,a==='uv'?2:3))
   geo.setIndex(b.idx)
   const m=new T.MeshStandardMaterial({vertexColors:true,roughness:.84})
   m.name=b.kind
   if(b.kind==='glass')Object.assign(m,{transparent:true,opacity:name.startsWith('Potager')?.35:.14,roughness:.11,side:T.DoubleSide})
   if(b.kind==='tint')m.emissive.set(0x572c0e)
   if(b.kind==='light')m.emissive.set(0xffae51).multiplyScalar(2.5)
   if(b.kind==='water')Object.assign(m,{roughness:.14,metalness:.18})
   const mesh=new T.Mesh(geo,m);mesh.name=name;mesh.receiveShadow=true
   mesh.castShadow=!['grass','gravel','glass','water'].includes(b.kind)
   root.add(mesh)
 }
 root.userData.clusters=clusters
 root.rotation.y=PI/2
 root.updateMatrixWorld(true)
 return root
}
