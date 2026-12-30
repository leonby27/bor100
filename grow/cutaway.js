import * as T from 'three'
import {batch} from './model.js'

// All wall runs and openings are in centimetres, as in the dimensioned plan.
function shell(walls){
 const group=new T.Group(),roof=new T.Group(),inner=new T.Group()
 group.add(roof,inner)
 const base=batch(group),part=batch(inner),top=batch(roof)
 const start=walls[0][1],width=walls[0][3],mid=start+width/2
 const steel=0x303d3c,wood=0xbe7b46,trim=0x8e5736,board=0xffecd0
 base.add(0,-17,0,width,32,600,trim)
 base.add(0,-2,0,width-2,4,598,0xd4a472)
 for(let i=0;i<width;i+=120)for(let k=0;k<600;k+=200)
  base.add(i-width/2+60,0,k-200,119,1,199,(i+k)%7<3?0xeed4ad:0xe9cea4)
 for(let i=0;i<=width;i+=300)for(const z of [-280,0,280])
  base.add((i-width/2)*.975,-50,z,16,36,16,steel)
 for(const [index,[axis,x,z,len,t,openings]] of walls.entries()){
  const along=axis==='x',outside=index<4,target=t===10?part:base
  const side=index===0||index===2?-1:1
  const origin=along?x:z
  function block(pos,y,w,h,depth,c,off=0){
   const a=pos+w/2,b=(along?z:x)+t/2+off
   target.add((along?a:b)-mid,y+h/2,(along?b:a)-300,along?w:depth,h,along?depth:w,c)
  }
  function solid(p,w,y,h){
   if(w<=0||h<=0)return
   block(p,y,w,h,t,board)
   if(outside){
    const n=Math.ceil(w/13)
    for(let i=0;i<n;i++)block(p+i*w/n,y,w/n-.7,h,3,i%3?wood:0xd08b4d,side*(t/2+1))
   }
  }
  let cursor=origin
  for(const [p,w,s,h] of openings){
   solid(cursor,p-cursor,0,270)
   solid(p,w,0,s)
   solid(p,w,s+h,270-s-h)
   if(outside){
    block(p,s,w,h,4,steel)
    for(const dir of [-1,1])block(p+5,s+5,w-10,h-10,1,0x839fa1,dir*2.35)
    if(w>150)block(p+w/2-2,s,4,h,7,steel)
   }
   cursor=p+w
  }
  solid(cursor,origin+len-cursor,0,270)
  block(origin,270,len,3,t,t===10?0xe16e36:trim)
 }
 const pitch=26*Math.PI/180
 for(const sign of [-1,1]){
  const panel=(x,w,y,h,color)=>top.add(x,273+132*Math.tan(pitch)+y,sign*168,w,h,336/Math.cos(pitch),color,sign*pitch)
  panel(0,width+66,0,14,steel)
  for(let n=-width/2-26;n<=width/2+26;n+=46)panel(n,2.4,8,4,0x51605e)
  for(let n=0;n<50;n++){
   const h=(300-Math.abs(n*12-294))*Math.tan(pitch)
   top.add(sign*(width/2-6),272+h/2,n*12-294,15,h,11.8,wood)
  }
 }
 base.finish();part.finish();top.finish()
 return {group,roof,inner,width}
}

