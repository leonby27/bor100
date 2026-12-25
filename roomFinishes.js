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
export function roomReflections(scene){
  function mirror(x,z,y,w,h,angle,amount,room){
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
    // Leave the central third of the sliding terrace door completely open.
    const geo=w===300?new T.PlaneGeometry(3,h/100,3):new T.PlaneGeometry(w/100,h/100)
    if(w===300)geo.setIndex([...geo.index.array.slice(0,6),...geo.index.array.slice(12)])
    const surface=new Reflector(geo,{
      textureWidth:pane?448:768,textureHeight:pane?288:480,multisample:0,color:0x101419,shader,clipBias:.001
    })
    surface.layers.set(1)
    if(pane)Object.assign(surface.material,{transparent:true,depthWrite:false})
    surface.position.set((x-625)/100,y/100,(z-400)/100)
    surface.rotation.y=angle
    const render=surface.onBeforeRender
    surface.onBeforeRender=function(renderer,scene,camera){
      if(renderer.getRenderTarget()&&!renderer.getRenderTarget().walkPrimary)return
      render.call(this,renderer,scene,camera)
    }
    scene.add(surface)
    return {surface,room}
  }
  const mirrors=[
    mirror(777.8,226.5,154.5,80,80,-Math.PI/2,.87,4),
    mirror(739.4,600.5,104,151,82,Math.PI/2,.085,0),
    mirror(988,783.8,117.5,300,235,Math.PI,0,0),
    mirror(1233.8,544,117.5,320,235,-Math.PI/2,0,0),
    mirror(210,783.8,160,150,140,Math.PI,0,1),
    mirror(560,783.8,160,150,140,Math.PI,0,2),
    mirror(185,16.2,160,150,140,0,0,3),
    mirror(1100,16.2,167.5,120,125,0,0,0),
    mirror(667.1,81,102,98,192,Math.PI/2,0,4),
    mirror(182,55.7,107,61,35,0,.065,3),
    mirror(549.5,748.8,121,61,35,Math.PI,.065,2)
  ]
  return {
    show(room){for(const m of mirrors)m.surface.visible=m.room===room},
    dispose(){for(const m of mirrors)m.surface.dispose()}
  }
}
