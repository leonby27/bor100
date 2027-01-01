import * as T from 'three'

// One instanced draw per primitive and moving part. Units are metres.
// X increases to the right on the plan, -Z faces the garden.
const box=new T.BoxGeometry(),round=new T.CylinderGeometry(.5,.5,1,16)
const cone=new T.ConeGeometry(.5,1,11),leaf=new T.IcosahedronGeometry(.5,1)
const timber=0xca8b51,oak=0xd4a775,metal=0x323d40,seam=0x475354,black=0x1b2826
const cream=0xf5eddb,foundation=0xc9c6b8
export function batch(parent){
 const parts=new Map(),obj=new T.Object3D()
 function add(x,y,z,w,h,d,color,angle=0,geometry=box){
  if(w<=0||d<=0||h<=0)return
  obj.position.set(x,y,z);obj.scale.set(w,h,d);obj.rotation.x=angle;obj.updateMatrix()
  if(!parts.has(geometry))parts.set(geometry,[])
  parts.get(geometry).push([obj.matrix.clone(),new T.Color(color)])
 }
 function finish(){
  for(const [geo,list] of parts){
   const mesh=new T.InstancedMesh(geo,new T.MeshStandardMaterial({roughness:.89}),list.length)
   list.forEach(([matrix,color],i)=>{mesh.setMatrixAt(i,matrix);mesh.setColorAt(i,color)})
   mesh.receiveShadow=mesh.castShadow=true
   parent.add(mesh)
  }
 }
 return {add,finish}
}
function planter(add,x,y,z,r){
 add(x,y+r*.65,z,r,r*1.3,r,cream,0,round)
 for(let j=0;j<9;j++){
  const a=2.4*j
  add(x+.38*r*Math.sin(a),y+1.6*r,z+.36*r*Math.cos(a),r*.48,r*(1.9-j*.12),r*.47,j%2?0x637b42:0x78914d,.44*Math.cos(a),leaf)
 }
}
const pitch=26*Math.PI/180
function moduleHouse(i,facades){
 const group=new T.Group(),roof=new T.Group()
 const {add,finish}=batch(group)
 const center=i*6
 group.add(roof)
 add(0,.16,0,5.99,.32,5.94,foundation)
 add(0,1.71,0,5.87,2.78,5.87,0x71492f)
 // Cut the vertical boarding around the actual garden and street openings.
 for(const side of [-1,1]){
  const openings=facades[side<0?0:1][5].map(([x,w,s,h])=>[x/100-9-center,w/100,s/100,h/100]).filter(([x])=>x>=-3&&x<3)
  for(let n=0;n<48;n++){
   const x=(n+.5)/8-3
   const gap=openings.find(([p,w])=>x>=p&&x<p+w)
   const cladding=(a,b)=>add(x,.32+(a+b)/2,side*2.965,.116,b-a,.11,[0xbb7641,0xca874d,0xc58248,0xd18d4e][(n*17+n%7)%4])
   if(!gap)cladding(0,2.78)
   else{cladding(0,gap[2]);cladding(gap[2]+gap[3],2.78)}
  }
  for(const [x,w,s,h] of openings){
   const center=x+w/2
   function detail(offset,base,width,height,depth,color){
    add(center+offset,.32+s+base+height/2,side*(3+depth),width,height,.045,color)
   }
   detail(0,0,w+.08,h,0,black)
   detail(0,.07,w-.08,h-.14,.03,side<0?0x647778:0x42565a)
   detail(0,.09,w-.12,h*.58,.033,0x354444)
   for(const edge of [-1,1])detail(edge*(w/2-.022),0,.085,h,.05,metal)
   if(w>1.3)detail(0,.02,.055,h-.04,.055,black)
   if(w>1.9)for(const edge of [-1,1])detail(edge*(w/2-.17),.09,.18,h-.19,.045,0xded7c7)
   detail(0,h-.03,w+.08,.08,.05,black)
   detail(0,0,w+.08,.075,.05,black)
  }
  const r=batch(roof),length=3.36/Math.cos(pitch)
  const panel=(x,z,w,h,d,color,dy)=>r.add(x,3.10+Math.tan(pitch)*(3-Math.abs(z))+dy,z,w,h,d,color,side*pitch)
  panel(0,side*1.68,6,.145,length,metal,0)
  for(let n=0;n<13;n++)panel(-3+n*.5,side*1.68,.027,.049,length,seam,.093)
  panel(0,side*3.35,6,.17,.072,black,0)
  r.finish()
 }
 for(let n=0;n<48;n++){
  const z=(n+.5)/8-3,h=2.78+(3-Math.abs(z))*Math.tan(pitch)
  for(const side of [-1,1]){
   const window=i===1&&side===1&&z>.26&&z<.96
   const base=window?2.34:0
   add(side*2.971,.32+(base+h)/2,z,.05,h-base,.117,n%3?timber:0xbf7c43)
  }
 }
 if(i===1){
  add(2.98,1.49,.61,.05,2.34,.74,metal)
  add(3.008,1.49,.61,.02,2.23,.6,0x4f6160)
 }
 if(!i){
  add(-1.2,.15,3.9,3.6,.24,1.8,timber)
  for(let n=0;n<12;n++)add(-1.2,.295,3.075+n*.15,3.6,.05,.145,oak)
  add(-2.15,.08,4.985,1.7,.16,.37,oak)
  add(-1.2,2.8,3.72,3.64,.12,1.42,metal)
  for(const x of [-1.09,-.13])add(x,.53,3.34,.04,.42,.4,metal)
  add(-.61,.76,3.34,1.22,.04,.46,oak)
  for(let n=0;n<3;n++)add(-.61,.89+n*.11,3.15,1.22,.1,.04,oak)
  add(-2.41,1.34,3.12,.05,.31,.06,oak)
  planter(add,.29,.32,3.36,.38)
  const chimney=batch(roof)
  chimney.add(-.87,4.29,-1.23,.2,1.9,.2,black,0,round)
  chimney.add(-.87,5.24,-1.23,.3,.08,.3,metal,0,round)
  chimney.finish()
 }
 if(i>=0){
  const lo=i? -3:-2.65,hi=i?2.55:3,width=hi-lo,mid=(lo+hi)/2
  for(let n=0;n<21;n++)add(mid,.25,-3-(n+.5)/7,width,.155,.137,oak)
  add(mid,.16,-5.95,width,.21,.08,timber)
  for(let j=0;j<3;j++){
   if(i&&j===0)continue
   const x=lo+.08+j*(width-.16)/2
   add(x,1.46,-5.88,.115,2.33,.115,timber)
   add(x,.36,-5.88,.14,.12,.14,metal)
  }
  const awning=batch(roof)
  awning.add(mid,2.76,-4.55,width,.105,3.18,metal,-.1)
  awning.add(mid,2.51,-6,width,.15,.13,timber)
  for(let n=0;n<12;n++)awning.add(lo+width*n/12,2.83,-4.55,.026,.034,3.18,seam,-.1)
  awning.finish()
  planter(add,lo+.37,.32,-5.48,.46)
  add(mid,.11,-6.22,2.1,.22,.46,oak)
  if(!i){
   for(const x of [.28,1.48]){
    add(x,.53,-4.35,.85,.39,.83,oak)
    add(x,.76,-4.35,.84,.12,.82,cream)
    add(x,1,-4,.84,.48,.14,cream,.08)
   }
   add(.88,.52,-5.24,.62,.39,.62,0x916c49,0,round)
  }
 }
 finish()
 return {group,roof}
}

