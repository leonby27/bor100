import {partitionGarden} from './vegetation.js'
import {contactLight} from './contact.js'
import * as T from 'three/webgpu'
import {attribute, uniform, float, vec2, vec3, vec4, color, positionLocal, positionWorld, cameraPosition,
  normalWorld, materialColor, diffuseColor, screenUV, mix, reflector, texture, equirectUV,
  sin, cos, smoothstep, pass, uv} from 'three/tsl'
import {bloom} from 'three/addons/tsl/display/BloomNode.js'
import {walkScene} from '../walkScene.js'
import {lamps} from '../garden/layout.js'

const V=(...a)=>new T.Vector3(...a)
const eye=cameraPosition.sub(positionWorld).normalize()
const edge=eye.dot(normalWorld).abs().saturate().oneMinus()
const presets=[
  {sun:[11,18,16],power:4.7,tone:0xfff0d7,sky:0xe9f3ff,haze:0xd9e4ed,ambient:1.04,env:.54,bounce:[1,1.02,1.04],lamp:.12},
  {sun:[8,6.8,20],power:5.7,tone:0xffc184,sky:0xffdbba,haze:0xffdcba,ambient:.74,env:.37,bounce:[1.03,.82,.65],lamp:.43},
  {sun:[-4,9,16],power:.31,tone:0x96baff,sky:0x5577b0,haze:0x50688e,ambient:.32,env:.13,bounce:[.22,.23,.33],lamp:1}
]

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

function water(o,clock,wind,sunDir,glow,skyTint,reflectionMap){
  const mirror=reflectionMap({resolutionScale:.6,generateMipmaps:true,bounces:false})
  mirror.levelNode=float(.72)
  o.add(mirror.target)
  const p=positionWorld.xz,t=clock.mul(.82)
  const a=sin(p.x.mul(12).add(p.y.mul(8)).add(t).add(sin(p.y.mul(7).sub(t))))
  const b=cos(p.y.mul(27).sub(p.x.mul(19)).add(t.mul(1.7)).add(a.mul(1.4)))
  const c=sin(p.x.mul(55).add(p.y.mul(31)).sub(t.mul(2.1)).add(b.mul(1.5)))
  const slope=vec2(a.add(b.mul(.42)),b.add(c.mul(.55))).mul(wind.mul(.65).add(.35))
  mirror.uvNode=screenUV.flipX().add(slope.mul(vec2(.003,.011))).clamp(.001,.999)
  const n=vec3(slope.x.mul(.06),1,slope.y.mul(.073)).normalize()
  const fresnel=eye.dot(n).saturate().oneMinus().pow(3).mul(.78).add(.19)
  const glint=eye.add(sunDir).normalize().dot(n).max(0).pow(440).mul(6)
  const depth=uv().sub(.5).length().mul(2)
  const bed=mix(color(0x123b39),color(0x788866),smoothstep(.72,1,depth)).mul(skyTint)
  const mat=new T.MeshBasicNodeMaterial()
  mat.colorNode=mix(bed,mirror.rgb,fresnel).add(glow.mul(glint))
  o.material=mat
}

function breeze(o,m,clock,wind){
  const p=positionLocal
  const gust=sin(p.x.mul(.97).add(p.z.mul(.46)).add(clock.mul(1.37)))
    .add(sin(p.z.mul(2.76).sub(clock.mul(2.05))).mul(.36))
    .add(sin(p.x.mul(9).sub(p.z.mul(5)).add(clock.mul(3.8))).mul(.18))
  const strength=o.name==='Grass'?p.y.mul(.26):o.name==='Flowers'?p.y.max(0).mul(.085):float(.048)
  const shift=gust.mul(strength).mul(wind)
  m.positionNode=p.add(vec3(shift,shift.mul(-.085),shift.mul(.41)))
}

