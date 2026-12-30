import {level} from './house108/readiness.js'
import {addAnnexes} from './garden/annex.js'
import {doors} from './house108/doors.js'
import {presets} from './daylight.js'
import * as T from 'three'
import {garden} from './garden/scene.js'
import {landscape} from './garden/landscape.js'
import {home,lamps} from './garden/layout.js'
import {interior} from './house108/interior.js'
import {prepareInterior} from './house108/materials.js'
import {roomReflections} from './house108/roomFinishes.js'
import {flame} from './house108/flame.js'
import {walkOptics} from './walkOptics.js'

export function furnish(load,layered=false){
  const house=interior(layered)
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

export function walkScene(ready,gpu=false){
  const scene=new T.Scene()
  const plot=garden(true,true)
  plot.rotation.y=0
  plot.position.set(-home[0],-.29,-home[1])
  const environment=landscape(scene,plot,ready,true)
  const house=furnish(environment.load)
  scene.add(house)
  if(level.furnished)scene.add(flame())
  scene.add(doors())
  addAnnexes(plot,environment.load)
  const mirrors=level.furnished?roomReflections(scene):null
  const optics=walkOptics()
  scene.userData.cleanup=()=>{optics.dispose();mirrors?.dispose();environment.dispose()}
  scene.userData.shadows=environment.shadows
  if(gpu)return scene
  scene.userData.prepare=optics.prepare
  const glow=groundLights(plot)
  let indoors=true,light=0
  const sun=scene.children.find(o=>o.isDirectionalLight)
  const hemi=scene.children.find(o=>o.isHemisphereLight)
  const led=house.children.find(o=>o.material.name==='led')?.material
  const pathLights=plot.children.filter(o=>o.material?.name==='light')
  function illuminate(index){
    light=index
    const p=presets[index]
    environment.shadows(indoors)
    sun.position.fromArray(p.sun).normalize().multiplyScalar(indoors?32:67).add(sun.target.position)
    sun.color.setHex(p.tone)
    sun.intensity=p.power
    hemi.color.setHex(0xc9dcff)
    hemi.intensity=p.ambient
    glow.opacity=p.lamp**2*.46
    scene.backgroundIntensity=[1.5,.84,.15][index]
    scene.environmentIntensity=p.env
    scene.fog.color.setHex(p.haze)
    house.userData.bounceTint.value.fromArray(index===2?[.48,.37,.29]:p.bounce)
    if(led)led.emissiveIntensity=p.lamp*2.3+.21
    for(const o of pathLights)o.material.emissiveIntensity=p.lamp*6
  }
  scene.userData.illuminate=illuminate
  scene.userData.showRoom=mirrors?.show??(()=>{})
  scene.userData.shadows=value=>{indoors=value;illuminate(light)}
  scene.userData.renderWalk=(renderer,camera,still)=>indoors
    ?optics.render(renderer,camera,environment.renderWalk,still)
    :environment.renderWalk(renderer,camera,still)
  return scene
}
