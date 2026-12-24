import {GLTFExporter} from 'three/addons/exporters/GLTFExporter.js'
import * as T from 'three'
import {OrbitControls} from 'three/addons/controls/OrbitControls.js'
import {makeAssembly,targets} from './assemblyModel.js'
import {steps} from './assemblySteps.js'

const V=(...x)=>new T.Vector3(...x)
const clamp=(x,a,b)=>Math.max(a,Math.min(x,b))
const ease=k=>k*k*(3-2*k)
export function sceneView(host,labels,zoomText){
 const renderer=new T.WebGLRenderer({antialias:true,alpha:true,preserveDrawingBuffer:true})
 renderer.setPixelRatio(Math.min(window.devicePixelRatio,2))
 renderer.shadowMap.enabled=true;renderer.shadowMap.type=T.PCFSoftShadowMap
 host.prepend(renderer.domElement)
 const scene=new T.Scene(),camera=new T.OrthographicCamera(-9,9,7,-7,.05,110),ctl=new OrbitControls(camera,renderer.domElement)
 ctl.minZoom=.42;ctl.maxZoom=8;ctl.minPolarAngle=.045;ctl.maxPolarAngle=Math.PI*.63
 const {root,levels,temp}=makeAssembly()
 scene.add(root,new T.HemisphereLight(0xfffcf4,0xe6e1d7,1.87))
 const light=new T.DirectionalLight(0xfff6e8,2.21)
 light.position.set(-7,14,9);light.castShadow=true;light.shadow.mapSize.set(1536,1536)
 Object.assign(light.shadow.camera,{left:-14,right:14,top:15,bottom:-14,near:.1,far:48});light.shadow.normalBias=.019;light.shadow.bias=-.0003
 scene.add(light)
 const base=new T.Mesh(new T.PlaneGeometry(90,90),new T.ShadowMaterial({opacity:.15}))
 base.rotation.x=-Math.PI*.5;scene.add(base)
 let site=new T.Group();scene.add(site)
 let soil=new T.Mesh(new T.BoxGeometry(13.75,.038,9.25),new T.MeshStandardMaterial({color:0xc2ccbd,transparent:true,opacity:.46,depthWrite:false,roughness:1}))
 soil.position.y=-1.24;site.add(soil)
 function stroke(points,dash=false,c=0x5c726d,opacity=.55){
   let mat=dash?new T.LineDashedMaterial({color:c,dashSize:.14,gapSize:.11,transparent:true,opacity}):new T.LineBasicMaterial({color:c,transparent:true,opacity})
   let m=new T.Line(new T.BufferGeometry().setFromPoints(points.map(a=>V(...a))),mat)
   m.computeLineDistances();site.add(m);return m
 }
 let grid=[]
 for(let i=0;i<6;i++)grid.push(stroke([[-6.1+i*2.44,-1.2,-4.8],[-6.1+i*2.44,-1.2,4.8]],true))
 for(let i=0;i<4;i++)grid.push(stroke([[-7.15,-1.2,-3.85+i*7.7/3],[7.15,-1.2,-3.85+i*7.7/3]],true))
 stroke([[-6.875,-1.217,-4.625],[6.875,-1.217,-4.625],[6.875,-1.217,4.625],[-6.875,-1.217,4.625],[-6.875,-1.217,-4.625]])
 const groundCut=[new T.Plane(V(0,1,0),1.255)]
 let stage=0,progress=1,spread=false,showTags=true,focus=-1,ready=false,havePose=false,W=1,H=1
 const hiddenRoof=()=>stage===18||stage===19
 function gap(i){
   if(!spread)return 0
   const gaps=[0,.66,1.18,1.91,1.91,2.32,2.85,2.85,2.85,3.38,4,4,4,4.7,5.25,5.86,6.45,2.85,2.85,3.8,2.85]
   return gaps[i]
 }
 function pose(s,p=1,exp=spread){
   stage=s;progress=p;spread=exp
   for(let [i,level] of levels.entries()){
    level.visible=i<=s&&!(hiddenRoof()&&i>=10&&i<=16)
    if(!level.visible)continue
    level.position.y=gap(i)
    for(let [j,m] of level.children.entries()){
     let {initial,offset,turn}=m.userData
     if(!initial)continue
     let length=level.children.length,dur=length>14?.23:length>6?.38:length>1?.62:1
     let t=i===s?clamp((p-j/Math.max(1,length-1)*(1-dur))/dur,0,1):1
     m.visible=t>0
     let f=1-ease(t)
     m.position.copy(initial)
     if(t<1)m.position.addScaledVector(V(...offset),f)
     if(turn)m.rotation.y=-f*Math.PI*12
     if(spread&&i===17)m.position.addScaledVector(V(...offset),.48)
     if(spread&&i===20)m.position.addScaledVector(V(...offset),1.85)
    }
   }
   for(let m of temp)if(s>11||s===11&&p>=1)m.visible=false
   grid.forEach(m=>m.visible=s<=2)
   soil.material.opacity=s<3?.46:1;soil.material.depthWrite=s>=3
   renderer.clippingPlanes=s<3||spread?[]:groundCut
   base.position.y=s<3||spread?-3.18:-1.25
   havePose=true
 }
 function bounds(){
   let y0=stage<3||spread?-3.16:-1.25
   let y1=[-.45,-.46,-.2,.1,.53,.2,2.8,2.8,2.8,2.87,5,5,5,5,5,5,5.22,5.22,2.82,3.04,5.22][stage]
   return [y0,y1+Math.max(gap(stage),stage>=16&&!hiddenRoof()?gap(16):0)]
 }
 function fit(){
   let [min,max]=bounds(),r=W/H
   let h=stage<6?11.7:(stage<=9||hiddenRoof())?12.6:12.4
   if(spread)h+=Math.max(.5,(max-min-5)*.79)
   let span=Math.max((spread&&stage>=17?20.5:17.65)/r,h)/2
   Object.assign(camera,{top:span,bottom:-span,left:-span*r,right:span*r})
   camera.updateProjectionMatrix()
 }
 function home(which=-1){
   focus=which
   let [min,max]=bounds()
   let dir=stage<3?[8.5,9.7,15]:stage<6||hiddenRoof()?[8,13,16]:stage===6?[10,12,-16]:stage===7?[8,14,15]:stage===10?[15,7,10]:stage<13?[11,7,15]:[10,8.2,16]
   let aim=V(0,(min+max)/2,0)
   if(which!==-1){
     aim=anchor(which)
     if(stage<3)dir=[8,4,18]
     if(stage===4||stage===5||hiddenRoof())dir=[7,18,8]
     if(stage===7)dir=[-10,9,-14]
     if(stage===6)dir=which?[8,6,-6]:[-10,7,15]
     if(stage===8&&which||stage===17&&which||stage===20&&which)dir=[20,6,9]
     if(stage===10)dir=[14,5,3]
     if(stage>=11&&stage<=16)dir=[6,11,16]
   }
   ctl.target.copy(aim);camera.position.copy(aim).add(V(...dir))
   camera.zoom=which===-1?1:stage<=2?3.7:2.55
   fit();ctl.update();draw()
 }
 function anchor(i){
   let a=V(...targets[stage][i]),key=stage
   if(stage===1&&i===1)key=0
   if(stage===3&&i===1)key=2
   if(stage===5&&i===1)key=3
   a.y+=gap(key)
   if(spread&&stage===17)a[i?'x':'z']+=.86
   if(spread&&stage===20)a[i?'x':'z']+=1.85
   return a
 }
 function labelLayout(){
   let boxes=[],lineHtml=''
   for(let i of [0,1]){
    let el=labels[i],a=anchor(i).project(camera)
    let x=(a.x+1)*W/2,y=(1-a.y)*H/2
    el.hidden=!showTags||progress<.997||x<3||x>W-3||y<3||y>H-3||focus!==-1&&focus!==i
    if(el.hidden)continue
    let w=el.offsetWidth,h=el.offsetHeight
    let dx=x<W*.5?-1:1,dy=(i===0?-1:1)
    if(y>H*.68)dy=-1
    if(y<H*.32)dy=1
    let bx=clamp(x+dx*(W<560?38:79)-w/2,4,W-w-4),by=clamp(y+dy*(W<560?51:81)-h/2,4,H-h-4)
    if(boxes.some(b=>!(b.x+b.w+6<bx||bx+w+6<b.x||Math.abs(b.y-by)>h+4)))by=clamp(y-dy*68-h/2,4,H-h-4)
    boxes.push({x:bx,y:by,w})
    el.style.transform='translate('+bx+'px,'+by+'px)'
    lineHtml+='<path d="M'+x+' '+y+' L'+(bx+w/2)+' '+(by+h/2)+'" fill="none" stroke="#98451e" stroke-width="1.3"/><circle cx="'+x+'" cy="'+y+'" r="5" fill="#e45b24" stroke="white" stroke-width="2"/>'
   }
   host.querySelector('.leaders').innerHTML=lineHtml
   zoomText.textContent=Math.round(camera.zoom*100)+'%'
 }
 function draw(){
   if(!ready||!havePose)return
   renderer.render(scene,camera);labelLayout()
 }
 function resize(){W=host.clientWidth;H=host.clientHeight;if(!W||!H)return
   renderer.setSize(W,H);ready=true;fit();draw()}
 const obs=new ResizeObserver(resize);obs.observe(host)
 ctl.addEventListener('change',draw);resize()
 return {
  update(s,p,exp=false,reset=false){
   let change=s!==stage||exp!==spread||!havePose
   pose(s,p,exp)
   if(change||reset)home();else draw()
  },
  async exportGLB(){
    let snapshot=root.clone(true)
    for(let g of snapshot.children)for(let part of g.children)part.children.filter(o=>o.isLineSegments).forEach(o=>part.remove(o))
    return new GLTFExporter().parseAsync(snapshot,{binary:true,onlyVisible:true})
  },
  home:()=>home(),focus:i=>home(focus===i?-1:i),
  zoom(f){camera.zoom=clamp(camera.zoom*f,.42,8);camera.updateProjectionMatrix();draw()},
  labels(b){showTags=b;draw()},
  dispose(){obs.disconnect();ctl.dispose();scene.traverse(o=>{o.geometry?.dispose();o.material?.dispose()});light.shadow.dispose();renderer.dispose();renderer.forceContextLoss()}
 }
}
