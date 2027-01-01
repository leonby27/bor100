import {bindWalkKeys,motionKeys} from '../walkKeys.js'
import {sceneAssets} from '../sceneAssets.js'
import {home} from '../garden/layout.js'
import {doorController} from '../house108/doors.js'
import * as T from 'three/webgpu'
import {OrbitControls} from 'three/addons/controls/OrbitControls.js'
import {setLens,pixelRatio} from './lens.js'
import {FrameBudget} from './pacing.js'
import {photoMode} from './photo.js'
import {presets,initialLight} from '../daylight.js'
import {Camera,Maximize,SlidersHorizontal,createElement} from 'lucide'
import {makeScene,optics} from './scene.js'
import {spots,viewpoints,moveBy,locationAt,floorHeight,outdoors} from '../walkPlan.js'
import {rooms} from '../house108/layout.js'

const $=q=>document.querySelector(q)
const rad=Math.PI/180
const shots=[
 ['living','Гостиная',spots.living],['bedroom','Спальня',spots.bedroom],['office','Кабинет',spots.office],
 ['porch','У входа',spots.porch],['door','Выход в сад',spots.door],['terrace','Терраса',spots.terrace],['pond','Пруд',spots.pond],['facade','Фасад',spots.facade],['site','Весь участок',null]
]
const lights=presets.map(({id,title,icon})=>[id,title,icon])
const icon=data=>createElement(data,{width:18,height:18,'stroke-width':1.65})
function tabs(root,items,choose){
  items.forEach(([id,label,svg],i)=>{
    const b=document.createElement('button')
    b.id=id
    if(Array.isArray(svg))b.append(icon(svg))
    b.append(label)
    b.onclick=()=>choose(i)
    $(root).append(b)
  })
  return i=>[...$(root).children].forEach((b,j)=>b.setAttribute('aria-pressed',j===i))
}
function fail(e){
  console.error(e)
  document.body.classList.remove('ready')
  $('#load span').textContent='Ошибка запуска. '+e.message
}
async function start(){
  const renderer=new T.WebGPURenderer({antialias:true,powerPreference:'high-performance'})
  await Promise.all([renderer.init(),sceneAssets()])
  const backend=renderer.backend.isWebGPUBackend?'WebGPU':'WebGL 2'
  $('#load span').textContent=backend+' · Загружаем дом и сад…'
  $('#world').append(renderer.domElement)
  renderer.toneMapping=T.ACESFilmicToneMapping
  renderer.shadowMap.enabled=true
  renderer.shadowMap.type=T.PCFShadowMap
  const camera=new T.PerspectiveCamera(54,1,.04,230)
  const orbit=new OrbitControls(camera,renderer.domElement)
  orbit.minDistance=5;orbit.maxDistance=74;orbit.maxPolarAngle=Math.PI*.49
  orbit.enablePan=false
  const world=await makeScene(renderer)
  const updateDoors=doorController(world.scene)
  let doorMotion=false
  const fx=optics(renderer,world.scene,camera)
  const photo=photoMode(renderer,world,camera,fx)
  const keys=new Set(),person={}
  const budget=new FrameBudget()
  let view=0,light=initialLight('sunset'),drag,since=0,frames=0
  let pending=0,dirty=true,turned=false
  function schedule(){
    if(!pending&&!document.hidden)pending=requestAnimationFrame(renderFrame)
  }
  function invalidate(){
    dirty=true
    schedule()
  }
  function turn(){
    turned=true
    schedule()
  }
  orbit.addEventListener('change',turn)
  const selectLight=tabs('#light',lights,i=>{
    light=i
    world.illuminate(i);selectLight(i);invalidate()
  })
  const selectView=tabs('#views',shots,visit)
  $('#views').onwheel=e=>{if(Math.abs(e.deltaY)>Math.abs(e.deltaX))$('#views').scrollLeft+=e.deltaY}
  try{
    const saved=Number(localStorage.getItem('bor-webgpu-fov'))
    if(saved>=50&&saved<=124)$('#fov').value=saved
  }catch{}
  function visit(i){
    view=i
    keys.clear()
    drag=null
    const [,label,spot]=shots[i]
    selectView(i)
    orbit.enabled=spot===null
    if(orbit.enabled){
      camera.position.set(-home[0]-25,37,26-home[1]);orbit.target.set(-home[0],0,4-home[1]);orbit.update()
    }else{
      const [x,z,yaw,pitch=0]=viewpoints[spot]
      Object.assign(person,{x,z,yaw:yaw*rad,pitch})
    }
    $('#compare').href='/project.html#'+(orbit.enabled?'garden':'walk/'+shots[view][0]+'/classic')
    $('#hint').textContent=orbit.enabled?'Потяните, чтобы вращать   ·   Колесо для приближения':'W A S D  или стрелки — идти    ·    Мышь — осмотреться    ·    Shift — быстрее'
    $('h1').textContent=label
    $('#step').hidden=orbit.enabled
    resize()
  }
  function resolution(scale=1,quality=$('#quality').value){
    const w=innerWidth,h=innerHeight
    const ratio=pixelRatio(quality,w,h,devicePixelRatio)*scale
    const canvas=renderer.domElement
    if(renderer.getPixelRatio()!==ratio||canvas.width!==Math.floor(w*ratio)||canvas.height!==Math.floor(h*ratio))
      renderer.setDrawingBufferSize(w,h,ratio)
  }
  function resize(){
    if(photo.active)return exitPhoto()
    const w=innerWidth,h=innerHeight
    if(!w||!h)return
    resolution()
    world.detail($('#quality').value==='fine'||orbit.enabled)
    budget.reset()
    since=frames=0
    updateLens()
  }
  function updateLens(){
    invalidate()
    $('#lens').hidden=orbit.enabled
    const angle=setLens(camera,innerWidth,innerHeight,Number($('#fov').value),orbit.enabled)
    $('#angle').value=angle+'°'
    $('#fov').setAttribute('aria-valuetext',angle+'°')
  }
  let download=false,wasClean=false
  $('#photo').prepend(icon(Camera))
  $('#photo').onclick=()=>{
    keys.clear()
    drag=null
    wasClean=document.body.classList.contains('clean')
    document.body.classList.add('clean')
    $('#panel').hidden=true
    $('#preview').hidden=false
    $('#save').hidden=true
    $('#progress').hidden=false
    $('#progress').textContent='Подготовка…'
    const distance=orbit.enabled?camera.position.distanceTo(orbit.target):
      outdoors(person.x,person.z)?8:view===2?1.4:2.6
    // Apply the very latest pose even if the click precedes its scheduled frame.
    if(orbit.enabled){doorMotion=updateDoors(Infinity,Infinity);world.update(false,-1,camera)}
    else walk(0)
    world.detail(true)
    resolution(1,'fine')
    renderer.toneMappingExposure=exposure()
    world.refresh(true)
    fx.contact.autoUpdate=true
    orbit.enabled=false
    photo.start(distance)
    invalidate()
  }
  function exitPhoto(){
    photo.stop()
    download=false
    document.body.classList.toggle('clean',wasClean)
    $('#preview').hidden=true
    orbit.enabled=shots[view][2]===null
    resize()
    since=0;frames=0
  }
  $('#back').onclick=exitPhoto
  $('#save').onclick=()=>{download=true;schedule()}
  $('#settings').append(icon(SlidersHorizontal))
  $('#full').append(icon(Maximize))
  $('#settings').onclick=()=>$('#panel').hidden=!$('#panel').hidden
  $('#full').onclick=()=>document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen()
  $('#quality').onchange=resize
  $('#fov').oninput=updateLens
  $('#fov').onchange=()=>{
    try{localStorage.setItem('bor-webgpu-fov',$('#fov').value)}catch{}
  }
  $('#panel').addEventListener('pointerup',e=>{if(e.target.type==='range')e.target.blur()})
  $('#wind').oninput=e=>{world.wind.value=Number(e.target.value);invalidate()}
  $('#exposure').oninput=$('#effects').onchange=invalidate
  const exposure=()=>2**Number($('#exposure').value)*presets[light].exposure
  if(matchMedia('(prefers-reduced-motion: reduce)').matches)$('#wind').value=world.wind.value=0
  addEventListener('resize',resize)
  addEventListener('keydown',e=>{
    if(e.ctrlKey||e.metaKey||e.altKey)return
    if(photo.active){if(e.code==='Escape')exitPhoto();return}
    if(e.code==='KeyH'&&!e.repeat)document.body.classList.toggle('clean')
    if(e.code==='Escape'){$('#panel').hidden=true;document.body.classList.remove('clean')}
  })
  bindWalkKeys({
    keys,enabled:()=>!orbit.enabled&&!photo.active,start:schedule,
    release:e=>keys.delete(e.code),stop(){keys.clear();drag=null}
  })
  const canvas=renderer.domElement
  canvas.onpointerdown=e=>{
    $('#panel').hidden=true
    document.activeElement?.blur()
    if(orbit.enabled||photo.active)return
    drag=[e.clientX,e.clientY]
    canvas.setPointerCapture(e.pointerId)
  }
  canvas.onpointermove=e=>{
    if(!drag)return
    person.yaw+=(e.clientX-drag[0])*.0034
    person.pitch=T.MathUtils.clamp(person.pitch-(e.clientY-drag[1])*.0034,-1.37,1.37)
    drag=[e.clientX,e.clientY]
    turn()
  }
  canvas.onlostpointercapture=()=>drag=null
  $('#step').onpointerdown=e=>{e.target.setPointerCapture(e.pointerId);keys.add('step');schedule()}
  for(const type of ['pointerup','pointercancel','lostpointercapture'])$('#step').addEventListener(type,()=>keys.delete('step'))
  function walk(dt){
    const down=(...codes)=>Number(codes.some(k=>keys.has(k)))
    const f=down('step','KeyW','ArrowUp')-down('KeyS','ArrowDown'),s=down('KeyD')-down('KeyA')
    person.yaw+=(down('ArrowRight')-down('ArrowLeft'))*dt*1.6
    const speed=dt*(down('ShiftLeft','ShiftRight')?390:174)/Math.max(1,Math.hypot(s,f))
    const {yaw,pitch}=person
    const sin=Math.sin(yaw),cos=Math.cos(yaw)
    moveBy(person,speed*(sin*f+cos*s),speed*(sin*s-cos*f))
    const {x,z}=person,room=locationAt(x,z)
    camera.position.set((x-900)/100,1.69+floorHeight(x,z),(z-300)/100)
    camera.rotation.set(pitch,-yaw,0,'YXZ')
    if(f||s){
      selectView(-1)
      $('h1').textContent=typeof room==='string'?room:rooms[room]?.[0]||'Дом'
    }
    doorMotion=updateDoors(x,z)
    world.update(!outdoors(x,z),room,camera)
  }
  document.addEventListener('visibilitychange',()=>{
    cancelAnimationFrame(pending)
    pending=0
    keys.clear()
    drag=null
    since=0;frames=0
    budget.reset()
    if(!document.hidden)invalidate()
  })
  function renderPhoto(){
    const progress=photo.render()
    $('#progress').textContent='Фото · '+Math.round(progress*100)+' %'
    $('#progress').hidden=progress===1
    $('#save').hidden=progress<1
    if(download){
      download=false
      const a=document.createElement('a')
      a.download='Bor-108-'+shots[view][0]+'-'+lights[light][0]+'.png'
      a.href=canvas.toDataURL('image/png')
      a.click()
    }
    if(progress<1)schedule()
  }
  function frame(now){
    if(photo.active)return renderPhoto()
    const moving=doorMotion||turned||(!orbit.enabled&&[...keys].some(k=>k==='step'||motionKeys.has(k)))
    const animated=world.wind.value>0
    const plan=budget.plan(now,{dirty,moving,animated,adaptive:$('#quality').value!=='fine'})
    if(!plan)return schedule()
    const restarted=dirty
    dirty=turned=false
    resolution(plan.scale)
    if(orbit.enabled){doorMotion=updateDoors(Infinity,Infinity);world.update(false,-1,camera)}
    else walk(plan.dt)
    if(animated)world.clock.value+=plan.dt
    renderer.toneMappingExposure=exposure()
    world.refresh(plan.reflections,plan.soft)
    // Only the plants can move at rest. Refresh contact shading twice as
    // frequently as the reflection cameras, always at full spatial resolution.
    fx.contact.autoUpdate=plan.contact
    if($('#effects').checked)fx.render()
    else renderer.render(world.scene,camera)
    if(!plan.active&&!world.animated){
      $('#status').textContent=backend+' · Статичный кадр'
      since=frames=0
      budget.reset()
    }else{
      // Exclude the initial compilation and resizing of render targets.
      if(restarted||now-since>1800)since=frames=0
      if(!since||now-since>=1000){
        $('#status').textContent=backend+(since?' · '+Math.round(frames*1000/(now-since))+' FPS':'')
        since=now;frames=0
      }
      frames++
      schedule()
    }
    document.body.classList.add('ready')
  }
  function renderFrame(now){
    pending=0
    if(document.hidden)return
    try{frame(now)}catch(e){fail(e)}
  }
  visit(Math.max(0,shots.findIndex(([id])=>id===location.hash.slice(1))))
  selectLight(light)
  $('#load span').textContent=backend+' · Настраиваем освещение…'
}
start().catch(fail)
