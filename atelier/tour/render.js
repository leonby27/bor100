import * as T from 'three'
import {walls,entryDeck,entryStep} from '../../house108/layout.js'

function ramp(t,start,end){
 const v=Math.max(0,Math.min(1,(t-start)/(end-start)))
 return v*v*(3-2*v)
}

// The garden is at negative Z in the working plan. Use metres centred on the
// house and read all partitions and openings from the same plan as the walk.
export function kit(){
 const lines=[],boxes=[],piles=[],trees=[]
 const wood=0xb57b4e,timber=0xe0b57d,ink=0x323d43,steel=0x49545a
 const box=(...args)=>boxes.push(args)
 const outline=(x,z,w,d)=>{
  for(const [a,b,c,e] of [[x,z,x+w,z],[x+w,z,x+w,z+d],[x+w,z+d,x,z+d],[x,z+d,x,z]])
   lines.push(a,.035,b,c,.035,e)
 }
 outline(-9,-3,18,6)
 outline(-2.65,-6,11.2,3)
 const metres=([x,z,w,d])=>[x/100-9,z/100-3,w/100,d/100]
 const front=metres(entryDeck),step=metres(entryStep)
 outline(...front)
 outline(...step)
 for(let i=0;i<8;i++){
  const x=-8.8+i*17.6/7
  for(const z of [-2.85,0,2.85]){
   const start=.08+i*.013+(z+3)*.008
   piles.push([start,.06,steel,x,-1.46,z,.18,2.12,.18,0,2.1])
   box(start+.045,.045,ink,x,-.4,z,.34,.06,.34)
  }
  box(.216+i*.007,.052,wood,x,-.31,0,.2,.16,5.94)
 }
 for(const z of [-2.85,0,2.85])box(.25+z*.008,.055,timber,0,-.22,z,18,.14,.22)
 for(let i=0;i<15;i++)for(let j=0;j<2;j++)
  box(.29+i*.006+j*.021,.055,0xe5c28d,-8.4+1.2*i,-.08,-1.5+j*3,1.18,.16,2.98)
 walls.forEach(([axis,x,z,len,depth,openings],i)=>{
  const side=axis==='z',outer=i<4,origin=side?z:x
  const start=outer?.43+.029*i:.54+.005*i
  function part(a,b,y,h,color,at,thickness=depth){
   if(b<=a||h<=0)return
   const c=(a+b)/200,l=(b-a)/100,d=thickness/100
   const X=(side?(x+depth/2)/100:c)-9,Z=(side?c:(z+depth/2)/100)-3
   box(at,.077,color,X,(y+h/2)/100,Z,side?d:l,h/100,side?l:d)
  }
  function panel(a,b,y,h){
   if(b<=a||!h)return
   const n=Math.ceil((b-a)/120),step=(b-a)/n
   for(let j=0;j<n;j++){
    const p=a+j*step,at=start+.087*(p-origin)/len
    part(p,p+step-.65,y,h,outer?0xd4a065:0xf5ebd7,at)
    if(outer)for(let k=p;k<p+step;k+=12)part(k,Math.min(k+11,p+step),y,h,Math.floor(k/12)%2?wood:0xbe8358,.812+.035*(p-origin)/len,23)
   }
  }
  let last=origin
  for(const [p,w,s,h] of [...openings,[origin+len,0]]){
   panel(last,p,0,270)
   const size=(p-last)/100
   if(size>0)outline((side?x:last)/100-9,(side?last:z)/100-3,side?depth/100:size,side?size:depth/100)
   if(!w)break
   panel(p,p+w,0,s)
   panel(p,p+w,s+h,270-s-h)
   if(outer){
    part(p,p+w,s,h,0x93afbb,.71,9)
    for(const a of [p,p+w-5,...(w>118?[p+w/2-2.5]:[])])part(a,a+5,s,h,ink,.71,15)
    for(const y of [s,s+h-5])part(p,p+w,y,5,ink,.71,15)
   }
   last=p+w
  }
 })
 const angle=Math.atan(.49),pitch=3.42/Math.cos(angle)
 for(let i=0;i<=18;i++){
  const at=.664+i*.003
  box(at,.061,timber,i-9,2.75,0,.13,.14,6.1)
  box(at,.061,timber,i-9,3.47,0,.1,1.46,.1)
  for(const sign of [-1,1])box(at,.061,timber,i-9,3.42,sign*1.71,.14,.18,pitch,sign*angle)
 }
 for(const sign of [-1,1]){
  for(let i=0;i<40;i++){
   const x=-9.165+i*.47,at=.755+i*.0022
   box(at,.062,ink,x,3.55,sign*1.71,.47,.105,pitch,sign*angle)
   box(at,.062,steel,x-.22,3.63,sign*1.71,.025,.048,pitch,sign*angle)
  }
  for(let j=0;j<50;j++){
   const z=-2.94+j*.12,h=1.51-.49*Math.abs(z)
   box(.747,.07,wood,sign*8.985,2.7+h/2,z,.085,h,.119)
  }
 }
 piles.push([.836,.068,ink,-1.3,4.14,-1.8,.18,1.66,.18])
 // Deck, five posts, lean-to, steps and street entrance.
 for(let i=0;i<20;i++)box(.813+i*.002,.055,wood,2.95,-.14,-3.075-i*.15,11.2,.26,.146)
 for(let i=0;i<5;i++)box(.86,.053,timber,-2.5+i*2.725,1.13,-5.87,.13,2.28,.13)
 box(.876,.07,0xd4c9b3,0,-.35,0,17.98,.49,5.98)
 // A small seating group and planters under the canopy.
 for(const x of [1.35,3.8]){
  box(.902,.057,0xe7d5b9,x,.29,-4.75,.95,.42,.8)
  box(.902,.057,0xf3ebd8,x,.62,-4.46,.95,.5,.21)
 }
 piles.push([.902,.057,wood,2.55,.26,-4.93,.54,.56,.54])
 for(const x of [-1.6,7.8]){
  piles.push([.89,.07,0xe8dece,x,.27,-5.27,.46,.54,.46])
  trees.push([.91,.067,0x557043,x,.87,-5.27,.64,.98,.64])
 }
 box(.89,.047,timber,2.95,2.25,-5.87,11.2,.16,.15)
 box(.9,.066,ink,2.95,2.48,-4.56,11.36,.1,3.16,-.098)
 for(let i=0;i<25;i++)box(.9,.066,steel,-2.62+.46*i,2.54,-4.56,.022,.035,3.16,-.098)
 box(.865,.06,wood,-1.61,-.32,-6.19,1.9,.16,.38)
 for(const [rect,height] of [[front,.58],[step,.44]]){
  const [x,z,w,d]=rect
  box(.86,.06,wood,x+w/2,-.59+height/2,z+d/2,w,height,d)
 }
 const cx=front[0]+front[2]/2
 box(.89,.06,ink,cx,2.47,3.72,front[2]+.04,.09,1.42)
 for(const x of [-1.09,-.13])box(.91,.06,ink,x,.2,3.34,.04,.42,.4)
 box(.91,.06,timber,-.61,.425,3.34,1.22,.04,.46)
 box(.91,.06,timber,-.61,.65,3.15,1.22,.32,.04)
 piles.push([.91,.06,0xe8dece,.29,.15,3.36,.38,.32,.38])
 trees.push([.91,.06,0x557043,.29,.61,3.36,.55,.72,.55])
 box(.8,.14,0x91a378,0,-.89,-1,24,.6,15,0,-2.1)
 for(const [x,z,r] of [[-10.5,4,1],[-10.6,1,.75],[-10.4,-3,.88],[10.5,-3,.78],[10.4,1,1.15],[9,4.6,.89],[-6,5,.95],[4,5,1.05]]){
  const at=.89+.01*Math.sin(x)
  piles.push([at,.085,wood,x,.5*r,z,.16,2.2*r,.16,0,-3])
  for(let j=0;j<4;j++){
   const d=(2.65-.38*j)*r
   trees.push([at,.085,[0x485c41,0x516b51,0x6a815d,0x82926a][j],x,(1.6+j*.86)*r,z,d,2.45*r,d,0,-4])
  }
 }
 return {lines,boxes,piles,trees}
}

