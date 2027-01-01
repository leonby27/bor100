import {stereoVisibility} from './house108/visibility.js'
import {level} from './house108/readiness.js'
import {addAnnexes} from './garden/annex.js'
import {doors} from './house108/doors.js'
import {presets,initialLight} from './daylight.js'
import * as T from 'three'
import {garden} from './garden/scene.js'
import {landscape} from './garden/landscape.js'
import {home,lamps} from './garden/layout.js'
import {interior} from './house108/interior.js'
import {prepareInterior} from './house108/materials.js'
import {roomReflections} from './house108/roomFinishes.js'
import {flame} from './house108/flame.js'
import {walkOptics} from './walkOptics.js'

// Local pools under the entry canopy, including the edge of the step.
// WebGPU batches these with the interior fixtures. WebGL uses the same positions.
export const entryLights=[[-2.15,2.1,3.8,4.2,3.75],[-.44,2.09,3.77,3.4,3.5]]

export function furnish(load,layered=false,compact=false){
  const house=interior(layered,false,null,compact)
  prepareInterior(house,load)
  return house
}

// A single instanced glow for WebGL keeps all the bollards lit without
// adding sixteen point lights to every material on mobile.
function groundLights(plot){
  const sprite=document.createElement('canvas')
  sprite.width=sprite.height=64
  const ctx=sprite.getContext('2d')
  const falloff=ctx.createRadialGradient(32,32,1,32,32,32)
  falloff.addColorStop(0,'#ffb963')
  falloff.addColorStop(.55,'#ffb9634d')
  falloff.addColorStop(1,'#ffb96300')
  ctx.fillStyle=falloff
  ctx.fillRect(0,0,64,64)
  const material=new T.MeshBasicMaterial({map:new T.CanvasTexture(sprite),transparent:true,
    blending:T.AdditiveBlending,depthWrite:false})
  const pools=new T.InstancedMesh(new T.PlaneGeometry(2.6,2.6),material,lamps.length)
  for(const [i,[x,z]] of lamps.entries())pools.setMatrixAt(i,new T.Matrix4().makeRotationX(-Math.PI/2).setPosition(x,.033,z))
  plot.add(pools)
  return material
}

export function walkScene(ready,gpu=false,immersive=false,wide=null){
  const scene=new T.Scene()
  const plot=garden(true,true,immersive)
  plot.rotation.y=0
  plot.position.set(-home[0],-.29,-home[1])
  const environment=landscape(scene,plot,ready,true,immersive)
  const custom=wide?.model(environment.load)
  if(custom)scene.userData.series=custom
  const house=custom?.group??furnish(environment.load,false,immersive)
  scene.add(house)
  const hearth=!wide&&level.furnished?flame():null
  if(hearth)scene.add(hearth)
  if(!wide)scene.add(doors())
  const switchAnnexes=addAnnexes(plot,environment.load)
  function applyTime(p){
    if(hearth)hearth.visible=p.id!=='night'
    switchAnnexes(p.lamp>0)
  }
  if(immersive){
    if(!wide)stereoVisibility(scene,house)
    plot.traverse(o=>{
      if(o.isPointLight)o.visible=false
    })
  }
  const mirrors=level.furnished&&!immersive?(wide?wide.mirrors(scene):roomReflections(scene)):null
  const optics=immersive?null:walkOptics()
  scene.userData.cleanup=()=>{optics?.dispose();mirrors?.dispose();environment.dispose()}
  scene.userData.shadows=environment.shadows
  if(gpu){scene.userData.applyTime=applyTime;return scene}
  scene.userData.prepare=optics?.prepare??((renderer,scene,camera)=>renderer.compile(scene,camera))
  const glow=groundLights(plot)
  const porch=level.finished?(wide?.porchLights??entryLights).map(([x,y,z,power,range])=>{
    const light=new T.PointLight(0xffbf79,power,range)
    light.position.set(x,y,z)
    scene.add(light)
    return {light,power}
  }):[]
  let indoors=true,light=initialLight(wide?'sunset':'day')
  const sun=scene.children.find(o=>o.isDirectionalLight)
  const hemi=scene.children.find(o=>o.isHemisphereLight)
  const lampshades=new Set(house.children.map(o=>o.material).filter(m=>m&&['led','parchment','ember'].includes(m.name)))
  const pathLights=plot.children.filter(o=>o.material?.name==='light')
  function illuminate(index){
    light=index
    const p=presets[index]
    environment.shadows(indoors)
    sun.position.fromArray(p.sun).normalize().multiplyScalar(indoors?32:67).add(sun.target.position)
    sun.color.setHex(p.tone)
    sun.intensity=p.power
    hemi.color.setHex(0xc9dcff)
    hemi.groundColor.setHex(p.ground??0xffeee0)
    hemi.intensity=p.ambient
    glow.opacity=p.lamp**2*.46
    for(const {light,power} of porch)light.intensity=p.lamp*power
    scene.backgroundIntensity=p.background
    scene.environmentIntensity=p.env
    scene.fog.color.setHex(p.haze)
    const tint=p.classic??p.bounce
    if(custom)custom.light(p)
    else{
      house.userData.bounceTint.value.fromArray(tint)
      house.userData.outsideTint.value.fromArray(p.outside??tint)
    }
    applyTime(p)
    for(const m of lampshades)m.emissiveIntensity=p.lamp===0?0:m.name==='led'?p.lamp*2.3+.21:1
    for(const o of pathLights)o.material.emissiveIntensity=p.lamp*6
  }
  scene.userData.illuminate=illuminate
  scene.userData.showRoom=mirrors?.show??(()=>{})
  scene.userData.shadows=value=>{indoors=value;illuminate(light)}
  scene.userData.renderWalk=(renderer,camera,still)=>indoors&&optics
    ?optics.render(renderer,camera,environment.renderWalk,still)
    :environment.renderWalk(renderer,camera,still)
  return scene
}
