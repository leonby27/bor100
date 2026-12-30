import {border} from './plants.js'
import * as T from 'three'
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js'
import {model} from '../model.js'
import {makeAssembly} from '../assemblyModel.js'
import {linework,terrain} from '../atelier/tour/details.js'
export const lerp=(a,b,t)=>a+(b-a)*t
export const clamp=x=>Math.min(1,Math.max(0,x))
export const smooth=(x,a=0,b=1)=>{let t=clamp((x-a)/(b-a));return t*t*(3-2*t)}
export const out=(x,a=0,b=1)=>1-(1-clamp((x-a)/(b-a)))**4
const v=(...a)=>new T.Vector3(...a)
const W=1920,H=1080
export function stage(images){
 const scene=new T.Scene(),camera=new T.PerspectiveCamera(26,W/H,.1,80)
 const gl=new T.WebGLRenderer({antialias:false,preserveDrawingBuffer:true,alpha:false})
 gl.setSize(W,H)
 const gpu=gl.getContext()
 console.log(gpu.getParameter(gpu.getExtension('WEBGL_debug_renderer_info').UNMASKED_RENDERER_WEBGL))
 gl.shadowMap.enabled=true
 gl.shadowMap.type=T.PCFSoftShadowMap
 const key=new T.DirectionalLight(0xffefd7,2.38)
 key.position.set(-7,12,6)
 key.castShadow=true
 key.shadow.mapSize.set(2048,2048)
 key.shadow.bias=-.0002;key.shadow.normalBias=.014
 const sky=new T.HemisphereLight(0xfff9f2,0xdfd5c9,1.56)
 const rim=new T.DirectionalLight(0xc3deff,1.14)
 rim.position.set(1,4,-8)
 scene.add(key,sky,rim)
 const floor=new T.Mesh(new T.PlaneGeometry(230,230),new T.ShadowMaterial({opacity:.16}))
 floor.rotation.x=-Math.PI*.5;floor.receiveShadow=true;scene.add(floor)
 // Depth-based contact shading in camera space after the studio lighting pass.
 const rt=new T.WebGLRenderTarget(W,H,{samples:4,depthTexture:new T.DepthTexture(W,H)})
 const post=new T.Scene(),screen=new T.OrthographicCamera(-1,1,1,-1,0,1)
 const pass=new T.ShaderMaterial({uniforms:{picture:{value:rt.texture},depth:{value:rt.depthTexture},clip:{value:new T.Vector2()},fx:{value:0},range:{value:1}},
 vertexShader:'varying vec2 p; void main(){p=uv; gl_Position=vec4(position.xy,0.,1.);}',
 fragmentShader:`
 uniform sampler2D picture,depth;
 uniform vec2 clip;
 uniform float fx,range;
 varying vec2 p;
 float z(vec2 uv){return clip.x*clip.y/(clip.y-texture2D(depth,uv).r*(clip.y-clip.x));}
 vec3 pos(vec2 uv){float d=z(uv);return vec3((uv-.5)*vec2(1920.,1080.)*d/fx,-d);}
 void main(){
   vec3 c=texture2D(picture,p).rgb;
   vec3 x=pos(p);
   vec3 n=normalize(cross(dFdx(x),dFdy(x)));
   float occ=0.;
   if(-x.z<clip.y*.98){
    float angle=6.283*fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))));
    vec2 d=vec2(cos(angle),sin(angle));
    float size=clamp(fx*range/-x.z,5.,180.);
    for(int i=0;i<30;i++){
      float r=(float(i)+1.)/30.;
      vec2 uv=p+d*(r*r*size+1.6)/vec2(1920.,1080.);
      vec3 delta=pos(uv)-x;
      float l=length(delta);
      occ+=max(0.,dot(n,delta)/(l+.0001)-.07)*max(0.,1.-l/range);
      d=mat2(-.73737,.67549,-.67549,-.73737)*d;
    }
   }
   c*=1.-min(.62,occ*.076);
   c*=1.-.065*dot(p-.5,p-.5);
   gl_FragColor=vec4(c,1.);
   #include <colorspace_fragment>
 }`})
 post.add(new T.Mesh(new T.PlaneGeometry(2,2),pass))
 const home=model(false,true,true),blue=linework()
 scene.add(home,blue)
 const {root,levels,temp}=makeAssembly({film:true,complete:true})
 for(const a of temp)a.removeFromParent()
 scene.add(root)
 for(const lvl of levels)for(const obj of lvl.children){
  if(obj.children[1])obj.children[1].material.opacity=.075
  const geo=obj.children[0].geometry
  geo.computeBoundingBox()
  obj.userData.center=geo.boundingBox.getCenter(v())
 }
 const lot=terrain()
 lot.children.slice(27).forEach(o=>lot.remove(o))
 lot.add(border())
 const grass=texture(images[8],5,4)
 const lawn=lot.children[1].material
 lawn.map=grass;lawn.color.set(0xdcdcb8)
 scene.add(lot)
 const wood=texture(images[5],1,1),glass=texture(images[3],1,1)
 // Project oak across the boards, keep glazing aligned across the whole elevation.
 const finish=levels[20].children[0].children[0].material
 finish.onBeforeCompile=shader=>{
   shader.uniforms.oakMap={value:wood}
   shader.uniforms.reflectionMap={value:glass}
   shader.vertexShader='varying vec3 localPos;\n'+shader.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\n localPos=position;')
   shader.fragmentShader='varying vec3 localPos; uniform sampler2D oakMap,reflectionMap;\n'+shader.fragmentShader.replace('#include <color_fragment>',`
   #include <color_fragment>
   float horizontal=localPos.x+localPos.z;
   if(diffuseColor.r>diffuseColor.g*1.35 && diffuseColor.r>.17){
     vec2 st=vec2(horizontal*.43,localPos.y*.33);
     vec3 tone=texture2D(oakMap,st).rgb;
     float grain=dot(tone,vec3(.39,.46,.15));
     diffuseColor.rgb*=clamp(.65+grain*1.7,.6,1.35);
   }
   if(diffuseColor.r>.23&&diffuseColor.r<.3&&diffuseColor.b>.45){
     vec2 st=vec2(.5+horizontal*.046+vViewPosition.x*.021,.28+.181*localPos.y+vViewPosition.y*.042);
     vec3 refl=texture2D(reflectionMap,st).rgb;
     diffuseColor.rgb=(vec3(.03,.046,.057)+.52*refl)*vec3(.75,.92,1.06);
   }`)
 }
 const panel=new T.Group()
 scene.add(panel)
 function texture(image,x,y){
  const m=new T.Texture(image);m.colorSpace=T.SRGBColorSpace;m.wrapS=m.wrapT=T.RepeatWrapping;m.repeat.set(x,y);m.anisotropy=8;m.needsUpdate=true;return m
 }
 const strand=texture(images[4],1,2.92)
 const cover=new T.MeshStandardMaterial({map:strand,color:0xdfb790,bumpMap:strand,bumpScale:.0018,roughness:.7})
 const c=document.createElement('canvas');c.width=c.height=512
 const ctx=c.getContext('2d')
 ctx.fillStyle='#fffcf1';ctx.fillRect(0,0,512,512)
 let seed=574
 const random=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)
 for(let i=0;i<18000;i++){
   ctx.beginPath();ctx.arc(random()*512,random()*512,1+random()*2.2,0,7);ctx.fillStyle='rgba(155,146,136,'+random()*.23+')';ctx.fill()
 }
 const eps=texture(c,2,5)
 const core=new T.MeshStandardMaterial({map:eps,bumpMap:eps,bumpScale:.002,color:0xfff9eb})
 for(let i=-1;i<=1;i++){
   const ob=new T.Mesh(new RoundedBoxGeometry(.967,2.8,i?.012:.15,2,.002),i?cover:core)
   ob.castShadow=ob.receiveShadow=true;panel.add(ob)
 }
 const project=(x,y,z,group)=>{const a=v(x,y,z);if(group)group.localToWorld(a);a.project(camera);return [(a.x+1)*960,(1-a.y)*540]}
 function take(t){
  const plan=t<6,macro=t>=6&&t<8,close=t>=8&&t<9.5
  lot.visible=t>=10.82
  const planted=smooth(t,10.82,11.67)
  lot.position.y=-7.55*(1-planted)
  lot.scale.y=.31+.69*planted
  lot.children.at(-1).visible=planted>.32
  home.visible=plan;blue.visible=plan&&t<3.36;root.visible=t>=8;panel.visible=macro
  const r=macro?2.45:13
  Object.assign(key.shadow.camera,{left:-r,right:r,top:r,bottom:-r,near:.1,far:44})
  key.shadow.camera.updateProjectionMatrix()
  key.shadow.normalBias=macro?.001:.014
  key.position.set(...(macro?[-4,6,6]:[-7,12,6]))
  sky.intensity=macro?.92:1.55
  rim.intensity=macro?2:1.1
  floor.visible=!macro;floor.position.y=plan?-.295:lerp(-5.3,-1.55,planted)
  scene.background=new T.Color(macro?0x202323:0xf1efe9)
  function view(target,span,theta,angle,fov,shift=0){
   const d=span/(2*Math.tan(fov*Math.PI/360))
   const a=v(...target)
   camera.position.copy(a).add(v(Math.sin(theta)*Math.cos(angle),Math.sin(angle),Math.cos(theta)*Math.cos(angle)).multiplyScalar(d))
   camera.lookAt(a);camera.fov=fov;camera.near=macro?.12:.7;camera.far=macro?8:85
   camera.setViewOffset(W,H,-shift,0,W,H)
   camera.updateMatrixWorld()
  }
  if(plan){
   const a=out(t,2.2,3.98),turn=smooth(t,2.3,6.45),push=smooth(t,5.48,6.37)
   view([push*1.6,.24*a,0],13.1-1.08*a+2.32*turn-5.8*push,.02+.52*turn,-.0001+1.57-.65*turn,14+turn*12,317-218*push)
   blue.geometry.setDrawRange(0,2*Math.floor(blue.geometry.attributes.position.count*.5*out(t,1.84,2.89)))
   blue.material.opacity=1-smooth(t,2.82,3.36)
   home.visible=t>2.66
   home.children[0].scale.y=Math.max(.001,smooth(t,2.66,3.05))
   home.children[1].scale.y=Math.max(.001,smooth(t,2.81,3.68))
   home.children[3].visible=t>3.1
   for(const ob of home.children[3].children){
    ob.userData.start??=ob.position.y;ob.userData.full??=ob.scale.y
    const l=out(t,3.08+(ob.position.x+625)/2100,3.65+(ob.position.x+625)/2100)
    ob.visible=l>0;ob.scale.y=ob.userData.full*l;ob.position.y=ob.userData.start*l
   }
  }else if(macro){
   const u=(t-6)/2,lock=smooth(t,7.15,7.87)
   panel.rotation.set(-.22-.13*u,-.88-.33*u,-.36+.24*u,'ZXY')
   panel.children.forEach((m,i)=>{
     m.position.z=(i-1)*(.081+(.29+.085*out(u,0,.45))*(1-lock))
     m.position.y=.23*(i-1)*(1-lock)
   })
   view([0,.66-.29*u,0],1.7+.38*u-.22*lock,0,.18,29,309)
  }else{
   const u=(t-9.5)/2.74
   const settle=smooth(u,0,1),zoom=smooth(t,11.6,12.75)
   if(close){
    const z=(t-8)/1.5
    view([-2.8+5.25*z,2.73,1.76],6+.27*z,.94-.49*z,.49,47,0)
   }else view([4.3*zoom,2.2-.77*settle-.24*zoom,4.35*zoom],22.55-10.21*settle-11.83*zoom,.97-.73*out(u,0,1.5)-.26*zoom,.44-.217*settle-.228*zoom,21+6*settle+11*zoom,0)
   for(const [i,lvl] of levels.entries())for(const [k,obj] of lvl.children.entries()){
    const {initial,offset,center}=obj.userData
    const x=(center.x+6.6)/13.2
    obj.position.copy(initial)
    obj.visible=true
    if(i===0)obj.scale.y=close?1:1-.63*planted
    if(close){
     obj.visible=i<=11||i===18
     if(i>=10&&i<12)obj.position.y+=4*(1-smooth(t,8+x*.88,8.63+x*.88))
     else if(i>=5)obj.position.y+=3.1*(1-smooth(t,7.4+x*.95,8.23+x*.95))
    }else{
     const [d,start]=i<3?[-1.85,0]:i<5?[-.71,.02]:[5,6,7,8,9,18].includes(i)?[.64,.08]:i===17?[.67,.2]:i===20?[.58,.38]:[10,11,12,19].includes(i)?[2.26,.24]:[4.28,.39]
     const delay=i>=13&&i<=16?0:.095*x
     const q=1-smooth(u,start+delay,start+delay+.382)
     obj.position.y+=d*q
     if(i===20||i===17){obj.position.x+=offset[0]*2.05*q;obj.position.z+=offset[2]*2.05*q}
     if(i===15)obj.position.y+=q*(.72+.35*Math.cos(4*x))
    }
   }
  }
  pass.uniforms.clip.value.set(camera.near,camera.far)
  pass.uniforms.fx.value=540/Math.tan(camera.fov*Math.PI/360)
  pass.uniforms.range.value=macro?.15:close?.62:1.02
  gl.setRenderTarget(rt);gl.render(scene,camera)
  gl.setRenderTarget(null);gl.render(post,screen)
  return {pic:gl.domElement,project,anchor:project(-.08,.87,.018,panel)}
 }
 return take
}
