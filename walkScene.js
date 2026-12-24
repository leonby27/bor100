import {garden} from './garden/scene.js'
import {groundMaps} from './garden/finish.js'
import * as THREE from 'three'
import {model} from './model.js'
import {items} from './geometry.js'
import {barriers, porch, terrace} from './walkPlan.js'

// A single, plan-aligned finish with soft shadows under the furniture.
function flooring() {
  const canvas = document.createElement('canvas')
  canvas.width = 2500
  canvas.height = 1600
  const ctx = canvas.getContext('2d')
  ctx.scale(2,2)
  const rand = () => THREE.MathUtils.seededRandom()
  THREE.MathUtils.seededRandom(17)
  ctx.fillStyle = '#b69171'
  ctx.fillRect(0,0,1250,800)
  for(let z=0;z<800;z+=18) {
    for(let x=-rand()*161;x<1250;x+=161) {
      ctx.fillStyle = ['#e1bd96','#e3c4a0','#ddba94','#e9c7a2'][Math.floor(rand()*4)]
      ctx.fillRect(x,z,160.7,17.7)
      for(let j=0;j<52;j++) {
        ctx.fillStyle = j%2?'#84431113':'#fff1c525'
        const a=rand()*125
        ctx.fillRect(x+a,z+rand()*18,rand()*(161-a),rand()*.65)
      }
    }
  }
  for(const [x,z,w,d] of [[355,30,625,270],[985,30,235,165]]) {
    ctx.fillStyle='#b9b6ad'
    ctx.fillRect(x,z,w,d)
    ctx.fillStyle='#d9d7cf'
    for(let i=0;i<w;i+=50)for(let j=0;j<d;j+=50)
      ctx.fillRect(x+i,z+j,Math.min(w-i,49.5),Math.min(d-j,49.5))
  }
  for(const [kind,x,z,w,d] of items)if(kind==='rug'){
    ctx.fillStyle='#b7ad9a'
    ctx.fillRect(x,z,w,d)
    ctx.strokeStyle='#e7dcca'
    ctx.lineWidth=2
    for(const a of [5,10])ctx.strokeRect(x+a,z+a,w-2*a,d-2*a)
    ctx.fillStyle='#fff5e51c'
    for(let i=x;i<x+w;i+=2)ctx.fillRect(i,z,1,d)
  }
  for(const [blur,alpha] of [[50,.18],[10,.22]]){
    ctx.shadowColor='#392618'
    ctx.shadowBlur=blur
    ctx.globalAlpha=alpha
    ctx.fillStyle='#392618'
    for(const rect of barriers)ctx.fillRect(...rect)
    for(const [kind,x,z,w,d] of items) {
      if(kind==='rug'||kind==='shower')continue
      if(['chair','desk','table','coffee','bench'].includes(kind)){
        for(const i of [.21,.79])for(const j of [.21,.79])ctx.fillRect(x+w*i-2,z+d*j-2,4,4)
        if(blur===50){
          const shade=ctx.createRadialGradient(x+w/2,z+d/2,0,x+w/2,z+d/2,Math.max(w,d)*.68)
          shade.addColorStop(0,'#392618')
          shade.addColorStop(1,'#39261800')
          ctx.save()
          ctx.shadowBlur=0
          ctx.fillStyle=shade
          ctx.fillRect(x-w/2,z-d/2,w*2,d*2)
          ctx.restore()
        }
      } else if(['tank','plant','toilet'].includes(kind)) {
        ctx.beginPath()
        ctx.ellipse(x+w/2,z+d/2,w/2-2,d/2-2,0,0,2*Math.PI)
        ctx.fill()
      } else ctx.fillRect(x+2,z+2,w-4,d-4)
    }
  }
  const map = new THREE.CanvasTexture(canvas)
  map.colorSpace = THREE.SRGBColorSpace
  map.anisotropy = 4
  const floor = new THREE.Mesh(new THREE.PlaneGeometry(1250,800), new THREE.MeshStandardMaterial({map}))
  floor.rotation.x=-Math.PI/2
  floor.position.y=0
  floor.receiveShadow=true
  return floor
}

