import * as T from 'three'
import {panels} from '../../kit/layout.js'
import {items,walls} from '../../geometry.js'

export const vec=(...a)=>new T.Vector3(...a)
const cube=new T.BoxGeometry()
function add(root,geo,tint,x,y,z,w=1,h=1,d=1){
 const mesh=new T.Mesh(geo,tint.isMaterial?tint:new T.MeshStandardMaterial({color:tint,roughness:.83}))
 mesh.position.set(x,y,z);mesh.scale.set(w,h,d)
 mesh.castShadow=mesh.receiveShadow=true
 root.add(mesh)
 return mesh
}
export const box=(root,...args)=>add(root,cube,...args)
function image(w,h,paint){
 const c=document.createElement('canvas')
 c.width=w;c.height=h
 paint(c.getContext('2d'))
 const map=new T.CanvasTexture(c)
 map.colorSpace=T.SRGBColorSpace
 map.anisotropy=4
 return map
}
export function linework(){
 const lines=[]
 // Dimension lines and the four slanted ticks are the first strokes.
 for(const x of [-6.25,6.25]){
   lines.push(vec(x,.04,4.14),vec(x,.04,5.25),vec(x-.15,.04,5.15),vec(x+.15,.04,4.85))
 }
 for(const z of [-4,4]){
   lines.push(vec(-6.39,.04,z),vec(-7.5,.04,z),vec(-7.4,.04,z+.15),vec(-7.1,.04,z-.15))
 }
 lines.push(vec(-7.25,.04,-4.18),vec(-7.25,.04,4.18),vec(-6.43,.04,5),vec(6.43,.04,5))
 function rect(x,y,w,d){
   const p=(a,b)=>vec((a-625)/100,.04,(b-400)/100)
   const a=p(x,y),b=p(x+w,y),c=p(x+w,y+d),e=p(x,y+d)
   lines.push(a,b,b,c,c,e,e,a)
 }
 for(const [axis,start,at,end,t,holes] of walls){
   let a=start
   for(const [x,w] of [...holes,[end,0]]){
     if(axis==='x')rect(a,at,x-a,t)
     else rect(at,a,t,x-a)
     a=x+w
   }
 }
 for(const [,x,z,w,d] of items)rect(x,z,w,d)
 const mesh=new T.LineSegments(new T.BufferGeometry().setFromPoints(lines),new T.LineBasicMaterial({color:0x233434,transparent:true}))
 return mesh
}
export function terrain(landscape=false){
 const group=new T.Group()
 if(landscape){
   box(group,0x8b9b66,0,-.52,0,180,.35,180)
   for(let j=0;j<90;j++){
     const a=j*2.39996,r=11+(j*19%14)
     const x=Math.cos(a)*r,z=Math.sin(a)*r,b=3+Math.sin(j)*1.3
     box(group,0x614329,x,b/2,z,.2,b,.2)
     for(let k=0;k<4;k++)add(group,new T.ConeGeometry(1,1,12),[0x475f36,0x485f41,0x758853,0x96a25d][k],x,b*(.59+.42*k),z,(.74-k*.1)*b,b,(.74-k*.1)*b)
   }
   return group
 }
 box(group,0x92745a,0,-1.24,0,18,.48,13)
 box(group,0x9ca57e,0,-.96,0,18,.095,13)
 for(let i=0;i<17;i++)box(group,i%2?0xb88153:0xc38f5b,3.63,-.11,4.05+.139*i,4.9,.13,.135)
 for(const x of [1.32,3.63,5.94])box(group,0x73513b,x,-.53,5.98,.14,.82,.14)
 for(let i=0;i<5;i++)box(group,0xc0ad94,3.65,-.19-.16*i,6.17+.28*i,1.96,.14,.28)
 const cone=new T.ConeGeometry(1,1,12),bark=new T.CylinderGeometry(.065,.105,1,7)
 for(const [x,z,s] of [[-7.8,3.7,1],[-7,5,.65],[-8,-.25,1.3],[-7.45,-4.8,1.45],[7.8,-4.6,1.26],[7.6,-2.5,.9],[6,-5.45,.85],[3,-5.53,1.17],[-2,-5.35,1.4],[-3.73,-5.23,.9]]){
   add(group,bark,0x594632,x,.3*s,z,1,2.4*s,1)
   for(let j=0;j<4;j++)add(group,cone,[0x485c41,0x516b51,0x6a815d,0x82926a][j],x,-.85+(1.4+j*.65)*s,z,(1.05-.14*j)*s,1.85*s,(1.05-.14*j)*s).rotation.y=j*.59
 }
 for(let i=0;i<24;i++)add(group,new T.IcosahedronGeometry(1,0),i%2?0x7d8b49:0x5c7353,-6+i*.28,-.85,4.82+.31*Math.sin(i),.52,.38+.24*Math.cos(i),.47)
 return group
}

