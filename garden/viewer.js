import {terraceDoor} from '../house108/terraceDoor.js'
import {home} from './layout.js'
import {furnish} from '../walkScene.js'
import {flame} from '../house108/flame.js'
import * as T from 'three'
import {OrbitControls} from 'three/addons/controls/OrbitControls.js'
import {garden} from './scene.js'
import {landscape} from './landscape.js'
const shots=[
 ['Общий вид','Дом и сад','Слева мастерская и баня. За костровой площадкой стоит гостевой домик. К пруду ведёт дорожка от террасы.','01-site.png',[0,59,61],[0,.7,3],42],
 ['С террасы','Вид в сад','Выход из кухни-гостиной обращён на запад. Слева мастерская, за яблонями баня и гостевой домик. Справа виден пруд с причалом.','02-west.png',[-10.25,1.96,10.65],[-4.7,1.2,1.25],76],
 ['Из сада','Западный фасад','На террасу можно выйти из кухни-гостиной и мастер-спальни.','03-garden.png',[-11.8,2.4,1.35],[-8.6,2,13.2],81],
 ['К дороге','Сад перед домом','Вид с запада на восток. Парковка у северного торца дома. С террасы можно пройти к пруду, не пересекая въезд.','04-reverse.png',[1.1,15,-11],[0,1.3,11],54],
 ['План сверху','Границы участка','Север вверху, дорога справа. За домом остаётся около 37 м до западной границы. Уберите крышу, чтобы увидеть комнаты.',null,[0,76,.01],[0,0,0],42],
 ['Из гостиной','У панорамной двери','Сравните вид из комнаты с террасой и без неё. Справа от газона видны пруд и деревянный причал.',null,[-10.56,1.96,13.12],[-10.56,1.25,2],74]]
export function gardenWorkspace(bar,btn,icon){
 return `<section class="canvas plot">${bar}
   <img id="photo" hidden alt=""><div id="world"></div>
   <div class="bottom">
     <div class="tabs">
       <button id="model">${icon('box')}Участок в 3D</button>
       <button id="gallery">${icon('images')}Визуализации</button>
     </div>
     <button id="compass" class="pill" aria-label="План сверху, север вверху" title="План сверху, север вверху">С<svg width="16" height="19" viewBox="0 0 20 24"><path fill="currentColor" d="M10 1L1 23L10 17L19 23Z"/></svg></button>
     ${btn('full','maximize-2','','На весь экран','pill')}
   </div>
 </section>
 <aside class="plot-panel">
   <div class="kicker">Бор 108 · Участок 20 соток</div>
   <h2 aria-live="polite"></h2><p id="caption"></p>
   <div id="shots"></div>
   <div id="settings">
     <label><input id="deck" type="checkbox" checked>Терраса</label>
     <label><input id="roof" type="checkbox" checked>Крыша дома</label>
     <button id="reset">${icon('rotate-ccw')}Сбросить ракурс</button>
   </div>
   ${btn('terrace','footprints','Прогулка с террасы'+icon('chevron-right'),'','garden-link')}
   <div class="sum"><span>Размер участка</span><strong>40 × 50 м</strong></div>
   <div class="sum"><span>До восточного забора</span><strong>6,1 м</strong></div>
   <div class="sum"><span>Терраса</span><strong>11,2 × 2,4 м</strong></div>
   <p>Границы и отступы показаны условно. В галерее сохранены виды исходного дома «Бор 100».</p>
 </aside>`
}

