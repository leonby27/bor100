import {level,walkBounds,openRoom} from './house108/readiness.js'
import {sceneAssets} from './sceneAssets.js'
import {operateAnnexes} from './garden/annex.js'
import {annexButtons,annexMaps} from './garden/annexMap.js'
import {annexAt,annexRoom} from './garden/annexPlan.js'
import {left,span,area,activeRoom,deckWidth} from './house108/stage.js'
import {roomHover} from './house108/roomHover.js'
import {doorController} from './house108/doors.js'
import {windows,opening} from './house108/windows.js'
import {applied,routes} from './house108/placement.js'
import {lightSelector} from './daylight.js'
import {gardenMap,siteBox} from './garden/map.js'
import {buildings} from './garden/layout.js'
import * as THREE from 'three'
import {rooms} from './house108/layout.js'
import {fmt} from './geometry.js'
import {R} from './drawing.js'
import {setLens} from './webgpu/lens.js'
import {walkScene} from './walkScene.js'
import {entrance, viewpoints, spots, moveBy, locationAt, floorHeight, outdoors} from './walkPlan.js'

const floorBox=`${left-65} -360 ${span+130} 1160`
export function walkPanel(height, icons, icon) {
  const roomIcons=[1,3,1,8,7,0,5,7,1,3,9,10,0,null,null,11]
  const [solids]=walkBounds()
  const mapRooms=level.divided?rooms:rooms.map((r,i)=>i===5?[openRoom.name,openRoom.x,20,openRoom.w,560]:null)
  const map=R(600,600,170,140,'#e1d3c1')+R(635,-300,deckWidth,300,'#e1d3c1')+
    mapRooms.map((r,i)=>{if(!r)return ''
      const [,x,z,w,d]=r
      return !activeRoom(i)||[1,13,14].includes(i)?'':'<polygon data-space="'+i+'" points="'+[[x,z],[x+w,z],[x+w,z+d],[x,z+d]].join(' ')+'"/>'}).join('')+
    solids.map(r=>R(...r,'#465753')).join('')
  return `<button class="walk-dismiss pill" aria-label="Закрыть настройки">${icon('x')}</button><div class="walk-location"><div class="kicker">Бор ${area} · 01В</div><h2 aria-live="polite">Крыльцо</h2></div>
    <div class="walk-map"><svg viewBox="${floorBox}" aria-label="Положение и направление взгляда на плане">
      ${gardenMap()}${annexMaps()}<g class="floor-map">${map}<g class="furniture"></g></g><g id="walker"><path d="M0 0L-100 -157Q0 -214 100 -157Z" fill="#ed5d22" opacity=".29"/>
      <circle r="43" fill="#db5625" stroke="white" stroke-width="9"/><path d="M0 -28L21 19 0 10 -21 19Z" fill="white"/></g>
    </svg></div>
    <button class="pill fp-inline" data-act="furniture" ${level.furnished?'':'hidden'}>Мебель и окна</button><div class="map-key">${buildings.map(({name},i)=>`<button data-visit="${spots.buildings+i}"><b>${i+1}</b>${name}</button>`).join('')}</div>
    <h3>Прогулка по саду</h3><div class="garden-stops">
      <button data-visit="${spots.lawn}">${icon('trees')}Из дома</button>
      <button data-visit="${spots.trail}">${icon('trees')}Дорожка</button>
      <button data-visit="${spots.shore}">${icon('droplets')}Берег</button>
      <button data-visit="${spots.pads}">${icon('droplets')}Кувшинки</button>
    </div>
    ${annexButtons()}<div class="garden-stops">
      <button class="overview-stop" data-visit="${spots.site}">${icon('move-3d')}Весь участок</button>
      <button data-visit="${spots.garden}">${icon('door-open')}Выход в сад</button>
      <button data-visit="${spots.terrace}">${icon('trees')}Терраса</button>
      <button data-visit="${spots.pond}">${icon('droplets')}Причал</button>
      <button data-visit="${spots.fire}">${icon('armchair')}У костра</button>
      ${level.divided&&activeRoom(8)?'<button data-visit="'+spots.forest+'">'+icon('trees')+'Лес из спальни</button>':''}
      <button data-visit="${spots.facade}">${icon('house')}Из сада</button>
    </div>
    <label class="walk-height">${icon('eye')} Высота глаз <output>${height} см</output>
      <input type="range" min="140" max="190" value="${height}" aria-label="Высота глаз в сантиметрах">
    </label>
    <label class="walk-height walk-fov">${icon('scan')} Угол обзора <output></output>
      <input type="range" min="80" max="124" step="2" value="114" aria-label="Горизонтальный угол обзора">
    </label>
    <div class="break"></div><h3>Перейти в комнату</h3>
    <div class="roomlist">${!level.divided?`<button class="row" data-visit="5">${icon('house')}${openRoom.name}<b>${fmt(openRoom.area,2)} м²</b></button>`:[5,12,6,4,0,2,3,7,9,8,11,10,15].filter(activeRoom).map(i=>`<button class="row" data-visit="${i}">${icon(icons[roomIcons[i]])}${i===5?'Гостиная и столовая':i===12?'Кухонная ниша':i===7?'Правый холл':rooms[i][0]}<b>${fmt(rooms[i][3]*rooms[i][4]/10000,2)} м²</b></button>`).join('')}</div>`
}

