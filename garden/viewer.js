import {presets} from '../daylight.js'
import {level} from '../house108/readiness.js'
import {partitionRooms,roomVisibility} from '../house108/visibility.js'
import {partitionGarden} from './vegetation.js'
import {sceneAssets} from '../sceneAssets.js'
import {addAnnexes} from './annex.js'
import {hasRight,area} from '../house108/stage.js'
import {doors} from '../house108/doors.js'
import {lotWidth,lotDepth,lotSize,home,footprint} from './layout.js'
import {furnish} from '../walkScene.js'
import {flame} from '../house108/flame.js'
import * as T from 'three'
import {OrbitControls} from 'three/addons/controls/OrbitControls.js'
import {garden} from './scene.js'
import {landscape} from './landscape.js'
const [north,east]=home
const frontGap=lotDepth/2-east-3
const shots=[
 ['Общий вид','Дом и сад','Справа за сеткой смешанный лес, за дальней границей поле. Слева от дома теплица и три грядки.',[0,59,61],[0,.7,3],42],
 ['С террасы','Вид в сад','Выход из кухни-гостиной обращён на запад. Слева хозблок, за костровой площадкой баня. Справа виден пруд с причалом.',[north-1.6,1.96,east-5.22],[north+2,1.2,1.25],76],
 ['Из сада','Западный фасад',!hasRight?'На террасу можно выйти из кухни-гостиной.':'На террасу можно выйти из кухни-гостиной и мастер-спальни.',[north-5.8,2.4,2.7],[footprint[0],2,east-1.5],81],
 ['К дороге','Сад перед домом','Вид с запада на восток. Навес на две машины стоит перед домом напротив ворот. С террасы можно пройти к пруду, не пересекая въезд.',[1.1,15,-11],[0,1.3,11],54],
 ['План сверху','Границы участка','Север вверху, дорога справа. От заднего фасада до поля 34,5 м. Уберите крышу, чтобы увидеть комнаты.',[0,76,.01],[0,0,0],42],
 ['Из гостиной','У панорамной двери','Сравните вид из комнаты с террасой и без неё. Справа от газона видны пруд и деревянный причал.',[north-1.96,1.96,east-1.78],[north-1.96,1.25,2],74],
 ['От ворот','Въезд и входная терраса','Навес на две машины расположен перед глухой частью правого крыла. От калитки идёт отдельная дорожка к входной террасе.',[north-.5,8.5,31],[north+1.2,1,16.9],57],
 ['У леса','Берёзы и сосны','За сеткой растут берёзы. Дальше видны высокие сосны.',[15.1,1.74,13.8],[21,3.8,10.5],71],
 ['Огород','Теплица и грядки','Вдоль южной границы стоят теплица и три грядки. К ним ведёт дорожка от дома.',[-9.25,6.6,24],[-14.15,.65,17.4],61],
 ['У поля','Западная граница','Слева от бани открывается вид на поле.',[-4.6,1.72,-17],[-4.6,1.35,-31],66],
 ['Баня','Баня с террасой','На месте гостевого домика теперь баня размером 8 × 4,6 м. На деревянной террасе стоят скамья и дровница.',[-.6,3.25,-10.65],[3.6,1.38,-17],65]]
if(hasRight)shots.push(['Из спальни','Вид на лес','От стены спальни до сетки 3,5 м. За ней растут берёзы и сосны.',[north+7.85,1.85,east+.53],[north+13,2.12,east+.91],65])
const gardenShots=new Map([['gates',6],['forest',7],['beds',8],['field',9],['sauna',10],['bedroom',hasRight?11:7]])
export function gardenWorkspace(bar,btn,icon,wide){
 return `<section class="canvas plot">${bar}
   <div id="world"></div>
   <div class="bottom">
     <button id="compass" class="pill" aria-label="План сверху, север вверху" title="План сверху, север вверху">С<svg width="16" height="19" viewBox="0 0 20 24"><path fill="currentColor" d="M10 1L1 23L10 17L19 23Z"/></svg></button>
     ${btn('full','maximize-2','','На весь экран','pill')}
   </div>
 </section>
 <aside class="plot-panel">
   <div class="kicker">Бор ${wide?.area??area} · Участок ${lotSize}</div>
   <h2 aria-live="polite"></h2><p id="caption"></p>
   <div id="shots"></div>
   <div id="settings">
     <label><input id="deck" type="checkbox" checked>Терраса в саду</label>
     <label><input id="roof" type="checkbox" checked>Крыша дома</label>
     <button id="reset">${icon('rotate-ccw')}Сбросить ракурс</button>
   </div>
   ${btn('terrace','footprints','Прогулка с террасы'+icon('chevron-right'),'','garden-link')}
   <div class="garden-stops"><a href="#walk/lounge">Войти в баню</a><a href="#walk/storage">Войти в хозблок</a></div>
   <div class="sum"><span>Размер участка</span><strong>${lotWidth} × ${lotDepth} м</strong></div>
   <div class="sum"><span>До восточного забора</span><strong>${(wide?8.5:frontGap).toFixed(1).replace('.',',')} м</strong></div>
   <div class="sum"><span>У входа</span><strong>${wide?'2,08 × 1,56':'3,6 × 1,8'} м</strong></div>
   <div class="sum"><span>Терраса в саду</span><strong>${wide?(wide.area===48?'5,27':'9'):!hasRight?'5,65':'11,2'} × 3 м</strong></div>
   <p>Границы и отступы показаны условно.</p>
 </aside>`
}