function site(scene){
 const {add,finish}=batch(scene)
 add(0,-.25,-1,23.8,.4,14,0xb3a38b)
 add(0,-.045,-1,23.82,.095,14.02,0x99a87c)
 for(let n=0;n<4;n++)add(-2.15,.02,4.95+n*.3,1.3,.04,.235,0xdfd7c6)
 let seed=94
 const rand=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)
 for(const [x,z,h] of [[-10.5,4.2,4.2],[-9.35,4.95,2.7],[-7.95,5.13,1.65],[9.5,4.8,3.8],[10.5,4.1,5.4],[10.7,2,2.8],[-10.5,-4,2.9],[-9.15,-5.35,2.05],[10.56,-4.36,3.1]]){
  add(x,h*.35,z,.12,h*.7,.12,0x735139,0,round)
  for(let j=0;j<4;j++){
   const size=h*(.51-j*.065)
   add(x,h*(.45+j*.127),z,size,h*.45,size,[0x3f5844,0x4e6a50,0x58754e,0x688559][j],0,cone)
  }
 }
 for(let n=0;n<112;n++){
  const x=(n%2?1:-1)*(9.36+1.85*rand()),z=-6.9+12*rand(),r=.16+.64*rand()
  add(x,.13,z,r,r*.79,r*.89,[0x809058,0x6a8148,0x8c995b,0x4d704a][n%4],0,leaf)
 }
 finish()
}
function footprint(i){
 const g=new T.BufferGeometry().setFromPoints([[-3,-3],[3,-3],[3,3],[-3,3],[-3,-3]].map(([x,z])=>new T.Vector3(x+i*6,.032,z)))
 const line=new T.Line(g,new T.LineDashedMaterial({color:0xfffefa,dashSize:.28,gapSize:.13}))
 line.computeLineDistances()
 return line
}

