import * as T from 'three'
import {hero} from '../kit/layout.js'
import {move,phase} from './story.js'

const pine=0xc58b50, edge=0xad6b38, osb=0xe6bc85, eps=0xf5eddb, pu=0xffac1b
const dark=0x263442, zinc=0x8996a1, blue=0x196dab, tape=0x148484, orange=0xf45c21
const mix=T.MathUtils.lerp
// Close-ups have their own mm coordinate system. All motion is a pure function of the playhead.
export function makeSample(c){
 const root=new T.Group(),ticks=[],mats=new Map()
 root.scale.setScalar(.001)
 const cube=new T.BoxGeometry(),rod=new T.CylinderGeometry(1,1,1,36)
 function group(parent=root,x=0,y=0,z=0){
  const g=new T.Group();parent.add(g);g.position.set(x,y,z);return g
 }
 function shape(parent,geo,col,x,y,z,w=1,h=1,d=1,opacity=1){
  const key=col+':'+opacity
  if(!mats.has(key))mats.set(key,new T.MeshStandardMaterial({color:col,roughness:.7,transparent:opacity<1,depthWrite:opacity===1,opacity,side:T.DoubleSide}))
  const item=new T.Mesh(geo,mats.get(key))
  item.position.set(x,y,z);item.scale.set(w,h,d);parent.add(item)
  item.receiveShadow=true;item.castShadow=opacity===1
  return item
 }
 const box=(g,x,y,z,w,h,d,col,alpha)=>shape(g,cube,col,x,y,z,w,h,d,alpha)
 const cyl=(g,x,y,z,r,h,col,alpha)=>shape(g,rod,col,x,y,z,r,h,r,alpha)
 function animate(obj,start,end,dx,dy,dz,hide=true){
  const p=obj.position.clone()
  ticks.push(t=>{
   const f=1-move(t,start,end)
   obj.visible=!hide||t>=start
   obj.position.set(p.x+dx*f,p.y+dy*f,p.z+dz*f)
  })
 }
 function bead(g,a,b,width,start,end,col=pu){
  const from=new T.Vector3(...a),dir=new T.Vector3(...b).sub(from)
  const m=cyl(g,0,0,0,width,1,col)
  m.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),dir.clone().normalize())
  ticks.push(t=>{
   const f=phase(t,start,end)
   m.visible=f>0;m.scale.y=Math.max(.001,f*dir.length())
   m.position.copy(from).addScaledVector(dir,f/2)
  })
 }
 function seal(parent,w,y,z,start,end,zig=false){
  const n=zig?22:1
  for(let k=0;k<n;k++){
   const point=j=>[(j/n-.5)*(w-30),y+(zig?(j%2?70:-70):0),z]
   bead(parent,point(k),point(k+1),6,start+(end-start)*k/n,start+(end-start)*(k+1)/n)
  }
  if(!zig)bead(parent,[-w/2+15,y,-z],[w/2-15,y,-z],6,start,end)
 }
 const cone=new T.CylinderGeometry(1,.48,1,16),point=new T.CylinderGeometry(1,0,1,12)
 const star=new T.CylinderGeometry(1,1,1,6)
 const ring=new T.RingGeometry(.69,1,26)
 function screw(parent,x,y,z,axis,len,d,start,end,halo=0){
  const g=group(parent,x,y,z),body=group(g)
  const v=new T.Vector3(...axis)
  g.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),v)
  const r=d/2
  cyl(body,0,-len/2,0,r,len-2*d,dark)
  shape(body,point,dark,0,-len+r,0,r,d,r)
  shape(body,cone,zinc,0,-r,0,d,d,d)
  shape(body,star,dark,0,.03,0,r,.12,r)
  if(halo){
   const dot=shape(g,ring,orange,0,.25,0,halo,halo,1);dot.rotation.x=-Math.PI/2
  }
  ticks.push(t=>{
   const f=move(t,start,end)
   g.visible=t>=start;body.position.y=(1-f)*(len+12);body.rotation.y=f*10*Math.PI
  })
  return g
 }
 function hollow(g,x,y,z,r,inside,h,col){
  const section=new T.Shape()
  section.absarc(0,0,r,0,Math.PI*2,false)
  const bore=new T.Path();bore.absarc(0,0,inside,0,Math.PI*2,true)
  section.holes.push(bore)
  const pipe=shape(g,new T.ExtrudeGeometry(section,{depth:h,bevelEnabled:false,curveSegments:32}),col,x,y-h/2,z)
  pipe.rotation.x=-Math.PI/2
  return pipe
 }
 function floor(g,w,d,front=0){
  for(const y of [-6,-218])box(g,0,y,0,w,12,d,osb)
  box(g,0,-112,-front/2,w,200,d-front,eps)
 }
 function slab(g,w,d,y,h,r,col){
  const s=new T.Shape()
  s.moveTo(-w/2,-d/2);s.lineTo(w/2,-d/2);s.lineTo(w/2,d/2);s.lineTo(-w/2,d/2);s.closePath()
  const cut=new T.Path();cut.absarc(0,0,r,0,Math.PI*2,true);s.holes.push(cut)
  const m=shape(g,new T.ExtrudeGeometry(s,{depth:h,bevelEnabled:false,curveSegments:32}),col,0,y,0)
  m.rotation.x=-Math.PI/2
  return m
 }
 let frames,pin
 const spec=hero[c.n]
 if(c.port){
  const p=c.port,R=p.sleeve/2,r=p.d/2,L=p.boot
  frames=[[0,[0,-82,0,880,24,16]],[.38,[0,-40,0,820,29,25]],[.6,[0,0,0,610,44,55]],[.88,[0,0,0,655,17,60]]]
  slab(root,580,420,-224,12,R,osb);slab(root,580,420,-212,200,R,eps);slab(root,580,420,-12,12,R,osb)
  // Sleeve stops just below the air-sealing layer. Boot grips the service pipe.
  hollow(root,0,-116,0,R,R-4,230,dark)
  const pipe=hollow(root,0,-76,0,r,r-3,495,p.id==='В1'?blue:0x535e6e)
  animate(pipe,.17,.36,0,-435,0)
  const boot=group()
  slab(boot,L,L,1,3,r,0x353942)
  hollow(boot,0,17,0,r+3,r,28,0x393e46)
  animate(boot,.38,.58,0,226,0)
  for(let j=0;j<4;j++){
   const d=j%2===0?1:-1,part=group()
   if(j>=2)part.rotation.y=Math.PI/2
   const strip=box(part,0,5+j*.35,d*L/2,L+48,.7,48,tape)
   ticks.push(t=>{
    const f=phase(t,.585+j*.058,.643+j*.058)
    strip.visible=f>0;strip.scale.x=Math.max(.001,(L+48)*f);strip.position.x=(f-1)*(L+48)/2
   })
  }
  pin=t=>t<.22?['Гильза Ø'+p.sleeve,0,0,R]:t<.4?[p.id+' · Ø'+p.d,r,134,0]:t<.6?[p.type,L*.38,6+226*(1-move(t,.38,.58)),L*.36]:['Герметичная лента',0,6,L/2]
 }else if(c.n===0){
  const w=spec.length
  floor(root,w,400,55)
  seal(root,w,-112,148,.145,.38,true)
  const end=box(root,0,-112,172.5,w,200,55,pine)
  animate(end,.39,.535,0,0,170)
  for(const [k,x] of spec.positions.entries())for(const d of [1,-1]){
   const at=(d===1?.54:.77)+k*.018
   screw(root,x-w/2,d===1?0:-224,171,[0,d,0],41,3.5,at,at+.058,11)
  }
  frames=[[0,[0,-110,110,1100,24,18]],[.36,[0,-110,110,1060,3,7]],[.63,[0,-30,105,1070,11,45]],[.88,[0,-149,100,1070,15,-42]]]
  pin=t=>t<.38?['Открытый паз',-310,-110,145]:t<.54?['Доска торца',0,-112,200+170*(1-move(t,.39,.535))]:[t<.75?'8 сверху':'8 снизу',-225,t<.75?0:-224,171]
 }else if(c.n===1||c.n===4||c.title==='Под направляющей'){
  const w=1217,bottom=c.n===1,top=c.n===4
  if(!top){
   floor(root,w,360);box(root,0,-364,0,w,280,216,pine)
  }
  const board=box(root,0,top?-40:35,0,w,top?80:70,150,pine)
  if(bottom||top){
   const support=root.children.slice()
   const panel=group(),sy=top?-1:1
   for(const d of [-1,1])box(panel,0,sy*223,d*81,w,446,12,osb)
   box(panel,0,sy*(top?263:258),0,w,top?366:376,150,eps)
   seal(panel,w,top?-76:66,49,.09,.32)
   if(bottom){
    animate(panel,.305,.485,0,244,0,false)
    ticks.push(t=>{for(const m of support)m.visible=t>.28})
   }
   else animate(board,.33,.525,0,231,0)
   for(const d of [1,-1])for(const [k,x] of spec.positions.entries()){
    const at=(d===1?.535:.746)+k*.017
    screw(root,x-w/2,top?-40:35,d*87,[0,0,d],41,3.5,at,at+.055,10)
   }
   frames=[[0,[0,sy*211,0,1140,27,top?38:-33]],[.23,[0,sy*211,0,1060,26,top?46:-39]],[.55,[0,sy*60,0,1100,10,16]],[.9,[0,sy*60,0,1090,170,15]]]
   pin=t=>t<.33?['Уплотнение паза',-320,top?-73:66+244*(1-move(t,.305,.485)),49]:t<.53?['Обвязка',-300,top?-40:35,75]:[t<.74?'Первый ряд':'Второй ряд',spec.positions[2]-w/2,top?-40:35,t<.74?87:-87]
  }else{
   animate(board,.46,.66,0,235,0,false);seal(root,w,4,50,.19,.44)
   // Only the axis is drawn. No depth or screw length inferred from the sketch.
   for(let j=0;j<15;j++){
    const m=cyl(root,0,150-35*j,114,4,21,orange)
    ticks.push(t=>m.visible=t>.69+.012*j)
   }
   frames=[[0,[0,-90,0,1340,32,28]],[.49,[0,-5,0,1140,16,38]],[.84,[0,-130,0,1190,9,10]]]
   pin=t=>t<.68?['Контакт с настилом',0,4,49]:['Ось сквозного крепления',0,-270,114]
  }
 }else if(c.n===2){
  const H=2800,front=group(),end=group()
  for(let d of [-1,1]){
   box(front,200,H/2,81*d,574,H,12,osb,.43)
   box(end,81*d,H/2,-315,12,H,456,osb,.48)
  }
  box(front,200,H/2,0,574,H,150,eps,.27)
  box(end,0,H/2,-124,150,H,74,edge)
  box(end,0,H/2,-352,150,H,382,eps,.56)
  animate(end,.21,.35,0,0,-126,false)
  for(let x of [-47,47])bead(front,[x,0,-89],[x,H,-89],6,.016,.205)
  for(const [k,y] of spec.positions.entries()){
   const at=.4+(6-k)*.063
   screw(root,0,y,87,[0,0,1],240,8,at,at+.11,22)
  }
  frames=[[0,[0,2645,-117,830,49,56]],[.33,[0,2660,-71,760,55,47]],[.5,[0,2590,0,694,64,17]],[.65,[0,2430,0,1120,37,11]],[.85,[80,1400,-120,4010,33,8]]]
  pin=t=>t<.36?['Угловой брус',43,2650,-124-126*(1-move(t,.21,.35))]:t<.65?['8 × 240 мм',0,2600,87+(1-move(t,.4,.51))*252]:['7 точек · шаг 400',0,1800,87]
 }else if(c.n===3){
  const H=2650
  box(root,0,H/2,0,96,H,148,pine)
  for(let d of [-1,1]){
   box(root,d*150,H/2,0,204,H,149,eps)
   for(const face of [-1,1])box(root,d*127,H/2,face*81,249,H,12,osb,.42)
   for(let x of [48,-48])bead(root,[x,0,d*45],[x,H,d*45],3,0,.001)
   for(const face of [1,-1])for(const [k,y] of spec.positions.entries()){
    const at=(face===1?.16:.414)+(17-k)*.009
    screw(root,d*24,y,face*87,[0,0,face],41,3.8,at,at+.065,9)
   }
  }
  frames=[[0,[0,2494,0,550,48,31]],[.27,[0,2521,0,455,24,22]],[.5,[0,2494,0,578,158,17]],[.61,[0,2340,0,1040,168,10]],[.8,[0,1325,0,3670,161,7]]]
  pin=t=>t<.19?['Деревянная вставка',0,2650,0]:t<.63?['3,8 × 41 мм',24,2600,t<.4?87:-87]:['18 точек в ряду',24,1700,-87]
 }else if(c.source==='seat'){
  cyl(root,0,-250,0,95,420,dark)
  box(root,0,-20,0,380,40,380,zinc)
  for(const j of [0,1])animate(box(root,0,4+j*8,0,244,8,244,j?dark:0x464749),.04+j*.14,.215+j*.14,0,108,0)
  animate(box(root,0,156,0,790,280,216,pine),.36,.55,0,210,0)
  screw(root,96,-40,70,[0,-1,0],164,10,.64,.92,15)
  frames=[[0,[0,-15,0,935,28,33]],[.43,[0,50,0,1140,18,8]],[.73,[0,-90,0,1100,38,-34]]]
  pin=t=>t<.55?['Два слоя',112,14,103]:['Ось крепления',96,-40-176*(1-move(t,.64,.92)),70]
 }else if(c.source==='wall'){
  for(const d of [-1,1]){
   box(root,1535*d,1140,0,70,2280,174,pine)
   box(root,1535*d,2275,0,78,18,180,orange)
   const g=group(root,1535*d,0,150)
   cyl(g,0,0,0,14,830,orange)
   shape(g,new T.ConeGeometry(60,124),orange,0,-450,0).rotation.z=Math.PI
   ticks.push(t=>g.position.y=2060-1350*move(t,.23,.69))
  }
  box(root,0,2465,0,3140,370,174,edge)
  box(root,0,-35,0,3800,70,350,osb)
  frames=[[0,[0,1510,0,4020,9,9]],[.43,[0,1280,0,3950,19,10]],[.88,[1504,2260,0,1050,43,17]]]
  pin=t=>['Опора О07',1535,2275,90]
 }else if(c.source==='csa'){
  box(root,0,-42,0,165,84,108,pine)
  const plate=group()
  box(plate,0,1,0,116,2,68,zinc)
  box(plate,0,35,-33,116,70,2,zinc)
  for(const x of [-35,0,35])for(const z of [-14,12])cyl(plate,x,2.1,z,3,.4,dark)
  screw(root,0,2,12,[0,1,0],40,5,.34,.69,6)
  frames=[[0,[0,23,0,202,35,38]],[.41,[0,24,5,136,18,22]],[.84,[0,9,0,221,43,46]]]
  pin=t=>['Пример соединителя',35,35,-31]
 }else if(c.source==='cold'){
  const roof=group();roof.rotation.x=26*Math.PI/180
  for(const x of [-440,0,440])box(roof,x,-52,0,74,100,980,pine)
  box(roof,0,1,0,1160,3,970,0x6a8188)
  box(roof,0,3,463,1160,3,65,zinc)
  box(roof,0,6,240,1160,3,490,0x849ea1)
  box(roof,0,9,70,1160,3,150,orange)
  animate(box(roof,0,12,-170,1160,3,630,0x395d6b,.46),.21,.55,0,155,-170)
  animate(box(roof,0,15,145,1160,3,40,tape),.66,.86,0,100,0)
  frames=[[0,[0,10,0,1680,31,34]],[.54,[0,0,30,1250,54,23]],[.88,[0,20,90,1340,20,49]]]
  pin=t=>t<.27?['Капельник',190,-200,425]:['Нахлёст ≥ 150 мм',0,0,53]
 }else if(c.source==='drainage'){
  // Two independent sections are brought together for comparison, not a pipe routing plan.
  const brass=0xbb8642
  for(const [x,r,service] of [[-430,16,true],[430,55,false]]){
   const g=group(root,x,0,0),outside=service?31.5:80
   for(const sign of [-1,1]){
    const width=317-outside,mid=sign*(outside+width/2)
    box(g,mid,-112,-104,width,200,208,eps)
    for(const y of [-6,-218])box(g,mid,y,-104,width,12,208,osb)
    box(g,sign*(outside-2),-112,0,4,224,28,zinc)
    box(g,sign*(r+26),3,0,58,6,95,dark)
   }
   hollow(g,0,-98,0,r,r-3,1060,service?blue:dark)
   if(service){
    const ins=group(g)
    hollow(ins,0,-424,0,44,17,390,0x6799a1)
    animate(ins,.06,.22,0,-480,0)
    const valve=group(g,0,184,0)
    cyl(valve,0,0,0,38,86,brass)
    for(const s of [-1,1])shape(valve,new T.CylinderGeometry(33,33,23,6),brass,0,s*50,0)
    cyl(valve,0,0,42,14,55,brass).rotation.x=Math.PI/2
    box(valve,0,52,77,32,158,17,blue)
    animate(valve,.21,.35,0,0,169)
   }else{
    const access=group(g,0,188,0)
    cyl(access,0,0,0,62,165,0x535f68)
    cyl(access,0,0,62,49,116,0x535f68).rotation.x=Math.PI/2
    const cap=cyl(access,0,0,128,56,28,orange)
    cap.rotation.x=Math.PI/2
    animate(cap,.53,.73,0,0,147,false)
    const bend=new T.CatmullRomCurve3([new T.Vector3(0,-580,0),new T.Vector3(0,-647,0),new T.Vector3(50,-710,0),new T.Vector3(126,-740,0),new T.Vector3(335,-749,0)])
    shape(g,new T.TubeGeometry(bend,28,55,24,false),dark,0,0,0)
   }
   const flow=group(g,service?-104:111,0,0)
   cyl(flow,0,0,65,6,154,service?blue:orange)
   shape(flow,new T.ConeGeometry(23,47),service?blue:orange,0,service?84:-84,65).rotation.z=service?0:Math.PI
   ticks.push(t=>flow.position.y=service?mix(-490,276,move(t,.04,.43)):mix(246,-555,move(t,.48,.965)))
  }
  frames=[[0,[0,-160,0,1770,16,11]],[.21,[-420,-60,0,1190,23,12]],[.36,[-420,-20,0,1240,29,9]],[.55,[451,-37,0,1300,30,10]],[.72,[476,-52,0,1310,28,6]],[.91,[40,-167,0,1810,14,9]]]
  pin=t=>t<.22?['Теплозащита В1',-430,-344,43]:t<.45?['Отсечной кран',-430,208,79]:t<.77?['Доступ к ревизии',430,188,128+147*(1-move(t,.53,.73))]:['Выпуск К1',584,-730,52]
 }else if(c.source==='pan'){
  box(root,0,-53,0,850,106,210,pine)
  box(root,0,16,-94,840,32,22,edge)
  for(const d of [-1,1])box(root,d*391,174,0,68,348,210,pine)
  const apron=group()
  box(apron,0,3,21,710,4,207,blue)
  box(apron,0,19,-82,710,33,4,blue)
  for(const d of [-1,1])box(apron,d*353,65,21,4,128,207,blue)
  box(apron,0,-22,123,710,51,4,blue)
  animate(apron,.19,.56,0,103,0)
  for(const x of [-161,161]){
   const stream=group(apron,x,0,0)
   bead(stream,[0,9,-12],[0,9,130],5,.62,.75,0x5ad9fe)
   bead(stream,[0,9,130],[0,-91,130],5,.75,.9,0x5ad9fe)
  }
  frames=[[0,[0,80,0,980,27,35]],[.65,[0,65,0,937,16,21]]]
  pin=t=>t<.28?['Задний бортик',0,32,-94]:['Заход на стойку',351,90+103*(1-move(t,.19,.56)),40]
 }else{
  slab(root,730,490,-76,76,55,0xa9aea9)
  box(root,0,160,-255,730,322,24,0xcacbc6)
  hollow(root,0,50,0,55,51,300,dark)
  animate(slab(root,730,484,1,2,55,0x347396),.17,.32,0,71,0)
  animate(box(root,0,116,-241,730,230,3,0x347396),.17,.32,0,50,0)
  const seal=group()
  slab(seal,214,214,4,3,55,0x24496a)
  hollow(seal,0,23,0,59,55,38,0x24496a)
  box(seal,0,5,-205,730,4,71,tape);box(seal,0,39,-238,730,70,4,tape)
  animate(seal,.365,.54,0,205,0)
  animate(slab(root,730,484,8,2,56,0x4887a4,.72),.635,.806,0,63,0)
  animate(box(root,0,119,-234,730,236,4,0x4887a4,.7),.635,.806,0,71,0)
  frames=[[0,[0,66,0,981,20,31]],[.49,[0,61,0,888,31,43]],[.86,[0,51,0,960,10,35]]]
  pin=t=>t<.4?['Основание под плитку',114,5,161]:t<.66?['Манжета',85,7+205*(1-move(t,.365,.54)),68]:['Второй слой',163,11,-52]
 }
 return {root,update(t){
  for(const tick of ticks)tick(t)
  let [a,pose]=frames[0]
  for(const [b,to] of frames.slice(1)){
   if(t<b){pose=pose.map((v,k)=>mix(v,to[k],move(t,a,b)));break}
   a=b;pose=to
  }
  const [name,...p]=pin(t)
  return {pose:pose.map((v,k)=>k<4?v/1000:v),pin:[name,...p.map(x=>x/1000)]}
 }}
}
