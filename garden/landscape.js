import natureMaps from './natureMaps.js'
import {meadow} from './meadow.js'
import * as T from 'three'
import {Reflector} from 'three/addons/objects/Reflector.js'
import {borders} from './borders.js'
import {foliage} from './finish.js'
import {planting} from '../planting.js'
import {assets} from '../sceneAssets.js'
import {fire,edge,lotWidth,drive,cars,beds,greenhouse,inside,footprint as home,porch,frontStep,terrace,buildings,paths,orchard,pond,lamps,fireSeats} from './layout.js'

// Both cameras use the same local materials. A late image load must not
// revive the renderer after switching tabs.
export function textureSet(ready){
  const loader=new T.TextureLoader(),cache=new Map()
  let disposed=false,remaining=0
  function load(path,color=true){
    if(cache.has(path))return cache.get(path)
    remaining++
    const complete=()=>{
      if(disposed)map.dispose()
      else if(--remaining===0)ready()
    }
    const map=loader.load(natureMaps[path]||assets.textures[path],complete,undefined,complete)
    if(color)map.colorSpace=T.SRGBColorSpace
    if(path!=='sky.jpg'){
      map.wrapS=map.wrapT=T.RepeatWrapping
      map.anisotropy=6
    }
    cache.set(path,map)
    return map
  }
  return {load,dispose(){
    disposed=true
    for(const map of cache.values())map.dispose()
  }}
}

function water(pebbles){
  const shader={...Reflector.ReflectorShader}
  shader.uniforms={...shader.uniforms,pebbles:{value:pebbles},time:{value:0}}
  shader.vertexShader='varying vec2 bank; varying vec3 surface;\n'+shader.vertexShader.replace('vUv =','bank=position.xy;surface=(modelMatrix*vec4(position,1.)).xyz; vUv =')
  shader.fragmentShader='uniform sampler2D pebbles; varying vec2 bank; uniform float time; varying vec3 surface;\n'+shader.fragmentShader
    .replace('vec4 base = texture2DProj( tDiffuse, vUv );',`
      vec2 uv=vUv.xy/vUv.w;
      vec2 p=surface.xz;
      float r=sin(p.x*13.+p.y*9.+sin(p.y*8.+time*.74)+time*1.24)*.33+sin(p.y*25.+p.x*14.+sin(p.x*33.+time*.7)-time*1.72)*.23+sin(p.x*35.-p.y*38.+sin(p.y*45.)+time*2.35)*.13;
      float crest=pow(max(0.,sin(31.*p.y-17.*p.x+r*4.+time)),18.);
      vec3 eye=normalize(cameraPosition-surface);
      float fresnel=.105+.84*pow(1.-clamp(eye.y,0.,1.),3.8);
      float depth=1.38*(1.-smoothstep(.49,1.04,length(bank)))+.05;
      vec3 ray=refract(-eye,normalize(vec3(.04*sin(p.x*23.+r),1.,.064*r)),.75);
      float distanceToBed=depth/max(-ray.y,.24);
      vec3 gravel=texture2D(pebbles,(p+ray.xz*distanceToBed)*.64).rgb;
      vec3 bottom=mix(vec3(.006,.047,.041),gravel*1.14,exp(-distanceToBed*vec3(3.9,2.16,2.48)));
      uv+=vec2(.004*sin(p.x*29.+r),.019*r);
      vec4 base=texture2D(tDiffuse,clamp(uv,.001,.999));`)
    .replace('blendOverlay( base.rgb, color )','mix(bottom*(1.+r*.12),base.rgb,fresnel)+vec3(.17,.18,.16)*crest*smoothstep(.35,.68,r)')
  const mesh=new Reflector(new T.CircleGeometry(1,112),{textureWidth:768,textureHeight:512,multisample:0,clipBias:.001,color:0x326161,shader})
  mesh.rotation.x=-Math.PI/2
  mesh.scale.set(pond[2],pond[3],1)
  mesh.position.set(pond[0],.062,pond[1])
  mesh.name='Pond'
  return mesh
}