export function specimen(){
 const {w,h,t,x}=panels.find(p=>p.id==='В01')
 const origin=vec((x+w/2-6250)/1000,h/2000,-3.85)
 const group=new T.Group(),router=new T.Group()
 group.position.copy(origin)
 let seed=812
 const rand=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)
 const chips=image(512,1024,c=>{
  c.fillStyle='#ca965e';c.fillRect(0,0,512,1024)
  for(let i=0;i<22000;i++){
    c.save();c.translate(rand()*512,rand()*1024);c.rotate(rand()*Math.PI)
    c.fillStyle=['#a47b4999','#ebc68e9d','#c58d568c','#f7d8a489','#82573550'][i%5]
    c.fillRect(0,0,4+rand()*22,rand()*5);c.restore()
  }
 })
 const skin=new T.MeshStandardMaterial({map:chips,roughness:.95})
 const foam=box(group,0xf2eee3,0,0,0,w/1000,h/1000,(t-24)/1000)
 const sides=[-1,1].map(d=>box(group,skin,0,0,.081*d,w/1000,h/1000,.012))
 const tag=image(512,230,c=>{
  c.fillStyle='#bc3916';c.fillRect(0,0,512,230)
  c.fillStyle='#fff9eb';c.font='bold 105px sans-serif';c.fillText('В01',30,119)
  c.font='30px sans-serif';c.fillText('967 × 2 800 × 174',32,194)
  for(let i=0;i<44;i++)c.fillRect(280+4*i,35,rand()*3+1,85)
 })
 const label=add(group,new T.PlaneGeometry(),new T.MeshBasicMaterial({map:tag}),.03,.86,-.091,.68,.306)
 label.rotation.y=Math.PI
 group.add(router)
 box(router,0x373c3c,0,0,-.41,.4,.32,.38)
 box(router,0xe76728,0,.12,-.4,.42,.12,.43)
 for(const [r,len,z,col] of [[.113,.12,-.18,0x747c7a],[.03,.14,-.066,0x444648]]){
   add(router,new T.CylinderGeometry(r,r,len,24),col,0,0,z).rotation.x=Math.PI/2
 }
 return {group,origin,foam,sides,label,router}
}

// Centimetres on the plan. Heights and vertical drops are illustrative.
export const circuits=[
 ['Электрика',0xd16b15,2.36,[[538,107,538,356,169,356,169,100],[169,356,169,655],[538,356,1100,356,1100,103],[565,356,565,673],[861,356,861,110],[1100,356,1100,602]]],
 ['Вода',0x1273cb,.6,[[887,-8,887,146,612,146,612,75],[742,146,742,223],[740,146,740,73],[887,146,1030,146,1030,57],[945,146,945,65],[842,146,842,68]]],
 ['Горячая вода',0xc44239,.87,[[810,68,810,165,629,165,629,78],[757,165,757,264],[810,165,1048,165,1048,57]]],
 ['Канализация',0x553780,-.24,[[699,-8,699,252,757,252],[699,83,618,83],[699,100,750,100],[699,252,1080,252,1080,62],[959,252,959,65]]],
 ['Вентиляция',0x00867c,2.7,[[855,-8,855,348,203,348,203,142],[203,348,203,616],[529,348,529,598],[855,348,981,348,981,605],[896,-8,896,186,678,186],[896,186,1086,186,1086,96],[896,186,896,235]]]
]
export function systems(){
 return circuits.map(([name,color,y,paths],i)=>{
  const group=new T.Group(),flow=[]
  const mat=new T.MeshBasicMaterial({color}),white=new T.MeshBasicMaterial({color:0xfff9d9})
  const bead=new T.SphereGeometry(.068,10,8)
  for(const path of paths){
   const pts=[]
   for(let k=0;k<path.length;k+=2)pts.push(vec((path[k]-625)/100,y,(path[k+1]-400)/100))
   if(i===0)pts.push(pts.at(-1).clone().setY(.45))
   if(i===3)pts.push(pts.at(-1).clone().setY(.4))
   const curve=new T.CurvePath()
   for(let j=1;j<pts.length;j++){
    const a=pts[j-1],b=pts[j],c=a.clone().lerp(b,.5)
    const r=[.043,.055,.05,.077,.089][i]
    const tube=add(group,new T.CylinderGeometry(r,r,a.distanceTo(b),10),mat,...c.toArray())
    tube.quaternion.setFromUnitVectors(vec(0,1,0),b.clone().sub(a).normalize())
    curve.add(new T.LineCurve3(a,b))
   }
   for(const p of pts)add(group,bead,mat,...p.toArray(),1.42,1.42,1.42)
   flow.push([add(group,bead,white,0,0,0),curve])
  }
  group.traverse(o=>{o.castShadow=false})
  return {group,flow,name}
 })
}
