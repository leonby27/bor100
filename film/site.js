import * as T from 'three'
import {move} from './story.js'

function terrain(){
 const soil=new T.MeshStandardMaterial({roughness:1})
 soil.onBeforeCompile=s=>{
  s.vertexShader='varying vec3 groundPos;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\ngroundPos=(modelMatrix*vec4(position,1.)).xyz;')
  s.fragmentShader=`varying vec3 groundPos;
    float hash(vec2 p){
      vec3 a=fract(vec3(p.xyx)*.1031);
      a+=dot(a,a.yzx+33.33);
      return fract((a.x+a.y)*a.z);
    }
    float grain(vec2 p){
      vec2 i=floor(p),f=fract(p);
      f=f*f*(3.-2.*f);
      return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+1.),f.x),f.y);
    }
  `+s.fragmentShader.replace('#include <color_fragment>',`
    vec3 pos=groundPos;
    vec2 p=vec2(pos.x+pos.z,pos.y+pos.z*.15);
    if(pos.y> -1.241)p=pos.xz;
    float grit=grain(p*115.);
    float g=grain(p*12.);
    float h=-pos.y-1.24+.07*(grain(p*2.)-.5)+.013*(grit-.5);
    vec3 col=mix(vec3(.185,.103,.057),vec3(.39,.23,.123),smoothstep(.2,.52,h));
    col=mix(col,vec3(.565,.361,.194),smoothstep(.85,1.05,h+.085*sin(p.x*3.)));
    col=mix(col,vec3(.37,.218,.14),smoothstep(1.47,1.57,h-.05*sin(p.x*4.)));
    if(h<.046||pos.y> -1.241) col=mix(vec3(.195,.244,.092),vec3(.43,.48,.235),grain(p*3.));
    diffuseColor.rgb=col*(.66+.23*g+.3*grit+.18*grain(p*54.)+.14*grain(p*vec2(6.,48.)));
    if(h>.08&&grain(p*vec2(27.,43.))>.85)diffuseColor.rgb*=1.6;
  `)
 }
 return soil
}
export function makeSite(scene){
 const origin=3.66,front=3.85
 const block=new T.Mesh(new T.BoxGeometry(),terrain())
 block.receiveShadow=true;scene.add(block)
 const floor=new T.Mesh(new T.PlaneGeometry(),new T.ShaderMaterial({
  transparent:true,depthWrite:false,
  vertexShader:`varying vec2 vUv;
    void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
  fragmentShader:`varying vec2 vUv;
    void main(){
      vec2 edge=max(abs(vUv-.5)-vec2(.385),0.);
      gl_FragColor=vec4(.20,.15,.11,.26*(1.-smoothstep(.0,.115,length(edge))));
    }`
 }))
 floor.rotation.x=-Math.PI/2;floor.position.y=-3.41;floor.receiveShadow=true;scene.add(floor)
 const survey=new T.Group();scene.add(survey)
 const points=[]
 for(let i=0;i<6;i++)points.push(-6.1+i*2.44,-1.23,-4.32,-6.1+i*2.44,-1.23,3.85)
 for(let z of [-3.85,-3.85/3,3.85/3,3.85])points.push(-6.65,-1.23,z,6.65,-1.23,z)
 const axes=new T.LineSegments(new T.BufferGeometry().setAttribute('position',new T.Float32BufferAttribute(points,3)),new T.LineDashedMaterial({color:0xffffff,dashSize:.14,gapSize:.09}))
 axes.computeLineDistances();survey.add(axes)
 const markers=new T.InstancedMesh(new T.RingGeometry(.14,.18,40),new T.MeshBasicMaterial({color:0xffe6bf}),24)
 for(let k=0;k<24;k++)markers.setMatrixAt(k,new T.Matrix4().makeRotationX(-Math.PI/2).setPosition(-6.1+k%6*2.44,-1.231,-3.85+Math.floor(k/6)*7.7/3))
 survey.add(markers)
 const detail=new T.Group();scene.add(detail)
 const orange=new T.MeshBasicMaterial({color:0xfa6326,side:T.DoubleSide})
 const onTop=(obj,x,y,z)=>{detail.add(obj);obj.position.set(x,y,z);return obj}
 const target=onTop(new T.Mesh(new T.RingGeometry(.29,.326,64),orange),origin,-1.229,front)
 target.rotation.x=-Math.PI/2
 const string=new T.MeshBasicMaterial({color:0xffddaa})
 const timber=new T.MeshStandardMaterial({color:0xe1b77c})
 for(const d of [-1,1]){
  const x=origin+d*1.25,z=front-.53
  const peg=onTop(new T.Mesh(new T.BoxGeometry(.061,.34,.061),timber),x,-1.1,z)
  peg.castShadow=true
  onTop(new T.Mesh(new T.BoxGeometry(.063,.08,.063),orange),x,-.965,z)
  onTop(new T.Mesh(new T.BoxGeometry(.01,.01,1.38),string),x,-1.03,z-.69)
 }
 onTop(new T.Mesh(new T.BoxGeometry(2.5,.008,.008),string),origin,-1.03,front-.53)
 // Sparse grass at the edge of the section, with a repeatable silhouette.
 let seed=3819
 const rand=()=>((seed=seed*16807%2147483647)/2147483647)
 const stems=[]
 for(let i=0;i<1300;i++){
  const x=origin+(rand()-.5)*3,z=front-rand()*2.13,h=.017+.06*rand()
  if(Math.hypot(x-origin,z-front)<.41)continue
  stems.push(x,-1.24,z,x+.018,-1.24,z,x+(rand()-.5)*.045,-1.24+h,z+.024)
 }
 detail.add(new T.Mesh(new T.BufferGeometry().setAttribute('position',new T.Float32BufferAttribute(stems,3)),new T.MeshStandardMaterial({color:0x869254,side:T.DoubleSide})))
 const twist=new T.Group();scene.add(twist)
 const arc=new T.Mesh(new T.TorusGeometry(.35,.012,8,66,Math.PI*1.51),orange)
 arc.rotation.x=-Math.PI/2;twist.add(arc)
 const head=new T.Mesh(new T.ConeGeometry(.053,.133,16),orange)
 head.position.set(.03,0,.35);head.rotation.z=-Math.PI/2;twist.add(head)
 return function update(i,t,rise){
  const u=i?1:move(t,.515,.72),extend=i?1:move(t,.78,1)
  const left=T.MathUtils.lerp(origin-1.54,-6.98,u),right=T.MathUtils.lerp(origin+1.54,6.98,u)
  const back=T.MathUtils.lerp(front-2.2,-4.67,u)
  const edge=front+.41*(1-(i?1:move(t,.07,.29)))+.82*extend
  block.scale.set(right-left,2.16,edge-back)
  block.position.set((right+left)/2,-2.32,(back+edge)/2)
  floor.position.x=block.position.x;floor.position.z=block.position.z
  floor.scale.set((right-left)*1.25,(edge-back)*1.26,1)
  detail.visible=!i&&t<.62
  survey.visible=(!i&&t>.718)||i===1||i===2&&t<.5
  twist.visible=!i&&t<.44
  twist.position.set(origin,.86*rise-1.03,front)
  twist.rotation.y=t*27+.58
  target.visible=t<.18
 }
}