// Instances are ordered by arrival. Only moving parts need new transforms.
function instances(scene,geometry,list){
 list.sort((a,b)=>a[0]-b[0])
 const mesh=new T.InstancedMesh(geometry,new T.MeshStandardMaterial({roughness:.83}),list.length)
 mesh.frustumCulled=false
 mesh.castShadow=mesh.receiveShadow=true
 mesh.instanceMatrix.setUsage(T.DynamicDrawUsage)
 scene.add(mesh)
 const matrix=new T.Matrix4(),scale=new T.Vector3(),last=new Float32Array(list.length).fill(-1)
 list.forEach((item,i)=>mesh.setColorAt(i,new T.Color(item[2])))
 return t=>{
  let i=0,dirty=false
  for(;i<list.length;i++){
   const [start,duration,,x,y,z,w,h,d,angle=0,offset=1.25]=list[i]
   if(t<=start)break
   const v=ramp(t,start,start+duration)
   if(last[i]===v)continue
   last[i]=v
   matrix.makeRotationX(angle).scale(scale.set(w,h*Math.min(1,v*5),d))
   matrix.setPosition(x,y+(1-v)*offset,z)
   mesh.setMatrixAt(i,matrix)
   dirty=true
  }
  mesh.count=i
  if(dirty)mesh.instanceMatrix.needsUpdate=true
 }
}

