import {walkOptics} from './walkOptics.js'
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
  tile:['marble_01',1.62,.23],basket:['rough_linen',1.48,.9],
  paint:['white_plaster_02',1,.23],linen:['rough_linen',1.59,.41],
  clay:['poly_wool_herringbone',2.45,.64],sage:['poly_wool_herringbone',2.45,.63],
  rug:['poly_wool_herringbone',2.38,.88],mat:['poly_wool_herringbone',1.9,.88],
  upholstery:['poly_wool_herringbone',2.6,.59]
}

// The sun subtends a finite angle. Estimate blocker distance in the orthographic
// shadow map before filtering so a chair leg stays sharp where it meets the floor.
const sunFilter=T.ShaderChunk.shadowmap_pars_fragment.replace(
  /#elif defined\( SHADOWMAP_TYPE_PCF_SOFT \)[\s\S]*?(?=#elif defined\( SHADOWMAP_TYPE_VSM \))/,
  `#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
    vec2 stepUV=1./shadowMapSize;
    float phase=6.283*fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711,.005837))));
    vec2 dir=vec2(cos(phase),sin(phase));
    mat2 rot=mat2(-.73737,.67549,-.67549,-.73737);
    float gap=0.;
    float blockers=0.;
    for(int i=0;i<7;i++){
      vec2 uv=shadowCoord.xy+dir*stepUV*(float(i)+.25);
      float delta=shadowCoord.z-unpackRGBAToDepth(texture2D(shadowMap,uv));
      if(delta>.0015){gap+=delta;blockers++;}
      dir=rot*dir;
    }
    float radius=clamp(.98+gap/max(1.,blockers)*108.,1.,7.);
    shadow=0.;
    for(int i=0;i<20;i++){
      float r=radius*sqrt((float(i)+.5)/20.);
      shadow+=texture2DCompare(shadowMap,shadowCoord.xy+stepUV*dir*r,shadowCoord.z-r*.000095);
      dir=rot*dir;
    }
    shadow*=.05;
  `)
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
      if(asset==='marble_01')m.color.multiply(new T.Color(.83,1.21,1.88))
      if(asset==='rough_linen')m.color.multiply(new T.Color(1.36,1.05,.78))
    }
    const plaster=m.name==='paint'
    const tile=m.name==='tile'||m.name==='stone'
    const leaf=m.name==='foliage'||m.name==='olive'
    const fabric=['linen','upholstery','sage','clay','rug'].includes(m.name)
    const polished=['floor','oak','walnut','metal','steel','brass','ceramic','sageGlaze','stone','tile','ivory','coffee','device'].includes(m.name)
    m.customProgramCacheKey=()=>[leaf,plaster,tile,fabric,polished,m.name==='rug'].join(',')
    if(leaf)m.defines={USE_UV:1}
    m.onBeforeCompile=shader=>{
      shader.vertexShader='attribute vec3 bounce; varying vec3 vBounce;\n'+shader.vertexShader.replace(
        '#include <begin_vertex>','#include <begin_vertex>\nvBounce = bounce*bounce*2.777778;')
      shader.fragmentShader='varying vec3 vBounce;\n'+shader.fragmentShader
        .replace('#include <shadowmap_pars_fragment>',sunFilter)
        .replace('#include <lights_fragment_maps>',`
          irradiance = PI*vBounce;
          #include <lights_fragment_maps>
          iblIrradiance *= 0.045;
          radiance *= 0.33;
        `)
      if(tile)shader.fragmentShader=shader.fragmentShader.replace('#include <map_fragment>',`
        #include <map_fragment>
        float l=dot(diffuseColor.rgb,vec3(.27,.58,.15));
        diffuseColor.rgb=mix(vec3(l*.98,l,l*1.04),diffuseColor.rgb,.24);
      `)
      if(leaf)shader.fragmentShader=shader.fragmentShader.replace('#include <opaque_fragment>',`
        float u=abs(vUv.x-.5);
        float vein=sin((vUv.y-u*.41)*71.);
        outgoingLight*=.95+.13*vein+.48*(1.-smoothstep(.004,.038,u));
        outgoingLight+=diffuseColor.rgb*(.18+.15*vUv.y);
        #include <opaque_fragment>
      `)
      if(fabric)shader.fragmentShader=shader.fragmentShader.replace('#include <opaque_fragment>',`
        float fuzz=pow(1.-saturate(dot(normal,normalize(vViewPosition))),3.);
        outgoingLight+=fuzz*(.19+vBounce*.24)*sqrt(diffuseColor.rgb);
        ${m.name==='rug'?`
          float thread=vMapUv.x*61.+.11*sin(vMapUv.y*165.);
          outgoingLight*=1.+.17*cos(thread*6.283)*(1.-smoothstep(.2,.8,fwidth(thread)));
        `:''}
        #include <opaque_fragment>
      `)
      // Analytic area highlights of the glazing, broadened by surface roughness.
      if(polished)shader.fragmentShader=shader.fragmentShader.replace('#include <opaque_fragment>',`
        vec3 orig=cameraPosition-inverseTransformDirection(normalize(vViewPosition),viewMatrix)*length(vViewPosition);
        vec3 ray=inverseTransformDirection(reflect(-normalize(vViewPosition),normal),viewMatrix);
        float gloss=1.-roughnessFactor;
        float windowLight=0.;
        if(orig.x>1.04 && orig.z>-.98){
          windowLight=opening(orig,ray,3.83,vec2(3.63,1.18),vec2(1.47,1.15),roughnessFactor)
                     +opening(orig.zyx,ray.zyx,6.08,vec2(1.44,1.18),vec2(1.59,1.15),roughnessFactor);
        }else if(orig.z>.28){
          windowLight=opening(orig,ray,3.83,vec2(orig.x<-2.3?-4.15:-.65,1.6),vec2(.73,.68),roughnessFactor);
        }else if(orig.z<-1.){
          float center=orig.x<-2.7?-4.4:orig.x>3.5?4.75:.5;
          windowLight=opening(-orig*vec3(-1.,-1.,1.),ray*vec3(1.,1.,-1.),3.83,vec2(center,1.63),vec2(.62,.54),roughnessFactor);
        }
        float grazing=pow(1.-saturate(dot(normal,normalize(vViewPosition))),4.);
        outgoingLight+=windowLight*gloss*gloss*vec3(.87,.94,1.)*(.105+.56*grazing+.29*metalnessFactor);
        #include <opaque_fragment>
      `).replace('void main() {',`
        float opening(vec3 p,vec3 r,float plane,vec2 center,vec2 extent,float rough){
          if(r.z<.01 || p.z>plane) return 0.;
          float t=(plane-p.z)/r.z;
          vec2 d=abs(p.xy+t*r.xy-center)-extent;
          float width=.04+rough*rough*t*1.6;
          vec2 v=1.-smoothstep(vec2(-width),vec2(width),d);
          return v.x*v.y/(1.+width*.58);
        }
        void main() {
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
  const optics=walkOptics()
  let indoors=true
  scene.userData.showRoom=mirrors.show
  scene.userData.cleanup=()=>{optics.dispose();mirrors.dispose();environment.dispose()}
  scene.userData.shadows=value=>{indoors=value;environment.shadows(value)}
  scene.userData.renderWalk=(renderer,camera,still)=>indoors
    ?optics.render(renderer,camera,environment.renderWalk,still)
    :environment.renderWalk(renderer,camera,still)
  return scene
}
