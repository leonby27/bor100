import * as T from 'three'
import {outdoors} from './walkPlan.js'
import {landing,vrMotion} from './vrMotion.js'

export function vrControls(){
  return `<div class="vr-tools">
    <button class="pill vr-enter" disabled aria-label="Войти в VR"><i data-lucide="rectangle-goggles"></i><span><span>Войти в </span>VR</span></button>
    <button class="pill vr-info" aria-label="Как запустить VR" aria-expanded="false" aria-controls="vr-guide"><i data-lucide="info"></i></button>
    <div class="vr-guide" id="vr-guide" hidden>
      <button aria-label="Закрыть подсказку"><i data-lucide="x"></i></button>
      <strong>Meta Quest 3</strong><p role="status"></p>
      <dl><dt>Левый стик</dt><dd>Идти</dd><dt>Правый стик</dt><dd>Поворот на 30°</dd>
      <dt>Правый курок</dt><dd>Удерживайте и наведите на пол. Отпустите на зелёном круге, чтобы переместиться.</dd>
      <dt>Кнопка B</dt><dd>Выйти из VR</dd></dl>
    </div></div>`
}

export async function vrSupported(){
  if(!window.isSecureContext||!navigator.xr)return false
  try{return await navigator.xr.isSessionSupported('immersive-vr')}
  catch{return false}
}

function teleport(scene,person,bounds,rig){
  const origin=new T.Vector3(),dir=new T.Vector3(),rotation=new T.Quaternion()
  const material=new T.MeshBasicMaterial({toneMapped:false,side:T.DoubleSide})
  const ring=new T.Mesh(new T.RingGeometry(.115,.145,40),material)
  ring.rotation.x=-Math.PI/2
  const ray=new T.Mesh(new T.CylinderGeometry(.004,.004,1,6).rotateX(-Math.PI/2),material)
  scene.add(ring,ray)
  let aiming=false
  return {
    update(pose,pressed){
      ring.visible=ray.visible=false
      if(!pose){aiming=false;return}
      if(!pressed&&!aiming)return
      origin.copy(pose.transform.position).applyMatrix4(rig.matrixWorld)
      rotation.copy(pose.transform.orientation).premultiply(rig.quaternion)
      dir.set(0,0,-1).applyQuaternion(rotation)
      const spot=landing(person,origin,dir,bounds)
      if(!pressed){
        aiming=false
        if(spot?.valid){
          rig.position.x+=(spot.x-person.x)/100
          rig.position.z+=(spot.z-person.z)/100
          rig.position.y=spot.y
          person.x=spot.x;person.z=spot.z
          rig.updateMatrixWorld(true)
        }
        return
      }
      aiming=true
      material.color.setHex(spot?.valid?0x31f8a3:0xff5b34)
      if(spot){
        ring.visible=true
        ring.position.set((spot.x-900)/100,spot.y+.035,(spot.z-300)/100)
      }
      const distance=spot?origin.distanceTo(ring.position):1.6
      ray.visible=true
      ray.scale.z=distance
      ray.quaternion.copy(rotation)
      ray.position.copy(origin).addScaledVector(dir,distance/2)
    },
    dispose(){
      scene.remove(ring,ray)
      ring.geometry.dispose();ray.geometry.dispose();material.dispose()
    }
  }
}

function tour({scene,renderer,person,bounds,updateDoors,updateAnnexes},session){
  const rig=new T.Group(),camera=new T.PerspectiveCamera(70,1,.04,150)
  rig.add(camera)
  const move=vrMotion(person,bounds,rig)
  const pointer=teleport(scene,person,bounds,rig)
  let previous,armed=false,inside=!outdoors(person.x,person.z)
  return {
    frame(time,frame){
      if(!frame)return
      const space=renderer.xr.getReferenceSpace(),head=frame.getViewerPose(space)
      const dt=previous===undefined?0:(time-previous)*.001
      previous=time
      if(!head||session.visibilityState!=='visible'){
        armed=false
        pointer.update(null,false)
        return
      }
      let left,right
      for(const source of session.inputSources){
        if(!source.gamepad||source.hand)continue
        if(source.handedness==='left')left=source.gamepad
        if(source.handedness==='right')right=source
      }
      const pad=right?.gamepad
      if(pad?.buttons[5]?.pressed){session.end().catch(()=>{});return}
      move(head.transform,dt,left?.axes,pad?.axes[2]||0)
      // Ignore the trigger that clicked the browser's entry button.
      if(!pad?.buttons[0]?.pressed)armed=true
      pointer.update(armed&&right&&frame.getPose(right.targetRaySpace,space),!!pad?.buttons[0]?.pressed)
      const {x,z}=person
      updateDoors(x,z)
      updateAnnexes(x,z)
      const next=!outdoors(x,z)
      if(inside!==next){
        inside=next
        scene.userData.shadows(inside)
        renderer.shadowMap.needsUpdate=true
      }
      renderer.render(scene,camera)
    },
    dispose:pointer.dispose
  }
}