export function walkControls(btn,full) {
  return `<button class="walk-options pill" aria-expanded="false" aria-label="План и настройки обзора"><span>План и обзор</span><i data-lucide="layers"></i></button>
    <button class="pill fp-open" data-act="furniture" ${level.furnished?'':'hidden'}><i data-lucide="armchair"></i>Мебель и окна</button>
    <div class="walk-stick" aria-label="Джойстик для движения"><span></span></div>
    <div class="bottom">
      ${btn('entrance','door-open','<span>Ко входу</span>','Вернуться ко входу','pill entry')}
      ${btn('toGarden','trees','<span>В сад</span>','К открытой двери в сад','pill to-garden')}
      <div class="walk-help"><span>WASD</span> идти <span>Shift</span> быстрее <span>Обзор</span> тяните мышью</div>
      <div class="walk-touch">Ведите пальцем для обзора</div>
      ${btn('full',full?'minimize-2':'maximize-2','',full?'Выйти из просмотра':'На весь экран','pill')}
    </div>`
}

export function walk(container,height,saveHeight,restore) {
  let current,spot,look,closed=false
  const classic=location.hash.endsWith('/classic')
  const waiting=document.createElement('span')
  waiting.className='walk-help'
  waiting.setAttribute('role','status')
  waiting.textContent='Загружаем дом и сад…'
  container.replaceChildren(waiting)
  function fallback(error){
    if(closed)return
    if(error)console.warn('Прогулка переходит на WebGL 2',error)
    current?.dispose()
    current=null
    try{
      current=mount(container,height,saveHeight,waiting)
      current.visit(spot,look,restore)
    }catch(e){
      container.innerHTML='<div class="error">Для прогулки нужен WebGPU или WebGL 2. Проверьте аппаратное ускорение браузера.</div>'
      console.warn(e)
    }
  }
  async function start(){
    const graphics=!classic&&navigator.gpu?import('./webgpu/graphics.js').catch(()=>null):null
    try{await sceneAssets()}catch(error){
      if(!closed)waiting.textContent='Не удалось загрузить материалы. Обновите страницу.'
      console.warn(error)
      return
    }
    if(closed)return
    waiting.textContent='Собираем 3D-модель…'
    const module=await graphics
    if(!module)return fallback()
    const {createGraphics}=module
    if(closed)return
    const gpu=await createGraphics(()=>closed,()=>{waiting.textContent='Готовим освещение и отражения…'})
    if(closed)return
    if(!gpu)return fallback()
    current=mount(container,height,saveHeight,waiting,gpu,fallback)
    current.visit(spot,look,restore)
  }
  start().catch(fallback)
  return {
    classic,
    snapshot:()=>current?.snapshot()??restore,
    visit(index,target){spot=index;look=target;current?.visit(index,target)},
    stop(){current?.stop()},
    pause(){return !waiting.isConnected&&current?.pause()},
    resume(index){current.resume(index)},
    dispose(){closed=true;current?.dispose()}
  }
}

