import {hasLeft,hasRight} from './stage.js'
import {opening} from './windows.js'
import {applied} from './placement.js'
import * as T from 'three'
import {Reflector} from 'three/addons/objects/Reflector.js'

// Layered landscape prints. Preserve the proportions of the frame, even when
// the picture plane is portrait rather than landscape.
export function printTexture(warm){
  const sheet=document.createElement('canvas'),ctx=sheet.getContext('2d')
  sheet.width=sheet.height=640
  let seed=warm?813:613
  const rnd=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)
  const palette=warm?['#ead9bd','#c66e41','#d5986c','#b47550','#8d583f','#574735','#30362e']:
    ['#e5e3d8','#dfae77','#bdc6b8','#96a59c','#6d857e','#49635e','#263f3b']
  ctx.fillStyle=palette[0];ctx.fillRect(0,0,640,640)
  ctx.fillStyle=palette[1];ctx.beginPath();ctx.arc(warm?406:222,202,warm?93:64,0,Math.PI*2);ctx.fill()
  for(let i=0;i<5;i++){
    ctx.fillStyle=palette[i+2]
    let dy=0
    for(let x=0;x<640;x++){
      dy=dy*.97+rnd()*3-1.5
      const y=275+61*i+Math.sin(x*.012+i*2.7)*54+Math.cos(x*.033+i*.82)*15+dy
      ctx.fillRect(x,y,1,640-y)
      if(!warm&&i>1&&rnd()<.15){
        const h=i*i*(.9+rnd()*3)
        ctx.beginPath();ctx.moveTo(x,y-h);ctx.lineTo(x-h*.14,y+7);ctx.lineTo(x+h*.14,y+7);ctx.fill()
      }
    }
  }
  for(let i=0;i<54000;i++){
    ctx.fillStyle=rnd()>.5?'#ffffff20':'#48352617';ctx.fillRect(rnd()*640,rnd()*640,1.3,1.3)
  }
  const map=new T.CanvasTexture(sheet)
  map.colorSpace=T.SRGBColorSpace
  return map
}

// Do not render a second scene from behind a wall or from another mirror.
export function roomReflections(scene,custom){
  function mirror(x,z,y,w,h,angle,amount,room,shape){
    const shader={...Reflector.ReflectorShader}
    const pane=amount===0
    if(pane){
      shader.vertexShader='varying vec3 eye;\n'+shader.vertexShader.replace('void main() {',`void main() {
        eye=cameraPosition-(modelMatrix*vec4(position,1.)).xyz;
      `)
      shader.fragmentShader='varying vec3 eye;\n'+shader.fragmentShader.replace('blendOverlay( base.rgb, color ), 1.0',`
        base.rgb*vec3(.91,.97,1.)+vec3(.024,.031,.038),
        .084+.67*pow(1.-abs(normalize(eye).${Math.abs(angle)===Math.PI/2?'x':'z'}),4.)
      `)
    }else{
      shader.fragmentShader=shader.fragmentShader.replace('blendOverlay( base.rgb, color )',`mix(color,base.rgb,${amount})`)
    }
    const geo=shape??new T.PlaneGeometry(w/100,h/100)
    const surface=new Reflector(geo,{
      textureWidth:pane?448:768,textureHeight:pane?288:480,multisample:0,color:0x101419,shader,clipBias:.001
    })
    surface.layers.set(1)
    if(pane)Object.assign(surface.material,{transparent:true,depthWrite:false})
    surface.position.set((x-900)/100,y/100,(z-300)/100)
    surface.rotation.y=angle
    const render=surface.onBeforeRender
    surface.onBeforeRender=function(renderer,scene,camera){
      if(renderer.getRenderTarget()&&!renderer.getRenderTarget().walkPrimary)return
      render.call(this,renderer,scene,camera)
    }
    surface.userData={room,amount}
    scene.add(surface)
    return {surface,room}
  }
  function gardenGlass(id,room){
    const [p,w,s,h]=opening(applied,id)
    return mirror(p+w/2,11,s+h/2,w-10,h-10,0,0,room)
  }
  function suiteGlass(){
    const [p,w,s,h]=opening(applied,'win.suite')
    return mirror(1788,p+w/2,s+h/2,w-10,h-10,-Math.PI/2,0,8)
  }
  const mirrors=custom?custom.map(args=>mirror(...args)):[
    mirror(623.1,503,145,86,106,Math.PI/2,.87,6),
    !hasRight?mirror(936.9,450,166,56,91,-Math.PI/2,.91,10):mirror(1395,576.85,166,57,91,Math.PI,.91,10),
    mirror(630.15,141+(applied.tv?.[1]||0),110,142,80,Math.PI/2,.095,5),
    gardenGlass("win.lounge",5),
    ...(hasRight?[mirror(1501.1,175,120,122,69,Math.PI/2,.095,8),

    mirror(1776.5,463,125.5,81,208,-Math.PI/2,.87,11),
    gardenGlass("win.office",9),
    suiteGlass()]:[]),
    ...(hasLeft?[gardenGlass("win.garden",0),gardenGlass("win.study",0)]:[]),
  ]
  return {dispose(){for(const m of mirrors)m.surface.dispose()},show(room){for(const m of mirrors)m.surface.visible=m.room===room}}
}
