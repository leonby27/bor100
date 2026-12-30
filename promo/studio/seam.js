import * as T from 'three'
import {box,shape,group,surface,deg,shadow,ease,mix,rng,batch} from './parts.js'

// The upper beads are separate hinged strips. Model units are metres.
// Both returned edges run continuously from the ridge to the drip edge.
function strip(parent,mat,x,y,width,angle,length){
 const hinge=group(parent,x,y,0)
 hinge.rotation.z=angle
 box(hinge,mat,width/2,0,0,width+.001,.0026,length,.0012)
 return hinge
}
export function seam(parent,m){
 const root=group(parent),slope=group(root)
 slope.rotation.x=26*deg
 const sheet=m.metal.clone()
 sheet.color.set(0x485363);sheet.metalness=.64;sheet.roughness=.28
 // Broad strip-light reflections make the profile readable as the camera moves.
 sheet.onBeforeCompile=shader=>{
  shader.vertexShader='varying vec3 sheetP;\n'+shader.vertexShader.replace('#include <project_vertex>', '#include <project_vertex>\n sheetP=(modelMatrix*vec4(transformed,1.)).xyz;')
  shader.fragmentShader='varying vec3 sheetP;\n'+shader.fragmentShader.replace('#include <opaque_fragment>', `
   vec3 R=reflect(normalize(vViewPosition),normal);
   float band=sheetP.x+.35*sheetP.z-.48*R.x+.22*R.y;
   float strip=.28*exp(-pow(abs(band+.48)*6.,2.))+.18*exp(-pow(abs(band-.22)*14.,2.));
   float grain=fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711,.005837))));
   outgoingLight=outgoingLight*(.76+grain*.052)+vec3(.62,.81,1.)*strip;
   #include <opaque_fragment>`)
 }
 const edge=surface(0x89919a,{metalness:.66,roughness:.26})
 const pad=surface(0x2d353b),base=group(slope)
 for(let i=0;i<9;i++){
  const wood=m.oak.clone()
  wood.map=m.grain.clone();wood.map.repeat.set(1,.15);wood.map.offset.y=.02*i
  box(base,wood,0,-.025,(i-4)*.123,.87,.032,.121,.0015)
 }
 box(base,pad,0,-.006,0,.874,.006,1.106,.001)
 batch(base)
 const left=group(slope),right=group(slope)
 const len=1.124
 for(const [side,node] of [[-1,left],[1,right]]){
  box(node,sheet,.22*side,0,0,.438,.004,len,.0015)
  box(node,sheet,.437*side,.019,0,.004,.041,len,.001)
  box(node,edge,.22*side,-.009,len/2,.436,.021,.003,.0014)
  box(node,sheet,.22*side,-.019,len/2-.006,.436,.003,.012,.001)
 }
 // One pre-formed return, then an outer lip curling around it.
 box(left,sheet,-.002,.029,0,.0036,.059,len,.0014)
 box(left,sheet,-.012,.058,0,.023,.003,len,.0013)
 box(right,sheet,.002,.0315,0,.0036,.064,len,.0014)
 const lid=strip(right,sheet,.002,.063,.029,Math.PI,len)
 const hook=strip(lid,edge,.029,0,.017,0,len)
 const fold=strip(hook,sheet,.017,0,.018,0,len)
 const clip=group(slope)
 for(let z of [-.39,.06,.42]){
  box(clip,edge,.024,-.004,z,.046,.002,.049)
  box(clip,edge,0,.026,z,.001,.05,.049)
  shape(clip,new T.CylinderGeometry(.006,.006,.003,16),pad,.03,-.0006,z)
 }
 shadow(root,0,-.36,0,1.59,1.45,.54,'#0e1a25')
 const water=new T.MeshPhysicalMaterial({color:0xa7cee8,metalness:.36,roughness:.08,clearcoat:1,transparent:true,opacity:.77,envMapIntensity:2})
 const count=105,rand=rng(245),drops=new T.InstancedMesh(new T.SphereGeometry(1,12,8),water,count)
 const temp=new T.Object3D()
 const pts=Array.from({length:count},(_,i)=>({x:(i%2?1:-1)*(.039+rand()*.382),z:rand(),r:.0016+rand()**3*.008,s:rand()}))
 slope.add(drops);drops.frustumCulled=false
 return {root,frame(t,seconds){
  const move=1-ease(t,.08,.42)
  right.position.set(.085*move,.148*move,0)
  lid.rotation.z=Math.PI-move*.54
  hook.rotation.z=mix(-.27,Math.PI/2,ease(t,.39,.61))
  fold.rotation.z=mix(0,Math.PI/2,ease(t,.6,.77))
  const rain=ease(t,.72,.82)
  drops.visible=rain>.01
  if(drops.visible){
   pts.forEach(({x,z,r,s},i)=>{
    const u=(z+seconds*(.04+s*.24)*(r/.008)+t*.5)%1
    temp.position.set(x,.0024,-.54+u*1.091)
    const v=r*rain*Math.min(1,16*u,22*(1-u))
    temp.scale.set(v,v*.74,v*(1.15+s));temp.updateMatrix()
    drops.setMatrixAt(i,temp.matrix)
   })
   drops.instanceMatrix.needsUpdate=true
  }
  const macro=ease(t,.3,.58)-ease(t,.75,.98)
  const pin=t<.28?['Кромка листа',right.position.x+.002,right.position.y+.063,.29]:
    t<.69?['Сгиб металла',-.021,.063,.553]:['Продольный шов',.002,.062,.40]
  const point=new T.Vector3(...pin.slice(1)).applyEuler(slope.rotation)
  const target=new T.Vector3(-.012*macro,.04,.555*macro).applyEuler(slope.rotation)
  return {yaw:(-27+18*macro+9*t)*deg,pitch:(19-38*macro+4*t)*deg,
   height:1.4-1.19*macro,width:1.58-1.25*macro,target:target.toArray(),pin:[pin[0],...point.toArray()],live:rain>0}
 }}
}