export function connectVR(context){
  const {immersive,renderer,suspend,resume,signal}=context
  const box=document.querySelector('.vr-tools')
  const enter=box.querySelector('.vr-enter'),info=box.querySelector('.vr-info'),guide=box.querySelector('.vr-guide')
  const toggle=immersive?info:enter
  const hint=immersive?'Выберите точку старта в прогулке и нажмите «Войти в VR».':
    (location.hostname==='localhost'||location.hostname==='127.0.0.1'||location.protocol==='file:'?
      'Подключите очки по USB и запустите Bor-108-VR.command на Mac. В браузере очков откройте http://localhost:18433/vr и нажмите «Войти в VR».':
      'Откройте эту страницу в браузере Quest 3 по HTTPS. В разделе «Прогулка» нажмите «Войти в VR».')
  function show(open,message=hint){
    guide.hidden=!open
    toggle.setAttribute('aria-expanded',String(open))
    guide.querySelector('p').textContent=message
  }
  info.onclick=()=>show(guide.hidden)
  guide.querySelector('button').onclick=()=>{show(false);toggle.focus()}
  document.addEventListener('pointerdown',e=>{if(!guide.hidden&&!box.contains(e.target))show(false)},{signal})
  window.addEventListener('keydown',e=>{
    if(e.key==='Escape'&&!guide.hidden&&box.isConnected){e.stopImmediatePropagation();show(false);toggle.focus()}
  },{capture:true,signal})
  if(!immersive){
    enter.disabled=false
    enter.setAttribute('aria-label','Как открыть прогулку в VR')
    enter.setAttribute('aria-controls',guide.id)
    enter.setAttribute('aria-expanded','false')
    enter.querySelector('span').innerHTML='VR<span> на Quest 3</span>'
    enter.onclick=info.onclick
    info.hidden=true
    return {dispose(){}}
  }

  let active=false,disposed=false,session,run
  const xr=renderer.xr
  xr.setReferenceSpaceType('local-floor')
  xr.setFramebufferScaleFactor(.8)
  xr.setFoveation(.65)
  function finish(){
    if(!active)return
    active=false
    renderer.setAnimationLoop(null)
    xr.enabled=false
    run?.dispose()
    run=session=null
    if(!disposed){
      enter.disabled=false
      resume()
    }
  }
  xr.addEventListener('sessionend',finish)
  enter.onclick=async()=>{
    if(active||disposed)return
    show(false)
    suspend()
    active=true
    enter.disabled=true
    try{
      session=await navigator.xr.requestSession('immersive-vr',{requiredFeatures:['local-floor']})
      if(disposed){await session.end();return}
      xr.enabled=true
      run=tour(context,session)
      renderer.setAnimationLoop(run.frame)
      await xr.setSession(session)
    }catch(error){
      await session?.end().catch(()=>{})
      finish()
      if(!disposed)show(true,error.name==='NotAllowedError'?'Вход отменён. Разрешите браузеру запуск VR и попробуйте ещё раз.':
        'Не удалось открыть VR. Проверьте разрешение на виртуальную реальность и настройку уровня пола в Quest.')
      console.warn('WebXR',error)
    }
  }
  return {
    ready(){enter.disabled=false},
    get active(){return active},
    dispose(){
      disposed=true
      xr.removeEventListener('sessionend',finish)
      session?.end().catch(()=>{})
      finish()
    }
  }
}
