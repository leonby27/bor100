import * as T from 'three'
import {materials} from './parts.js'
import {panel} from './panel.js'
import {seam} from './seam.js'
import {home} from './home.js'

window.makeStudio=async function makeStudio(el,data,refresh){
 const scene=new T.Scene(),camera=new T.OrthographicCamera(-1,1,1,-1,.03,85)
 const renderer=new T.WebGLRenderer({alpha:true,antialias:true,powerPreference:'high-performance'})
 const canvas=renderer.domElement
 renderer.shadowMap.enabled=true
 renderer.shadowMap.type=T.PCFSoftShadowMap
 renderer.shadowMap.autoUpdate=false
 renderer.localClippingEnabled=true
 renderer.toneMapping=T.ACESFilmicToneMapping
 const gl=renderer.getContext(),debug=gl.getExtension('WEBGL_debug_renderer_info')
 const cpu=debug&&/SwiftShader|llvmpipe|Software Renderer/i.test(gl.getParameter(debug.UNMASKED_RENDERER_WEBGL))
 const m=materials(data)
 await Promise.all(Object.values(m).filter(x=>x.isTexture).concat(m.osb.map,m.foam.map).map(x=>x.userData.loaded))
 scene.environment=m.sky
 el.prepend(canvas)
 const sun=new T.DirectionalLight(),hemi=new T.HemisphereLight(),rim=new T.DirectionalLight(0xfffaf3,1)
 scene.add(sun,hemi,rim);sun.castShadow=true
 const shadow=sun.shadow
 shadow.mapSize.set(cpu?1024:2048,cpu?1024:2048)
 shadow.bias=-.00015;shadow.radius=3
 rim.position.set(1,3,-4)
 const scenes=[],label=el.querySelector('.object-label'),leader=el.querySelector('path'),dot=el.querySelector('circle')
 const start=new T.Vector3(),aim=new T.Vector3()
 let W,H,active=-1,yaw=0,pitch=0,zoom=1,drag,position=-1,live=false
 function setup(i){
  if(active>=0)scenes[active].root.visible=false
  if(!scenes[i])scenes[i]=[panel,home,seam,home][i](scene,m,i===3)
  scenes[i].root.visible=true
  active=i;position=-1;reset()
  const winter=i===3,macro=i===0||i===2
  const size=macro?(i===0?2:1.04):14
  sun.position.set(-5.3,9.3,5.4)
  if(!macro)sun.position.multiplyScalar(2.85)
  sun.color.set(winter?0xc0e0ff:0xfff2d8)
  sun.intensity=[2.6,3.55,3.15,1.19][i]
  rim.intensity=winter?1.24:1.66
  rim.color.set(winter?0x8ddaff:0xfffaff)
  hemi.color.set(winter?0x75b6ff:0xf9fcff)
  hemi.groundColor.set(winter?0x586299:0xf4d8b8)
  hemi.intensity=winter?.52:1.11
  scene.environmentIntensity=winter?.25:.63
  renderer.toneMappingExposure=[.94,1.02,1.1,.94][i]
  shadow.normalBias=size*.0007
  Object.assign(shadow.camera,{left:-size,right:size,top:size,bottom:-size,near:.1,far:macro?22:64})
  shadow.camera.updateProjectionMatrix()
  canvas.classList.remove('cut')
  void canvas.offsetWidth
  canvas.classList.add('cut')
 }
 function reset(){yaw=pitch=0;zoom=1}
 function pointer(pin){
  const line=el.querySelector('.object-line')
  label.hidden=true;line.style.display='none'
  if(!pin||Math.abs(yaw)>.2||Math.abs(pitch)>.2||zoom>1.3)return
  start.set(...pin.slice(1)).project(camera)
  const x=(1+start.x)*W/2,y=(1-start.y)*H/2
  if(x<8||x>W-8||y<8||y>H-8)return
  label.textContent=pin[0];label.hidden=false
  const w=label.offsetWidth,h=label.offsetHeight
  const side=x>W*.65||x+w+75>W?-1:1
  const left=Math.max(9,Math.min(W-w-8,x+side*W*.093+(side<0?-w:0)))
  const top=Math.max(9,Math.min(H-h-10,y+(y>75?-1:1)*Math.min(96,H*.18)-h/2))
  label.style.transform='translate('+left+'px,'+top+'px)'
  const a=left+(side<0?w:0),b=top+h/2
  leader.setAttribute('d','M'+x+' '+y+' L'+(a-side*15)+' '+b+' H'+a)
  dot.setAttribute('cx',x);dot.setAttribute('cy',y);line.style.display='block'
 }
 function draw(i,t,s,moving){
  if(i!==active)setup(i)
  const width=el.clientWidth,height=el.clientHeight
  if(!(width&&height))return
  const density=Math.min(devicePixelRatio,2,Math.sqrt((moving?(cpu?260000:1260000):2230000)/(width*height)))
  if(W!==width||H!==height||Math.abs(renderer.getPixelRatio()-density)>.01){
   W=width;H=height;renderer.setDrawingBufferSize(W,H,density)
  }
  const f=scenes[i].frame(t,s,density)
  const h=Math.max(f.height,f.width*H/W)/zoom,w=h*W/H
  const a=f.yaw+yaw,b=Math.max(i===2?-.355:.032,Math.min(1.43,f.pitch+pitch))
  aim.set(...f.target)
  const dist=i%2?34:5
  camera.position.setFromSphericalCoords(dist,Math.PI/2-b,a).add(aim)
  camera.lookAt(aim)
  Object.assign(camera,{top:h/2,bottom:-h/2,left:-w/2,right:w/2})
  camera.updateProjectionMatrix();camera.updateMatrixWorld()
  if(position!==t){shadow.needsUpdate=true;renderer.shadowMap.needsUpdate=true}
  renderer.render(scene,camera)
  position=t
  pointer(f.pin)
  live=f.live
  return !!live
 }
 const observer=new ResizeObserver(()=>refresh());observer.observe(el)
 canvas.onpointerdown=e=>{
  if(drag||e.button!==0)return
  drag={id:e.pointerId,x:e.clientX,y:e.clientY}
  canvas.setPointerCapture(e.pointerId)
 }
 canvas.onpointermove=e=>{
  if(e.pointerId!==drag?.id)return
  yaw-=(e.clientX-drag.x)*3.9/W
  if(e.pointerType==='mouse')pitch=Math.max(-.6,Math.min(1,pitch+(e.clientY-drag.y)*2.1/H))
  drag.x=e.clientX;drag.y=e.clientY;refresh(true)
 }
 canvas.onlostpointercapture=()=>{drag=null;refresh()}
 canvas.ondblclick=()=>{reset();refresh()}
 canvas.addEventListener('webglcontextrestored',()=>{position=-1;refresh()})
 return {draw,reset,slow:cpu,scale(f){zoom=T.MathUtils.clamp(zoom*f,.67,2.1);refresh()}}
}