window.createCutaway=(host,reset)=>{
 const renderer=new T.WebGLRenderer({alpha:true,antialias:true,powerPreference:'low-power'})
 const canvas=renderer.domElement
 canvas.setAttribute('aria-hidden','true')
 host.replaceChildren(canvas)
 renderer.shadowMap.enabled=true
 renderer.shadowMap.type=T.PCFSoftShadowMap
 renderer.shadowMap.autoUpdate=false
 const scene=new T.Scene(),camera=new T.OrthographicCamera(-1,1,1,-1,1,8000)
 const sun=new T.DirectionalLight(0xffedd7,2.45)
 sun.position.set(-900,1900,900)
 sun.castShadow=true
 Object.assign(sun.shadow.camera,{left:-1200,right:1200,top:1200,bottom:-1200,near:1,far:5000})
 sun.shadow.mapSize.set(1024,1024)
 sun.shadow.bias=-.00015;sun.shadow.normalBias=1.2
 const shade=new T.Mesh(new T.PlaneGeometry(3400,3400),new T.ShadowMaterial({opacity:.16}))
 shade.rotation.x=-Math.PI/2;shade.position.y=-69;shade.receiveShadow=true
 scene.add(sun,new T.HemisphereLight(0xfffcf5,0xffeee0,1.85),shade)
 const models=new Map(),reduce=matchMedia('(prefers-reduced-motion: reduce)')
 let active,visible=false,pending,drag,angle=.41,tilt=1,transition,covered=false
 function request(){
  if(visible&&active&&!document.hidden&&!pending)pending=requestAnimationFrame(draw)
 }
 function draw(now){
  pending=0
  if(!visible||document.hidden)return
  const w=host.clientWidth,h=host.clientHeight
  if(!w||!h)return
  const dpr=Math.min(devicePixelRatio,1.8,Math.sqrt(1320000/(w*h)))
  if(canvas.width!==Math.floor(w*dpr)||canvas.height!==Math.floor(h*dpr))renderer.setDrawingBufferSize(w,h,dpr)
  if(transition){
   const t=reduce.matches?1:T.MathUtils.clamp((now-transition.time)/510,0,1)
   const f=t*t*(3-2*t)
   tilt=T.MathUtils.lerp(transition.tilt,covered?.51:1.04,f)
   active.group.position.y=transition.shift*(1-f)
   active.roof.position.y=covered?138*(1-f):0
   renderer.shadowMap.needsUpdate=true
   if(t<1)request()
   else transition=null
  }
  const sin=Math.sin(angle),cos=Math.cos(angle)
  const width=active.width+(covered?66:0),depth=covered?680:610
  const across=width*Math.abs(cos)+depth*Math.abs(sin)
  const high=(depth*Math.abs(cos)+width*Math.abs(sin))*Math.sin(tilt)+(covered?505:345)*Math.cos(tilt)
  const size=Math.max(across,high*w/h)*.55
  Object.assign(camera,{left:-size,right:size,top:size*h/w,bottom:-size*h/w})
  camera.updateProjectionMatrix()
  const y=covered?152:103
  camera.position.set(3300*sin*Math.cos(tilt),y+3300*Math.sin(tilt),3300*cos*Math.cos(tilt))
  camera.lookAt(0,y,0)
  renderer.render(scene,camera)
 }
 function rotate(a,b){
  if(transition)renderer.shadowMap.needsUpdate=true
  transition=null
  active.roof.position.y=active.group.position.y=0
  angle=a;tilt=T.MathUtils.clamp(b,.18,1.54);request()
 }
 host.onpointerdown=e=>{
  if(!active)return
  drag={x:e.clientX,y:e.clientY,angle,tilt}
  host.setPointerCapture(e.pointerId)
 }
 host.onpointermove=e=>{if(drag)rotate(drag.angle+(e.clientX-drag.x)*.009,drag.tilt+(e.clientY-drag.y)*.007)}
 host.onlostpointercapture=()=>drag=null
 host.onkeydown=e=>{
  if(!['ArrowLeft','ArrowRight','ArrowDown','ArrowUp'].includes(e.key))return
  e.preventDefault()
  rotate(angle+(e.key==='ArrowRight'?.2:e.key==='ArrowLeft'?-.2:0),tilt+(e.key==='ArrowUp'?.12:e.key==='ArrowDown'?-.12:0))
 }
 reset.onclick=()=>rotate(.41,covered?.51:1.04)
 new ResizeObserver(request).observe(host)
 new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;request()}).observe(host)
 document.addEventListener('visibilitychange',request)
 return (walls,divided,closed)=>{
  if(!models.has(walls))models.set(walls,shell(walls))
  const next=models.get(walls)
  if(active===next&&active.inner.visible===divided&&covered===closed)return
  if(active)scene.remove(active.group)
  transition={time:performance.now(),tilt,shift:active===next?0:42}
  active=next;covered=closed
  scene.add(active.group)
  active.inner.visible=divided
  active.roof.visible=covered
  request()
 }
}
