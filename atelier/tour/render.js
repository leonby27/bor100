import * as T from 'three'
import {makeAssembly} from '../../assemblyModel.js'
import {model} from '../../model.js'
import {interior} from '../../interior.js'
import {linework,terrain,specimen,systems,vec} from './details.js'

const clamp=x=>Math.max(0,Math.min(x,1))
const mix=(a,b,t)=>a+(b-a)*t
export function ramp(x,a,b){
 const t=clamp((x-a)/(b-a))
 return t*t*(3-2*t)
}
export const sections=[
 ['Сваи',[0,1],-2.8],['Обвязка',[2],-1.6],['Пол',[3,4],-.68],
 ['Стены',[5,6,7,8,9,17,18,20],.34],['Фермы',[10,11,12,19],2.08],
 ['Кровля',[13,14,15,16],3.7]
]
const slots=[[.08,.22],[.17,.23],[.21,.32],[.29,.43],[.38,.43],[.4,.46],[.43,.49],[.45,.63],[.47,.65],[.63,.69],[.72,.76],[.74,.81],[.77,.82],[.8,.85],[.82,.87],[.85,.94],[.9,.95],[.62,.73],[.55,.7],[.7,.74],[.91,1]]
const surface=new T.Color(0xe4edf0)

export function renderer(host){
 const gl=new T.WebGLRenderer({alpha:true,antialias:true,powerPreference:'low-power'})
 gl.shadowMap.enabled=true
 gl.shadowMap.type=T.PCFSoftShadowMap
 const scene=new T.Scene(),camera=new T.PerspectiveCamera(26,1,.04,250)
 const sun=new T.DirectionalLight(0xffefd9,2.25)
 sun.position.set(6,15,9)
 sun.castShadow=true
 Object.assign(sun.shadow.camera,{left:-14,right:14,top:14,bottom:-14,near:.1,far:48})
 sun.shadow.mapSize.set(1536,1536)
 sun.shadow.bias=-.00033;sun.shadow.normalBias=.018
 const hemi=new T.HemisphereLight(0xfffaf0,0xe1e1dc,1.66)
 const bounce=new T.DirectionalLight(0xd1e7ff,.72)
 bounce.position.set(-5,7,-10)
 const shade=new T.Mesh(new T.PlaneGeometry(90,90),new T.ShadowMaterial({opacity:.139}))
 shade.rotation.x=-Math.PI/2;shade.receiveShadow=true
 const {root,levels,temp}=makeAssembly({film:true,complete:true})
 for(const p of temp)p.removeFromParent()
 const plot=terrain(),blueprint=linework(),panel=specimen()
 const networks=systems(),shell=model(false,true,true)
 const furniture=shell.children[3]
 const base=shell.children[0]
 const curves=networks.map(o=>o.group)
 const ghost=new T.MeshBasicMaterial({transparent:true,opacity:.043,depthWrite:false,color:0x727d7b})
 const wire=new T.LineBasicMaterial({transparent:true,opacity:.08,depthWrite:false,color:0x394845})
 const dim=new T.MeshBasicMaterial({transparent:true,opacity:.08,depthWrite:false,color:0x817965})
 const highlight=new T.MeshStandardMaterial({color:0xe75e22})
 const pieces=[]
 for(const [i,g] of levels.entries()){
  const section=sections.findIndex(([,ids])=>ids.includes(i))
  for(const [j,obj] of g.children.entries()){
   const [body,lines]=obj.children
   pieces.push({i,section,obj,body,lines,ink:lines?.material,mat:body.material,j:j/Math.max(1,g.children.length-1)})
  }
 }
 const stamp=pieces.find(p=>p.obj.userData.id==='В01')
 const overhead=new T.Group()
 overhead.add(...curves)
 scene.add(sun,hemi,bounce,shade,root,plot,blueprint,panel.group,shell,overhead)
 let w,h,room,woods
 const lens=document.createElement('canvas'),ctx=lens.getContext('2d')
 host.prepend(gl.domElement,lens)
 lens.hidden=true;lens.style.pointerEvents='none'
 const ring=host.querySelector('.t-ring')
 const ray=new T.Raycaster()
 function pick(x,y){
  ray.setFromCamera(new T.Vector2(x*2-1,1-y*2),camera)
  const hit=ray.intersectObjects(pieces.filter(p=>p.obj.visible).map(p=>p.body),false)[0]
  return hit?pieces.find(p=>p.body===hit.object).section:-1
 }
 function observe(x,y,z,span,yaw,angle,fov=26){
  camera.aspect=w/h
  camera.fov=fov
  const d=span/(2*Math.tan(fov*Math.PI/360))
  camera.position.set(x+Math.sin(yaw)*Math.cos(angle)*d,y+Math.sin(angle)*d,z+Math.cos(yaw)*Math.cos(angle)*d)
  camera.lookAt(x,y,z)
  camera.updateProjectionMatrix()
  camera.updateMatrixWorld()
 }
 function fit(span,width){return Math.max(span,width*h/w)}
 function size(){
  w=host.clientWidth;h=host.clientHeight
  if(!w||!h)return false
  const ratio=Math.min(devicePixelRatio,1.7,Math.sqrt(2000000/(w*h)))
  if(gl.domElement.width!==Math.floor(w*ratio)||gl.domElement.height!==Math.floor(h*ratio)){
    gl.setDrawingBufferSize(w,h,ratio)
    lens.width=gl.domElement.width;lens.height=gl.domElement.height
  }
  return true
 }
 function draw(s,now){
  if(!size())return
  const {chapter:c,t,turn,tilt,focus,mode,layer}=s
  const explode=c===1?(s.spread??ramp(t,0,.52)):0
  const xray=c===3,plan=c===4
  const ghostView=xray&&mode===2
  const single=ghostView&&layer>=0
  gl.clippingPlanes=[]
  gl.shadowMap.enabled=!ghostView
  scene.background=null
  sun.intensity=2.25
  hemi.intensity=1.66
  shade.visible=!ghostView
  shade.position.y=-3.18-explode*2.8
  if(room)room.visible=woods.visible=false
  lens.hidden=ring.hidden=true
  shell.visible=plan
  base.visible=true
  shell.children[1].visible=false
  furniture.visible=true
  plot.visible=false
  plot.scale.y=1
  overhead.visible=xray
  for(const [i,{group,flow}] of networks.entries()){
    group.visible=!single||i===layer-3
    for(const [dot,path] of flow){
      dot.visible=!s.reduced
      const u=now*.00027%1
      path.getPoint(i===3?1-u:u,dot.position)
    }
  }
  panel.group.visible=c===2&&t<.84
  blueprint.visible=c===0&&t<.38||plan&&t<.54
  root.visible=true
  if(blueprint.visible){
   const f=plan?ramp(t,-.06,.22):ramp(t,-.14,.085)
   blueprint.geometry.setDrawRange(0,2*Math.floor(blueprint.geometry.attributes.position.count*f/2))
   blueprint.material.opacity=plan?1-ramp(t,.28,.54):1-ramp(t,.1,.38)
  }
  for(const p of pieces){
   const {i,section,obj,lines,body,mat,j}=p
   obj.position.copy(obj.userData.initial)
   obj.rotation.y=0
   obj.scale.setScalar(1)
   obj.visible=true
   body.material=mat
   if(lines){lines.visible=true;lines.material=p.ink}
   if(c===0){
    const [a,b]=slots[i],v=ramp(t,a+(b-a)*.64*j,a+(b-a)*(.36+.64*j))
    obj.visible=v>0
    if(i===0){
      obj.position.y=(1-v)*2.65
      obj.rotation.y=(1-v)*Math.PI*5
    }else{
      const [x,y,z]=obj.userData.offset
      obj.position.addScaledVector(vec(x,y,z),(1-v)*1.6)
    }
    if(v<.22)obj.scale.y=Math.max(.005,v/.22)
   }else if(c===1){
    obj.position.y+=sections[section][2]*explode
    if(i===20){
      const [x,,z]=obj.userData.offset
      obj.position.x+=x*explode*1.6;obj.position.z+=z*explode*1.6
    }
    if(focus>=0&&section!==focus){
      body.material=dim
      if(lines)lines.visible=false
    }
   }else if(c===2){
    const rise=ramp(t,.69,.79),place=ramp(t,.79+.11*j,.865+.11*j)
    obj.visible=(i<=5&&rise>0)||(i>=6&&i<=9&&place>0)
    if(i<=5)obj.position.y-=(1-rise)*3.2
    else obj.position.y+=(1-place)*1.55
    if(p===stamp){obj.visible=t>=.84;obj.position.y=0;body.material=highlight}
   }else if(xray){
    if(ghostView){
      const active=layer===0&&i===20||layer===1&&[5,6,7,8,9,18].includes(i)||layer===2&&[10,11,12,14].includes(i)||layer===8&&i<3
      if(!active){
        body.material=ghost
        obj.visible=i<=9||i===17||i===18
        if(lines)lines.material=wire
      }
    }
   }else{
    const v=ramp(t,.22,.52)
    obj.visible=[5,6,7,8,9,17,18,20].includes(i)&&v>0
    obj.scale.y=Math.max(.001,v)
   }
  }
  let pins=[]
  if(c===0){
    const rise=ramp(t,.015,.31),finish=ramp(t,.81,.97)
    if(t<.115)pins=[['12,5 м',vec(0,.04,5),0],['8 м',vec(-7.25,.04,0),1]]
    plot.visible=finish>0
    plot.position.y=-2.3*(1-finish)
    shade.position.y=mix(-3.18,-1.5,finish)
    observe(0,mix(0,.64,finish),0,fit(12.8+finish*4.5,19+finish*6),.53*rise+.29*Math.sin(t*3.1)+turn,1.56-rise*1.05+tilt)
  }
  if(c===1){
    const transition=ramp(t,0,.22)
    plot.visible=transition<1
    plot.position.y=-3.6*transition
    plot.scale.y=1-transition*.99
    shade.position.y=mix(-1.5,-3.18,transition)-explode*2.8
    observe(0,mix(.64,1.28,transition),0,mix(fit(17.3,25),fit(12.4+explode*9.4,19.5+explode*2.5),transition),mix(.542,.64-.32*t,transition)+turn,mix(.51,.36,transition)+tilt,mix(26,17,transition))
    if(explode>.25)pins=sections.map(([name,,dy],i)=>[name,vec(6.7,[-1.95,-.41,-.09,1.45,3.8,4.55][i]+dy*explode,1.45),i])
  }
  if(c===2){
    const close=ramp(t,.18,.4),cut=ramp(t,.38,.59),fly=ramp(t,.6,.84)
    const {group,origin,sides,label,router}=panel
    group.position.copy(origin).add(vec(0,1.12,-2.6).multiplyScalar(1-fly))
    group.rotation.y=.27*(1-fly)
    sides.forEach((side,i)=>side.position.z=(i?1:-1)*(.081+.68*(1-close)))
    label.visible=t>.54;label.scale.y=.306*ramp(t,.54,.595)
    router.visible=t>.35&&t<.615
    router.position.set(-.483,1.44-cut*2.88,-.85*(1-ramp(t,.35,.4)+ramp(t,.58,.615)))
    const target=group.position.clone().lerp(vec(0,.29,0),fly)
    observe(...target.toArray(),mix(fit(3.95,3.75),fit(11.4,19.4),fly),Math.PI+1.11-.48*close-.26*fly+turn,.28+.13*fly+tilt)
    if(t<.18)pins=[['ОСП · 12 мм',vec(0,.83,-.76),0],['Утеплитель · 150 мм',vec(0,-.04,0),1],['ОСП · 12 мм',vec(0,-.9,.76),2]].map(([name,v,i])=>[name,group.localToWorld(v),i])
  }
  if(xray){
    observe(0,.74,0,fit(13.3,19.1),.47-.43*t+turn,(ghostView?.85:.5)+tilt)
    if(mode===1){
     const axis=s.axis,amount=s.cut??(.1+.8*t)
     const normal=[vec(-1,0,0),vec(0,-1,0),vec(0,0,-1)][axis]
     gl.clippingPlanes=[new T.Plane(normal,mix([-6.5,-3.15,-4.5][axis],[6.5,5.5,4.5][axis],amount))]
    }
  }
  if(plan){
    const up=ramp(t,.12,.58),enter=ramp(t,.58,1),reveal=ramp(t,.36,.61)
    shade.position.y=-.23
    base.visible=t>.165
    furniture.visible=reveal>0
    furniture.scale.y=Math.max(.001,reveal)
    observe(0,0,0,fit(11.2,17.4),-.32*up,1.57-.54*up)
    if(enter>0){
     if(!room){room=interior();woods=terrain(true);scene.add(room,woods)}
     const real=ramp(t,.64,.76)
     if(real>0){
      room.visible=true
      shell.visible=root.visible=shade.visible=false
      // Peel the roof off above the camera path, then restore it from inside.
      gl.clippingPlanes=[new T.Plane(vec(0,-1,0),2.69)]
      scene.background=surface
      woods.visible=t>.86
      hemi.intensity=2.15
     }
     const start=camera.position.clone()
     const goal=vec(1.55,1.69,-.34)
     const aim=vec(3.1,1.42,2.24)
     camera.position.copy(start.lerp(goal,enter))
     if(gl.clippingPlanes.length)gl.clippingPlanes[0].constant+=12*ramp(camera.position.y,2.52,2.09)
     camera.lookAt(vec(0,0,0).lerp(aim,enter))
     camera.fov=mix(26,Math.min(96,2*Math.atan(Math.tan(.875)/camera.aspect)*180/Math.PI),enter)
     camera.updateProjectionMatrix()
    }
  }
  if(xray&&mode===0){
    const x=(s.lens?.[0]??(.27+.5*t))*w,y=(s.lens?.[1]??.48)*h
    const radius=Math.min(w,h)*s.radius
    for(const p of pieces){
      p.obj.visible=p.i<10||p.i===18
      p.body.material=ghost
      if(p.lines)p.lines.material=wire
    }
    shade.visible=false
    gl.render(scene,camera)
    const scale=lens.width/w
    ctx.setTransform(scale,0,0,scale,0,0)
    ctx.clearRect(0,0,w,h)
    ctx.save();ctx.beginPath();ctx.arc(x,y,radius,0,Math.PI*2);ctx.clip()
    ctx.fillStyle='#e7e9e3';ctx.fillRect(0,0,w,h)
    ctx.drawImage(gl.domElement,0,0,w,h);ctx.restore()
    lens.hidden=ring.hidden=false
    Object.assign(ring.style,{width:2*radius+'px',height:2*radius+'px',left:x+'px',top:y+'px'})
    for(const p of pieces){p.obj.visible=true;p.body.material=p.mat;if(p.lines)p.lines.material=p.ink}
    shade.visible=true;overhead.visible=false
  }
  gl.render(scene,camera)
  return pins.map(([name,point,i])=>{
    point.project(camera)
    return {name,i,x:clamp(point.x*.5+.5)*w,y:clamp(.5-point.y*.5)*h}
  })
 }
 return {draw,pick,canvas:gl.domElement}
}
