import * as T from 'three'
import {oval} from './washrooms.js'
import {decode} from '../house108/lighting/decode.js'
import {sunFilter} from '../house108/sunFilter.js'
import {roomReflections} from '../house108/roomFinishes.js'

export async function indirect(A){
 const data=await ({48:()=>import('./light48.js'),96:()=>import('./light96.js'),144:()=>import('./light144.js')})[A]()
 return decode(data.default)
}

export function prepare(house,A,rgb){
 const tint={value:new T.Vector3(1,1,1)},outside={value:new T.Vector3(1,1,1)},cut={value:0}
 let offset=0
 for(const mesh of house.baked){
  const g=mesh.geometry,n=g.attributes.position.count*3
  if(rgb){
   g.setAttribute('bounce',new T.BufferAttribute(rgb.subarray(offset,offset+n),3,true))
   offset+=n
  }
 }
 if(rgb&&offset!==rgb.length)throw Error('Rebuild with node house8/bake.mjs')
 for(const [k,m] of Object.entries(house.mat)){
  if(m.transparent)continue
  const fabric=['loom','weave','cloth','fabric','rug'].includes(k)
  const shiny=['oak','floor','stone','steel','black'].includes(k)
  if(k==='leaf')m.defines={USE_UV:1}
  m.customProgramCacheKey=()=>['wide',k,A,!!rgb].join('-')
  // Door leaves and the terrace doors move and therefore use live lighting.
  m.defaultAttributeValues={bounce:[.41,.4,.39]}
  m.onBeforeCompile=shader=>{
   Object.assign(shader.uniforms,{tint,outside,cut})
   if(rgb)shader.vertexShader='uniform vec3 tint,outside;uniform float cut;attribute vec3 bounce;varying vec3 vBounce;\n'+shader.vertexShader.replace('#include <begin_vertex>',`#include <begin_vertex>
    vec3 wp=position*.01;
    bool ext=wp.z<.02||wp.z>7.98||wp.y>2.7||wp.x<${A===48?'6.02':'.02'}||wp.x>${A===144?17.98:11.98};
    vBounce=bounce*bounce*2.777778*(ext?outside:tint);
    vBounce=mix(vBounce,vec3(.48),cut*.65);`)
   let f=shader.fragmentShader.replace('#include <shadowmap_pars_fragment>',sunFilter)
   if(rgb)f='varying vec3 vBounce;\n'+f.replace('#include <lights_fragment_maps>',`
    irradiance=PI*vBounce;
    #include <lights_fragment_maps>
    iblIrradiance*=.045;
    radiance*=.33;
   `)
   if(k==='wall')f=f.replace('#include <map_fragment>','diffuseColor.rgb*=.78+texture2D(map,vMapUv).rgb*.48;')
   if(k==='stone')f=f.replace('#include <map_fragment>',`#include <map_fragment>
    float lum=dot(diffuseColor.rgb,vec3(.27,.58,.15));
    diffuseColor.rgb=mix(vec3(lum*.98,lum,lum*1.04),diffuseColor.rgb,.24);`)
   if(k==='leaf')f=f.replace('#include <opaque_fragment>',`
    float u=abs(vUv.x-.5);
    outgoingLight*=.95+.13*sin((vUv.y-u*.41)*71.)+.48*(1.-smoothstep(.004,.038,u));
    outgoingLight+=diffuseColor.rgb*(.18+.15*vUv.y)*min(1.,outside.b*4.);
    #include <opaque_fragment>`)
   if(fabric)f=f.replace('#include <opaque_fragment>',`
    float fuzz=pow(1.-saturate(dot(normal,normalize(vViewPosition))),3.);
    outgoingLight+=fuzz*.26*min(1.,outside.b*4.)*sqrt(diffuseColor.rgb);
    float thread=vMapUv.x*${k==='loom'||k==='weave'?'216.':'61.'}+.11*sin(vMapUv.y*165.);
    outgoingLight*=1.+.14*cos(thread*6.283)*(1.-smoothstep(.2,.8,fwidth(thread)));
    #include <opaque_fragment>`)
   if(shiny)f=f.replace('#include <opaque_fragment>',`
    vec3 wp=cameraPosition+vec3(9.,0.,3.)-inverseTransformDirection(normalize(vViewPosition),viewMatrix)*length(vViewPosition);
    vec3 ray=inverseTransformDirection(reflect(-normalize(vViewPosition),normal),viewMatrix);
    wp.x=12.-wp.x;ray.x=-ray.x;
    bool garden=ray.z<0.;
    float t=((garden?.11:7.89)-wp.z)/(ray.z+.00001);
    if(t>0. && t<8.){
     vec2 hit=wp.xy+t*ray.xy;
     vec4 rect=garden?(wp.x<6.?vec4(4.25,1.17,.55,1.17):wp.x<8.95?vec4(8.,1.17,.55,1.17):${A===48?'vec4(10.5,1.17,.55,1.17)':A===144?'(wp.x<12.?vec4(10.43,1.585,.83,.755):vec4(13.9,1.585,.92,.755))':'vec4(10.43,1.585,.83,.755)'}):
      (wp.x<3.?vec4(1.73,1.585,.84,.755):${A===144?'(wp.x>12.?vec4(15.95,1.585,.92,.755):vec4(7.51,1.70,.54,.64))':'vec4(7.51,1.70,.54,.64)'});
     float w=.04+roughnessFactor*roughnessFactor*t*1.6;
     vec2 v=1.-smoothstep(vec2(-w),vec2(w),abs(hit-rect.xy)-rect.zw);
     float grazing=pow(1.-saturate(dot(normal,normalize(vViewPosition))),4.);
     outgoingLight+=min(1.,outside.b*4.)*v.x*v.y/(1.+w*.58)*pow(1.-roughnessFactor,2.)*vec3(.87,.94,1.)*(.105+.56*grazing+.29*metalnessFactor);
    }
    #include <opaque_fragment>`)
   shader.fragmentShader='uniform vec3 outside;\n'+f
  }
 }
 return (p,open)=>{
  tint.value.fromArray(p.classic??p.bounce)
  outside.value.fromArray(p.outside??p.bounce)
  cut.value=Number(open)
 }
}

export function reflections(scene,A){
 const rooms=roomReflections(scene,[
  [899.35,707.5,135.5,81,147,Math.PI/2,.87,'entry'],
  [877.95,134,116,134,76,-Math.PI/2,.095,'tv'],
  [A===48?1176.9:486.9,A===48?650.5:651.5,158,56,95,-Math.PI/2,.91,'bath',oval(.56,.95)],
  ...(A===48?[]:[[596.9,682,153,39,82,-Math.PI/2,.9,'wc',oval(.39,.82)]])
 ].map(([x,z,y,w,h,angle,...rest])=>[1200-x,z,y,w,h,-angle,...rest]))
 return {dispose:rooms.dispose,show:id=>rooms.show(({6:'entry',5:'tv',10:'bath',2:'wc'})[id])}
}
