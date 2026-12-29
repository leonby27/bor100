import * as T from 'three'
import {Reflector} from 'three/addons/objects/Reflector.js'
import {borders} from './borders.js'
import {foliage} from './finish.js'
import {planting} from '../planting.js'
import indoor from '../lighting/materials.js'
import surfaces from './surfaces.js'
import {fire,edge,lotWidth,drive,cars,beds,greenhouse,inside,footprint as home,porch,terrace,buildings,paths,orchard,pond,lamps,fireSeats} from './layout.js'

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
    const map=loader.load(indoor[path]??surfaces[path],complete,undefined,complete)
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

function water(){
  const shader={...Reflector.ReflectorShader}
  shader.uniforms={...shader.uniforms,time:{value:0}}
  shader.vertexShader='varying vec3 surface;\n'+shader.vertexShader.replace('vUv =','surface=(modelMatrix*vec4(position,1.)).xyz; vUv =')
  shader.fragmentShader='uniform float time; varying vec3 surface;\n'+shader.fragmentShader
    .replace('vec4 base = texture2DProj( tDiffuse, vUv );',`
      vec2 uv=vUv.xy/vUv.w;
      vec2 p=surface.xz;
      float r=sin(p.x*13.+p.y*9.+sin(p.y*8.+time*.74)+time*1.24)*.33+sin(p.y*25.+p.x*14.+sin(p.x*33.+time*.7)-time*1.72)*.23+sin(p.x*35.-p.y*38.+sin(p.y*45.)+time*2.35)*.13;
      float crest=pow(max(0.,sin(31.*p.y-17.*p.x+r*4.+time)),18.);
      vec3 eye=normalize(cameraPosition-surface);
      float fresnel=.14+.72*pow(1.-clamp(eye.y,0.,1.),2.);
      uv+=vec2(.004*sin(p.x*29.+r),.019*r);
      vec4 base=texture2D(tDiffuse,clamp(uv,.001,.999));`)
    .replace('blendOverlay( base.rgb, color )','mix(color*(1.+r*.24),base.rgb,fresnel)+vec3(.17,.18,.16)*crest*smoothstep(.35,.68,r)')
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
  const pool=water(),mirrors=[pool]
  const shader={...Reflector.ReflectorShader}
  shader.fragmentShader=shader.fragmentShader.replace('blendOverlay( base.rgb, color )','mix(color,base.rgb,.27)')
  const origin=new T.Vector3(),eye=new T.Vector3()
  for(const {id,rect:[x,z,,d]} of buildings){
    const glass=plot.getObjectByName(id+'_tint')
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
function lawn(plot){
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
  for(const rect of [home,terrace,porch,
      ...buildings.map(({rect:[x,z,w,d]})=>[x,z+.8,w,d+1.6])])patch(...rect,1.35,170)
  for(const r of [greenhouse,...beds])patch(...r,.52,136)
  for(const [x,z] of lamps)patch(x,z,.1,.1,.32,168)
  for(const [x,z] of orchard)patch(x,z,.13,.13,1.2,170)
  for(const {x,z,size} of plot.userData.plants)patch(x,z,.22,.22,size*.88,150)
  borders(plot,patch)
  for(const points of paths){
    const curve=new T.CatmullRomCurve3(points.map(([x,z])=>new T.Vector3(x,0,z)))
    for(const {x,z} of curve.getSpacedPoints(Math.ceil(curve.getLength()*6)))
      for(let i=-6;i<=6;i++)for(let j=-6;j<=6;j++)
        if(i*i+j*j<=25&&Math.abs(z+j*.1)<25)mask[index(x+i*.1,z+j*.1)]=1
  }
  const ao=new T.DataTexture(shade,W,H,T.RedFormat)
  ao.magFilter=ao.minFilter=T.LinearFilter
  ao.needsUpdate=true
  for(const [x,z] of fireSeats)patch(x,z,.38,.38,.57,136)
  patch(...fire,.68,.68,.67,194)
  for(const [x,z] of cars)patch(x,z,1.3,3.54,.8,222)
  ao.channel=1
  for(const name of ['Field_grass','Field_gravel','Fire_gravel']){
    const ground=plot.getObjectByName(name)
    const g=ground.geometry,p=g.attributes.position
    const uv=[]
    for(let i=0;i<p.count;i++)uv.push(p.getX(i)/lotWidth+.5,p.getZ(i)/50+.5)
    g.setAttribute('uv1',new T.Float32BufferAttribute(uv,2))
    ground.material.aoMap=ao
  }

  // Clumps of tapered blades, distributed in patches of varied colour and height.
  let seed=814
  const rand=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)
  const blade=new T.BufferGeometry(),pos=[],rgb=[]
  for(let j=0;j<6;j++){
    const a=2.4*j,x=Math.cos(a)*.024,z=Math.sin(a)*.024,h=.04+.048*rand()
    pos.push(x-z*.32,0,z+x*.32, x+z*.32,0,z-x*.32, x*2.35,h,z*2.35)
    rgb.push(.34,.34,.27,.39,.39,.3,1.4,1.39,1)
  }
  blade.setAttribute('position',new T.Float32BufferAttribute(pos,3))
  blade.setAttribute('color',new T.Float32BufferAttribute(rgb,3))
  const normals=Array.from({length:pos.length},(_,i)=>+(i%3===1))
  blade.setAttribute('normal',new T.Float32BufferAttribute(normals,3))
  const mat=new T.MeshLambertMaterial({vertexColors:true,side:T.DoubleSide})
  mat.onBeforeCompile=s=>{s.fragmentShader=s.fragmentShader.replace('#include <normal_fragment_begin>','#include <normal_fragment_begin>\nnormal=normalize(mat3(viewMatrix)*vec3(0.,1.,0.));')}
  const tmp=new T.Object3D(),color=new T.Color()
  for(let i=-edge;i<edge;i+=10)for(let j=-25;j<25;j+=10){
    const grass=new T.InstancedMesh(blade,mat,6400)
    let count=0
    for(let k=0;k<6400;k++){
      const x=i+10*rand(),z=j+10*rand(),id=index(x,z)
      if(x>=edge)continue
      if(mask[id]||inside(x,z,drive,.05)||Math.hypot(x-fire[0],z-fire[1])<3.54||((x-pond[0])/6.35)**2+((z-pond[1])/5.55)**2<1)continue
      const lush=.5+.24*Math.cos(x*1.6+z)+.26*Math.sin(z*1.7+x*.61)
      tmp.position.set(x,-.003,z)
      tmp.rotation.y=rand()*6.28
      tmp.scale.set(1,.44+rand()*.63+lush*.41,1)
      tmp.updateMatrix()
      grass.setMatrixAt(count,tmp.matrix)
      color.setHSL(.183+.056*rand(),.43+rand()*.3,.08+.083*rand()+.04*lush).multiplyScalar(shade[id]/255)
      grass.setColorAt(count++,color)
    }
    grass.count=count
    grass.receiveShadow=true
    grass.name='Grass'
    plot.add(grass)
  }
  return ao
}

export function landscape(scene,plot,ready,walk=false){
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
  sun.shadow.mapSize.set(3072,3072)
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
  foliage(plot)
  planting(plot)
  for(const node of plot.children){
    const m=node.material,k=m.name
    if(k==='grass'){
      m.map=load('grass.jpg')
      m.roughness=1
      m.onBeforeCompile=s=>{
        s.fragmentShader=s.fragmentShader.replace('#include <map_fragment>',`
          #include <map_fragment>
          vec2 pos=vMapUv*5.;
          float v=.5+.22*sin(pos.x*.6+pos.y*.39)+.18*cos(pos.y*1.3-pos.x*.25)+.1*sin(pos.x*3.+pos.y*3.4);
          diffuseColor.rgb*=mix(vec3(.64,.76,.60),vec3(1.16,1.08,.96),v);
        `)
      }
      m.color.setRGB(1.65,2.38,2.75)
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
      gravel:['gravelly_sand',1.8,.75,[1.18,1.73,2.4]],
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
  const mask=lawn(plot)
  const mirrors=reflections(plot)
  scene.add(plot)
  const reduce=matchMedia('(prefers-reduced-motion: reduce)')
  // Reuse the reflected image while only the ripples move.
  function renderWalk(renderer,camera,still=false){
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
    mirrors.dispose()
  }}
}