// Take one local reflection for the glazing nearest the camera. The exterior
// panes share a plane per facade. Reflection passes never render each other.
function reflections(plot){
  const pool=water(plot.userData.bed),mirrors=[pool]
  const shader={...Reflector.ReflectorShader}
  shader.fragmentShader=shader.fragmentShader.replace('blendOverlay( base.rgb, color )','mix(color,base.rgb,.27)')
  const origin=new T.Vector3(),eye=new T.Vector3()
  for(const {id,rect:[x,z,,d]} of buildings){
    const glass=plot.getObjectByName(id+'_tint')
    if(!glass)continue
    const depth=z+d/2+(id==='Workshop'?.216:.136)
    const mirror=new Reflector(glass.geometry.clone().translate(-x,-1.2,-depth),{shader,textureWidth:512,textureHeight:320,multisample:0,color:0x263334})
    mirror.position.set(x,1.2,depth+.002)
    mirror.name=id+'Reflection'
    glass.visible=false
    mirrors.push(mirror)
  }
  for(const mesh of mirrors){
    const update=mesh.onBeforeRender
    mesh.onBeforeRender=function(renderer,scene,camera){
      if(renderer.getRenderTarget()||plot.userData.still)return
      if(mesh===pool)pool.userData.seen=true
      eye.setFromMatrixPosition(camera.matrixWorld)
      origin.setFromMatrixPosition(mesh.matrixWorld)
      if(mesh!==pool&&eye.distanceToSquared(origin)>18**2)return
      update.call(mesh,renderer,scene,camera)
    }
    plot.add(mesh)
  }
  return {pool,dispose:()=>mirrors.forEach(m=>m.dispose())}
}

// A contact-shadow mask ties tree trunks, bollards and buildings to the lawn.
// The same grid keeps grass out of the gravel paths.
function lawn(plot,compact){
  const W=lotWidth*10,H=500,mask=new Uint8Array(W*H),shade=new Uint8Array(W*H).fill(255)
  const index=(x,z)=>Math.floor((x+edge)*10)+W*Math.floor((z+25)*10)
  function patch(x,z,w,d,fade,darkness){
    const u=w/2,v=d/2
    for(let i=Math.max(0,Math.floor((x-u-fade+edge)*10));i<Math.min(W,(x+u+fade+edge)*10);i++)
      for(let j=Math.max(0,Math.floor((z-v-fade+25)*10));j<Math.min(H,(z+v+fade+25)*10);j++){
        const dist=Math.hypot(Math.max(0,Math.abs(i/10-edge+.05-x)-u),Math.max(0,Math.abs(j/10-24.95-z)-v))
        const k=i+j*W
        if(dist<.08)mask[k]=1
        shade[k]=Math.min(shade[k],255-darkness*Math.max(0,1-dist/fade)**2)
      }
  }
  for(const rect of [home,terrace,porch,frontStep,
      ...buildings.map(({rect:[x,z,w,d]})=>[x,z+.8,w,d+1.6])])patch(...rect,1.35,170)
  for(const r of [greenhouse,...beds])patch(...r,.52,136)
  for(const [x,z] of lamps)patch(x,z,.1,.1,.32,168)
  for(const [x,z] of orchard)patch(x,z,.13,.13,1.2,170)
  for(const {x,z,size} of plot.userData.plants)patch(x,z,.22,.22,size*.88,150)
  if(!compact)borders(plot,patch)
  for(const points of paths){
    const curve=new T.CatmullRomCurve3(points.map(([x,z])=>new T.Vector3(x,0,z)))
    for(const {x,z} of curve.getSpacedPoints(Math.ceil(curve.getLength()*6)))
      for(let i=-6;i<=6;i++)for(let j=-6;j<=6;j++)
        if(i*i+j*j<=25&&Math.abs(z+j*.1)<25)mask[index(x+i*.1,z+j*.1)]=1
  }
  meadow(plot,mask,shade,compact)
  const ao=new T.DataTexture(shade,W,H,T.RedFormat)
  ao.magFilter=ao.minFilter=T.LinearFilter
  ao.needsUpdate=true
  for(const [x,z] of fireSeats)patch(x,z,.38,.38,.57,136)
  patch(...fire,.68,.68,.67,194)
  for(const [x,z] of cars)patch(x,z,1.3,3.54,.8,222)
  ao.channel=1
  for(const name of ['Lawn','Field_grass','Field_gravel','Fire_gravel']){
    const ground=plot.getObjectByName(name)
    const g=ground.geometry,p=g.attributes.position
    const uv=[]
    for(let i=0;i<p.count;i++)uv.push(p.getX(i)/lotWidth+.5,p.getZ(i)/50+.5)
    g.setAttribute('uv1',new T.Float32BufferAttribute(uv,2))
    ground.material.aoMap=ao
  }

  return ao
}