window.createGrowthModel=({host,facades,select,reduced})=>{
 const renderer=new T.WebGLRenderer({alpha:true,antialias:true,powerPreference:'low-power'})
 const canvas=renderer.domElement
 canvas.setAttribute('aria-hidden','true')
 host.prepend(canvas)
 renderer.shadowMap.enabled=true
 renderer.shadowMap.type=T.PCFSoftShadowMap
 renderer.shadowMap.autoUpdate=false
 const scene=new T.Scene(),camera=new T.OrthographicCamera(-12,12,8,-8,.1,140)
 const sun=new T.DirectionalLight(0xffefd7,2.75)
 sun.position.set(-11,14,6)
 sun.castShadow=true
 Object.assign(sun.shadow.camera,{left:-17,right:17,top:15,bottom:-15,near:.1,far:48})
 sun.shadow.mapSize.set(1024,1024)
 sun.shadow.bias=-.0003;sun.shadow.normalBias=.018
 scene.add(sun,new T.HemisphereLight(0xfffaff,0xffeee0,1.65))
 const shadow=new T.Mesh(new T.PlaneGeometry(90,90),new T.ShadowMaterial({opacity:.16}))
 shadow.rotation.x=-Math.PI/2;shadow.position.y=-.47;shadow.receiveShadow=true
 scene.add(shadow)
 site(scene)
 const modules=[0,-1,1].map(i=>{
  const {group,roof}=moduleHouse(i,facades)
  scene.add(group)
  let line,marker
  if(i){
   line=footprint(i);scene.add(line)
   const side=i<0?'left':'right'
   marker=document.createElement('button')
   marker.className='marker';marker.hidden=true
   marker.title=i<0?'Добавить две комнаты и кладовую':'Добавить спальню и кабинет'
   marker.setAttribute('aria-label',marker.title)
   marker.innerHTML='<svg><use href="#plus"/></svg>'
   marker.onclick=()=>select(side)
   host.append(marker)
  }
  return {i,group,roof,marker,line,value:0,goal:0}
 })
 const target=new T.Vector3(0,1.27,-1)
 const turn=document.querySelector('#turn')
 let orbit
 let yaw=Math.PI+.48,tilt=.53,visible=false,pending,previous=0,dirty=true,drag=null
 function request(){
  if(!pending&&visible&&!document.hidden)pending=requestAnimationFrame(draw)
 }
 function draw(now){
  pending=0
  if(!visible||document.hidden)return
  const w=host.clientWidth,h=host.clientHeight
  if(!w||!h)return
  const dt=Math.min(48,now-previous||16)
  previous=now
  const pixel=Math.min(devicePixelRatio,1.75,Math.sqrt(1450000/(w*h)))
  if(canvas.width!==Math.floor(w*pixel)||canvas.height!==Math.floor(h*pixel))renderer.setDrawingBufferSize(w,h,pixel)
  if(orbit){
   const f=reduced.matches?1:Math.min(1,(now-orbit.time)/1150)
   yaw=orbit.start+orbit.delta*f*f*(3-2*f)
   tilt=orbit.from+(.49-orbit.from)*f+.16*Math.sin(f*Math.PI)
   if(f<1)request()
   else orbit=null
  }
  const c=Math.cos(yaw),s=Math.sin(yaw)
  const caption=c<0?'Вид из сада':'Вид с улицы'
  if(turn.lastElementChild.textContent!==caption)turn.lastElementChild.textContent=caption
  camera.position.set(s*42*Math.cos(tilt),target.y+42*Math.sin(tilt),target.z-c*42*Math.cos(tilt))
  camera.lookAt(target)
  const width=24*Math.abs(c)+14*Math.abs(s)
  const depth=24*Math.abs(s)+14*Math.abs(c)
  const radius=Math.max(width*.53,(depth*Math.sin(tilt)+5.9*Math.cos(tilt))*.52*w/h)
  Object.assign(camera,{top:radius*h/w,bottom:-radius*h/w,left:-radius,right:radius})
  camera.updateProjectionMatrix();camera.updateMatrixWorld()
  for(const item of modules){
   const {i,group,roof,marker,line,goal}=item
   if(item.value!==goal){
    const step=reduced.matches?1:dt/780
    item.value+=Math.sign(goal-item.value)*Math.min(step,Math.abs(goal-item.value))
    dirty=true
    if(item.value!==goal)request()
   }
   const t=item.value,f=t*t*(3-2*t)
   group.visible=t>0
   group.position.set(i*(6+(1-f)*1.6),.95*(1-f),0)
   roof.position.y=(1-f)*1.75
   if(item.last!==t){
    const opacity=Math.min(1,t*3.5)
    group.traverse(mesh=>{
     if(!mesh.material)return
     if(mesh.material.transparent!==(opacity<1)){
      mesh.material.transparent=opacity<1
      mesh.material.needsUpdate=true
     }
     mesh.material.opacity=opacity
     mesh.castShadow=opacity>.5
    })
    item.last=t
   }
   if(marker){
    line.visible=t<.5
    marker.hidden=!!goal||t>.18
    if(!marker.hidden){
     const point=new T.Vector3(i*6.6,.45,0).project(camera)
     marker.style.left=(point.x+1)*50+'%'
     marker.style.top=(1-point.y)*50+'%'
    }
   }
  }
  if(dirty){renderer.shadowMap.needsUpdate=true;dirty=false}
  renderer.render(scene,camera)
 }
 function change(stage){
  for(const m of modules)m.goal=Number(!m.i||stage==='108'||stage===(m.i<0?'left':'right'))
  request()
 }
 turn.onclick=()=>{
  const delta=(Math.cos(yaw)<0?.43:Math.PI+.48)-yaw
  orbit={start:yaw,from:tilt,delta:Math.atan2(Math.sin(delta),Math.cos(delta)),time:performance.now()}
  request()
 }
 function rotate(a,b){
  orbit=null
  yaw=a;tilt=T.MathUtils.clamp(b,.29,1.32);request()
 }
 host.onpointerdown=e=>{
  if(e.target.closest('button'))return
  orbit=null
  drag={x:e.clientX,y:e.clientY,yaw,tilt}
  host.setPointerCapture(e.pointerId)
 }
 host.onpointermove=e=>{if(drag)rotate(drag.yaw+(e.clientX-drag.x)*.009,drag.tilt+(e.clientY-drag.y)*.006)}
 host.onlostpointercapture=()=>drag=null
 host.onkeydown=e=>{
  if(!['ArrowLeft','ArrowRight','ArrowDown','ArrowUp'].includes(e.key))return
  e.preventDefault()
  rotate(yaw+(e.key==='ArrowRight'?.2:e.key==='ArrowLeft'?-.2:0),tilt+(e.key==='ArrowUp'?.12:e.key==='ArrowDown'?-.12:0))
 }
 document.querySelector('#reset').onclick=()=>rotate(Math.PI+.48,.53)
 new ResizeObserver(request).observe(host)
 new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;request()}).observe(host)
 document.addEventListener('visibilitychange',request)
 canvas.addEventListener('webglcontextrestored',()=>{dirty=true;request()})
 return change
}