function mount(container,height,saveHeight,waiting,gpu,fallback){
  const $ = q=>document.querySelector(q)
  let textureFrame=0,loaded=false
  const scene=gpu?.scene??walkScene(()=>{
    textureFrame=requestAnimationFrame(()=>{
      scene.userData.prepare(renderer,scene,camera)
      loaded=true
      draw()
    })
  })
  const updateDoors=doorController(scene),updateAnnexes=operateAnnexes(scene)
  let doorFrame=0
  const renderer=gpu?.renderer??new THREE.WebGLRenderer({antialias:true,powerPreference:"high-performance",preserveDrawingBuffer:true})
  const canvas=renderer.domElement, camera=gpu?.camera??new THREE.PerspectiveCamera(70,1,.025,190)
  if(!gpu){
    camera.layers.enable(1)
    renderer.toneMapping=THREE.ACESFilmicToneMapping
    renderer.toneMappingExposure=1.03
  }
  const gl=!gpu&&renderer.getContext(),debug=gl&&gl.getExtension('WEBGL_debug_renderer_info')
  const software=debug&&/SwiftShader|llvmpipe|Software Renderer/i.test(gl.getParameter(debug.UNMASKED_RENDERER_WEBGL))
  let density=1,movingDensity=software?.52:1.55,settleTimer=0,slowTime=0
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
  const bounds=walkBounds(),[,fixtures]=bounds
  $('.furniture').innerHTML=fixtures.map(r=>R(...r,'#c7c7bd',5)).join('')+
    (level.glazed?Array.from(windows.values(),o=>{
      const [p,w]=opening(applied,o.id)
      return R(...(o.vertical?[o.wall===2?0:1780,p,20,w]:[p,o.wall===0?0:580,w,20]),'#77c3c6')
    }).join(''):'')
  const marker=$('#walker'), title=$('.walk-location h2'), slider=$('.walk-height input')
  const panel=$('.walk-panel'),options=$('.walk-options'),fov=$('.walk-fov input')
  try{fov.value=localStorage.getItem('bor-walk-fov')||fov.defaultValue}catch{}
  const stick=$('.walk-stick'), knob=stick.firstElementChild
  const keys=new Set()
  const clearRoom=roomHover($('.walk-map svg'),null,controller.signal)
  let previous,exterior,building,selectedView, frame=0, lastTime=0, drag, stickId, side=0, ahead=0
  let waterFrame=0,lastRipple=0
  function ripple(now){
    if(document.hidden||$('dialog').open)return
    if(now-lastRipple>=65){
      lastRipple=now
      if(!scene.userData.renderWalk(renderer,camera,true))return
    }
    waterFrame=requestAnimationFrame(ripple)
  }
  on(document,'visibilitychange',()=>{if(!document.hidden&&container.isConnected)draw()})
  function draw(motion=false){
    cancelAnimationFrame(waterFrame)
    clearTimeout(settleTimer)
    if(!gpu){
      resolution(motion)
      if(motion)settleTimer=setTimeout(()=>draw(),220)
    }
    if(gpu?.overview){
      updateDoors(Infinity,Infinity);updateAnnexes(Infinity,Infinity)
      gpu.draw(false,-1,motion)
      return
    }
    const {x,z,yaw,pitch}=person
    cancelAnimationFrame(doorFrame)
    const openingAnnex=updateAnnexes(x,z)
    if(updateDoors(x,z)||openingAnnex)doorFrame=requestAnimationFrame(()=>draw(true))
    const outside=outdoors(x,z)
    const b=annexAt(x,z)
    if(exterior!==outside||b!==building){
      const changeLight=exterior!==outside
      building=b
      $('.fp-open').hidden=!level.furnished||!!b
      if(b)panel.dataset.building=b.id
      else delete panel.dataset.building
      exterior=outside
      panel.classList.toggle('outside',outside)
      $('.walk-map svg').setAttribute('viewBox',b?[b.x-38,b.z-32,b.w+76,b.d+88].join(' '):outside?siteBox:floorBox)
      if(!gpu&&changeLight){
        scene.userData.shadows(!outside)
        renderer.shadowMap.needsUpdate=true
      }
    }
    camera.position.set((x-900)/100,height/100+floorHeight(x,z),(z-300)/100)
    camera.rotation.set(pitch,-yaw,0,'YXZ')
    const here=locationAt(x,z)
    if(gpu)gpu.draw(!outside,here,motion)
    else scene.userData.showRoom(here)
    if(loaded){
      const pond=scene.userData.renderWalk(renderer,camera)
      if(!motion&&outside&&pond&&!software)waterFrame=requestAnimationFrame(ripple)
      waiting.remove()
    }
    const point=[x,z]
    marker.setAttribute('transform',`translate(${point.join(' ')}) rotate(${yaw/rad}) scale(${b?.48:outside?2.45:1})`)
    const selected=b?.rooms.find(r=>r.id===selectedView&&Math.hypot(x-r.view[0],z-r.view[1])<10)
    if(!selected)selectedView=undefined
    const caption=selected?.name??here
    if(previous!==caption && here!==-1){
      previous=caption
      title.textContent=!level.divided&&here===5?openRoom.name:rooms[here]?.[0]??caption
      document.querySelectorAll('[data-visit],[data-space]').forEach(el=>{
        el.classList.toggle('chosen',Number(el.dataset.visit??el.dataset.space)===(selected?.id??(b?annexRoom(b,x,z).id:here)))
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
  const stops=level.furnished?routes(applied).stops:null
  function visit(index,target,restore){
    if(restore?.light){
      const choice=$('.sky-choices [aria-label="'+restore.light+'"]')
      if(choice&&!choice.classList.contains('active'))choice.click()
    }
    if(restore?.overview)index=spots.site
    else if(restore){
      const {x,z}=restore
      // A new partition or piece of furniture can occupy the old camera point.
      if(!bounds.some(list=>list.some(([u,v,w,d])=>Math.max(0,u-x,x-u-w)**2+Math.max(0,v-z,z-v-d)**2<288))){
        Object.assign(person,{x,z,yaw:restore.yaw,pitch:restore.pitch})
        draw()
        return
      }
      index=locationAt(x,z)
    }
    setOpen(false)
    panel.scrollTop=0
    const wasOverview=gpu?.overview
    if(gpu&&(index===spots.site||wasOverview)){
      gpu.setOverview(index===spots.site)
      previous=exterior=undefined
      if(index===spots.site){
        title.textContent='Весь участок'
        $('.fp-open').hidden=!level.furnished
        delete panel.dataset.building
        panel.classList.add('outside')
        $('.walk-map svg').setAttribute('viewBox',siteBox)
        panel.querySelectorAll('.chosen').forEach(el=>el.classList.remove('chosen'))
        fit()
        return
      }
    }
    if(index===spots.forest&&!activeRoom(8))index=spots.living
    if(index<rooms.length&&!activeRoom(index))index=spots.living
    const [a,b,heading,pitch=0]=viewpoints[index]??entrance
    let [x,z]=stops?.[index]??[a,b]
    if(index===spots.garden&&fixtures.some(([u,v,w,d])=>Math.max(0,u-x,x-u-w)**2+Math.max(0,v-z,z-v-d)**2<289)){
      x=694;z=42
    }
    const distance=target&&Math.hypot(target[0]-x,target[1]-z)
    Object.assign(person,{x,z,yaw:target?Math.atan2(target[0]-x,z-target[1]):heading*rad,
      pitch:target?-Math.min(1.05,Math.atan2(height-(target[2]??64),distance)):pitch})
    selectedView=index
    previous=undefined
    if(wasOverview)fit()
    else draw()
    if(index>=spots.buildings&&index<spots.buildings+buildings.length){
      title.textContent='Вид на '+['хозблок','баню'][index-spots.buildings]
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
    const pace=dt*(fast?372:exterior&&!building?210:162)/Math.max(1,Math.hypot(f,s))
    person.yaw+=turn*dt*1.65
    const sin=Math.sin(person.yaw),cos=Math.cos(person.yaw)
    moveBy(person,pace*(f*sin+s*cos),pace*(s*sin-f*cos),bounds)
  }
  function tick(now){
    frame=0
    if($('dialog').open)return stop()
    if(!gpu&&!software){
      // A ratio change recreates the MSAA, depth and AO attachments.
      // Avoid reallocating them every few frames during a continuous walk.
      slowTime=Math.max(0,slowTime+Math.min(now-lastTime,50)-22)
      if(slowTime>180){
        movingDensity=Math.max(.72,Math.min(movingDensity,density)*.83)
        slowTime=0
      }
    }
    update(now)
    draw(true)
    if([...keys].some(k=>!k.startsWith('Shift'))||side||ahead)frame=requestAnimationFrame(tick)
  }
  function start(){
    if(!frame){
      lastTime=performance.now()
      slowTime=0
      frame=requestAnimationFrame(tick)
    }
  }
  function setOpen(open){
    clearRoom()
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
    if(container.isConnected&&e.key==='Escape'&&panel.classList.contains('open')&&!$('dialog').open){
      e.preventDefault()
      e.stopImmediatePropagation()
      setOpen(false)
    }
  },{capture:true,signal:controller.signal})
  on(window,'keydown',e=>{
    if(!container.isConnected||gpu?.busy||gpu?.overview||e.defaultPrevented||e.ctrlKey||e.altKey||e.metaKey||$('dialog').open||e.target.matches('input,textarea,select'))return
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
    if(!container.isConnected||gpu?.busy||gpu?.overview||drag||e.button!==0)return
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
  if(!gpu){
    const controls=document.createElement('div')
    controls.className='walk-graphics'
    container.closest('.walk').classList.add('enhanced')
    $('.walk .bottom').insertBefore(controls,$('.walk [data-act=full]'))
    lightSelector(controls,0,i=>{
      scene.userData.illuminate(i)
      renderer.toneMappingExposure=i===2?1.27:1.03
      renderer.shadowMap.needsUpdate=true
      draw()
    })
  }
  gpu?.connect({container,camera,waiting,on,stop,fit,fallback,panel})
  const observer=new ResizeObserver(fit)
  observer.observe(container)
  Object.assign(person,{x:entrance[0],z:entrance[1],yaw:entrance[2]*rad,pitch:0})
  fit()
  function pause(){
    if(gpu?.busy)return false
    gpu?.pause()
    stop()
    clearTimeout(settleTimer)
    cancelAnimationFrame(waterFrame)
    cancelAnimationFrame(doorFrame)
    cancelAnimationFrame(textureFrame)
    cancelAnimationFrame(lookFrame)
    frame=waterFrame=doorFrame=textureFrame=lookFrame=0
    observer.disconnect()
    return true
  }
  function snapshot(){
    const light=$('.sky-choices .active')?.ariaLabel
    return gpu?.overview?{overview:true,light}:{...person,light}
  }
  return {visit,stop,pause,snapshot,resume(index){
    observer.observe(container)
    if(index!==undefined)visit(index)
    fit()
  },dispose(){
    if(gpu?.busy)gpu.cancelPhoto()
    pause()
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
