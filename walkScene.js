import {printTexture,roomReflections} from './roomFinishes.js'
import {landscape} from './garden/landscape.js'
import * as T from 'three'
import {garden} from './garden/scene.js'
import {interior} from './interior.js'
import indirect from './lighting/indirect.js'

const textures={
  deck:['oak_veneer_01',1.34,.66],oak:['oak_veneer_01',1.47,.42],walnut:['oak_veneer_01',1.4,.51],
  exterior:['oak_veneer_01',1.32,.68],shade:['oak_veneer_01',1.5,.7],
  floor:['wood_floor',2.55,.46],stone:['marble_01',1.27,.45],
  tile:['marble_01',1.62,.25],basket:['rough_linen',1.48,.9],
  paint:['white_plaster_02',1,.23],linen:['rough_linen',1.59,.41],
  clay:['poly_wool_herringbone',2.45,.64],sage:['poly_wool_herringbone',2.45,.63],
  rug:['poly_wool_herringbone',2.38,.88],mat:['poly_wool_herringbone',1.9,.88],
  upholstery:['poly_wool_herringbone',2.6,.59]
}

function prepareInterior(house,load){
  const rgb=atob(indirect)
  let offset=0
  for(const {geometry:g,material:m} of house.children){
    if(m.transparent)continue
    const values=new Uint8Array(g.attributes.position.count*3)
    for(let i=0;i<values.length;i++)values[i]=rgb.charCodeAt(offset++)
    g.setAttribute('bounce',new T.BufferAttribute(values,3,true))
    if(m.name==='hills'||m.name==='dunes')m.map=printTexture(m.name==='dunes')
    const entry=textures[m.name]
    if(entry){
      const [asset,strength,bump]=entry
      m.map=load(asset+'_diff_1k.jpg')
      m.normalMap=load(asset+'_nor_gl_1k.jpg',false)
      m.normalScale.setScalar(bump)
      m.color.multiplyScalar(strength)
      if(asset==='oak_veneer_01'||asset==='wood_floor')m.color.multiply(new T.Color(.74,1.07,1.62))
      if(m.name==='tile')m.color.multiply(new T.Color(.85,1.16,1.48))
      if(asset==='rough_linen')m.color.multiply(new T.Color(1.36,1.05,.78))
    }
    const plaster=m.name==='paint'
    const tile=m.name==='tile'
    m.customProgramCacheKey=()=>plaster?'walk-plaster':tile?'walk-tile':'walk-surface'
    m.onBeforeCompile=shader=>{
      shader.vertexShader='attribute vec3 bounce; varying vec3 vBounce;\n'+shader.vertexShader.replace(
        '#include <begin_vertex>','#include <begin_vertex>\nvBounce = bounce*bounce*2.777778;')
      shader.fragmentShader='varying vec3 vBounce;\n'+shader.fragmentShader
        .replace('#include <lights_fragment_maps>',`
          irradiance = PI*vBounce;
          #include <lights_fragment_maps>
          iblIrradiance *= 0.045;
          radiance *= 0.33;
        `)
      if(tile)shader.fragmentShader=shader.fragmentShader.replace('#include <map_fragment>',`
        #include <map_fragment>
        vec2 st = vMapUv * vec2(1.,2.);
        vec2 edge = abs(fract(st + .5)-.5);
        vec2 gap = smoothstep(vec2(.0015),vec2(.003)+fwidth(st),edge);
        diffuseColor.rgb = mix(vec3(.24,.22,.19), diffuseColor.rgb, min(gap.x,gap.y));
      `)
      if(plaster)shader.fragmentShader=shader.fragmentShader.replace('#include <map_fragment>',`
        vec3 plaster = texture2D(map,vMapUv).rgb;
        diffuseColor.rgb *= 0.78 + plaster * .48;
      `)
    }
  }
  if(offset!==rgb.length)throw Error('Rebuild indirect lighting with node lighting/build.mjs')
}

export function walkScene(ready){
  const scene=new T.Scene()
  const plot=garden(true,true)
  plot.rotation.y=Math.PI
  plot.position.set(-6.5,-.29,14)
  for(const node of [...plot.children]){
    if(/^(Base|Roof|Trim|Walls|Interior|Deck|Porch)_/.test(node.name))plot.remove(node)
  }
  const environment=landscape(scene,plot,ready,true)
  const house=interior()
  prepareInterior(house,environment.load)
  scene.add(house)
  const mirrors=roomReflections(scene)
  scene.userData.showRoom=mirrors.show
  scene.userData.cleanup=()=>{mirrors.dispose();environment.dispose()}
  scene.userData.shadows=environment.shadows
  scene.userData.renderWalk=environment.renderWalk
  return scene
}