export async function makeScene(renderer){
  // Reuse the original geometry, decoded light bake and texture assignments.
  // Replace all WebGL-only passes before the first frame.
  let loaded
  const ready=new Promise(r=>loaded=r)
  const scene=walkScene(loaded)
  const plot=scene.children.find(o=>o.userData.clusters)
  const house=scene.children.find(o=>o.isGroup&&o!==plot)
  const sun=scene.children.find(o=>o.isDirectionalLight)
  const hemi=scene.children.find(o=>o.isHemisphereLight)
  const clock=uniform(0),wind=uniform(1),bounceTint=uniform(V(1,1,1)),sunDir=uniform(V(0,1,0))
  const skyTint=uniform(new T.Color()),glow=uniform(new T.Color()),lamp=uniform(1)
  const {shadows,cleanup}=scene.userData
  const reflections=[]
  const blades=plot.children.filter(o=>o.name==='Grass')
  for(const o of blades)o.computeBoundingSphere()
  // Each TSL reflector owns its original render target. Gate its render
  // callback, not its material, so waves still distort the cached image.
  let refreshReflections=true
  function reflectionMap(options){
    const map=reflector(options)
    reflections.push(map)
    const base=map.reflector
    const render=base.updateBefore.bind(base)
    base.updateBefore=frame=>{
      if(!refreshReflections&&!base.forceUpdate)return false
      return render(frame)
    }
    return map
  }
  const mirrors=[]
  let television
  scene.traverse(o=>{if(o.isReflector)mirrors.push(o)})
  for(const o of mirrors){
    const parent=o.parent
    o.removeFromParent()
    o.dispose()
    if(o.name==='Pond'){
      const pool=new T.Mesh(o.geometry)
      pool.position.copy(o.position);pool.rotation.copy(o.rotation);pool.scale.copy(o.scale)
      parent.add(pool)
      water(pool,clock,wind,sunDir,glow,skyTint,reflectionMap)
    }else if(parent===plot){
      const pane=plot.getObjectByName(o.name.replace('Reflection','_tint'))
      if(pane)pane.visible=true
    }else if(Math.abs(o.position.x-1.144)<.01){
      const reflection=reflectionMap({resolutionScale:.28,generateMipmaps:true,bounces:false})
      reflection.levelNode=float(1.15)
      const material=new T.MeshBasicNodeMaterial()
      material.colorNode=reflection.rgb.mul(.084).add(vec3(.004,.006,.008))
      television=new T.Mesh(o.geometry,material)
      television.position.copy(o.position)
      television.rotation.copy(o.rotation)
      television.add(reflection.target)
      scene.add(television)
    }else if(Math.abs(o.position.x-1.528)<.01){
      const reflection=reflectionMap({resolutionScale:.65,bounces:false})
      const material=new T.MeshBasicNodeMaterial()
      material.colorNode=reflection.rgb.mul(.89)
      const glass=new T.Mesh(o.geometry,material)
      glass.rotation.copy(o.rotation);glass.position.copy(o.position)
      glass.add(reflection.target)
      scene.add(glass)
      glass.name='Vanity'
    }else o.geometry.dispose()
  }
  scene.userData={}
  await ready
  makeSky(scene,sunDir,skyTint,glow)
  for(const o of house.children){
    const m=o.material=renderer.library.fromMaterial(o.material)
    delete m.customProgramCacheKey
    delete m.onBeforeCompile
    const k=m.name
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
    const bounce=attribute('bounce','vec3').mul(bounceTint)
    m.aoNode=float(.105)
    let extra=diffuseColor.rgb.mul(bounce)
    if(k==='led')extra=extra.add(vec3(1,.69,.36).mul(lamp.mul(7).add(.65)))
    if(['sage','rug','linen','clay','upholstery'].includes(k))
      extra=extra.add(edge.pow(3).mul(.25).mul(materialColor.rgb.sqrt()).mul(bounceTint))
    if(k==='stone'||k==='tile'){
      const v=materialColor.rgb
      m.colorNode=mix(vec3(v.dot(vec3(.26,.58,.16))),v,.3)
    }
    if(k==='exterior')m.color.multiply(new T.Color(.77,.84,.91))
    if(['linen','rug','sage','clay','upholstery'].includes(k))m.normalScale.multiplyScalar(.72)
    if(k==='paint'){
      m.colorNode=materialColor.rgb.mul(.59).add(.39)
      m.normalScale.setScalar(.11)
    }
    if(k==='floor'){
      const ref=reflectionMap({resolutionScale:.38,generateMipmaps:true,bounces:false})
      ref.target.rotation.x=-Math.PI/2
      scene.add(ref.target)
      ref.levelNode=float(2.65)
      extra=extra.add(ref.rgb.mul(edge.pow(3).mul(.16).add(.021)))
      m.roughness=.38
    }
    if(k==='foliage'||k==='olive') extra=extra.add(materialColor.rgb.mul(.16).mul(bounceTint))
    m.emissiveNode=extra
  }
  for(const o of plot.children){
    if(!o.isMesh||o.material.isNodeMaterial)continue
    const m=o.material=renderer.library.fromMaterial(o.material)
    delete m.onBeforeCompile
    if(['Grass','Foliage','Flowers'].includes(o.name))breeze(o,m,clock,wind)
    if(o.name==='Foliage'&&m.map){
      // A filtered cutoff avoids the stipple of alpha-to-coverage on distant cards.
      m.alphaTest=.36
      m.map.anisotropy=4
    }
    if(o.name==='Foliage'||o.name==='Grass'){
      m.color=m.color.clone().multiply(o.name==='Grass'?new T.Color(.94,1.03,.96):new T.Color(.93,1,.91))
      m.emissiveNode=diffuseColor.rgb.mul(skyTint).mul(o.name==='Grass'?.17:.32)
    }
    if(o.name==='Grass'){
      // Fade the blades into the photographic ground at distance.
      const distance=positionLocal.sub(cameraPosition.sub(vec3(-6.5,-.29,14)).mul(vec3(-1,1,-1))).length()
      const height=smoothstep(6,19,distance).oneMinus()
      m.positionNode=m.positionNode.mul(vec3(1,height,1))
    }
    if(m.name==='grass'){
      const p=positionWorld
      const variation=sin(p.x.mul(.8)).mul(cos(p.z.mul(1.1))).add(sin(p.z.mul(3.6)).mul(.38))
      m.colorNode=materialColor.rgb.mul(variation.mul(.18).add(1.07))
    }
    if(m.name==='light')m.emissiveNode=vec3(1,.55,.18).mul(lamp.mul(9))
  }
  const detail=partitionGarden(plot)
  const fixtures=[]
  function bulb(x,y,z,power,range){
    const light=new T.PointLight(0xffbf79,power,range,2)
    light.position.set(x,y,z)
    scene.add(light)
    fixtures.push([light,power])
  }
  bulb(3.58,1.59,0,2.55,2.25)
  bulb(1.95,2.53,1.37,5.6,3.1)
  bulb(4.79,2.52,2.32,5.2,3.1)
  bulb(4.79,2.47,-2.14,6.6,3.1)
  bulb(-4.39,2.49,1.9,6.4,3.15)
  bulb(-.73,2.49,1.88,6.4,3.1)
  bulb(-4.25,2.46,-2.34,6.5,2.85)
  bulb(.41,2.46,-2.54,5.9,2.65)
  bulb(-1.4,2.49,-.38,6.1,3.5)
  // Soft pools of light under the path fixtures, batched into one mesh.
  const pools=new T.InstancedMesh(new T.PlaneGeometry(2.6,2.6),new T.MeshBasicNodeMaterial({
    transparent:true,blending:T.AdditiveBlending,depthWrite:false
  }),lamps.length)
  pools.material.colorNode=vec3(.86,.43,.105).mul(lamp.pow(2))
  pools.material.opacityNode=smoothstep(.015,.5,uv().sub(.5).length()).oneMinus().pow(2).mul(.53)
  for(const [i,[x,z]] of lamps.entries())pools.setMatrixAt(i,new T.Matrix4().makeRotationX(-Math.PI/2).setPosition(x,.033,z))
  plot.add(pools)

  sun.shadow.autoUpdate=false
  sun.shadow.mapSize.set(4096,4096)
  sun.shadow.radius=2
  sun.shadow.normalBias=.016
  sun.shadow.bias=-.00017
  let preset=1,inside=true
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
    hemi.groundColor.setHex(0xffdfbf)
    hemi.intensity=p.ambient
    scene.environmentIntensity=p.env
    scene.fog.color.setHex(p.haze)
    scene.fog.density=index===2?.007:.0053
    bounceTint.value.fromArray(p.bounce)
    lamp.value=p.lamp
    for(const [light,power] of fixtures)light.intensity=p.lamp*power
  }
  illuminate()
  const mirror=scene.getObjectByName('Vanity')
  const viewer=V()
  function dispose(){
    cleanup()
    for(const map of reflections)map.dispose()
    scene.traverse(o=>{
      o.geometry?.dispose()
      o.material?.dispose()
      if(o.isInstancedMesh)o.dispose()
      o.shadow?.dispose()
    })
  }
  return {scene,clock,wind,illuminate,detail,dispose,refresh(value){refreshReflections=value},update(indoor,room,camera){
    viewer.copy(camera.position)
    plot.worldToLocal(viewer)
    for(const o of blades)o.visible=o.boundingSphere.center.distanceTo(viewer)<19+o.boundingSphere.radius
    if(inside!==indoor)illuminate(preset,indoor)
    if(mirror)mirror.visible=room===4
    if(television)television.visible=room===0&&camera.position.x>television.position.x
  }}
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
