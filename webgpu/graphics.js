import {prime} from './prime.js'
import {home} from '../garden/layout.js'
import {lightSelector,presets,initialLight} from '../daylight.js'
import * as T from 'three/webgpu'
import {Camera,SlidersHorizontal,createElement} from 'lucide'
import {OrbitControls} from 'three/addons/controls/OrbitControls.js'
import {FrameBudget} from './pacing.js'
import {pixelRatio} from './lens.js'
import {photoMode} from './photo.js'
import {makeScene,optics} from './scene.js'

// Only the walk loads this module. The project owns navigation, collisions,
// camera position, map and touch controls for both renderers.
export async function createGraphics(closed,onPrime){
  const renderer=new T.WebGPURenderer({antialias:true,powerPreference:'high-performance'})
  const camera=new T.PerspectiveCamera(70,1,.04,230)
  let world,view
  function dispose(){
    view?.dispose()
    world?.dispose()
    renderer.dispose()
  }
  try{
    await renderer.init()
    if(closed()||!renderer.backend.isWebGPUBackend)return dispose()
    renderer.toneMapping=T.ACESFilmicToneMapping
    renderer.shadowMap.enabled=true
    renderer.shadowMap.type=T.PCFShadowMap
    world=await makeScene(renderer)
    if(!closed()){
      onPrime()
      await prime(renderer,world,camera,closed)
    }
    if(closed())return dispose()
  }catch(error){
    dispose()
    throw error
  }
  return {
    renderer,camera,scene:world.scene,dispose,
    connect(options){view=attach(renderer,world,options)},
    get overview(){return view.overview},
    setOverview(value){view.setOverview(value)},
    get busy(){return view.busy},
    cancelPhoto(){view.cancelPhoto()},
    pause(){view.pause()},
    draw(...args){view.draw(...args)}
  }
}