export function gardenView(main){
const $=q=>main.querySelector(q), world=$('#world')
let three=true,current=0,scene,camera,renderer,controls,site,house,environment
const observer=new ResizeObserver(()=>{if(three&&renderer&&world.clientWidth)resize()})
const position=([x,y,z])=>new T.Vector3(z,y,-x)
function draw(){
 if(!three||!renderer||!world.clientWidth)return
 $('#compass svg').style.transform='rotate('+controls.getAzimuthalAngle()+'rad)'
 renderer.render(scene,camera)
}
function init(){
 scene=new T.Scene()
 site=garden(true)
 environment=landscape(scene,site,draw)
 house=furnish(environment.load,true)
 const group=new T.Group()
 group.position.set(home[0],.29,home[1])
 group.add(house,flame(),terraceDoor())
 site.add(group)
 camera=new T.PerspectiveCamera(42,1,.045,360)
 renderer=new T.WebGLRenderer({antialias:true,preserveDrawingBuffer:true})
 renderer.setPixelRatio(Math.min(window.devicePixelRatio,1.65))
 renderer.shadowMap.enabled=true;renderer.shadowMap.type=T.PCFSoftShadowMap;renderer.shadowMap.autoUpdate=false
 renderer.toneMapping=T.ACESFilmicToneMapping
 renderer.toneMappingExposure=1.03
 world.replaceChildren(renderer.domElement)
 controls=new OrbitControls(camera,renderer.domElement)
 controls.maxDistance=158;controls.minDistance=.5;controls.maxPolarAngle=Math.PI*.499
 controls.screenSpacePanning=false;controls.addEventListener('change',draw)
 observer.observe(world)
 layers()
}
function layers(){
 if(!renderer||!site)return
 for(const o of house.children){
   if(o.name==='Roof'||o.material.name==='top')o.visible=$('#roof').checked
   if(o.name==='Deck')o.visible=$('#deck').checked
 }
 renderer.shadowMap.needsUpdate=true
 draw()
}
function resize(){
 let w=world.clientWidth,h=world.clientHeight
 camera.aspect=w/h
 let factor=current===4?1.12:current===0?.97:1.28
 camera.fov=Math.min(105,Math.atan(Math.tan(shots[current][6]*Math.PI/360)*Math.max(1,factor/camera.aspect))*360/Math.PI)
 camera.updateProjectionMatrix();renderer.setSize(w,h);draw()
}
function reset(){
 if(!renderer)return
 let shot=shots[current]
 camera.position.copy(position(shot[4]));controls.target.copy(position(shot[5]))
 controls.update();resize()
}
function render(){
 let [,title,desc,src]=shots[current]
 $('h2').textContent=title;$('#caption').textContent=desc
 $('#photo').hidden=three
 $('#settings').hidden=world.hidden=$('#compass').hidden=!three
 $('#gallery').classList.toggle('active',!three)
 $('#model').classList.toggle('active',three)
 $('#gallery').setAttribute('aria-pressed',!three);$('#model').setAttribute('aria-pressed',three)
 const scroll=$('#shots').scrollLeft
 $('#shots').replaceChildren()
 shots.slice(0,three?6:4).forEach(([name,,,pic],i)=>{
    let a=document.createElement('button')
    a.setAttribute('aria-pressed',i===current)
    if(pic){let thumb=new Image();thumb.src=pic;thumb.alt='';a.append(thumb)}
    else a.style.padding='12px'
    a.append(name);a.onclick=()=>{current=i;render()};$('#shots').append(a)
 })
 $('#shots').scrollLeft=scroll
 if(!three){
   $('#photo').src=src;$('#photo').alt=title+'. '+desc
 }else{
   if(!renderer)try{init()}catch(e){
     console.warn(e)
     disposeScene()
     $('#model').disabled=true
     three=false;current=Math.min(3,current);render()
     const notice=document.createElement('p')
     notice.className='webgl-note'
     notice.textContent='Для 3D нужен WebGL 2. Проверьте аппаратное ускорение в Chrome. Пока доступны четыре вида участка.'
     $('#shots').before(notice)
     return
   }
   reset()
 }
}
function disposeScene(){
 observer.disconnect()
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
$('#model').onclick=()=>{three=true;render()}
$('#gallery').onclick=()=>{three=false;if(current>3)current=0;render()}
$('#photo').onclick=()=>$('[data-act="full"]').click()
$('#compass').onclick=()=>{current=4;render()}
function keydown(e){
 if(document.querySelector('dialog').open||e.target.matches('input')||e.metaKey||e.altKey||e.ctrlKey)return
 if(e.key==='ArrowRight'||e.key==='ArrowLeft'){
   e.preventDefault()
   let n=three?6:4;current=(current+n+(e.key==='ArrowRight'?1:-1))%n;render()
 }
}
window.addEventListener('keydown',keydown)
render()
return {dispose(){
 window.removeEventListener('keydown',keydown)
 disposeScene()
}}
}
