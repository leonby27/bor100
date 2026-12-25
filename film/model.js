import {hero} from '../kit/layout.js'
import * as T from 'three'
import {makeAssembly} from '../assemblyModel.js'
import {phase,move,clamp} from './story.js'
import {makeSite} from './site.js'

// Local coordinates keep the grain attached to a moving beam.
function wood(material){
 material.onBeforeCompile=s=>{
  s.vertexShader='varying vec3 localPos;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nlocalPos=position;')
  s.fragmentShader=`varying vec3 localPos;
    float fleck(vec2 p){
      vec3 v=fract(p.xyx*vec3(.1031,.103,.0973));
      v+=dot(v,v.yzx+33.33);
      return fract((v.x+v.y)*v.z);
    }
  `+s.fragmentShader.replace('#include <color_fragment>',`
    #include <color_fragment>
    if(diffuseColor.r>diffuseColor.b*1.7){
      vec3 p=localPos;
      float w=p.y+.33*p.z+.003*sin(14.*p.x+sin(28.*p.z))+sin(p.x*3.)*.01;
      float rings=sin(w*433.)*.037+sin(w*171.)*.035;
      float grain=fleck(floor(vec2(p.x*8.+p.z*7.,w*415.)))-.5;
      float speck=fleck(floor(vec2((p.x+p.z)*153.,p.y*198.)))-.5;
      float visible=1.-smoothstep(.004,.023,fwidth(w));
      diffuseColor.rgb*=1.+visible*(rings*.54+.1*grain+.17*speck);
    }
  `)
 }
 return material
}
function sipJoint(root){
 const joint=new T.Group()
 joint.position.set(-6.1,.07,2.52)
 root.add(joint)
 const material=c=>new T.MeshStandardMaterial({color:c})
 const skin=wood(material(0xe4b781)),core=material(0xfff9e8),pine=wood(material(0xba763e))
 const foam=material(0xffba24),steel=material(0x505456)
 const cube=new T.BoxGeometry()
 function box(group,m,x,y,z,w,h,d){
  const piece=new T.Mesh(cube,m)
  piece.scale.set(w,h,d);piece.position.set(x,y,z)
  piece.castShadow=piece.receiveShadow=true;group.add(piece)
 }
 const fixed=new T.Group(),incoming=new T.Group(),spline=new T.Group()
 joint.add(fixed,incoming,spline)
 const halfGap=.0025,halfSpline=.048,h=2.65
 function panel(g,d,len){
  const depth=len-halfSpline-.005-(d===1?.074:.048)
  box(g,core,0,h/2,d*(halfSpline+.005+depth/2),.15,h,depth)
  if(d===1)box(g,pine,0,h/2,len-.037,.15,h,.074)
  else box(g,pine,0,h/2,-len+.024,.15,h,.048)
  for(const side of [-1,1])box(g,skin,side*.081,1.33,d*(len+halfGap)/2,.012,2.8,len-halfGap)
 }
 fixed.userData.id='С07';incoming.userData.id='С06'
 panel(fixed,1,1.243);panel(incoming,-1,1.048)
 box(spline,pine,0,h/2,0,.148,h,.096)
 const beads=[]
 for(const dir of [1,-1])for(const x of [-.046,.046]){
  const g=dir>0?fixed:incoming
  const bead=new T.Mesh(new T.CylinderGeometry(.012,.012,1,12),foam)
  bead.position.set(x,0,dir*.049);g.add(bead)
  const tip=new T.Mesh(new T.SphereGeometry(.012,12,10),foam)
  tip.position.copy(bead.position);g.add(tip)
  const nozzle=new T.Group()
  const tube=new T.Mesh(new T.CylinderGeometry(.006,.009,.114,16),steel)
  tube.position.y=.058
  const collar=new T.Mesh(new T.CylinderGeometry(.012,.019,.052,16),material(0x454947))
  collar.position.y=.139
  const handle=new T.Mesh(new T.CylinderGeometry(.019,.02,.17,16),material(0xdf602a))
  handle.position.y=.25
  nozzle.add(tube,collar,handle)
  nozzle.rotation.x=-dir*Math.PI*.359
  nozzle.scale.setScalar(.81)
  g.add(nozzle)
  beads.push({bead,tip,dir,nozzle})
 }
 const screws=[]
 for(const side of [-1,1])for(const z of [-.024,.024])for(const y of hero[3].positions.map(mm=>mm/1000)){
  const g=new T.Group()
  g.rotation.z=side*-Math.PI/2;g.position.set(0,y,z);g.name='Крепёж примера';joint.add(g)
  const shaft=new T.Mesh(new T.CylinderGeometry(.0019,.0015,.041,12),steel)
  shaft.position.y=-.021;g.add(shaft)
  const head=new T.Mesh(new T.CylinderGeometry(.0057,.003,.003,18),steel)
  head.position.y=.0003;g.add(head)
  box(g,core,0,.00188,0,.007,.0002,.001)
  box(g,core,0,.00188,0,.001,.0002,.007)
  screws.push({g,side,y})
 }
 return (i,t)=>{
  joint.visible=i>=6
  if(!joint.visible)return
  const a=i===6?move(t,.48,.77):1,b=i===6?0:i===7?t:1
  fixed.visible=a>0;fixed.position.y=(1-a)*1.44
  incoming.visible=b>.345;incoming.position.z=-.348*(1-move(b,.51,.622))
  incoming.position.y=.86*(1-move(b,.345,.406))
  spline.visible=b>.26;spline.position.z=-.226*(1-move(b,.26,.357))
  for(const {bead,tip,dir,nozzle} of beads){
   const f=dir>0?phase(b,.13,.256):phase(b,.409,.51)
   const up=f<.36?f/.36*.78:.78+.22*(f-.36)/.64
   const press=dir>0?move(b,.334,.36):move(b,.6,.623)
   bead.visible=tip.visible=f>0
   bead.scale.set(1,up*h,1-.8*press)
   bead.position.y=up*h/2
   tip.position.y=Math.min(up*h,h-.012);tip.scale.z=bead.scale.z
   nozzle.visible=f>0&&f<1
   nozzle.position.copy(tip.position)
   nozzle.position.z-=dir*.008
  }
  for(const {g,side,y} of screws){
   const f=move(b,.627+(2.6-y)*.03,.655+(2.6-y)*.03)
   g.visible=f>0;g.position.x=side*(.087+.057*(1-f));g.rotation.y=f*25
  }
 }
}
const offset=new T.Vector3()
function install(m,t){
 const {initial,offset:delta,turn}=m.userData
 if(!initial)return
 m.visible=t>0
 m.position.copy(initial).addScaledVector(offset.fromArray(delta),1-t)
 if(turn)m.rotation.y=-(1-t)*Math.PI*14
}
function run(pieces,t,start,end,duration,animate=install){
 const len=pieces.length
 pieces.forEach((m,k)=>{
  const at=start+(end-start-duration)*k/Math.max(1,len-1)
  animate(m,move(t,at,at+duration))
 })
}
export function buildModel(scene){
 const {root,levels,temp,pads,featured}=makeAssembly({film:true})
 const site=makeSite(scene),joint=sipJoint(root)
 scene.add(root)
 const [piles,heads,base,floor,pipes,guides,corner,course,facade,top,truss,trusses,gables,sheets,rails,metal,drain,windows,rooms,wool,skin]=levels.map(g=>g.children)
 const {girder,jambs,lintel,frame}=featured
 const lead=22
 const except=(list,...skip)=>list.filter(m=>!skip.includes(m))
 const restPiles=except(piles,piles[lead]),restHeads=except(heads,heads[lead])
 const insulators=pads.slice(lead*2,lead*2+2)
 const beams=except(base,...pads,girder)
 const before=facade.slice(0,facade.indexOf(jambs)),after=facade.slice(facade.indexOf(lintel)+1)
 const restWindows=except(windows,frame)
 const mv=piles[0].children[0].material
 wood(mv)
 const steel=new T.MeshStandardMaterial({color:0x435361,metalness:.32,roughness:.36,side:T.DoubleSide})
 for(const p of piles)p.children[0].material=steel
 // A separate finish allows a continuous reveal of the interior from above.
 const roofMat=wood(mv.clone()),roofEdge=new T.LineBasicMaterial({color:0x47361b,transparent:true,opacity:.18})
 for(const l of levels.slice(10,17))l.traverse(m=>{if(m.isMesh)m.material=roofMat;if(m.isLineSegments)m.material=roofEdge})
 for(const g of levels)g.traverse(m=>{if(m.isLineSegments&&m.material!==roofEdge)m.material.opacity=.16})
 const routines=[
  t=>{
   const f=move(t,0,.465)
   install(piles[lead],1)
   piles[lead].position.y=(1-f)*2.21
   piles[lead].rotation.y=-(1-f)*Math.PI*15
   run(restPiles,t,.732,.995,.135)
  },
  t=>{
   run([heads[lead]],t,.31,.64,.33)
   run(restHeads,t,.727,1,.11)
  },
  t=>{
   run(insulators,t,.148,.44,.17)
   run(except(pads,...insulators),t,.3,.448,.07)
   install(girder,move(t,.445,.64))
   girder.position.y*=.45
   run(beams,t,.731,.997,.111)
  },
  t=>{
   for(let j=0;j<3;j++){
    install(floor[j],move(t,.05,.32));install(floor[3+j],move(t,.34,.55))
   }
   run(floor.slice(6),t,.525,.99,.157)
  },
  t=>run(pipes,t,.26,.71,.3),
  t=>run(guides,t,0,.63,.3),
  t=>{install(corner[0],move(t,0,.32));install(corner[1],move(t,.31,.47));install(corner[2],move(t,.77,.94))},
  t=>run(course,t,.843,1,.031),
  t=>{
   run(before,t,0,.2,.08)
   install(jambs,move(t,.203,.39))
   const f=move(t,.461,.661)
   install(lintel,f);lintel.position.y=.61*(1-f)
   run(after,t,.849,1,.07)
  },
  t=>run(top,t,.02,.78,.28),
  t=>run(truss,t,.06,.87,.418),
  t=>run(trusses,t,.025,.94,.13),
  t=>run(gables,t,.03,.81,.45),
  t=>run(sheets,t,.02,.96,.27),
  t=>{
   for(const start of [0,31]){
    run(rails.slice(start,start+18),t,.02,.478,.16)
    run(rails.slice(start+18,start+31),t,.48,.97,.18)
   }
  },
  t=>run(metal,t,.018,.98,.15),
  t=>{run([drain[0],drain[3]],t,.01,.358,.25);run([drain[1],drain[2],drain[4],drain[5]],t,.44,.87,.25)},
  t=>{install(frame,move(t,.275,.62));run(restWindows,t,.66,.98,.18)},
  t=>run(rooms,t,.337,.99,.19),
  t=>run(wool,t,.04,.96,.2),
  t=>run(skin,t,.18,.685,.18)
 ]
 function update(i,t){
  const opacity=i===18?1-move(t,.05,.34):i===19?0:i===20?move(t,0,.2):1
  const fade=opacity<1
  if(roofMat.transparent!==fade){
   roofMat.transparent=fade;roofMat.depthWrite=!fade;roofMat.needsUpdate=true
  }
  roofMat.opacity=opacity;roofEdge.opacity=.18*opacity
  for(const [k,l] of levels.entries()){
   l.visible=k<=i&&!(k>=10&&k<=16&&!opacity)
   if(k<i)for(const m of l.children)install(m,1)
  }
  routines[i](t)
  if(i>11||i===11&&t>.96)for(const m of temp)m.visible=false
  site(i,t,piles[lead].position.y);joint(i,t)
 }
 return {update,root,levels,featured}
}
