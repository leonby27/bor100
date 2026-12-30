import {level,visibleWalls} from './readiness.js'
import {wallBlocks} from './layout.js'
import {assets} from '../sceneAssets.js'
import {smoothWall} from './reframe.js'
import {applied} from './placement.js'
import {applyPatterns} from './patterns.js'
import * as T from 'three'
const textures={
  screed:['white_plaster_02',1.22,.55],
  moss:['white_plaster_02',1.18,.16],plasterRose:['white_plaster_02',1.14,.18],
  travertine:['marble_01',1.47,.22],pineFabric:['rough_linen',1.44,.58],
  honey:['poly_wool_herringbone',2.24,.49],parchment:['rough_linen',1.36,.27],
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
// The full bake includes furniture shadows. For unfinished rooms compute
// a soft contact term against only the walls present at this level.
function emptyRoomLight(g,values,walls){
  const {position:p,normal:n}=g.attributes
  for(let i=0;i<p.count;i++){
    const x=p.getX(i)+900,y=p.getY(i),z=p.getZ(i)+300
    const inside=x>=20&&x<=1780&&z>=20&&z<=580&&y>=0&&y<=270
    let light=.77
    if(inside){
      const flat=Math.abs(n.getY(i))>.7
      let nearest=flat?50:Math.min(y,270-y,50)
      for(const [a,b,w,d] of walls){
        const dx=Math.max(0,a-x,x-a-w),dz=Math.max(0,b-z,z-b-d)
        if(!flat&&dx+dz<.01)continue
        nearest=Math.min(nearest,dx+dz)
      }
      light=(.47+.075*n.getY(i)+.13*Math.exp(-z/170))*(1-.41*Math.exp(-nearest/13))
    }
    const value=Math.round(153*Math.sqrt(light))
    values[i*3]=value
    values[i*3+1]=value*.98
    values[i*3+2]=value*.94
  }
}

export function prepareInterior(house,load){
  applyPatterns(house)
  const tint={value:new T.Vector3(1,1,1)}
  house.userData.bounceTint=tint
  const {light:rgb,shell}=assets
  // After edits, use unoccupied walls and floors so a sofa cannot leave
  // a baked silhouette behind. Direct shadows and contact shading remain live.
  const neutral={},starts={}
  const walls=level.furnished?null:wallBlocks(visibleWalls(),false)
  if(!walls&&Object.keys(applied).length)for(const [name,data] of Object.entries(shell)){
    neutral[name]=data;starts[name]=0
  }
  let offset=0
  for(const {geometry:g,material:m} of house.children){
    if(m.transparent)continue
    const values=new Uint8Array(g.attributes.position.count*3)
    const data=neutral[m.name]||rgb
    const base=starts[m.name]??offset
    const map=g.userData.lightMapIndex
    const length=map?g.userData.originalCount*3:values.length
    if(walls)emptyRoomLight(g,values,walls)
    else if(map){
      for(let j=0;j<map.length;j++)for(let c=0;c<3;c++)values[j*3+c]=data[base+map[j]*3+c]
      if(m.name==='paint')smoothWall(g,values)
    }else values.set(data.subarray(base,base+values.length))
    if(neutral[m.name])starts[m.name]+=length
    offset+=length
    g.setAttribute('bounce',new T.BufferAttribute(values,3,true))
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
    const fabric=['weave','loom','pineFabric','honey','linen','upholstery','sage','clay','rug'].includes(m.name)
    const polished=['pool','seaGlass','floor','oak','walnut','metal','steel','brass','ceramic','sageGlaze','stone','tile','ivory','coffee','device'].includes(m.name)
    m.customProgramCacheKey=()=>[leaf,plaster,tile,fabric,polished,m.name==='rug'].join(',')
    if(leaf)m.defines={USE_UV:1}
    m.onBeforeCompile=shader=>{
      shader.uniforms.bounceTint=tint
      shader.vertexShader='uniform vec3 bounceTint; attribute vec3 bounce; varying vec3 vBounce;\n'+shader.vertexShader.replace(
        '#include <begin_vertex>','#include <begin_vertex>\nvBounce = bounce*bounce*2.777778*bounceTint;')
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
        if(orig.z<1.6){
          float center=orig.x<-3.?-6.44:orig.x<3.?1.22:6.2225;
          windowLight=opening(vec3(orig.xy,-orig.z),vec3(ray.xy,-ray.z),2.90,vec2(center,1.17),vec2(orig.x>=3.?.46:1.,1.1),roughnessFactor);
        }else{
          float center=orig.x<-3.?-5.7:orig.x<3.?1.7:4.2;
          windowLight=opening(orig,ray,2.9,vec2(center,1.54),vec2(.72,.62),roughnessFactor);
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
  if(!walls&&offset!==rgb.length)throw Error('Rebuild indirect lighting with node house108/lighting/build.mjs')
}
