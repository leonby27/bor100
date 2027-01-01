import {level} from '../house108/readiness.js'
import {stage,left,right} from '../house108/stage.js'
import {exteriorVisibility} from './outside.js'
import {partitionRooms,roomVisibility} from '../house108/visibility.js'
import {createReflections} from './reflections.js'
import {groupFixtures} from './fixtures.js'
import {presets,initialLight} from '../daylight.js'
import {partitionGarden} from '../garden/vegetation.js'
import {contactLight} from './contact.js'
import * as T from 'three/webgpu'
import {positionGeometry,attribute, uniform, float, vec2, vec3, vec4, color, positionLocal, positionWorld, cameraPosition,
  normalWorld, materialColor, diffuseColor, screenUV, mix, texture, equirectUV,
  sin, cos, smoothstep, pass, uv} from 'three/tsl'
import {bloom} from 'three/addons/tsl/display/BloomNode.js'
import {walkScene,entryLights} from '../walkScene.js'
import {lamps as ceiling} from '../house108/layout.js'
import {lamps} from '../garden/layout.js'

const V=(...a)=>new T.Vector3(...a)
const eye=cameraPosition.sub(positionWorld).normalize()
const edge=eye.dot(normalWorld).abs().saturate().oneMinus()
function makeSky(scene,sunDir,skyTint,glow){
  const photo=scene.background
  scene.background=null
  const d=eye.negate(),elevation=d.y.max(0), facing=d.dot(sunDir).max(0)
  const base=texture(photo,equirectUV(d)).rgb.mul(skyTint)
  const haze=elevation.mul(-6).exp().mul(.48)
  const radiance=facing.pow(19).mul(.48).add(facing.pow(420).mul(1.7)).add(smoothstep(.99989,.99997,facing).mul(22))
  const sky=new T.MeshBasicNodeMaterial({side:T.BackSide,depthWrite:false,fog:false})
  sky.colorNode=base.mul(1.48).add(skyTint.mul(haze)).add(glow.mul(radiance))
  const dome=new T.Mesh(new T.SphereGeometry(135,48,32),sky)
  dome.renderOrder=-5
  scene.add(dome)
}

function water(o,clock,wind,sunDir,glow,skyTint,reflectionMap,pebbles){
  const mirror=reflectionMap({resolutionScale:.6,generateMipmaps:true})
  mirror.levelNode=float(.72)
  o.add(mirror.target)
  const p=positionWorld.xz,t=clock.mul(.82)
  const a=sin(p.x.mul(12).add(p.y.mul(8)).add(t).add(sin(p.y.mul(7).sub(t))))
  const b=cos(p.y.mul(27).sub(p.x.mul(19)).add(t.mul(1.7)).add(a.mul(1.4)))
  const c=sin(p.x.mul(55).add(p.y.mul(31)).sub(t.mul(2.1)).add(b.mul(1.5)))
  // A travelling capillary wave with a finite lifetime. Avoid a hard seam
  // when the wavefront wraps back to its source.
  const q=uv().sub(.5).mul(vec2(12.24,-10.62))
  function ripple(x,z,phase){
    const v=q.sub(vec2(x,z)),r=v.length().max(.001)
    const age=clock.mul(.196).add(phase).fract()
    const delta=r.sub(age.mul(2.35))
    const amp=delta.mul(delta).mul(-19).exp().mul(age.mul(3.14159).sin()).mul(sin(delta.mul(49)))
    return v.div(r).mul(amp)
  }
  const rings=ripple(-2.44,-.42,.22).add(ripple(-1.04,2.38,.8)).add(ripple(2.7,.32,.5))
  const slope=vec2(a.add(b.mul(.42)),b.add(c.mul(.55))).mul(wind.mul(.65).add(.35)).add(rings.mul(1.34))
  mirror.uvNode=screenUV.flipX().add(slope.mul(vec2(.003,.011))).clamp(.001,.999)
  const n=vec3(slope.x.mul(.051),1,slope.y.mul(.064)).normalize()
  const fresnel=eye.dot(n).saturate().oneMinus().pow(3.8).mul(.88).add(.095)
  const glint=eye.add(sunDir).normalize().dot(n).max(0).pow(680).mul(8)
  // Refract the view ray into the pond, approximate the intersection
  // with the sloping bank twice, then attenuate each colour channel.
  function depthAt(v){
    const radius=v.div(vec2(6.12,5.31)).length()
    return smoothstep(.49,1.04,radius).oneMinus().mul(1.38).add(.05)
  }
  const ray=eye.negate().refract(n,float(1/1.333))
  const dx=ray.xz.div(ray.y.negate().max(.24))
  const depth=mix(depthAt(q.add(dx.mul(depthAt(q)))),depthAt(q),.42)
  const hit=q.add(dx.mul(depth))
  const dist=depth.div(ray.y.negate().max(.24))
  const transmission=dist.mul(vec3(-3.9,-2.16,-2.48)).exp()
  const caustic=sin(hit.x.mul(15).add(a).add(t)).add(cos(hit.y.mul(18).add(b).sub(t))).abs().mul(-5).exp()
  const bottom=texture(pebbles,hit.mul(.64)).rgb.mul(caustic.mul(.6).add(1.14))
  const bed=mix(color(0x113d39),bottom,transmission).mul(skyTint)
  const mat=new T.MeshBasicNodeMaterial()
  mat.colorNode=mix(bed,mirror.rgb,fresnel).add(glow.mul(glint))
  o.material=mat
}

