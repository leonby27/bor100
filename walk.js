import * as THREE from 'three'
import {rooms, items, walls, fmt} from './geometry.js'
import {wallSvg, R} from './drawing.js'
import {walkScene} from './walkScene.js'
import {entrance, viewpoints, porch, terrace, moveBy, locationAt} from './walkPlan.js'

export function walkPanel(height, icons, icon) {
  const map = R(...porch,'#e1d3c1') + R(...terrace,'#e1d3c1') +
    rooms.map(r=>'<polygon data-space="'+r.i+'" points="'+r.p.join(' ')+'"/>').join('') +
    items.filter(([k])=>k!=='rug').map(([,x,z,w,d])=>R(x,z,w,d,'#c7c7bd',5)).join('') +
    walls.map(wallSvg).join('')
  return `<div class="walk-location"><div class="kicker">Вы здесь</div><h2 aria-live="polite">Крыльцо</h2></div>
    <div class="walk-map"><svg viewBox="-35 -305 1320 1395" aria-label="Положение и направление взгляда на плане">
      ${map}<g id="walker"><path d="M0 0L-100 -157Q0 -214 100 -157Z" fill="#ed5d22" opacity=".29"/>
      <circle r="43" fill="#db5625" stroke="white" stroke-width="9"/><path d="M0 -28L21 19 0 10 -21 19Z" fill="white"/></g>
    </svg></div>
    <label class="walk-height">${icon('eye')} Высота глаз <output>${height} см</output>
      <input type="range" min="140" max="190" value="${height}" aria-label="Высота глаз в сантиметрах">
    </label>
    <button class="row" data-visit="8">${icon('eye')}Вид с террасы</button>
    <div class="break"></div><h3>Перейти в комнату</h3>
    <div class="roomlist">${rooms.map(({i,name,area})=>`<button class="row" data-visit="${i}">${icon(icons[i])}${name}<b>${fmt(area)} м²</b></button>`).join('')}</div>`
}

export function walkControls(btn,full) {
  return `<div class="walk-stick" aria-label="Джойстик для движения"><span></span></div>
    <div class="bottom">
      ${btn('entrance','door-open','<span>Ко входу</span>','Вернуться ко входу','pill entry')}
      <div class="walk-help"><span>↑ ↓</span> идти <span>← →</span> поворот <span>Обзор</span> тяните мышью</div>
      <div class="walk-touch">Ведите пальцем для обзора</div>
      ${btn('full',full?'minimize-2':'maximize-2','',full?'Выйти из просмотра':'На весь экран','pill')}
    </div>`
}

export function walk(container,height,saveHeight) {
  const $ = q=>document.querySelector(q)
  const scene=walkScene()
  const renderer=new THREE.WebGLRenderer({antialias:true,preserveDrawingBuffer:true})
  const canvas=renderer.domElement, camera=new THREE.PerspectiveCamera(70,1,.025,190)
  renderer.setPixelRatio(Math.min(window.devicePixelRatio,1.6))
  renderer.shadowMap.enabled=true
  renderer.shadowMap.type=THREE.PCFSoftShadowMap
  renderer.shadowMap.autoUpdate=false
  renderer.shadowMap.needsUpdate=true
  container.replaceChildren(canvas)
  const controller=new AbortController()
  const on=(target,type,fn)=>target.addEventListener(type,fn,{signal:controller.signal})
  const person={}, rad=Math.PI/180
  const marker=$('#walker'), title=$('.walk-location h2'), slider=$('.walk-height input')
  const stick=$('.walk-stick'), knob=stick.firstElementChild
  const keys=new Set()
  let previous, frame=0, lastTime=0, drag, stickId, side=0, ahead=0
  function draw(){
    const {x,z,yaw,pitch}=person
    camera.position.set((x-625)/100,height/100,(z-400)/100)
    camera.rotation.set(pitch,-yaw,0,'YXZ')
    renderer.render(scene,camera)
    marker.setAttribute('transform',`translate(${x} ${z}) rotate(${yaw/rad})`)
    const here=locationAt(x,z)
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
    camera.aspect=w/h
    camera.fov=THREE.MathUtils.clamp(2*Math.atan(1.05/camera.aspect)/rad,62,86)
    camera.updateProjectionMatrix()
    renderer.setSize(w,h)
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
    stop()
    if(index!==undefined)document.querySelector('.walk-panel').scrollTop=0
    const [x,z,heading]=viewpoints[index]??entrance
    Object.assign(person,{x,z,yaw:heading*rad,pitch:index===undefined?-.09:-.19})
    draw()
  }
  function update(now){
    const dt=Math.max(0,Math.min((now-lastTime)/1000,.1))
    lastTime=Math.max(lastTime,now)
    const down=(...codes)=>Number(codes.some(code=>keys.has(code)))
    const f=down('ArrowUp','KeyW')-down('ArrowDown','KeyS')+ahead
    const s=down('KeyD')-down('KeyA')+side
    const turn=down('ArrowRight')-down('ArrowLeft')
    const pace=dt*135/Math.max(1,Math.hypot(f,s))
    person.yaw+=turn*dt*1.65
    const sin=Math.sin(person.yaw),cos=Math.cos(person.yaw)
    moveBy(person,pace*(f*sin+s*cos),pace*(s*sin-f*cos))
  }
  function tick(now){
    frame=0
    if($('dialog').open)return stop()
    update(now)
    draw()
    if(keys.size||side||ahead)frame=requestAnimationFrame(tick)
  }
  function start(){
    if(!frame){
      lastTime=performance.now()
      frame=requestAnimationFrame(tick)
    }
  }
  on(window,'keydown',e=>{
    if(e.defaultPrevented||e.ctrlKey||e.altKey||e.metaKey||$('dialog').open||e.target.matches('input,textarea,select'))return
    if(!['ArrowUp','ArrowDown','ArrowLeft','ArrowRight','KeyW','KeyS','KeyA','KeyD'].includes(e.code))return
    e.preventDefault()
    keys.add(e.code)
    start()
  })
  on(window,'keyup',e=>{
    if(!keys.has(e.code))return
    update(performance.now())
    keys.delete(e.code)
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
    if(drag||e.button!==0)return
    canvas.setPointerCapture(e.pointerId)
    drag={id:e.pointerId,x:e.clientX,y:e.clientY}
  })
  on(canvas,'pointermove',e=>{
    if(e.pointerId!==drag?.id)return
    const sensitivity=2.6/Math.max(350,canvas.clientWidth)
    person.yaw+=(e.clientX-drag.x)*sensitivity
    person.pitch=THREE.MathUtils.clamp(person.pitch-(e.clientY-drag.y)*sensitivity,-1.36,1.36)
    drag.x=e.clientX
    drag.y=e.clientY
    draw()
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
  const observer=new ResizeObserver(fit)
  observer.observe(container)
  visit()
  fit()
  return {visit,stop,dispose(){
    stop()
    observer.disconnect()
    controller.abort()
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