export function landscape(scene,plot,ready,walk=false,compact=false){
  const maps=textureSet(ready),{load}=maps
  const sky=load('sky.jpg')
  sky.mapping=T.EquirectangularReflectionMapping
  scene.environment=scene.background=sky
  scene.backgroundIntensity=1.5
  scene.environmentIntensity=.58
  scene.fog=new T.FogExp2(0xcbd8df,walk?.009:.004)
  scene.add(new T.HemisphereLight(0xfffaff,0xffeee0,1.32))
  const sun=new T.DirectionalLight(0xffe4c2,4.85)
  sun.castShadow=true
  sun.shadow.mapSize.setScalar(compact?2048:3072)
  sun.shadow.normalBias=.012
  sun.shadow.bias=-.000047
  scene.add(sun,sun.target)
  // Rotate the sunlight with the site when changing between the two cameras.
  const light=walk?[8.8,11.2,-20]:[-20,11.2,-8.8]
  function shadows(indoors){
    const size=indoors?12:36
    sun.target.position.set(...(!indoors&&walk?plot.position.toArray():[0,0,0]))
    sun.position.fromArray(light).multiplyScalar(indoors?1:2.5).add(sun.target.position)
    Object.assign(sun.shadow.camera,{left:-size,right:size,top:size,bottom:-size,near:.1,far:indoors?65:130})
    sun.shadow.camera.updateProjectionMatrix()
  }
  shadows(walk)
  foliage(plot,compact)
  planting(plot,compact)
  for(const node of plot.children){
    const m=node.material,k=m.name
    if(k==='grass'){
      m.map=load('grass_ground_diff_1k.jpg')
      m.roughness=1
      m.onBeforeCompile=s=>{
        s.fragmentShader=s.fragmentShader.replace('#include <map_fragment>',`
          #include <map_fragment>
          vec2 pos=vMapUv*5.;
          float v=.5+.22*sin(pos.x*.6+pos.y*.39)+.18*cos(pos.y*1.3-pos.x*.25)+.1*sin(pos.x*3.+pos.y*3.4);
          diffuseColor.rgb*=mix(vec3(.64,.76,.60),vec3(1.16,1.08,.96),v);
        `)
      }
      m.color.setRGB(1.65,3.55,3.36)
    }
    if(k==='gravel'){
      m.onBeforeCompile=shader=>{
        shader.fragmentShader=shader.fragmentShader.replace('#include <map_fragment>',`
          #include <map_fragment>
          diffuseColor.rgb=mix(diffuseColor.rgb,vec3(dot(diffuseColor.rgb,vec3(.30,.59,.11))),.42);
        `)
      }
    }
    const entry={
      gravel:['gravel_floor',2.45,.84,[1.07,1.52,2.03]],
      bark:['bark_brown_01',1,.76,[3.2,3.3,3.5]],
      timber:['oak_veneer_01',1,.54,[1.36,1.97,3.2]],
      fabric:['rough_linen',1,.5,[1.45,1.2,.92]],
      stone:['rock_face_03',1,.88,[1.39,1.92,2.64]]
    }[k]
    if(entry){
      const [asset,repeat,bump,tint]=entry
      m.map=load(asset+'_diff_1k.jpg')
      m.normalMap=load(asset+'_nor_gl_1k.jpg',false)
      if(repeat!==1){
        m.map.repeat.setScalar(repeat)
        m.normalMap.repeat.setScalar(repeat)
      }
      m.normalScale.setScalar(bump)
      m.color.fromArray(tint)
    }
    if(walk)node.renderOrder=node.name==='Foliage'?4:2
  }
  const mask=lawn(plot,compact)
  if(compact){
    // Use the sky for stereo reflections, avoiding extra planar camera passes.
    const pool=new T.Mesh(new T.CircleGeometry(1,80),new T.MeshStandardMaterial({
      color:0x295a54,roughness:.18,metalness:.28
    }))
    pool.rotation.x=-Math.PI/2
    pool.scale.set(pond[2],pond[3],1)
    pool.position.set(pond[0],.062,pond[1])
    plot.add(pool)
  }else plot.userData.bed=load("ganges_river_pebbles_diff_1k.jpg")
  const mirrors=compact?null:reflections(plot)
  scene.add(plot)
  const reduce=matchMedia('(prefers-reduced-motion: reduce)')
  // Reuse the reflected image while only the ripples move.
  const cells=plot.children.filter(m=>m.name==='Grass')
  const viewer=new T.Vector3()
  function renderWalk(renderer,camera,still=false){
    if(compact){renderer.render(scene,camera);return false}
    plot.worldToLocal(viewer.copy(camera.position))
    for(const o of cells){
      if(!o.boundingSphere)o.computeBoundingSphere()
      o.visible=viewer.distanceTo(o.boundingSphere.center)<o.userData.range+o.boundingSphere.radius
    }
    const {pool}=mirrors
    if(!still)pool.userData.seen=false
    plot.userData.still=still
    pool.material.uniforms.time.value=reduce.matches?0:performance.now()*.001
    renderer.render(scene,camera)
    return pool.userData.seen&&!reduce.matches&&camera.position.distanceToSquared(pool.getWorldPosition(new T.Vector3()))<125
  }
  return {load,shadows,renderWalk,dispose(){
    maps.dispose()
    mask.dispose()
    plot.getObjectByName('Fence_wire')?.material.map.dispose()
    mirrors?.dispose()
  }}
}