function attach(renderer,world,{container,camera,waiting,on,stop,fit,fallback,panel:map}){
  const root=container.closest('.walk')
  const $=selector=>root.querySelector(selector)
  const canvas=renderer.domElement
  const fx=optics(renderer,world.scene,camera)
  const photo=photoMode(renderer,world,camera,fx)
  const budget=new FrameBudget()
  const orbit=new OrbitControls(camera,canvas)
  orbit.enabled=false
  orbit.enablePan=false
  orbit.minDistance=5
  orbit.maxDistance=74
  orbit.maxPolarAngle=Math.PI*.49
  map.classList.add('has-overview')
  let overview=false
  function setOverview(value){
    overview=orbit.enabled=value
    root.classList.toggle('overhead',value)
    map.classList.toggle('overhead',value)
    if(value){
      camera.position.set(-home[0]-25,37,26-home[1])
      orbit.target.set(-home[0],0,4-home[1])
      orbit.update()
    }
  }
  const icon=shape=>createElement(shape,{width:18,height:18,'stroke-width':1.8})
  const controls=document.createElement('div')
  controls.className='walk-graphics'
  controls.innerHTML=`
    <button class="pill capture" title="Сделать фото" aria-label="Сделать фото"><span>Фото</span></button>
    <button class="pill adjust" title="Изображение" aria-label="Изображение" aria-expanded="false"></button>`
  $('.bottom').insertBefore(controls,$('[data-act=full]'))
  $('.capture').prepend(icon(Camera))
  $('.adjust').append(icon(SlidersHorizontal))
  const panel=document.createElement('section')
  panel.className='walk-image'
  panel.hidden=true
  panel.innerHTML=`
    <div><strong>Изображение</strong><small>WebGPU</small></div>
    <label>Качество<select class="quality"><option value="fast">Быстро</option><option value="balanced" selected>Баланс</option><option value="fine">Детально</option></select></label>
    <label>Экспозиция<input type="range" class="exposure" min="-1.5" max="1.5" step=".05" value="0"></label>
    <label>Ветер<input type="range" class="wind" min="0" max="2" step=".05" value="1"></label>
    <label>Контактные тени и свет<input type="checkbox" class="effects" checked></label>
    <p>WASD — идти, Shift — быстрее. Для осмотра тяните мышью. H скрывает меню.</p>
    <a class="classic-link">Открыть в WebGL 2</a>`
  const preview=document.createElement('div')
  preview.className='walk-preview tabs'
  preview.hidden=true
  preview.innerHTML='<span role="status"></span><button class="active" hidden>Сохранить PNG</button><button>К прогулке</button>'
  root.append(panel,preview)
  root.classList.add('enhanced')
  $('.classic-link').href=(location.hash||'#walk')+'/classic'
  const wind=$('.wind'),quality=$('.quality'),effects=$('.effects'),exposure=$('.exposure')
  const save=preview.querySelector('button'),progress=preview.querySelector('span')
  if(matchMedia('(prefers-reduced-motion: reduce)').matches)wind.value=world.wind.value=0

  canvas.style.visibility='hidden'
  let primed=false
  let idleTimer=0,pending=0,dirty=true,moving=false,inside=false,room=-1,light=initialLight('sunset'),download=false
  function schedule(){
    clearTimeout(idleTimer)
    if(!pending&&!document.hidden)pending=requestAnimationFrame(frame)
  }
  orbit.addEventListener('change',()=>{moving=true;schedule()})
  function invalidate(){
    dirty=true
    schedule()
  }
  function showPanel(open){
    panel.hidden=!open
    $('.adjust').setAttribute('aria-expanded',String(open))
  }
  lightSelector(controls,light,i=>{
    light=i
    world.illuminate(i)
    invalidate()
  })
  on($('.adjust'),'click',()=>showPanel(panel.hidden))
  on(document,'pointerdown',e=>{
    if(!panel.contains(e.target)&&!$('.adjust').contains(e.target))showPanel(false)
  })
  on(panel,'input',()=>{
    world.wind.value=Number(wind.value)
    invalidate()
  })
  on(panel,'pointerup',e=>{if(e.target.type==='range')e.target.blur()})
  function resolution(scale=1,mode=quality.value,active=false){
    const w=container.clientWidth,h=container.clientHeight
    const ratio=pixelRatio(mode,w,h,devicePixelRatio)*scale
    if(renderer.getPixelRatio()!==ratio||canvas.width!==Math.floor(w*ratio)||canvas.height!==Math.floor(h*ratio))
      renderer.setDrawingBufferSize(w,h,ratio)
    world.detail(overview||mode==='fine',active&&mode!=='fine')
  }
  function prepare(){
    world.update(inside,room,camera)
    renderer.toneMappingExposure=2**Number(exposure.value)*presets[light].exposure
  }
  function cancelPhoto(){
    photo.stop()
    orbit.enabled=overview
    download=false
    preview.hidden=true
    root.classList.remove('uncluttered')
    budget.reset()
  }
  function back(){
    cancelPhoto()
    fit()
  }
  on($('.capture'),'click',()=>{
    stop()
    showPanel(false)
    root.classList.add('uncluttered')
    preview.hidden=false
    progress.hidden=false
    progress.textContent='Подготовка…'
    save.hidden=true
    prepare()
    world.refresh(true)
    fx.contact.autoUpdate=true
    resolution(1,'fine')
    orbit.enabled=false
    photo.start(overview?camera.position.distanceTo(orbit.target):inside?(room===10?1.4:2.6):8)
    schedule()
  })
  on(preview.lastElementChild,'click',back)
  on(save,'click',()=>{download=true;schedule()})
  function renderPhoto(){
    const amount=photo.render()
    progress.textContent='Фото · '+Math.round(amount*100)+' %'
    progress.hidden=amount===1
    save.hidden=amount<1
    if(download){
      download=false
      const a=document.createElement('a')
      a.download='Bor-108-'+presets[light].id+'.png'
      a.href=canvas.toDataURL('image/png')
      a.click()
    }
    if(amount<1)schedule()
  }
  function shortcut(e){
    if(!container.isConnected||e.ctrlKey||e.altKey||e.metaKey||document.querySelector('dialog').open)return
    if(e.key==='Escape'){
      if(photo.active)back()
      else if(!panel.hidden)showPanel(false)
      else if(root.classList.contains('uncluttered'))root.classList.remove('uncluttered')
      else return
      e.stopImmediatePropagation()
    }else if(e.code==='KeyH'&&!e.repeat&&!photo.active&&!e.target.matches('input,select')){
      showPanel(false)
      root.classList.toggle('uncluttered')
    }
  }
  window.addEventListener('keydown',shortcut,true)
  function pause(){
    cancelAnimationFrame(pending)
    clearTimeout(idleTimer)
    pending=0
    budget.reset()
    moving=false
  }
  on(document,'visibilitychange',()=>{
    pause()
    if(!document.hidden&&container.isConnected)invalidate()
  })
  function frame(now){
    pending=0
    if(document.hidden||!container.clientWidth||!container.clientHeight)return
    try{
      if(photo.active)return renderPhoto()
      const plan=budget.plan(now,{dirty,moving,animated:world.wind.value>0,adaptive:quality.value!=='fine'})
      if(!plan)return schedule()
      dirty=moving=false
      resolution(plan.scale,quality.value,plan.active)
      prepare()
      if(world.wind.value>0)world.clock.value+=plan.dt
      world.refresh(plan.reflections,plan.soft)
      fx.contact.autoUpdate=plan.contact
      if(effects.checked)fx.render()
      else renderer.render(world.scene,camera)
      if(!primed){
        // Let lighting settle for one animation frame before revealing the
        // canvas, even when reduced motion disables continuous rendering.
        primed=true
        invalidate()
        return
      }
      if(waiting.isConnected){
        canvas.style.visibility=''
        waiting.remove()
      }
      if(!plan.active&&!world.animated)budget.reset()
      else if(budget.rate===15){
        // Sleep between wind frames. Input cancels this delay immediately.
        idleTimer=setTimeout(schedule,Math.max(0,budget.next-performance.now()-18))
      }else schedule()
    }catch(error){fallback(error)}
  }
  return {
    get overview(){return overview},
    setOverview,
    get busy(){return photo.active},
    cancelPhoto,pause,
    draw(indoor,here,motion){
      if(photo.active)return
      if(inside!==indoor||room!==here)dirty=true
      inside=indoor
      room=here
      if(motion){moving=true;schedule()}
      else invalidate()
    },
    dispose(){
      window.removeEventListener('keydown',shortcut,true)
      cancelAnimationFrame(pending)
      clearTimeout(idleTimer)
      root.classList.remove('enhanced','uncluttered','overhead')
      map.classList.remove('has-overview','overhead')
      orbit.dispose()
      controls.remove()
      panel.remove()
      preview.remove()
      photo.dispose()
      fx.release()
    }
  }
}
