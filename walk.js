import {gardenMap} from './garden/map.js'
import {buildings} from './garden/layout.js'
import * as THREE from 'three'
import {rooms, items, walls, fmt} from './geometry.js'
import {wallSvg, R} from './drawing.js'
import {setLens} from './webgpu/lens.js'
import {walkScene} from './walkScene.js'
import {entrance, viewpoints, porch, terrace, moveBy, locationAt, floorHeight, outdoors} from './walkPlan.js'

export function walkPanel(height, icons, icon) {
  const map = R(...porch,'#e1d3c1') + R(...terrace,'#e1d3c1') +
    rooms.map(r=>'<polygon data-space="'+r.i+'" points="'+r.p.join(' ')+'"/>').join('') +
    items.filter(([k])=>k!=='rug').map(([,x,z,w,d])=>R(x,z,w,d,'#c7c7bd',5)).join('') +
    walls.map(wallSvg).join('')
  return `<button class="walk-dismiss pill" aria-label="Закрыть настройки">${icon('x')}</button><div class="walk-location"><div class="kicker">Вы здесь</div><h2 aria-live="polite">Крыльцо</h2></div>
    <div class="walk-map"><svg viewBox="-35 -305 1320 1395" aria-label="Положение и направление взгляда на плане">
      ${gardenMap()}<g class="floor-map">${map}</g><g id="walker"><path d="M0 0L-100 -157Q0 -214 100 -157Z" fill="#ed5d22" opacity=".29"/>
      <circle r="43" fill="#db5625" stroke="white" stroke-width="9"/><path d="M0 -28L21 19 0 10 -21 19Z" fill="white"/></g>
    </svg></div>
    <div class="map-key">${buildings.map(({name},i)=>`<button data-visit="${12+i}"><b>${i+1}</b>${name}</button>`).join('')}</div>
    <div class="garden-stops">
      <button class="overview-stop" data-visit="16">${icon('move-3d')}Весь участок</button>
      <button data-visit="15">${icon('door-open')}Выход в сад</button>
      <button data-visit="8">${icon('trees')}Терраса</button>
      <button data-visit="9">${icon('droplets')}Причал</button>
      <button data-visit="10">${icon('armchair')}У костра</button>
      <button data-visit="11">${icon('house')}Из сада</button>
    </div>
    <label class="walk-height">${icon('eye')} Высота глаз <output>${height} см</output>
      <input type="range" min="140" max="190" value="${height}" aria-label="Высота глаз в сантиметрах">
    </label>
    <label class="walk-height walk-fov">${icon('scan')} Угол обзора <output></output>
      <input type="range" min="80" max="124" step="2" value="108" aria-label="Горизонтальный угол обзора">
    </label>
    <div class="break"></div><h3>Перейти в комнату</h3>
    <div class="roomlist">${rooms.map(({i,name,area})=>`<button class="row" data-visit="${i}">${icon(icons[i])}${name}<b>${fmt(area)} м²</b></button>`).join('')}</div>`
}

export function walkControls(btn,full) {
  return `<button class="walk-options pill" aria-expanded="false" aria-label="План и настройки обзора"><span>План и обзор</span><i data-lucide="layers"></i></button>
    <div class="walk-stick" aria-label="Джойстик для движения"><span></span></div>
    <div class="bottom">
      ${btn('entrance','door-open','<span>Ко входу</span>','Вернуться ко входу','pill entry')}
      ${btn('toGarden','trees','<span>В сад</span>','К открытой двери в сад','pill to-garden')}
      <div class="walk-help"><span>WASD</span> идти <span>Shift</span> быстрее <span>Обзор</span> тяните мышью</div>
      <div class="walk-touch">Ведите пальцем для обзора</div>
      ${btn('full',full?'minimize-2':'maximize-2','',full?'Выйти из просмотра':'На весь экран','pill')}
    </div>`
}