export function gardenView(main,previous,wide){
let model
if(wide){
 const cx=footprint[0]
 shots[1]=['С террасы','Вид в сад','С террасы видны пруд и костровая площадка.',[-1.8,1.96,7.4],[1,1.18,0],76]
 shots[2]=['Из сада','Западный фасад','На террасу ведут отдельные стеклянные двери из гостиной и спальни.',[-2,2.7,-2.8],[cx,1.9,8.5],wide.area===48?64:82]
 shots[4][2]='Север вверху, дорога справа. Уберите крышу, чтобы увидеть планировку.'
 shots[5]=['Из гостиной','Выход на террасу','Распашная стеклянная дверь в сад.',[.12,1.89,10.43],[.12,1.16,4.2],78]
 shots[6]=['От ворот','Въезд и входная терраса','От калитки до крыльца идёт дорожка.',[cx-2,8.5,31],[cx,1,16.9],57]
 shots.length=11
 Object.entries({site:0,garden:2,road:6,top:4,lake:10,bedroom:7}).forEach(([k,v])=>gardenShots.set(k,v))
}
const $=q=>main.querySelector(q), world=$('#world')
let current=previous?.current??gardenShots.get(location.hash.split('/')[1])??0,scene,camera,renderer,controls,site,house,environment
const observer=new ResizeObserver(()=>{if(renderer&&world.clientWidth)resize()})
const position=([x,y,z])=>new T.Vector3(z,y,-x)
const eye=new T.Vector3()
let detail,grass,ready=false,pending=0,settle=0,motion=false,step=0
// OrbitControls can emit several changes between two screen refreshes.
// Only present the latest pose. A short pause restores the full still image.
function queue(){
 if(ready&&!pending&&!closed)pending=requestAnimationFrame(draw)
}
function still(){
 clearTimeout(settle)
 motion=false
 step=0
 queue()
}
function orbit(){
 motion=true
 clearTimeout(settle)
 settle=setTimeout(still,155)
 queue()
}
function draw(){
 pending=0
 const w=world.clientWidth,h=world.clientHeight
 if(!renderer||!w||!h||document.hidden)return
 const ratio=Math.min(devicePixelRatio,motion?1.15:1.65,Math.sqrt((motion?1550000:4800000)/(w*h)))
 const canvas=renderer.domElement
 if(canvas.width!==Math.floor(w*ratio)||canvas.height!==Math.floor(h*ratio))
   renderer.setDrawingBufferSize(w,h,ratio)
 $('#compass svg').style.transform='rotate('+controls.getAzimuthalAngle()+'rad)'
 eye.copy(camera.position)
 site.worldToLocal(eye)
 detail(!motion,motion)
 for(const o of grass)o.visible=eye.distanceTo(o.boundingSphere.center)<o.userData.range+o.boundingSphere.radius
 // Only the distant overview can reuse the pond while orbiting.
 site.userData.still=motion&&eye.y>16&&step++%3!==0
 renderer.render(scene,camera)
}
function wake(){if(world.isConnected&&!document.hidden)still()}
function init(){
 scene=new T.Scene()
 site=garden(true,true)
 environment=landscape(scene,site,()=>{ready=true;still()})
 detail=partitionGarden(site)
 grass=site.children.filter(o=>o.name==='Grass')
 for(const o of grass)o.computeBoundingSphere()
 addAnnexes(site,environment.load)
 model=wide?.model(environment.load)
 house=model?.group??furnish(environment.load,true)
 const group=new T.Group()
 group.position.set(home[0],.29,home[1])
 group.add(house)
 if(!wide){if(level.furnished)group.add(flame());group.add(doors())}
 site.add(group)
 camera=new T.PerspectiveCamera(42,1,.045,360)
 if(!wide){
 partitionRooms(house)
 const setViewer=roomVisibility(scene,house,()=>$('#roof').checked)
 setViewer(camera)
 }
 renderer=new T.WebGLRenderer({antialias:true,powerPreference:'high-performance'})
 renderer.shadowMap.enabled=true;renderer.shadowMap.type=T.PCFSoftShadowMap;renderer.shadowMap.autoUpdate=false
 renderer.toneMapping=T.ACESFilmicToneMapping
 renderer.toneMappingExposure=1.03
 world.replaceChildren(renderer.domElement)
 controls=new OrbitControls(camera,renderer.domElement)
 controls.maxDistance=158;controls.minDistance=.5;controls.maxPolarAngle=Math.PI*.499
 controls.screenSpacePanning=false;controls.addEventListener('change',orbit)
 document.addEventListener('visibilitychange',wake)
 observer.observe(world)
 layers()
}
function layers(){
 if(!renderer||!site)return
 if(model){
   model.roof.visible=$('#roof').checked
   model.deck.visible=$('#deck').checked
   model.light(presets[1],!model.roof.visible)
 }else for(const o of house.children){
   if(o.name==='Roof'||o.material.name==='top')o.visible=$('#roof').checked
   if(o.name==='Canopy')o.visible=$('#roof').checked&&$('#deck').checked
   if(o.name==='Deck')o.visible=$('#deck').checked
 }
 renderer.shadowMap.needsUpdate=true
 still()
}
function resize(){
 let w=world.clientWidth,h=world.clientHeight
 camera.aspect=w/h
 let factor=current===4?1.12:current===0?.97:1.28
 camera.fov=Math.min(105,Math.atan(Math.tan(shots[current][5]*Math.PI/360)*Math.max(1,factor/camera.aspect))*360/Math.PI)
 camera.updateProjectionMatrix();still()
}
function reset(){
 if(!renderer)return
 let shot=shots[current]
 camera.position.copy(position(shot[3]));controls.target.copy(position(shot[4]))
 controls.update();resize()
}
const openViews={
 2:['Из сада','Западный фасад',hasRight?'Из дома на террасу ведут два выхода.':'Из дома на террасу ведёт один выход.'],
 4:['План сверху','Границы участка','Север вверху, дорога справа. Снимите крышу, чтобы увидеть дом без перегородок.'],
 5:['Из дома','Вид на террасу','Сравните вид из дома с террасой и без неё.'],
 11:['На лес','Вид на лес','Вид из правого крыла в сторону леса.']
}
const shotInfo=i=>!wide&&!level.divided&&openViews[i]||shots[i]
const buttons=shots.map((_,i)=>{
 const button=document.createElement('button')
 button.textContent=shotInfo(i)[0]
 button.onclick=()=>{current=i;render()}
 return button
})
$('#shots').replaceChildren(...buttons)
function render(){
 const [,title,desc]=shotInfo(current)
 $('h2').textContent=title
 $('#caption').textContent=desc
 buttons.forEach((button,i)=>button.setAttribute('aria-pressed',i===current))
 reset()
}
function disposeScene(){
 observer.disconnect()
 document.removeEventListener('visibilitychange',wake)
 cancelAnimationFrame(pending)
 clearTimeout(settle)
 controls?.dispose()
 environment?.dispose()
 scene?.traverse(o=>{
   o.geometry?.dispose()
   o.material?.map?.dispose()
   o.material?.dispose()
   if(o.isInstancedMesh)o.dispose()
   o.shadow?.dispose()
 })
 renderer?.dispose()
 renderer=null
}
$('#deck').onchange=$('#roof').onchange=layers;$('#reset').onclick=reset
$('#compass').onclick=()=>{current=4;render()}
function keydown(e){
 if(!world.isConnected||document.querySelector('dialog').open||e.target.matches('input')||e.metaKey||e.altKey||e.ctrlKey)return
 if(e.key==='ArrowRight'||e.key==='ArrowLeft'){
   e.preventDefault()
   const n=shots.length;current=(current+n+(e.key==='ArrowRight'?1:-1))%n;render()
 }
}
let closed=false
world.textContent='Загружаем участок…'
;(wide?wide.load():sceneAssets()).then(()=>{
 if(closed)return
 init()
 render()
 if(previous){
   camera.position.copy(previous.position)
   controls.target.copy(previous.target)
   controls.update()
   $('#roof').checked=previous.roof
   $('#deck').checked=previous.deck
   layers()
 }
 window.addEventListener('keydown',keydown)
}).catch(e=>{
 if(closed)return
 console.warn(e)
 disposeScene()
 $('#settings').hidden=$('#shots').hidden=$('#compass').hidden=true
 $('h2').textContent='Дом и сад'
 $('#caption').textContent='Не удалось открыть 3D-модель. Проверьте поддержку WebGL 2 и аппаратное ускорение браузера.'
 world.replaceChildren()
})
return {
 snapshot(){
   if(camera)return {current,position:camera.position.clone(),target:controls.target.clone(),
     roof:$('#roof').checked,deck:$('#deck').checked}
 },
 pause(){
   if(!ready||!renderer||renderer.getContext().isContextLost())return false
   observer.disconnect()
   cancelAnimationFrame(pending)
   pending=0
   clearTimeout(settle)
   controls.enabled=false
   return true
 },
 resume(spot){
   controls.enabled=true
   observer.observe(world)
   if(gardenShots.has(spot)){
     current=gardenShots.get(spot)
     render()
   }else resize()
 },
 dispose(){
 closed=true
 window.removeEventListener('keydown',keydown)
 disposeScene()
}}
}
