import {makeSample} from './samples.js'
import * as T from 'three'
import {buildModel} from './model.js'
import {shot,move} from './story.js'

function marker(i,t){
 switch(i){
  case 0:
   if(t<.5)return ['Винтовая лопасть',3.86,-2.62+2.21*(1-move(t,0,.465)),4]
   if(t>.81)return ['Свайное поле',3.66,-.56,3.85]
   break
  case 1:
   if(t>.32&&t<.77)return ['Оголовок',3.79,-.54+1-move(t,.31,.64),3.99]
   break
  case 2:
   if(t>.16&&t<.453)return ['Гидроизоляция',3.754,-.511+.28*(1-move(t,.148,.318)),3.94]
   if(t>.48&&t<.79)return ['Балка обвязки',3.7,-.36+.495*(1-move(t,.445,.64)),3.96]
   break
  case 3:if(t>.25&&t<.6)return ['П21 · Панель пола',-5.22,0,3.3];break
  case 4:if(t>.45&&t<.63)return ['В1 · П08',2.81,.26,-2.85];if(t>.63&&t<.85)return ['К1 · П06',.63,.26,-2.57];break
  case 5:if(t>.73)return ['Направляющая',-5.5,.07,3.85];break
  case 6:if(t>.44)return ['З01 · Укосина',-4.97,1,2.85];break
  case 7:
   if(t>.18&&t<.26)return ['Пена в пазу',-6.054,2.16,2.569]
   if(t>=.27&&t<.39)return ['Вставка',-6.1,2.67,2.52-.226*(1-move(t,.26,.357))]
   if(t>=.425&&t<.514)return ['Встречный паз',-6.054,2.49,2.123]
   if(t>.623&&t<.78)return ['5 мм · пример',-6.19,2.71,2.52]
   break
  case 8:
   if(t>.28&&t<.425)return ['О07 · Стойка',5.166,1.63,3.94]
   if(t>.49&&t<.65)return ['Перемычка',4.98,2.55+.61*(1-move(t,.461,.661)),3.94]
   if(t>=.65&&t<.88)return ['Опирание на стойку',5.165,2.35,3.94]
   break
  case 9:if(t>.42&&t<.76)return ['Верхний брус',4.5,2.8,3.85];break
  case 10:if(t>.45&&t<.88)return ['Ферма',-6.1,4.87,0];break
  case 11:if(t>.95)return ['Связи',2.9,3.53,1.84];break
  case 12:if(t>.65)return ['Фронтон',6.25,3.69,0];break
  case 13:if(t>.76)return ['Мембрана',3,3.6,2.86];break
  case 14:if(t>.41&&t<.54)return ['Контррейка',2.85,3.9,2.41];if(t>.82)return ['Обрешётка',3,3.85,2.56];break
  case 15:if(t>.92)return ['Стоячий шов',3.08,4.27,1.9];break
  case 16:if(t>.5&&t<.86)return ['Желоб',5.77,2.89,4.55];break
  case 17:if(t>.6&&t<.92)return ['Выход в сад',4.12,1.27,3.97];break
  case 18:if(t>.8)return ['Перегородка',1,2.7,.25];break
  case 19:if(t>.78)return ['Утеплитель',2.4,2.94,1.53];break
  case 20:if(t>.52&&t<.69)return ['Облицовка',1.31,1.64,4]
 }
}
export function createView(host,refresh){
 const renderer=new T.WebGLRenderer({antialias:true,alpha:true,powerPreference:'high-performance'})
 renderer.shadowMap.enabled=true
 renderer.shadowMap.type=T.PCFSoftShadowMap
 renderer.setPixelRatio(Math.min(window.devicePixelRatio,1.8))
 host.prepend(renderer.domElement)
 const scene=new T.Scene(),camera=new T.OrthographicCamera(-1,1,1,-1,.01,110)
 const house=new T.Group();scene.add(house)
 const model=buildModel(house)
 const samples=new Map()
 let active
 const sun=new T.DirectionalLight(0xfff4e3,2.12)
 sun.position.set(-5.3,11,6.4);sun.castShadow=true
 const shadow=sun.shadow
 shadow.mapSize.set(1536,1536)
 Object.assign(shadow.camera,{left:-10,right:10,top:10,bottom:-10,near:.1,far:37})
 shadow.normalBias=.006;shadow.bias=-.00015
 const rim=new T.DirectionalLight(0xfffaff,1.43)
 rim.position.set(1,3,-4)
 scene.add(sun,rim,new T.HemisphereLight(0xfffcf6,0xe6dbcc,1.55))
 const pointer=host.querySelector('.film-pin')
 const line=host.querySelector('path'),dot=host.querySelector('circle')
 const vec=new T.Vector3(),aim=new T.Vector3()
 let W=0,H=0,spin=0,tilt=0,zoom=1
 const resize=()=>{
  W=host.clientWidth;H=host.clientHeight
  if(W&&H){renderer.setSize(W,H,false);refresh()}
 }
 const obs=new ResizeObserver(resize);obs.observe(host)
 function label(info,mobile){
  const svg=line.ownerSVGElement
  pointer.hidden=true;svg.style.display='none'
  if(!info||spin||tilt||zoom!==1)return
  const [text,x,y,z]=info
  vec.set(x,y,z).project(camera)
  const px=(1+vec.x)*W/2,py=(1-vec.y)*H/2
  if(px<4||px>W-4||py<15||py>H-12)return
  pointer.textContent=text;pointer.hidden=false
  const w=pointer.offsetWidth,h=pointer.offsetHeight
  const right=px+w+54<W-29
  const top=Math.max(mobile?6:90,Math.min(H-(mobile?40:140),py-(mobile?58:84)))
  const left=Math.max(8,Math.min(W-w-8,px+(right?1:-1)*Math.min(W*.115,103)-(right?0:w)))
  if(!mobile&&left<W*.31){pointer.hidden=true;return}
  pointer.style.transform='translate('+left+'px,'+top+'px)'
  const a=left+(right?0:w),b=top+h/2
  line.setAttribute('d','M'+px+' '+py+' L'+(a+(right?-19:19))+' '+b+' H'+a)
  dot.setAttribute('cx',px);dot.setAttribute('cy',py)
  svg.style.display='block'
 }
 function draw(i,t,detail,u){
  if(!W||!H)return
  house.visible=!detail
  if(active)active.root.visible=false
  let pose,info
  if(detail){
   if(!samples.has(detail)){
    const sample=makeSample(detail)
    scene.add(sample.root);samples.set(detail,sample)
   }
   active=samples.get(detail);active.root.visible=true
   const frame=active.update(u);pose=frame.pose;info=frame.pin
  }else{
   model.update(i,t);pose=shot(i,t);info=marker(i,t)
  }
  const [x,y,z,span,az,el]=pose
  const mobile=host.offsetTop>0
  const ratio=W/H
  const footprint=span*(detail?1.32:(.735+.58*move(span,5,12)))
  const h=Math.max(span*(mobile?1.09:1.04),footprint/(ratio*(mobile?.94:.64)))/zoom
  const dx=mobile?.5:.637,dy=mobile?.51:.465
  Object.assign(camera,{top:h*dy,bottom:-h*(1-dy),left:-h*ratio*dx,right:h*ratio*(1-dx)})
  aim.set(x,y,z)
  camera.position.setFromSphericalCoords(45,(90-Math.max(-80,Math.min(89,el+tilt)))*Math.PI/180,(az+spin)*Math.PI/180).add(aim)
  camera.lookAt(aim);camera.updateProjectionMatrix()
  renderer.render(scene,camera)
  label(info,mobile)
 }
 return {draw,rotate(x,y){spin+=x*-.32;tilt+=y*.26},scale(f){zoom=Math.max(.56,Math.min(3,zoom*f))},
  reset(){spin=tilt=0;zoom=1},
  dispose(){
   obs.disconnect()
   const assets=new Set()
   scene.traverse(m=>{if(m.isMesh||m.isLine){assets.add(m.geometry);assets.add(m.material)}if(m.isInstancedMesh)m.dispose()})
   assets.forEach(m=>m.dispose())
   shadow.dispose();renderer.dispose();renderer.forceContextLoss()
  }}
}