export function walk(container,height,saveHeight) {
  let current,spot,closed=false
  const classic=location.hash.endsWith('/classic')
  const waiting=document.createElement('span')
  waiting.className='walk-help'
  waiting.textContent='Загружаем дом и сад…'
  container.replaceChildren(waiting)
  function fallback(error){
    if(closed)return
    if(error)console.warn('Прогулка переходит на WebGL 2',error)
    current?.dispose()
    current=null
    try{
      current=mount(container,height,saveHeight,waiting)
      current.visit(spot)
    }catch(e){
      container.innerHTML='<div class="error">Для прогулки нужен WebGPU или WebGL 2. Проверьте аппаратное ускорение браузера.</div>'
      console.warn(e)
    }
  }
  async function start(){
    const {createGraphics}=await import('./webgpu/graphics.js')
    if(closed)return
    const gpu=await createGraphics(()=>closed)
    if(closed)return
    if(!gpu)return fallback()
    current=mount(container,height,saveHeight,waiting,gpu,fallback)
    current.visit(spot)
  }
  if(!classic&&navigator.gpu)start().catch(fallback)
  else fallback()
  return {
    visit(index){spot=index;current?.visit(index)},
    stop(){current?.stop()},
    dispose(){closed=true;current?.dispose()}
  }
}

