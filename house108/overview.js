import {applyPatterns} from './patterns.js'
import {starter,area,mid,span} from './stage.js'
import * as T from 'three'
import {OrbitControls} from 'three/addons/controls/OrbitControls.js'
import {GLTFExporter} from 'three/addons/exporters/GLTFExporter.js'
import {interior} from './interior.js'
import {doors} from './doors.js'

export function overview(state){
 const house=new T.Group()
 house.name='Бор '+area+' · 01В'
 const shell=interior(true,false,state)
 applyPatterns(shell)
 house.add(shell)
 if(state.roof||!state.cut)house.add(doors())
 return house
}

function dispose(root){
 root.traverse(o=>{o.geometry?.dispose();o.material?.map?.dispose();o.material?.dispose();o.shadow?.dispose()})
}

export async function glb(wide){
 const build=wide?.overview??overview
 const house=build({roof:true,furn:true,cut:false})
 try{return await new GLTFExporter().parseAsync(house,{binary:true})}
 finally{dispose(house)}
}

export function display(container,state,report,wide){
 const build=wide?.overview??overview
 const renderer=new T.WebGLRenderer({antialias:true,alpha:true,preserveDrawingBuffer:true})
 renderer.setPixelRatio(Math.min(window.devicePixelRatio,2))
 container.replaceChildren(renderer.domElement)
 renderer.shadowMap.enabled=true
 renderer.shadowMap.type=T.PCFSoftShadowMap
 const scene=new T.Scene(),camera=new T.OrthographicCamera(-12,12,8,-8,.1,150)
 let house=build(state)
 scene.add(house,new T.HemisphereLight(0xfffaff,0xffeee0,1.86))
 const sun=new T.DirectionalLight(0xfff1df,2.1)
 sun.position.set(-5,14,7)
 sun.castShadow=true
 sun.shadow.mapSize.set(2048,2048)
 Object.assign(sun.shadow.camera,{left:-13,right:13,top:13,bottom:-13,near:.1,far:47})
 sun.shadow.normalBias=.018
 scene.add(sun)
 const plane=new T.Mesh(new T.PlaneGeometry(90,90),new T.ShadowMaterial({opacity:.14}))
 plane.rotation.x=-Math.PI/2
 plane.position.y=-.31
 plane.receiveShadow=true
 scene.add(plane)
 const ctl=new OrbitControls(camera,renderer.domElement)
 ctl.maxPolarAngle=1.53
 ctl.minZoom=.42
 ctl.maxZoom=5
 function draw(){renderer.render(scene,camera);report(camera.zoom)}
 function home(){
  const offset=((wide?.mid??mid)-900)/100
  camera.position.set(offset+6,state.roof?10:25,17)
  ctl.target.set(offset,state.roof?1.7:.6,-.42)
  camera.zoom=1
  camera.updateProjectionMatrix()
  ctl.update()
  draw()
 }
 function fit(){
  const w=container.clientWidth,h=container.clientHeight
  if(!w||!h)return
  const r=w/h,d=wide?Math.max((wide.span/100+5)/r,16)/2:(starter?Math.max(10.3/r,12.4):Math.max((span/100+4.4)/r,15))/2
  Object.assign(camera,{top:d,bottom:-d,left:-d*r,right:d*r})
  camera.updateProjectionMatrix()
  renderer.setSize(w,h)
  draw()
 }
 ctl.addEventListener('change',draw)
 const obs=new ResizeObserver(fit)
 obs.observe(container)
 home()
 fit()
 return {
  home,
  update(){
   scene.remove(house)
   dispose(house)
   house=build(state)
   scene.add(house)
   draw()
  },
  scale(f){camera.zoom=T.MathUtils.clamp(camera.zoom*f,.42,5);camera.updateProjectionMatrix();draw()},
  dispose(){obs.disconnect();ctl.dispose();dispose(scene);renderer.dispose()}
 }
}