function finishes({house,layers,box}) {
  layers[0].visible=false
  house.add(flooring())
  const oak=0xb88153, ink=0x343b3c, trim=0xe6dfd1
  box(0,0,270,1250,800,9,0xece9df)
  box(0,0,-29,1250,800,28.9,0x92867a)
  // Slatted headboard and a pair of pendant lamps.
  box(30,467,0,3,277,113,oak)
  for(let i=0;i<46;i++)box(33,468+i*6,1,1,5,112,0xd19c69)
  for(const z of [492,714]){
    box(57,z,104,1,1,166,ink)
    box(47,z-10,94,21,21,17,0xe7d3af,1)
  }
  for(const [x,z,w,d] of barriers) {
    if(d===10||d===30)box(x,z-1,0,w,d+2,9,trim)
    else box(x-1,z,0,w+2,d,9,trim)
  }
  for (const [x,z,w,d] of [porch,terrace]) {
    for(let i=0;i<d;i+=14)box(x,z+i,-14,w,Math.min(13.6,d-i),14,i%3?oak:0xbc895f)
  }
  // Entry door folded back into the vestibule and a recessed mat.
  box(438,30,1,5,97,217,ink)
  box(443,110,85,4,3,44,oak)
  box(446,42,.1,83,56,.6,0x776b5a)
  for(const a of [408,565]){
    box(a,-8,140,11,6,36,ink)
    box(a+2,-9,143,7,2,30,0xffe6bb).material.emissive.setHex(0xf6c482)
  }
  for(const [kind,x,z,w,d] of items) {
    if(kind==='rug')continue
    if(kind==='shower'){
      box(x+14,z,94,4,5,114,ink)
      box(x+14,z,206,4,31,3,ink)
      box(x+4,z+20,203,24,24,3,ink,1)
      box(x+4,z+2,98,24,5,5,ink)
    }
    if(kind==='cab'){
      const wide=w>d
      const front=(x===306||x===931||x===327)?x-1:x+w
      const n=Math.ceil(Math.max(w,d)/53)
      for(let i=0;i<n;i++) {
        if(wide)box(x+i*w/n,z+d,5,w/n-.6,1,204,oak)
        else {
          const a=z+i*d/n
          box(front,a,5,1,d/n-.65,204,oak)
          box(front-1,a+6,91,3,1.5,26,ink)
        }
      }
    }
    if(kind==='bed'||kind==='child'){
      const small=kind==='child'
      for(const i of [0,5,13,16])
        box(small?x:x+w-58+i,small?z+d-58+i:z,61,small?w:2,small?2:d,.4,0xe9e0ca)
    }
    if(kind==='sink'){
      box(x+3,z+12,89,44,52,10,0xffffff)
      box(x+w-4,z+5,114,3,d-10,81,0xaabdbc)
    }
    if(kind==='toilet'){
      box(x+48,z,41,17,40,43,0xfaf8f3)
      box(x+50,z+14,84,6,12,1,0x939998)
      box(x+3,z+2,42,45,36,3,0xffffff,1)
    }
    if(kind==='washer'){
      box(x+5,z+d+2,69,20,1,8,ink)
      box(x+43,z+d-2,72,9,9,2,ink,1).rotation.x=Math.PI/2
      box(x-1,z+d,2,w,2,83,0xffffff)
      box(x+10,z+d-17,40,40,40,5,ink,1).rotation.x=Math.PI/2
    }
    if(kind==='kitchen'){
      for(let i=0;i<5;i++){
        box(x+i*46,z+d,7,45.4,1,73,oak)
        box(x+i*46,z,144,45.4,35,83,0xeee9dc)
      }
      box(x+67,z+6,89,3,3,31,ink)
      box(x+67,z+6,117,3,20,3,ink)
    }
    if(kind==='counter')for(let i=0;i<4;i++)box(x-1,z+i*50,7,1,49.4,73,oak)
    if(kind==='fridge')box(x,z+d,149,w,1,1,ink)
  }
  for(const [x,z] of [[485,164],[220,363],[630,363],[200,166],[666,144],[884,162],[186,590],[552,588],[1104,202],[820,537],[1110,630]]){
    box(x-11,z-11,268,22,22,2,trim,1)
    box(x-9,z-9,267.6,18,18,.5,0xfffbef,1).material.emissive.setHex(0xffefd8)
  }
  box(983,400,181,1,1,89,ink)
  box(964,381,172,39,39,12,ink,1)
  box(966,383,171.6,35,35,.5,0xfffbef,1)
}

// Batch repeated pieces such as the timber cladding for the moving camera.
function batch(group) {
  const groups = new Map()
  group.traverseVisible(mesh=>{
    if(!mesh.isMesh||mesh.material.transparent)return
    if(!groups.has(mesh.material))groups.set(mesh.material,new Map())
    const byShape=groups.get(mesh.material)
    if(!byShape.has(mesh.geometry))byShape.set(mesh.geometry,[])
    byShape.get(mesh.geometry).push(mesh)
  })
  group.updateMatrixWorld()
  const inv=group.matrixWorld.clone().invert()
  for(const [mat,byShape] of groups)for(const [geo,meshes] of byShape){
    if(meshes.length<3)continue
    const inst=new THREE.InstancedMesh(geo,mat,meshes.length)
    meshes.forEach((m,i)=>{
      inst.setMatrixAt(i, m.matrixWorld.clone().premultiply(inv))
      m.removeFromParent()
    })
    inst.castShadow=inst.receiveShadow=true
    group.add(inst)
  }
}

function surroundings(scene) {
  scene.background=new THREE.Color(0xe4eff4)
  scene.fog=new THREE.FogExp2(0xf8e8ce,.009)
  const plot=garden(true)
  // The walk camera stays in the original plan frame, centred on the floor.
  plot.rotation.y=Math.PI
  plot.position.set(-6.5,-.29,14)
  for(const node of [...plot.children]){
    if(/^(Base|Roof|Trim|Walls|Interior|Deck|Porch)_/.test(node.name))plot.remove(node)
  }
  groundMaps(plot)
  scene.add(plot)
}

export function walkScene(){
  const scene=new THREE.Scene()
  const house=model(true,true,false,finishes)
  batch(house)
  scene.add(house)
  surroundings(scene)
  scene.add(new THREE.HemisphereLight(0xfffbf4,0xffe5cb,1.67))
  const sun=new THREE.DirectionalLight(0xffedd6,2.1)
  sun.position.set(6,7,9)
  sun.castShadow=true
  sun.shadow.mapSize.set(2048,2048)
  Object.assign(sun.shadow.camera,{left:-10,right:10,top:10,bottom:-10,near:.1,far:35})
  sun.shadow.normalBias=.012
  sun.shadow.bias=-.00015
  scene.add(sun)
  for(const [x,z] of [[486,170],[232,385],[803,380],[1010,690]]) {
    const light=new THREE.PointLight(0xfff0de,1.55,5,1.1)
    light.position.set((x-625)/100,2.20,(z-400)/100)
    scene.add(light)
  }
  return scene
}