function mount(container,height,saveHeight,waiting,gpu,fallback){
  const $ = q=>document.querySelector(q)
  let textureFrame=0,loaded=false
  const scene=gpu?.scene??walkScene(()=>{
    loaded=true
    textureFrame=requestAnimationFrame(()=>draw())
  })
  const renderer=gpu?.renderer??new THREE.WebGLRenderer({antialias:true,powerPreference:"high-performance",preserveDrawingBuffer:true})
  const canvas=renderer.domElement, camera=new THREE.PerspectiveCamera(70,1,gpu ? .04 : .025,gpu?230:190)
  if(!gpu){
    camera.layers.enable(1)
    renderer.toneMapping=THREE.ACESFilmicToneMapping
    renderer.toneMappingExposure=1.03
  }
  const gl=!gpu&&renderer.getContext(),debug=gl&&gl.getExtension('WEBGL_debug_renderer_info')
  const software=debug&&/SwiftShader|llvmpipe|Software Renderer/i.test(gl.getParameter(debug.UNMASKED_RENDERER_WEBGL))
  let density=1,movingDensity=software?.52:1.55,settleTimer=0
  function resolution(motion){
    const scale=motion?Math.min(movingDensity,density):density
    if(Math.abs(renderer.getPixelRatio()-scale)>.02)renderer.setPixelRatio(scale)
  }
  if(!gpu){
    renderer.shadowMap.enabled=true
    renderer.shadowMap.type=THREE.PCFSoftShadowMap
    renderer.shadowMap.autoUpdate=false
    renderer.shadowMap.needsUpdate=true
  }
  container.replaceChildren(canvas,waiting)
  const controller=new AbortController()
  const on=(target,type,fn)=>target.addEventListener(type,fn,{signal:controller.signal})
  const person={}, rad=Math.PI/180
  const marker=$('#walker'), title=$('.walk-location h2'), slider=$('.walk-height input')
  const panel=$('.walk-panel'),options=$('.walk-options'),fov=$('.walk-fov input')
  try{fov.value=localStorage.getItem('bor-walk-fov')||108}catch{}
  const stick=$('.walk-stick'), knob=stick.firstElementChild
  const keys=new Set()
  let previous,exterior, frame=0, lastTime=0, drag, stickId, side=0, ahead=0
  let waterFrame=0,lastRipple=0
  function ripple(now){
    if(document.hidden||$('dialog').open)return
    if(now-lastRipple>=65){
      lastRipple=now
      if(!scene.userData.renderWalk(renderer,camera,true))return
    }
    waterFrame=requestAnimationFrame(ripple)
  }
  on(document,'visibilitychange',()=>{if(!document.hidden)draw()})
  function draw(motion=false){
    cancelAnimationFrame(waterFrame)
    clearTimeout(settleTimer)
    if(!gpu){
      resolution(motion)
      if(motion)settleTimer=setTimeout(()=>draw(),220)
    }
    if(gpu?.overview){
      gpu.draw(false,-1,motion)
      return
    }
    const {x,z,yaw,pitch}=person
    const outside=outdoors(x,z)
    if(exterior!==outside){
      exterior=outside
      panel.classList.toggle('outside',outside)
      $('.walk-map svg').setAttribute('viewBox',outside?'-2125 -800 4200 5200':'-35 -305 1320 1395')
      if(!gpu){
        scene.userData.shadows(!outside)
        renderer.shadowMap.needsUpdate=true
      }
    }
    camera.position.set((x-625)/100,height/100+floorHeight(x,z),(z-400)/100)
    camera.rotation.set(pitch,-yaw,0,'YXZ')
    const here=locationAt(x,z)
    if(gpu)gpu.draw(!outside,here,motion)
    else scene.userData.showRoom(here)
    if(loaded){
      const pond=scene.userData.renderWalk(renderer,camera)
      if(!motion&&outside&&pond&&!software)waterFrame=requestAnimationFrame(ripple)
      waiting.remove()
    }
    const point=outside?[-50-x,3600-z]:[x,z]
    marker.setAttribute('transform',`translate(${point.join(' ')}) rotate(${yaw/rad+(outside?180:0)}) scale(${outside?2.45:1})`)
    if(previous!==here && here!==-1){
      previous=here
      title.textContent=rooms[here]?.name??here
      document.querySelectorAll('[data-visit],[data-space]').forEach(el=>{
        el.classList.toggle('chosen',Number(el.dataset.visit??el.dataset.space)===here)
      })
    }
  }
  function fit(){
    const w=container.clientWidth,h=container.clientHeight
    if(!w||!h)return
    if(gpu?.busy)gpu.cancelPhoto()
    const actual=setLens(camera,w,h,Number(fov.value),!!gpu?.overview)
    $('.walk-fov output').textContent=actual+'°'
    fov.setAttribute('aria-valuetext',actual+'°')
    const spread=100*Math.tan(actual*rad/2)
    marker.querySelector('path').setAttribute('d',`M0 0L-${spread} -100Q0 -186 ${spread} -100Z`)
    if(!gpu){
      density=Math.min(window.devicePixelRatio,1.65,Math.sqrt(3300000/(w*h)))
      renderer.setSize(w,h)
    }
    draw()
  }
  function releaseStick(){
    side=ahead=0
    stickId=undefined
    knob.style.transform=''
  }
  function stop(){
    keys.clear()
    drag=null
    releaseStick()
    cancelAnimationFrame(frame)
    frame=0
  }
  function visit(index){
    setOpen(false)
    panel.scrollTop=0
    const wasOverview=gpu?.overview
    if(gpu&&(index===16||wasOverview)){
      gpu.setOverview(index===16)
      previous=exterior=undefined
      if(index===16){
        title.textContent='Весь участок'
        panel.classList.add('outside')
        $('.walk-map svg').setAttribute('viewBox','-2125 -800 4200 5200')
        panel.querySelectorAll('.chosen').forEach(el=>el.classList.remove('chosen'))
        fit()
        return
      }
    }
    const [x,z,heading]=viewpoints[index]??entrance
    Object.assign(person,{x,z,yaw:heading*rad,pitch:0})
    if(wasOverview)fit()
    else draw()
    if(index>=12&&index<=14){
      title.textContent='Вид на '+['мастерскую','баню','гостевой домик'][index-12]
      previous=undefined
    }
  }
  function update(now){
    const dt=Math.max(0,Math.min((now-lastTime)/1000,.25))
    lastTime=Math.max(lastTime,now)
    const down=(...codes)=>Number(codes.some(code=>keys.has(code)))
    const f=down('ArrowUp','KeyW')-down('ArrowDown','KeyS')+ahead
    const s=down('KeyD')-down('KeyA')+side
    const turn=down('ArrowRight')-down('ArrowLeft')
    const fast=keys.has('ShiftLeft')||keys.has('ShiftRight')
    const pace=dt*(fast?372:exterior?210:162)/Math.max(1,Math.hypot(f,s))
    person.yaw+=turn*dt*1.65
    const sin=Math.sin(person.yaw),cos=Math.cos(person.yaw)
    moveBy(person,pace*(f*sin+s*cos),pace*(s*sin-f*cos))
  }
  function tick(now){
    frame=0
    if($('dialog').open)return stop()
    if(!gpu&&!software){
      if(now-lastTime>40)movingDensity=Math.max(.8,movingDensity*.9)
      else if(now-lastTime<19)movingDensity=Math.min(1.6,movingDensity+.01)
    }
    update(now)
    draw(true)
    if([...keys].some(k=>!k.startsWith('Shift'))||side||ahead)frame=requestAnimationFrame(tick)
  }
  function start(){
    if(!frame){
      lastTime=performance.now()
      frame=requestAnimationFrame(tick)
    }
  }
  function setOpen(open){
    stop()
    panel.classList.toggle('open',open)
    options.setAttribute('aria-expanded',String(open))
  }
  on(options,'click',()=>setOpen(true))
  on($('.walk-dismiss'),'click',()=>setOpen(false))
  on(canvas,'pointerdown',()=>{if(panel.classList.contains('open'))setOpen(false)})
  on(fov,'input',()=>{
    try{localStorage.setItem('bor-walk-fov',fov.value)}catch{}
    fit()
  })
  on(fov,'pointerup',()=>fov.blur())
  window.addEventListener('keydown',e=>{
    if(e.key==='Escape'&&panel.classList.contains('open')&&!$('dialog').open){
      e.preventDefault()
      e.stopImmediatePropagation()
      setOpen(false)
    }
  },{capture:true,signal:controller.signal})
  on(window,'keydown',e=>{
    if(gpu?.busy||gpu?.overview||e.defaultPrevented||e.ctrlKey||e.altKey||e.metaKey||$('dialog').open||e.target.matches('input,textarea,select'))return
    if(!['ArrowUp','ArrowDown','ArrowLeft','ArrowRight','KeyW','KeyS','KeyA','KeyD','ShiftLeft','ShiftRight'].includes(e.code))return
    if(!e.code.startsWith('Shift'))e.preventDefault()
    keys.add(e.code)
    start()
  })
  on(window,'keyup',e=>{
    if(!keys.has(e.code))return
    update(performance.now())
    keys.delete(e.code)
    if(!keys.size){cancelAnimationFrame(frame);frame=0;draw()}
  })
  on(window,'blur',stop)
  on(document,'visibilitychange',stop)
  on(slider,'input',()=>{
    height=+slider.value
    $('.walk-height output').textContent=height+' см'
    saveHeight(height)
    draw()
  })
  on(slider,'pointerup',()=>slider.blur())
  on(canvas,'pointerdown',e=>{
    if(gpu?.busy||gpu?.overview||drag||e.button!==0)return
    canvas.setPointerCapture(e.pointerId)
    drag={id:e.pointerId,x:e.clientX,y:e.clientY}
  })
  let lookFrame=0
  on(canvas,'pointermove',e=>{
    if(e.pointerId!==drag?.id)return
    const sensitivity=2.6/Math.max(350,canvas.clientWidth)
    person.yaw+=(e.clientX-drag.x)*sensitivity
    person.pitch=THREE.MathUtils.clamp(person.pitch-(e.clientY-drag.y)*sensitivity,-1.36,1.36)
    drag.x=e.clientX
    drag.y=e.clientY
    if(!lookFrame)lookFrame=requestAnimationFrame(()=>{lookFrame=0;draw(true)})
  })
  on(canvas,'lostpointercapture',e=>{if(e.pointerId===drag?.id)drag=null})
  function steer(e){
    if(e.pointerId!==stickId)return
    const box=stick.getBoundingClientRect()
    const x=e.clientX-box.left-box.width/2, z=e.clientY-box.top-box.height/2
    const radius=Math.max(32,Math.hypot(x,z))
    side=x/radius
    ahead=-z/radius
    knob.style.transform=`translate(${side*30}px,${-ahead*30}px)`
    start()
  }
  on(stick,'pointerdown',e=>{
    if(stickId!==undefined)return
    stickId=e.pointerId
    stick.setPointerCapture(stickId)
    steer(e)
  })
  on(stick,'pointermove',steer)
  on(stick,'lostpointercapture',e=>{if(e.pointerId===stickId)releaseStick()})
  for(const button of document.querySelectorAll('[data-visit]'))on(button,'click',()=>{
    visit(+button.dataset.visit)
    if(innerWidth<=820)container.closest('section').scrollIntoView()
  })
  gpu?.connect({container,camera,waiting,on,stop,fit,fallback,panel})
  const observer=new ResizeObserver(fit)
  observer.observe(container)
  Object.assign(person,{x:entrance[0],z:entrance[1],yaw:entrance[2]*rad,pitch:0})
  fit()
  return {visit,stop,dispose(){
    stop()
    clearTimeout(settleTimer)
    cancelAnimationFrame(waterFrame)
    cancelAnimationFrame(textureFrame)
    cancelAnimationFrame(lookFrame)
    observer.disconnect()
    controller.abort()
    if(gpu)return gpu.dispose()
    scene.userData.cleanup()
    scene.traverse(o=>{
      o.geometry?.dispose()
      o.material?.map?.dispose()
      o.material?.dispose()
      if(o.isInstancedMesh)o.dispose()
      o.shadow?.dispose()
    })
    renderer.dispose()
  }}
}