function breeze(name,clock,wind){
  const p=positionLocal
  const gust=sin(p.x.mul(.97).add(p.z.mul(.46)).add(clock.mul(1.37)))
    .add(sin(p.z.mul(2.76).sub(clock.mul(2.05))).mul(.36))
    .add(sin(p.x.mul(9).sub(p.z.mul(5)).add(clock.mul(3.8))).mul(.18))
  const strength=name==='Grass'?positionGeometry.y.mul(.24):name==='Flowers'?p.y.max(0).mul(.085):float(.048)
  const shift=gust.mul(strength).mul(wind)
  return p.add(vec3(shift,shift.mul(-.085),shift.mul(.41)))
}

export async function makeScene(renderer){
  // Reuse the original geometry, decoded light bake and texture assignments.
  // Replace all WebGL-only passes before the first frame.
  let loaded
  const ready=new Promise(r=>loaded=r)
  const scene=walkScene(loaded,true)
  const plot=scene.children.find(o=>o.userData.clusters)
  const house=scene.children.find(o=>o.isGroup&&o!==plot)
  const sun=scene.children.find(o=>o.isDirectionalLight)
  const hemi=scene.children.find(o=>o.isHemisphereLight)
  const clock=uniform(0),wind=uniform(1),bounceTint=uniform(V(1,1,1)),sunDir=uniform(V(0,1,0))
  const skyTint=uniform(new T.Color()),glow=uniform(new T.Color()),lamp=uniform(1)
  const {shadows,cleanup,applyTime}=scene.userData
  const reflections=createReflections()
  const reflectionMap=reflections.create
  const blades=plot.children.filter(o=>o.name==='Grass')
  for(const o of blades)o.computeBoundingSphere()
  const mirrors=[]
  const indoorMirrors=[]
  scene.traverse(o=>{if(o.isReflector)mirrors.push(o)})
  for(const o of mirrors){
    const parent=o.parent
    o.removeFromParent()
    o.dispose()
    if(o.name==='Pond'){
      const pool=new T.Mesh(o.geometry)
      pool.name='Pond'
      pool.position.copy(o.position);pool.rotation.copy(o.rotation);pool.scale.copy(o.scale)
      parent.add(pool)
      water(pool,clock,wind,sunDir,glow,skyTint,reflectionMap,plot.userData.bed)
    }else if(parent===plot){
      const pane=plot.getObjectByName(o.name.replace('Reflection','_tint'))
      if(pane)pane.visible=true
    }else if(o.userData.amount){
      const tv=o.userData.amount<.2
      const reflection=reflectionMap({resolutionScale:tv?.28:.65,generateMipmaps:tv},tv)
      if(tv)reflection.levelNode=float(1.15)
      const material=new T.MeshBasicNodeMaterial()
      material.colorNode=reflection.rgb.mul(o.userData.amount).add(tv?vec3(.004,.006,.008):vec3(0))
      const glass=new T.Mesh(o.geometry,material)
      glass.rotation.copy(o.rotation);glass.position.copy(o.position)
      glass.add(reflection.target)
      scene.add(glass)
      indoorMirrors.push([glass,o.userData.room])
    }else o.geometry.dispose()
  }
  scene.userData={}
  await ready
  makeSky(scene,sunDir,skyTint,glow)
  // Build equivalent node expressions once per scene. Material textures,
  // colours and the two cameras still have their own bindings.
  const switchedOn=lamp.sign()
  const outsideTint=uniform(V(1,1,1))
  const exterior=positionLocal.z.abs().greaterThan(299).or(positionLocal.x.lessThan(left-899)).or(positionLocal.x.greaterThan(right-901)).or(positionLocal.y.greaterThan(270))
  const bounce=attribute('bounce','vec3').mul(exterior.select(outsideTint,bounceTint))
  const indirect=diffuseColor.rgb.mul(bounce)
  const fabric=indirect.add(edge.pow(3).mul(.25).mul(materialColor.rgb.sqrt()).mul(bounceTint))
  const leaf=indirect.add(materialColor.rgb.mul(.16).mul(bounceTint))
  const stone=mix(vec3(materialColor.rgb.dot(vec3(.26,.58,.16))),materialColor.rgb,.3)
  const occlusion=float(.105)
  for(const o of house.children){
    const m=o.material=renderer.library.fromMaterial(o.material)
    delete m.customProgramCacheKey
    delete m.onBeforeCompile
    const k=m.name
    if(k==='frost'||k==='privacy')continue
    if(k==='glass'){
      m.opacityNode=edge.pow(3).mul(.42).add(.065)
      m.metalness=.35
      continue
    }
    const g=o.geometry, a=g.attributes.bounce
    // WGSL has no 3-component unorm8 vertex format.
    const light=new Float32Array(a.count*3)
    for(let i=0;i<light.length;i++)light[i]=(a.array[i]/153)**2
    g.setAttribute('bounce',new T.BufferAttribute(light,3))
    m.aoNode=occlusion
    let extra=indirect
    if(k==='ember')extra=extra.add(vec3(5,.42,.015).mul(switchedOn))
    if(k==='led')extra=extra.add(vec3(1,.69,.36).mul(lamp.mul(7).add(switchedOn.mul(.65))))
    if(k==='parchment')extra=extra.add(vec3(1,.61,.26).mul(stage==='108'?lamp.mul(1.02).add(switchedOn.mul(.34)):lamp.mul(.48).add(switchedOn.mul(.17))))
    if(k==='forestArt')extra=extra.add(diffuseColor.rgb.mul(positionLocal.y.lessThan(126).select(.6,.015).mul(switchedOn)))
    if(['plaid','grove','ochreThrow','sage','rug','linen','clay','upholstery','loom','weave','pineFabric','honey'].includes(k))
      extra=fabric
    if(k==='stone'||k==='tile')m.colorNode=stone
    if(k==='exterior')m.color.multiply(new T.Color(.77,.84,.91))
    if(['linen','rug','sage','clay','upholstery'].includes(k))m.normalScale.multiplyScalar(.72)
    if(k==='paint'){
      m.colorNode=materialColor.rgb.mul(.59).add(.39)
      m.normalScale.setScalar(.11)
    }
    if(k==='floor'){
      const ref=reflectionMap({resolutionScale:.38,generateMipmaps:true},true)
      ref.target.rotation.x=-Math.PI/2
      scene.add(ref.target)
      ref.levelNode=float(2.65)
      extra=extra.add(ref.rgb.mul(edge.pow(3).mul(.16).add(.021)))
      m.roughness=.38
    }
    if(k==='foliage'||k==='olive') extra=leaf
    m.emissiveNode=extra
  }
  partitionRooms(house)
  // Compile every room before activating view-dependent occlusion.
  const gusts=new Map(['Grass','Foliage','Flowers'].map(name=>[name,breeze(name,clock,wind)]))
  const lampGlow=vec3(1,.55,.18).mul(lamp.mul(9))
  for(const o of plot.children){
    if(!o.isMesh||o.material.isNodeMaterial)continue
    const m=o.material=renderer.library.fromMaterial(o.material)
    delete m.onBeforeCompile
    if(gusts.has(o.name))m.positionNode=gusts.get(o.name)
    if(o.name==='Foliage'&&m.map){
      // A filtered cutoff avoids the stipple of alpha-to-coverage on distant cards.
      m.alphaTest=.29
      m.map.anisotropy=4
    }
    if(o.name==='Foliage'||o.name==='Grass'){
      m.color=m.color.clone().multiply(o.name==='Grass'?new T.Color(.94,1.03,.96):new T.Color(.93,1,.91))
      const back=eye.negate().dot(sunDir).max(0).pow(3)
      m.emissiveNode=diffuseColor.rgb.mul(skyTint.mul(o.name==='Grass'?.39:.27).add(glow.mul(back).mul(.39)))
    }
    if(o.name==='Water_stone'){
      const wet=smoothstep(.062,.166,positionLocal.y.add(sin(positionLocal.x.mul(31)).mul(.009))).oneMinus()
      m.roughnessNode=wet.mul(-.61).add(.9)
      m.colorNode=materialColor.rgb.mul(wet.mul(-.51).add(1.24))
    }
    if(o.name==='Grass'){
      // Fade the blades into the photographic ground at distance.
      const distance=positionWorld.sub(cameraPosition).length()
      const height=smoothstep(o.userData.range*.58,o.userData.range,distance).oneMinus()
      m.positionNode=m.positionNode.mul(vec3(1,height,1))
    }
    if(m.name==='grass'){
      const p=positionWorld
      const variation=sin(p.x.mul(.8)).mul(cos(p.z.mul(1.1))).add(sin(p.z.mul(3.6)).mul(.38))
      m.colorNode=materialColor.rgb.mul(variation.mul(.18).add(1.07))
    }
    if(m.name==='light')m.emissiveNode=lampGlow
  }
  const detail=partitionGarden(plot)
  const outside=exteriorVisibility(plot,sun)
  const setViewer=roomVisibility(scene,house,undefined,outside)
  const fixtures=[]
  function bulb(x,y,z,power,range){
    const light=new T.PointLight(0xffbf79,power,range,2)
    light.position.set(x,y,z)
    scene.add(light)
    fixtures.push([light,power])
  }
  // The downlights follow the actual 01V ceiling plan. Use one pool per zone.
  if(level.finished)for(const [x,z] of ceiling){
    bulb(x/100-9,2.49,z/100-3,5.6,3.05)
  }
  if(level.furnished)bulb(-.76,.46,-2.14,.86,1.32)
  if(level.finished)for(const light of entryLights)bulb(...light)
  // Local fill at the diffusers. Short ranges keep the light on the
  // adjacent plaster, bedside textiles and worktop. Reuse the fixture loop.
  if(level.furnished&&stage==='108'){
    for(const z of [.57,2.93])bulb(8.46,1.27,z-3,.93,1.24)
    bulb(-1.16,1.91,-1.46,2.1,2.16)
    bulb(1.82,1.65,-1.7,1.45,1.62)
    bulb(2.33,1.34,2.19,.47,1.02)
    bulb(5.72,1.30,1.77,.35,.92)
  }
  // Soft pools of light under the path fixtures, batched into one mesh.
  const pools=new T.InstancedMesh(new T.PlaneGeometry(2.6,2.6),new T.MeshBasicNodeMaterial({
    transparent:true,blending:T.AdditiveBlending,depthWrite:false
  }),lamps.length)
  pools.material.colorNode=vec3(.86,.43,.105).mul(lamp.pow(2))
  pools.material.opacityNode=smoothstep(.015,.5,uv().sub(.5).length()).oneMinus().pow(2).mul(.53)
  for(const [i,[x,z]] of lamps.entries())pools.setMatrixAt(i,new T.Matrix4().makeRotationX(-Math.PI/2).setPosition(x,.033,z))
  plot.add(pools)

  const updateFixtures=groupFixtures(scene,renderer)
  sun.shadow.autoUpdate=false
  sun.shadow.mapSize.set(4096,4096)
  sun.shadow.radius=2
  sun.shadow.normalBias=.016
  sun.shadow.bias=-.00017
  let preset=initialLight('sunset'),inside=true
  function illuminate(index=preset,indoor=inside){
    preset=index;inside=indoor
    const p=presets[index]
    shadows(inside)
    sunDir.value.fromArray(p.sun).normalize()
    sun.position.copy(sun.target.position).addScaledVector(sunDir.value,inside?32:67)
    sun.color.setHex(p.tone)
    sun.intensity=p.power
    sun.shadow.needsUpdate=true
    skyTint.value.setHex(p.sky)
    glow.value.copy(sun.color).multiplyScalar(p.power*.42)
    hemi.color.setHex(0xc9dcff)
    hemi.groundColor.setHex(p.ground??0xffdfbf)
    hemi.intensity=p.ambient
    scene.environmentIntensity=p.env
    scene.fog.color.setHex(p.haze)
    scene.fog.density=p.fog??.0053
    bounceTint.value.fromArray(p.bounce)
    outsideTint.value.fromArray(p.outside??p.bounce)
    lamp.value=p.lamp
    applyTime(p)
    for(const [light,power] of fixtures)light.intensity=p.lamp*power
    updateFixtures()
  }
  illuminate()
  const viewer=V()
  function dispose(){
    cleanup()
    reflections.dispose()
    scene.traverse(o=>{
      o.geometry?.dispose()
      o.material?.dispose()
      if(o.isInstancedMesh)o.dispose()
      o.shadow?.dispose()
    })
  }
  return {scene,clock,wind,illuminate,detail,dispose,reflections,
    get animated(){return wind.value>0&&outside.animated},
    refresh(value,soft=true){
      outside.begin(value&&soft)
      reflections.refresh(value,soft)
    },
    update(indoor,room,camera){
      setViewer(camera)
      viewer.copy(camera.position)
      plot.worldToLocal(viewer)
      for(const o of blades)o.visible=o.boundingSphere.center.distanceTo(viewer)<o.userData.range+o.boundingSphere.radius
      if(inside!==indoor)illuminate(preset,indoor)
      for(const [glass,id] of indoorMirrors)glass.visible=room===id
    }
  }
}

export function optics(renderer,scene,camera){
  const fx=new T.PostProcessing(renderer)
  const beauty=pass(scene,camera,{samples:4})
  const image=beauty.getTextureNode()
  const {contact,buffer}=contactLight(beauty.getTextureNode('depth'),camera)
  fx.contact=buffer
  const halo=bloom(image,.085,.38,1.65)
  fx.release=()=>{
    beauty.dispose()
    halo.dispose()
    buffer.renderTarget.dispose()
    fx.dispose()
  }
  const lit=image.rgb.mul(contact).add(halo.rgb)
  const vignette=screenUV.sub(.5).length().pow(2).mul(.45).oneMinus()
  fx.outputNode=vec4(lit.mul(vignette),1)
  return fx
}