export function renderer(host){
 const gl=new T.WebGLRenderer({alpha:true,antialias:true,powerPreference:'low-power'})
 gl.shadowMap.enabled=true
 gl.shadowMap.autoUpdate=false
 gl.shadowMap.type=T.PCFSoftShadowMap
 const scene=new T.Scene(),camera=new T.PerspectiveCamera(24,1,.1,180)
 const sun=new T.DirectionalLight(0xffefd9,2.25)
 sun.position.set(6,15,-9)
 sun.castShadow=true
 Object.assign(sun.shadow.camera,{left:-16,right:16,top:16,bottom:-16,near:.1,far:48})
 sun.shadow.mapSize.set(1024,1024)
 sun.shadow.bias=-.00033;sun.shadow.normalBias=.018
 const shade=new T.Mesh(new T.PlaneGeometry(90,90),new T.ShadowMaterial({opacity:.139}))
 shade.rotation.x=-Math.PI/2;shade.position.y=-2.55;shade.receiveShadow=true
 scene.add(sun,new T.HemisphereLight(0xfffaf0,0xe1e1dc,1.97),shade)
 const {lines,boxes,piles,trees}=kit()
 const update=[instances(scene,new T.BoxGeometry(),boxes),instances(scene,new T.CylinderGeometry(.5,.5,1,12),piles),instances(scene,new T.ConeGeometry(.5,1,10),trees)]
 const geometry=new T.BufferGeometry()
 geometry.setAttribute('position',new T.Float32BufferAttribute(lines,3))
 const plan=new T.LineSegments(geometry,new T.LineBasicMaterial({color:0x233434,transparent:true}))
 scene.add(plan)
 host.prepend(gl.domElement)
 let previous
 return (t,turn,tilt)=>{
  const w=host.clientWidth,h=host.clientHeight
  if(!w||!h)return
  const ratio=Math.min(devicePixelRatio,1.6,Math.sqrt(1400000/(w*h)))
  if(gl.domElement.width!==Math.floor(w*ratio)||gl.domElement.height!==Math.floor(h*ratio))gl.setDrawingBufferSize(w,h,ratio)
  plan.material.color.setHex(document.documentElement.dataset.theme==='dark'?0xf4efe2:0x233434)
  if(previous!==t){
   previous=t
   update.forEach(fn=>fn(t))
   plan.visible=t<.42
   geometry.setDrawRange(0,2*Math.floor(lines.length/6*ramp(t,-.28,.065)))
   plan.material.opacity=1-ramp(t,.1,.42)
   gl.shadowMap.needsUpdate=true
  }
  const rise=ramp(t,.02,.36),finish=ramp(t,.77,.98)
  const yaw=Math.PI-.48*rise+turn,angle=Math.max(.12,Math.min(1.569,1.56-.98*rise-.27*finish+tilt))
  const y=rise*.55+finish*.46,z=-.6-finish*.4
  camera.aspect=w/h
  const span=Math.max(12+rise*3+finish*3,(21+rise*2+finish*7)/camera.aspect)
  const d=span/(2*Math.tan(camera.fov*Math.PI/360))
  camera.position.set(Math.sin(yaw)*Math.cos(angle)*d,y+Math.sin(angle)*d,z+Math.cos(yaw)*Math.cos(angle)*d)
  camera.lookAt(0,y,z)
  camera.updateProjectionMatrix()
  gl.render(scene,camera)
 }
}
