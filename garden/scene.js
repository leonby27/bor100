import {granite,lilies} from './bank.js'
import {forestEdge} from './forest.js'
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js'
import {originalBuildings,edge,pond,jetty,fire,seatsAt,carport,drive,gate,cars,supports,greenhouse,beds,clearGround,paths,orchard,lamps,originalPaths,originalLamps,originalOrchard,buildings,fireSeats} from './layout.js'
import * as T from 'three'
import {model} from '../model.js'

// Local x north, z east. At export rotate the ensemble to true north (-Z),, height y. Dimensions in metres. The site centre is the origin.
const {sin,cos,PI}=Math, tau=2*PI,V=T.Vector3
const cube=new T.BoxGeometry(), cyl=new T.CylinderGeometry(1,1,1,14), trunk=new T.CylinderGeometry(.62,1,1,7)
const rock=new T.IcosahedronGeometry(1,0),round=new T.IcosahedronGeometry(1,1)
const cushion=new RoundedBoxGeometry(.61,.115,.63,3,.047)
const backrest=new RoundedBoxGeometry(.61,.6,.112,3,.047)
const plane=new T.PlaneGeometry(1,1).rotateX(-PI/2)
const metal=0x32383b, board=0xbd8b58, frame=0x272b2c, bark=0x705038
export function garden(live=false,walkable=false,compact=false){
 let seed=412,rand=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296),jitter=()=>rand()*2-1,
 pick=a=>a[Math.floor(rand()*a.length)]
 const clusters=[],plants=[]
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
   if(live&&kind==='matte'){
     if(layer==='Orchard'||layer==='Pines')kind='bark'
     else if(layer==='Water'&&geo===round)kind='stone'
     else if([metal,frame,0x505253,0x41494b].includes(c))kind='metal'
     else if(layer==='Fence'||[board,bark,0x765034,0xb47c49,0xc4905b,0xc59865,0xaf7949,0x996c44].includes(c))kind='timber'
   }
   let b=batch(kind),offset=b.pos.length/3, a=geo.attributes,cc=color(c)
   for(let i=0;i<a.position.count;i++){
     v.fromBufferAttribute(a.position,i).applyMatrix4(tmp.matrix)
     n.fromBufferAttribute(a.normal,i).applyMatrix3(nm).normalize()
     b.pos.push(v.x,v.y,v.z);b.normal.push(n.x,n.y,n.z);b.col.push(cc.r,cc.g,cc.b)
     if(kind==='grass'||kind==='gravel') b.uv.push(v.x/5,v.z/5)
     if(kind==='fabric')b.uv.push(a.uv.getX(i),a.uv.getY(i))
     if(kind==='timber'||kind==='stone'||kind==='bark'){
       const vertical=Math.abs(n.y)<.65
       const u=vertical&&Math.abs(n.x)>Math.abs(n.z)?v.z:v.x
       const t=vertical?v.y:v.z
       if(kind==='bark')b.uv.push(a.uv.getX(i)*.56,a.uv.getY(i)*h*.55)
       else if(kind==='stone')b.uv.push((v.x+.56*v.y)*.65,(v.z-.65*v.y)*.65)
       else if(h>Math.max(w,d))b.uv.push(u*.74,t*.46)
       else b.uv.push(t*.74,u*.46)
     }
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
 const boundary=live?edge:20
 flat(0,0,2*boundary,50,0x82934e,0,'grass')
 flat(0,29,180,4.6,0xc0ad95,.005)
 flat(...(live?drive:[5,20.55,7.8,12.5]),0xdac6a7)
 function path(points,width=1.08){
   let curve=new T.CatmullRomCurve3(points.map(([x,z])=>new V(x,0,z)))
   const pts=curve.getSpacedPoints(Math.ceil(curve.getLength()*(live?18:3))),b=batch('gravel')
   const strips=live?[-1,-.91,-.6,0,.6,.91,1]:[-1,1]
   pts.forEach((p,i)=>{
     const dir=pts[Math.min(pts.length-1,i+1)].clone().sub(pts[Math.max(0,i-1)]).normalize()
     for(const [j,side] of strips.entries()){
       const edge=live&&Math.abs(side)===1
       const t=side*width*.5+(edge?.028*sin(i*3.79+side)+.022*cos(i*.41)+.018*sin(i*.19):0)
       const x=p.x+dir.z*t,z=p.z-dir.x*t,k=b.pos.length/3,m=k-strips.length
       b.pos.push(x,edge?.002:.019+.003*cos(i*.58+j)+.007*(1-Math.abs(side)),z);b.normal.push(0,1,0);b.uv.push(x/5,z/5)
       b.col.push(...color(edge?0x887a50:Math.abs(side)>.8?0xb1a388:0xe6dcc6).toArray())
       if(i&&j)b.idx.push(m-1,k-1,m,k-1,k,m)
     }
   })
 }
 for(const points of live?paths:originalPaths)path(points)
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
 // The road and neighbour retain the timber screen. Fine welded wire
 // on the field and forest edges uses mipmaps so it fades at a distance.
 function wireFence(x,z,length,side){
   const b=batch('wire'),offset=b.pos.length/3
   for(const [a,y] of [[0,.04],[length,.04],[length,1.54],[0,1.54]]){
     b.pos.push(x+(side?0:a),y,z+(side?a:0))
     b.normal.push(side?-1:0,0,side?0:1)
     b.col.push(...color(0x46544c).toArray())
     b.uv.push(a/.075,(y-.04)/.15)
   }
   b.idx.push(offset,offset+1,offset+2,offset,offset+2,offset+3)
   for(let a=0;a<=length;a+=2.5){
     if(side&&a===0)continue
     box(frame,x+(side?0:a),.8,z+(side?a:0),.052,1.6,.052)
   }
   for(const y of [.045,1.54])box(frame,x+(side?0:length/2),y,z+(side?length/2:0),side?.012:length,.012,side?length:.012)
 }
 if(live){
   wireFence(-boundary,-25,2*boundary,false)
   wireFence(boundary,-25,50,true)
 }else{
   fence(-20,-25,40)
   fence(20,-25,50,true)
 }
 fence(-boundary,-25,50,true)
 const [gateX,gateWidth]=live?gate:[5,5]
 const start=gateX-gateWidth/2,end=gateX+gateWidth/2
 fence(-boundary,25,boundary-5.83);fence(-4.43,25,start+4.43);fence(end,25,boundary-end)
 for(let [x,w] of [[-5.13,1.4],[gateX-gateWidth/4,gateWidth/2],[gateX+gateWidth/4,gateWidth/2]]){
   for(let y of [.13,1.45])box(frame,x,y,25,w,.08,.07)
   for(let a=-w/2;a<=w/2+.001;a+=.1)box(frame,x+a,.8,25,.03,1.4,.035)
   if(w>2)box(frame,x,.8,25,Math.hypot(w,1.32),.05,.04,0,0,(x<gateX?1:-1)*Math.atan2(1.32,w))
 }
 // Interactive views add the furnished house after the landscape is textured.
 if(!live){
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
   layer='Porch';deck(-5.35,-18.9,3.5,2.8)
   box(board,-5.35,.067,-20.47,2,.134,.34)
   layer='Deck';deck(-.5,-8.2,4.9,2.6)
   box(board,-.37,.067,-6.72,2.45,.134,.36)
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
 }
 function deck(x,z,w,d,y=.275){
   box(0x765034,x,y/2-.024,z,w-.08,y-.048,d-.04)
   let count=Math.ceil(d/.14)
   for(let i=0;i<count;i++)box(wood(),x,y-.025,z-d/2+(i+.5)*d/count,w,.05,d/count-.006)
 }
 function chair(x,z,angle,y=.28){
   const part=(c,xx,yy,zz,w,h,d,a=0)=>box(c,x+xx*cos(angle)+zz*sin(angle),y+yy,z-xx*sin(angle)+zz*cos(angle),w,h,d,a,angle)
   for(let i of [-1,1]){
     for(let k of [-1,1])part(board,i*.32,.19,k*.27,.05,.44,.052,k*.35)
     part(board,i*.32,.48,0,.052,.045,.71)
     part(board,i*.32,.407,0,.035,.15,.035)
   }
   part(board,0,.3,0,.71,.055,.72)
   add(cushion,0xe2d3b7,x,y+.375,z,1,1,1,0,angle,0,'fabric')
   part(board,0,.6,-.41,.7,.66,.05,-.28)
   add(backrest,0xd3c5a5,x-.36*sin(angle),y+.65,z-.36*cos(angle),1,1,1,-.28,angle,0,'fabric')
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
   const front=z+d/2,work=layer==='Workshop',bath=layer==='Sauna'
   if(!walkable)box(board,x,y/2,z,w,y,d)
   // Window surrounds, flashing and a narrow shadow gap below the eaves.
   for(const side of [-1,1]){
     box(frame,x+side*(w/2-.025),1.25,front+.065,.09,2.5,.11)
     box(metal,x+side*(w/2-.12),1.2,z-d/2-.11,.09,2.4,.09)
     box(metal,x,2.41,z+side*(d/2+.24),w+.49,.125,.12)
   }
   box(frame,x,2.29,front+.055,w,.085,.12)
   for(let i=-w/2+.04;i<w/2;i+=.145){const color=wood();if(!walkable)box(color,x+i,y/2,z+d/2,.137,y,.04)}
   for(let i=-d/2;i<d/2;i+=.14){
     let h=y+.42*(d/2-Math.abs(i))
     for(let k of [-1,1])box(wood(),x+k*w/2,h/2,z+i,.045,h,.137)
   }
   if(walkable){
     // Walkable facades and moving leaves are built in annex.js.
   }else if(work){
     // Wide double doors with a glazed top row, hinges and two pulls.
     box(frame,x,1.21,front+.068,3.56,2.19,.095)
     for(const side of [-1,1]){
       let xx=x+side*.866
       for(let i=0;i<13;i++)box(0x885d40,xx+(i-6)*.13,1.21,front+.128,.124,2.06,.044,0,0,0,'timber')
       box(frame,xx,1.84,front+.165,1.54,.48,.054)
       for(let i=-1;i<=1;i++)box(0x354549,xx+i*.49,1.84,front+.2,.454,.39,.03,0,0,0,'tint')
       for(const y of [.44,1.44,2.15])box(metal,x+side*1.52,y,front+.18,.42,.056,.04)
       box(frame,x+side*.098,1.14,front+.205,.04,.32,.05)
     }
   }else{
     if(live&&bath){
       // High frosted openings beside the central entrance and lounge glazing.
       for(const dx of [-2.7,2.7]){
         box(frame,x+dx,1.8,front+.066,1.28,.61,.098)
         box(0x9caea3,x+dx,1.8,front+.124,1.15,.49,.032,0,0,0,'privacy')
         box(board,x+dx,1.47,front+.12,1.39,.06,.22)
       }
     }
     const panels=bath?2:4
     for(let i=0;i<panels;i++){
       const xx=x+(i-(panels-1)/2)*1.94
       box(frame,xx,1.217,front+.066,1.83,2.13,.098)
       for(const k of [-1,1]){
         const door=bath&&i===0
         if(door){
           for(let j=0;j<7;j++)box(0xb77a48,xx+k*.437+(j-3)*.116,1.217,front+.13,.112,2.02,.04,0,0,0,'timber')
           box(0x253132,xx+k*.437,1.66,front+.162,.55,.72,.018,0,0,0,'tint')
         }else{
           box(0x29302e,xx+k*.437,1.217,front+.123,.814,2.015,.024,0,0,0,'tint')
           if(!bath)for(let f=0;f<4;f++)box(0xbbab97,xx+k*(.769-.037*f),1.217,front+.14,.034,2,.014)
         }
       }
       box(frame,xx-.069,1.19,front+.2,.032,.42,.04)
     }
   }
   if(live){
     for(const side of [-1,1]){
       const X=x+side*(w/2-.16)
       box(frame,X,1.88,front+.18,.125,.31,.16)
       box(0xe5cc8c,X,1.88,front+.263,.09,.16,.012,0,0,0,'light')
     }
     if(!bath){
       const X=x-w/2-.5,Z=front+.68
       add(new T.CylinderGeometry(.294,.205,.48,26),0x55493d,X,.24,Z,1,1,1)
       disc(0x30271e,X,.48,Z,.274,.012,.274)
       plants.push({x:X,z:Z,base:.485,size:.5,kind:3})
     }
   }
   if(bath){
     const flue=x-(live?2.75:1.22),rack=x-(live?2.72:1.66)
     disc(frame,flue,3.45,z+.68,.126,2.38,.126)
     disc(metal,flue,4.65,z+.68,.22,.07,.22)
     disc(metal,flue,3.21,z+.68,.23,.22,.23)
     for(let i of [-1,1])box(frame,rack+.57*i,.73,front+.44,.05,1.16,.52)
     for(let i=0;i<6;i++)for(let j=0;j<6;j++){
       const xx=rack-.45+j*.18,yy=.27+i*.164
       disc(bark,xx,yy,front+.44,.095,.46,.095,PI/2)
       disc(0xd5ae7e,xx,yy,front+.68+sin(i+3*j)*.016,.079,.04,.079,PI/2)
     }
   }
   if(!work&&(!bath||live)){
     for(let dx of [-.68,.68])for(let dz of [-.21,.21])box(frame,6.4+dx,.37,-15.58+dz,.052,.44,.052)
     for(let i=0;i<5;i++)box(board,6.4,.6,-15.84+i*.129,1.65,.06,.118)
     box(board,6.4,.85,-15.85,1.65,.49,.064)
     for(let dx of [-.39,.39]){
       add(cushion,0xe4ddc6,6.4+dx,.68,-15.56,1.24,1,.82,0,0,0,'fabric')
       add(backrest,0xc0ad8e,6.4+dx,.91,-15.74,1.24,.68,1,-.15,0,0,'fabric')
     }
   }
   roof(x,z,y,w,d);deck(x,z+d/2+.8,w,1.6,.165)
 }
 for(const building of live?buildings:originalBuildings){
   layer=building.id
   cabin(...building.rect)
 }
 const [cx,cz,cw,cd]=live?carport:[5,17.4,7.6,5.8]
 layer='Carport';roof(cx,cz,2.54,cw,cd,.29)
 for(const [x,z,w,d] of supports([cx,cz,cw,cd]))box(board,x,1.25,z,w,2.5,d)
 for(const x of [cx-cw/2+.12,cx,cx+cw/2-.12]){
   box(board,x,2.4,cz,.15,.22,cd)
 }
 for(const z of [cz-cd/2+.12,cz+cd/2-.12])box(board,cx,2.44,z,cw,.18,.18)
 layer='Cars'
 const parking=live?cars:[[3.23,17.65],[6.81,17.65]]
 for(const [i,[x,center]] of parking.entries()){
   const c=i?0x353c3e:0xdedbd2
   const shell=new RoundedBoxGeometry(1.81,.69,4.32,3,.18)
   const glass=new RoundedBoxGeometry(1.74,.64,3.04,3,.12)
   const p=glass.attributes.position
   for(let j=0;j<p.count;j++){
     const y=p.getY(j),t=(y+.32)/.64
     p.setXYZ(j,p.getX(j)*(1-t*.144),y,p.getZ(j)*(1-t*.365)+.134*t)
   }
   glass.computeVertexNormals()
   add(shell,c,x,.633,center,1,1,1,0,0,0,'paintwork')
   add(glass,0x263336,x,1.135,center+.2,1,1,1,0,0,0,'tint')
   add(new RoundedBoxGeometry(1.49,.082,1.97,3,.038),c,x,1.445,center+.33,1,1,1,0,0,0,'paintwork')
   box(frame,x,.48,center-2.19,1.15,.18,.04)
   box(frame,x,.63,center+2.162,.53,.14,.02)
   for(let k of [-1,1]){
     box(0x92221c,x+k*.59,.768,center+2.144,.49,.136,.04)
     box(0xe5e2d6,x+k*.59,.75,center-2.149,.47,.115,.085)
     box(frame,x+k*.785,1.159,center+.205,.086,.581,.088,0,0,k*.207)
     box(c,x+k*.929,1.032,center-.59,.19,.084,.144)
     for(let a of [-1,1]){
       const z=center+a*1.36
       box(frame,x+k*.909,.868,center+.35+a*.54,.167,.025,.02,0,PI/2)
       disc(0x252326,x+k*.85,.35,z,.326,.216,.326,0,0,PI/2)
       disc(0x939597,x+k*.965,.35,z,.218,.019,.218,0,0,PI/2,'metal')
       disc(frame,x+k*.979,.35,z,.178,.018,.178,0,0,PI/2)
       for(let i=0;i<5;i++)box(0xb9b7ac,x+k*.991,.35,z,.017,.04,.405,i*PI/5)
       disc(metal,x+k*1.005,.35,z,.063,.024,.063,0,0,PI/2)
     }
   }
 }
 layer='Potager'
 for(const [bx,z,w,d] of live?beds:[12,14,16].map(z=>[12.4,z,3.55,1.22])){
   box(bark,bx,.22,z,w,.44,d);box(0x483325,bx,.45,z,w-.15,.025,d-.13)
   for(let k=0;k<16;k++){
     const x=bx-1.42+k%8*.4,Z=z+(k<8?-.24:.24)
     const c=pick([0x657934,0x809341,0x52632d]),h=.15+rand()*.16
     if(live)plants.push({x,z:Z,size:.34+h*.35,kind:3,base:.46})
     else blob(c,x,.56,Z,.24,h,.23)
   }
 }
 const [gx,gz,gw,gd]=live?greenhouse:[16.9,14,2.46,5.25]
 function arch(i,z){return new V(gx+(gw/2-.01)*cos(i*PI/14),.03+2.25*sin(i*PI/14),z)}
 for(let i=0;i<14;i++){
   let a=arch(i,gz),b=arch(i+1,gz),m=a.clone().lerp(b,.5)
   for(let j=0;j<=7;j++)rod(0xfaf2d7,arch(i,gz-gd/2+j*gd/7),arch(i+1,gz-gd/2+j*gd/7),.032,cyl)
   box(0xc0d4c9,m.x,m.y,gz,a.distanceTo(b),.016,gd,0,0,Math.atan2(b.y-a.y,b.x-a.x),'glass')
   if(i%3===1)box(0xeee4d0,a.x,a.y,gz,.034,.034,gd)
 }
 const [fx,fz]=live?fire:[7.6,-7.6]
 layer='Fire'
 disc(0xd1bfa5,fx,.005,fz,3.46,.06,3.46,0,0,0,'gravel')
 for(const [x,z,a] of live?fireSeats:seatsAt([fx,fz])){
   chair(x,z,a+PI,.047)
 }
 disc(frame,fx,.2,fz,.55,.34,.55)
 add(new T.CylinderGeometry(.76,.52,.25,32),0x554036,fx,.422,fz,1,1,1)
 disc(0x302721,fx,.55,fz,.62,.023,.62)
 for(let i=0;i<8;i++){
   const a=i*2.4
   disc(0x52382a,fx+.21*cos(a),.62+.04*(i%3),fz+.21*sin(a),.085,.76,.092,PI/2-.16,a,0,'bark')
 }
 for(let i=0;i<35;i++){
   const a=i*2.4,r=Math.sqrt(i)*.085
   blob(0xbd4e13,fx+r*cos(a),.577,fz+r*sin(a),.073,.04,.063,0,a,0,'ember')
 }
 for(let i=0;i<9;i++)blob(0x682f13,fx+.27*jitter(),.598,fz+.27*jitter(),.078,.04+rand()*.07,.07,0,0,jitter()*.44,'ember')
 layer='Water'
 const boulder=live&&!compact?granite():round
 const [px0,pz0]=live?pond:[9.9,2.7]
 const [jx,jz,jw,jd]=live?jetty:[5,2.7,3.28,2.45]
 const shore=(t,r=1)=>[px0+6.05*cos(t)*r,pz0+5.25*sin(t)*r]
 if(!live)add(new T.CylinderGeometry(1,1,.045,90),0x406d72,9.9,.04,2.7,6.12,1,5.31,0,0,0,'water')
 for(let i=0;i<55;i++){
   let [x,z]=shore(i*tau/55,1+jitter()*.018)
   const underJetty=x<jx && Math.abs(z-jz)<1.7
   add(boulder,pick([0x948e87,0x767d85,0x898581,0xaaa69e]),x,underJetty?-.58:.056,z,.24+rand()*.48,.18+rand()*.31,.28+.21*sin(i*.88)**2,rand(),rand(),0,live?'stone':'matte')
 }
 if(live)lilies(root)
 for(let i=0;i<56;i++){
   let t=i*2.399,r=Math.sqrt(i)*.185,s=.07+rand()*.085
   const px=px0-1.9+cos(t)*r,pz=pz0+1.8+sin(t)*r*.77
   if(live){rand();rand();continue}
   disc(pick([0x719038,0x506e32,0x637b2f]),px,.077+rand()*.009,pz,s,.01,s)
   if(i%9===1){
     for(let q=0;q<10;q++)blob(0xffecdf,px+cos(q*.628)*.046,.117,pz+sin(q*.628)*.046,.021,.039,.037,.58,-q*.628+1.57)
     disc(0xe9aa36,px,.123,pz,.021,.02,.021)
   }
 }
 if(live){
   for(let i=0;i<260;i++){
     const a=i*2.39996,r=1.04+.08*sin(i*7.1),[x,z]=shore(a,r)
     if(x<jx&&Math.abs(z-jz)<1.9)continue
     const w=.08+.15*(.5+.5*cos(i*1.76))
     add(round,0xa89581,x,.05,z,w,w*.69,w*1.12,a,i)
   }
 }
 layer='Jetty';box(board,jx-1.82,.09,jz,.36,.18,2.35);deck(jx,jz,jw,jd,.38);chair(jx+.42,jz+.1,1.97,.38)
 // Downpipes and standing seam eaves on the main house.
 if(!live){
   layer='Rainwater'
   for(const z of [9.58,18.42]){
     box(metal,-6.5,2.935,z,13.33,.115,.115)
     for(const x of [-12.67,-.33]){
       disc(metal,x,1.49,z,.046,2.86,.046)
       for(const y of [.42,1.56,2.54])disc(frame,x,y,z,.056,.04,.056)
     }
   }
 }
 // Beyond the actual fence. A meadow, cottages to the south.
 layer='Meadow';flat(0,-62.5,2*boundary,75,0xaf9e58,-.045,'grass')
 layer='Neighbors'
 // One continuous gable replaces 57 overlapping boxes per distant house.
 const gable=new T.BufferGeometry()
 gable.setAttribute('position',new T.Float32BufferAttribute([0,0,-.5,0,1,0,0,0,.5],3))
 gable.computeVertexNormals()
 for(let z of [-14,10]){
   box(0xe4cfae,-32,1.71,z,10,3.54,8);roof(-32,z,3.46,10,8,.59)
   for(let a of [-2.4,0,2.4])box(0x44443e,-26.96,1.82,z+a,.08,1.6,1.5)
   for(let a of [-3,0,3])box(0x635749,-32+a,1.82,z+4.05,1.5,1.6,.1)
   add(gable,0xdac6a7,-26.982,3.46,z,1,2.38,8)
 }
 fence(-44,-2,44-boundary);fence(-44,25,44-boundary)
 // Sparse branch tips around a dense centre keep tree silhouettes irregular.
 function tree(x,z,h,pine=false,distant=false){
   let c=pick(pine?[0x304827,0x405e35,0x374b2a,0x4e602d]:[0x718530,0x869442,0x51682b,0x798431])
   const r=h*(pine?.155:.34)
   add(trunk,pine?bark:pick([0x745236,0xddd2b9]),x,h*.4,z,h*.019,h*.83,h*.019)
   for(let j=0;j<(distant?7:13);j++){
     let a=j*2.39,t=j/(distant?7:13),y=h*((pine?.46:.52)+t*.4),l=r*(1-t*.58)*(.68+rand()*.41)
     let X=x+cos(a)*l,Z=z+sin(a)*l
     if(!distant)rod(bark,new V(x,y-.12*h,z),new V(X,y,Z),h*.008)
     if(layer==='Orchard')for(let q=0;q<3;q++){
       const t=a+q*2.1
       rod(bark,new V(x*.32+.68*X,y-.038*h,z*.32+.68*Z),new V(X+.26*cos(t),y+.21,Z+.26*sin(t)),.014)
     }
     let s=r*(.48+rand()*.33),k=pine?1.52:1
     if(live){
       clusters.push({X,y,Z,s,k,c,a,pine,orchard:layer==='Orchard'})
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
 if(live){
   layer='MixedForest'
   forestEdge({add,rod,trunk,clusters,rand,rock,edge,compact})
   layer='Pines'
 }
 else for(let j=0;j<3;j++)for(let i=0;i<20;i++)tree(23.4+j*4.8+jitter()*1.23,26-i*4.3+jitter()*1.7,11+rand()*8,true,j>0)
 for(let i=0;i<39;i++)tree(-79+i*4.1,-104-rand()*12,12+rand()*10,true,true)
 // A lower layer of saplings fills the gaps at the forest edge.
 const beforeEdge=seed
 for(let j=0;j<28;j++)tree(boundary+2+rand()*2.5,23.2-j*1.93,live?1.1+rand()*1.7:2.4+rand()*3.5,false,true)
 if(live){
   for(let i=0;i<32;i++)tree(-53+rand()*4,-53+i*3.1,8+rand()*8,true,true)
   for(let i=0;i<37;i++)tree(-54+i*2.9,41+rand()*6,6+rand()*11,true,true)
   for(let i=0;i<32;i++)tree(-25+i*1.7,-95-rand()*5,4+rand()*6,false,true)
   for(let i=0;i<43;i++)tree(-55+i*2.7,36+rand()*4,3.5+rand()*4.6,false,true)
 }
 seed=beforeEdge
 layer='Orchard'
 for(let p of live?orchard:originalOrchard)tree(...p)
 layer='Beds'
 function flowers(x,z,size,kind){
   if(live)plants.push({x,z,size,kind})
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
   let x=(boundary-1.3)*jitter(),z=-23.75+rand()*1.22
   if(i%3===0){x=boundary-1.3+jitter()*.46;z=-21+rand()*44}
   if(i%3===1){x=1.3-boundary+jitter()*.46;z=-21+rand()*44}
   if(!live||x<15||z<10||z>16)flowers(x,z,.54+rand()*.85,i%4)
 }
 const front=live?[[-9.5,23.6,6,1],[-3.4,23.4,1.7,1.4],[2,23,7,1.4],[6.2,21,.7,5],[-8,8.5,4,.86],[-15,2,3,1],[14.9,21,.55,5]]:
   [[-13,22,12,2],[-1.8,23,4,1.3],[14.5,23,9.2,1.4],[-14.5,11,1.3,6],[-4,8.8,6,.86],[-16,2,3,1],[9.8,17,.4,6]]
 for(let [x,z,w,d] of [...front,[-8,-16,1.5,3],[12,-7,1.5,3],[-1.45,-17,1.25,4],[8.9,-17,.6,5],[-15,25.9,8,.8],[live?2:14,26,live?7:10,.7]]){
   for(let i=0;i<Math.max(w,d)*1.8;i++)flowers(x+w*jitter()*.5,z+d*jitter()*.5,.47+rand()*.72,i%4)
 }
 // Taller drifts of rushes between the shoreline rocks.
 if(live)for(let i=0;i<126;i++){
   const t=i*2.399
   if((t%tau>2.76&&t%tau<3.6)||sin(5*t)<-.22)continue
   const [x,z]=shore(t,1.008+.038*cos(i*4))
   plants.push({x,z,size:.54+.47*sin(i*.47)**2,kind:i%7?3:2})
 }
 layer='Lighting'
 for(let [x,z] of live?lamps:originalLamps){
   disc(frame,x,.31,z,.066,.61,.066)
   disc(0xffcc79,x,.631,z,.063,.125,.063,0,0,0,'light')
   disc(frame,x,.714,z,.073,.042,.073)
 }
 const trails=live?paths.flatMap(points=>new T.CatmullRomCurve3(points.map(([x,z])=>new V(x,0,z))).getPoints(96)):[]
 root.userData.plants=plants.filter(o=>o.base||clearGround(o.x,o.z,o.size)&&
   !trails.some(p=>(p.x-o.x)**2+(p.z-o.z)**2<(.6+o.size*.78)**2))
 for(let [name,b] of buckets){
   if(live&&name==='Beds_matte')continue
   const geo=new T.BufferGeometry()
   for(let [a,values] of [['position',b.pos],['color',b.col],['normal',b.normal],['uv',b.uv]])if(values.length)geo.setAttribute(a,new T.Float32BufferAttribute(values,a==='uv'?2:3))
   geo.setIndex(b.idx)
   const m=new T.MeshStandardMaterial({vertexColors:true,roughness:.84})
   m.name=b.kind
   if(b.kind==='wire'){
     const data=new Uint8Array(32*64*4)
     for(let i=0;i<32*64;i++)data.set([255,255,255,i%32===0||i<32?255:0],i*4)
     const map=new T.DataTexture(data,32,64)
     map.wrapS=map.wrapT=T.RepeatWrapping
     map.magFilter=T.LinearFilter;map.minFilter=T.LinearMipmapLinearFilter
     map.generateMipmaps=true;map.anisotropy=4;map.needsUpdate=true
     Object.assign(m,{map,transparent:true,side:T.DoubleSide,depthWrite:false,forceSinglePass:true})
   }
   if(b.kind==='glass')Object.assign(m,{transparent:true,opacity:name.startsWith('Potager')?.35:.14,roughness:.11,side:T.DoubleSide})
   if(b.kind==='privacy')Object.assign(m,{roughness:.43,metalness:.18})
   if(b.kind==='paintwork')Object.assign(m,{metalness:.25,roughness:.28})
   if(b.kind==='tint')Object.assign(m,{metalness:.35,roughness:.19,envMapIntensity:2.1})
   if(b.kind==='metal')Object.assign(m,{metalness:.34,roughness:.64})
   if(b.kind==='light')m.emissive.set(0xffae51).multiplyScalar(1.1)
   if(b.kind==='ember')m.emissive.set(0xff3d05).multiplyScalar(.64)
   if(b.kind==='water')Object.assign(m,{roughness:.14,metalness:.18})
   const mesh=new T.Mesh(geo,m);mesh.name=name;mesh.receiveShadow=true
   mesh.castShadow=!['grass','gravel','glass','water','wire'].includes(b.kind)
   root.add(mesh)
 }
 root.userData.clusters=clusters
 root.rotation.y=PI/2
 root.updateMatrixWorld(true)
 return root
}
