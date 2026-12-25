import {floors,spans,ports,pileY} from './kit/layout.js'
import * as T from 'three'
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js'
import {walls} from './geometry.js'
import {steps} from './assemblySteps.js'

const pine=0xe0ad71,end=0xb57b46,edge=0xa66636,osb=0xd4a065,white=0xf5ebd7,foam=0xf6f1dc,steel=0x46525b,iron=0x26373e,gray=0x849399,orange=0xe56429,roof=0x394550,blue=0x488ba9
const X=6.25,Z=4,ang=26*Math.PI/180,tan=Math.tan(ang),peak=3.0+3.85*tan
const v=(...p)=>new T.Vector3(...p)
export const targets=[
 [[-3.66,-.83,3.85],[6.1,-2.62,3.85]],
 [[1.22,-.54,3.85],[6.1,-.99,1.28]],
 [[-1.22,-.35,3.85],[6.1,-.35,2.4]],
 [[.45,.02,2.7],[-2.2,-.37,3.85]],
 [[2.81,.47,-2.85],[.63,.37,-2.57]],
 [[-3,.07,3.85],[3.61,.01,3.85]],
 [[-6.1,2.36,3.85],[-4.88,.73,2.63]],
 [[-6.1,1.9,-1.25],[-4.4,1.6,-3.85]],
 [[3.63,2.55,3.85],[5.18,1.3,3.85]],
 [[-3.2,2.8,3.85],[4.4,2.79,3.85]],
 [[-6.1,peak,0],[-4.92,1.96,1.88]],
 [[3.16,3.84,1.94],[4.47,4.22,1.35]],
 [[6.2,3.65,0],[-2,2.75,4.35]],
 [[-1,4.1,1.92],[4.5,2.85,4.4]],
 [[2.8,4.25,1.64],[-3.66,3.65,2.85]],
 [[3.07,4.45,1.46],[-1.42,3.68,3.0]],
 [[-1,5.04,0],[4.1,2.93,4.43]],
 [[3.64,1.35,3.92],[6.16,1.15,1.44]],
 [[-2.30,2.3,2.48],[-4.18,1.17,-1]],
 [[1.8,2.94,1.5],[-3.4,2.86,3.68]],
 [[-1.88,1.56,3.99],[6.26,1.9,3.04]]
]
export function makeAssembly({film=false,complete=false}={}){
 const root=new T.Group(),levels=steps.map(([_,name])=>{let g=new T.Group();g.name=name;root.add(g);return g}),temp=[]
 const cache=new Map()
 const material=c=>{if(!cache.has(c))cache.set(c,new T.MeshStandardMaterial({color:c,roughness:.79,metalness:[iron,steel,roof].includes(c)?.22:.02}));return cache.get(c)}
 const cube=new T.BoxGeometry(),cylinder=new T.CylinderGeometry(1,1,1,24)
 const pads=[], featured={}
 let group
 function part(id,offset=[0,1.1,0],turn=false){
   group=new T.Group();group.userData={offset,turn};levels[id].add(group);return group
 }
 function shape(geo,c,x,y,z,w=1,h=1,d=1){
  let m=new T.Mesh(geo,material(c));m.position.set(x,y,z);m.scale.set(w,h,d);m.castShadow=m.receiveShadow=true;group.add(m);return m
 }
 function box(x,y,z,w,h,d,c,rot=0){
  let m=shape(cube,c,x,y,z,w,h,d);m.rotation.x=rot;return m
 }
 function cyl(x,y,z,r,h,c){return shape(cylinder,c,x,y,z,r,h,r)}
 function beam(p,q,w,d,c){
  let a=v(...p),b=v(...q),dir=b.clone().sub(a),center=a.lerp(b,.5)
  let m=box(...center.toArray(),w,dir.length(),d,c);m.quaternion.setFromUnitVectors(v(0,1,0),dir.normalize());return m
 }
 const xs=Array.from({length:6},(_,i)=>-6.1+i*2.44),zs=film?pileY.map(z=>(z-4000)/1000):[-3.85,-3.85/3,3.85/3,3.85]
 // A swept steel helix, with thickness on its outside and inside rims.
 const vert=[],idx=[]
 for(let i=0;i<=52;i++){
  const t=i/52,a=t*2*Math.PI*1.17
  for(let [r,dy] of [[.078,0],[.283,0],[.283,.034],[.078,.034]])vert.push(Math.cos(a)*r,-2.85+t*.33+dy,Math.sin(a)*r)
  if(i)for(let k=0;k<4;k++){let a=4*i+k,b=4*i+(k+1)%4;idx.push(a-4,b-4,b,a-4,b,a)}
 }
 const screw=new T.BufferGeometry();screw.setAttribute('position',new T.Float32BufferAttribute(vert,3));screw.setIndex(idx);screw.computeVertexNormals()
 let startGeo=new T.CylinderGeometry(.098,0,.33,24)
 for(let z of zs)for(let x of xs){
  part(0,[0,2.32,0],true).position.set(x,0,z)
  cyl(0,-1.696,0,.1,2.272,steel);cyl(0,-.585,0,.105,.05,gray)
  cyl(0,-.555,0,.082,.011,iron)
  shape(startGeo,iron,0,-2.99,0);shape(screw,steel,0,0,0)
  part(1,[0,1,0]);cyl(x,-.64,z,.126,.21,iron)
  box(x,-.54,z,.38,.04,.38,steel)
  if(!film)for(let a of [-1,1])for(let b of [-1,1])cyl(x+.145*a,-.507,z+.145*b,.021,.027,gray)
  if(film){
    for(let n=0;n<2;n++){
      pads.push(part(2,[0,.28,0]))
      box(x,-.516+.008*n,z,.244,.008,.244,n?0x353639:0x555452)
    }
  }else box(x,-.512,z,.34,.016,.34,iron)
 }
 for(let z of zs){
  const girder=part(2)
  if(z===3.85)featured.girder=girder
  box(0,film?-.364:-.372,z,12.41,film?.28:.264,.216,pine)
  for(let x of xs)for(let d of [-1,1])box(x,film?-.422:-.423,z+d*.115,.14,.164,.015,steel)
 }
 for(let i of [0,5,1,2,3,4]){
   let x=xs[i];part(2)
   for(let j=1;j<zs.length;j++)box(x,film?-.364:-.372,(zs[j-1]+zs[j])/2,.21,film?.28:.264,zs[j]-zs[j-1]-.216,0xd19a61)
 }
 // Three rows of floor cassettes on longitudinal supports.
 if(film){
  for(let i=0;i<10;i++){
   for(const p of floors.filter(f=>f.i===i)){
    part(3,[0,1.05,0]).userData.id=p.id
    const x=(p.x+p.w/2-6250)/1000,z=(p.y+p.h/2-4000)/1000,w=p.w/1000,d=p.h/1000
    function board(y,h,c,sx,sz){
     if(!p.port)return box(x,y,z,sx,h,sz,c)
     const outline=new T.Shape()
     outline.moveTo(-sx/2,-sz/2);outline.lineTo(-sx/2,sz/2);outline.lineTo(sx/2,sz/2);outline.lineTo(sx/2,-sz/2);outline.closePath()
     const hole=new T.Path()
     hole.absarc((p.port.x-6250)/1000-x,z-(p.port.y-4000)/1000,p.port.sleeve/2000,0,Math.PI*2,false)
     outline.holes.push(hole)
     shape(new T.ExtrudeGeometry(outline,{depth:h,bevelEnabled:false,curveSegments:32}),c,x,y-h/2,z).rotation.x=-Math.PI/2
    }
    board(-.112,.2,foam,w-.11,d-.11)
    for(const y of [-.006,-.218])board(y,.012,osb,w-.003,d-.003)
    for(const sign of [-1,1]){
     box(x+sign*(w-.055)/2,-.112,z,.055,.2,d-.11,end)
     box(x,-.112,z+sign*(d-.055)/2,w,.2,.055,end)
    }
   }
  }
  for(const p of ports){
   const x=(p.x-6250)/1000,z=(p.y-4000)/1000,r=p.d/2000
   part(4,[0,-.73,0]).userData.id=p.id
   cyl(x,-.32,z,r,1.16,p.id==='В1'?blue:steel)
   cyl(x,-.116,z,p.sleeve/2000,.23,iron)
   cyl(x,.261,z,r*.84,.003,iron)
   box(x,.002,z,p.boot/1000,.004,p.boot/1000,iron)
   cyl(x,.015,z,r+.004,.03,iron)
  }
 }else for(let i=0;i<10;i++){
  part(3,[0,1.05,0])
  for(let j=0;j<3;j++){
   let x=-5.58+i*1.24,min=j?zs[j]:-3.95,max=j===2?3.95:zs[j+1],d=max-min,z=(min+max)/2
   box(x,-.12,z,1.23,.188,d-.01,foam)
   for(let y of [-.227,-.013])box(x,y,z,1.231,.026,d-.01,osb)
   box(x-.589,-.12,z,.057,.19,d-.008,end)
   if(i===9)box(x+.589,-.12,z,.057,.19,d-.008,end)
   if(j!==1)box(x,-.12,(j?1:-1)*3.922,1.23,.19,.052,end)
  }
 }
 if(!film)for(let [x,z,r,c] of [[2.81,-2.85,.069,blue],[.63,-2.57,.097,steel]]){
   part(4,[0,.57,0]);cyl(x,-.48,z,r+.046,1.06,iron);cyl(x,-.45,z,r,1.75,c);cyl(x,.42,z,r*1.11,.07,c);cyl(x,.46,z,r*.8,.012,iron);cyl(x,.021,z,r+.12,.042,gray)
 }
 function strip(axis,center,a,b,base,h,w,c){
  if(b-a<.0005||h<=0)return
  return axis==='x'?box((a+b)*.005-X,base+h/2,center,(b-a)*.01,h,w,c):box(center,base+h/2,(a+b)*.005-Z,w,h,(b-a)*.01,c)
 }
 const sides=[-3.85,3.85,-6.1,6.1]
 for(let j=0;j<4;j++){
  const [axis,start,at,last,t,holes]=walls[j],center=sides[j]
  let a=axis==='x'?(film?6.3:6):(film?23.7:24),b=axis==='x'?(film?1243.7:1244):(film?776.3:776)
  const bar=(from,to,y,h,w,c)=>strip(axis,center,from,to,y,h,w,c)
  part(5,[0,.8,0])
  let first=a
  for(let [x,len] of [...holes.filter(o=>!o[2]),[b,0]]){bar(first,x,0,.07,film?.15:.155,pine);first=x+len}
  part(9,[0,.74,0]);bar(a,b,2.72,.08,film?.15:.19,pine)
  function panel(id,from,to,bot,top){
   if(top<=bot||to<=from)return
   if(film){
    const set=spans.find(s=>s.side===j&&s.left===Math.round(from*10)&&s.right===Math.round(to*10))
    if(!set)throw Error('Нет раскладки '+j+': '+from+'…'+to)
    for(const [i,p] of set.panels.entries()){
     if(!complete&&(p.id==='С06'||p.id==='С07'))continue
     const m=part(id,[0,1.66,0]);m.userData.id=p.id
     const l=p.x/10,r=(p.x+p.w)/10
     bar(l+4.8,r-4.8,bot,top-bot,.15,foam)
     for(const d of [-1,1]){
      const skin=bar(l+.25,r-.25,0,p.h/1000,.012,i%2?0xd4ad79:0xe0b989)
      skin.position[axis==='x'?'z':'x']+=d*.081
     }
     bar(l,l+4.8,bot,top-bot,.15,end)
     bar(r-4.8,r,bot,top-bot,.15,end)
    }
    return
   }
   part(id,[0,1.66,0])
   const count=Math.ceil((to-from)/124)
   for(let i=0;i<count;i++){
    let left=from+i*(to-from)/count,right=from+(i+1)*(to-from)/count
    bar(left+.45,right-.45,bot,top-bot,.152,foam)
    for(let d of [-1,1]){
     let m=bar(left+.5,right-.5,bot,top-bot,.014,i%2?0xd4ad79:0xe0b989)
     m.position[axis=='x'?'z':'x']+=d*.083
    }
    bar(left,left+3.4,bot,top-bot,.159,end)
    bar(right-3.4,right,bot,top-bot,.159,end)
   }
  }
  let stage=j===0||j===2?7:8
  if(j===1){a=film?6.3:6;panel(6,a,film?128:111,.07,2.72);a=film?128:111}
  if(j===2&&!film){panel(6,652,b,.07,2.72);b=652}
  for(let [x,l,s,h,type] of [...holes,[b,0]]){
   let edge=x-(l?7:0)
   panel(stage,a,edge,.07,2.72)
   if(!l)break
   let bottom=s*.01,top=(s+h)*.01
   const jambs=part(stage)
   if(film&&type==='patio')featured.jambs=jambs
   for(let k of [x-7,x+l])bar(k,k+7,.07,film?top-.07:2.65,film?.174:.182,end)
   if(s){panel(stage,x,x+l,.07,bottom-.055);if(film)part(stage);bar(x,x+l,bottom-.055,.055,.18,pine)}
   const lintel=part(stage,[0,1.2,0])
   if(film&&type==='patio')featured.lintel=lintel
   const seat=film?7:0
   bar(x-seat,x+l+seat,top,2.72-top,film?.174:.182,0xc28344)
   const frame=part(17,axis==='x'?[0,0,j?1.8:-1.8]:[j===2?-1.8:1.8,0,0])
   if(type==='patio')featured.frame=frame
   let door=type&&type!='patio'
   bar(x,x+l,bottom,h*.01,.07,door?0x855536:0x8db3be)
   const n=l>220?3:l>100?2:1
   for(let k=0;k<=n;k++){let off=x+(l-6)*k/n;bar(off,off+6,bottom,h*.01,.236,iron)}
   for(let t of [bottom,top-.06])bar(x,x+l,t,.06,.237,iron)
   a=x+l+7
  }
  // Factory-cut outside cladding follows each opening.
  const skin=(l,r,y,h)=>{
    if(r<=l||h<.001)return
    let m=bar(l,r,y,h,.048,0xc1894e)
    m.position[axis==='x'?'z':'x']+=(j%2?1:-1)*.126
    for(let x=l;x<r-1;x+=14){
      let rib=bar(x,x+1,y,h,.008,0x885631);rib.position[axis==='x'?'z':'x']+=(j%2?1:-1)*.151
    }
  }
  let p=axis==='x'?0:30
  for(let [x,l,s,h] of [...holes,[axis==='x'?1250:770,0]]){
    part(20,axis==='x'?[0,0,j?1:-1]:[j===2?-1:1,0,0])
    skin(p,x,0,2.8);if(l){skin(x,x+l,0,s*.01);skin(x,x+l,(s+h)*.01,2.8-(s+h)*.01)}
    p=x+l
  }
 }
 // The first two panels and their braces form one corner.
 for(let [s,p,q] of [[6,[-5.48,1.94,3.75],[-4.55,.04,1.98]],[6,[-5.98,2.04,3.06],[-4.1,.04,2.9]],[7,[-5.98,2,-1.8],[-4.3,.04,-1.8]],[7,[-2.44,2,-3.75],[-2.44,.04,-2.05]],[8,[1.76,2,3.75],[1.76,.04,2.05]],[8,[5.98,2,-2.5],[4.41,.04,-2.5]]]){
   temp.push(part(s,[0,.7,0]));beam(p,q,.07,.07,orange)
 }
 // Roof trusses are illustrative. No cutting schedule is inferred from this spacing.
 const nodes=Array.from({length:16},(_,i)=>-6.1+i*12.2/15)
 for(let [i,x] of nodes.entries()){
  part(i?11:10,[0,1.8,0])
  box(x,2.875,0,.107,.15,7.88,pine)
  for(let d of [-1,1]){
    let z=d*3.85
    beam([x,peak,0],[x,peak-tan*4.4,d*4.4],.108,.158,pine)
    beam([x,peak,0],[x,2.9,d*1.28],.086,.1,0xc18a52)
    beam([x,2.9,d*1.28],[x,peak-2.4*tan,d*2.4],.086,.1,0xc18a52)
    box(x,2.92,z,.115,.23,.18,gray)
    for(let [y,z] of [[2.92,d*1.28],[peak-2.4*tan,d*2.4]])box(x,y,z,.12,.17,.19,gray)
  }
  box(x,peak-.018,0,.12,.19,.3,gray)
  if(i===0){temp.push(part(10,[0,1,0]));for(let z of [-1.84,1.84])beam([x,3.94,z],[-3.87,.05,z],.086,.086,orange)}
  if(i){
   part(11,[0,.55,0])
   for(let z of [-2.4,0,2.4])beam([nodes[i-1],peak-tan*Math.abs(z)-.14,z],[x,peak-tan*Math.abs(z)-.14,z],.075,.08,0xb87a3d)
  }
 }
 for(let d of [-1,1]){
  part(11,[0,.62,0])
  for(let i of [-1,1])beam([i*5.96,2.96,3.6*d],[0,peak-.09,.06*d],.077,.089,edge)
 }
 const tri=new T.Shape();tri.moveTo(-3.98,2.795);tri.lineTo(0,peak+.04);tri.lineTo(3.98,2.795);tri.closePath()
 let triGeo=new T.ExtrudeGeometry(tri,{depth:.07,bevelEnabled:false})
 const pitch=(z,up=0)=>peak-Math.abs(z)*tan+up
 for(let d of [-1,1]){
  part(12,[d*1.3,.1,0]);let m=shape(triGeo,0xd8a263,d===1?6.18:-6.25,0,0);m.rotation.y=Math.PI/2
  for(let k=-27;k<28;k++){
    let z=k*.14,h=pitch(z)-2.81
    box(d*6.253,2.8+h/2,z,.012,h,.014,0x996430)
  }
  box(0,2.735,4.36*d,13.3,.22,.07,0x71583e)
  const roofBox=(x,z,w,len,thick,up,c)=>box(x,pitch(z,up),z*d,w,thick,len/Math.cos(ang),c,d*ang)
  for(let k=0;k<4;k++){
   part(13,[0,1.05,.32*d]);roofBox(0,3.85-k*1.1,13.3,1.099,.022,.103,k%2?0x7d9395:0x879ea0)
  }
  for(let x of [...nodes,-6.55,6.55]){
   part(14,[0,.77,0]);roofBox(x,2.2,.073,4.4,.065,.154,pine)
  }
  for(let i=0;i<13;i++){
   part(14,[0,.7,0]);roofBox(0,.1+i*.35,13.3,.115,.052,.222,0xdba466)
  }
  for(let i=0;i<26;i++){
   let w=13.3/26,x=-6.65+w*(i+.5)
   part(15,[0,1.22,d*.25]);roofBox(x,2.21,w-.002,4.42,.022,.267,roof);roofBox(x-w/2+.011,2.21,.025,4.42,.05,.303,0x283641)
  }
  part(16,[0,.72,0]);roofBox(0,.09,13.41,.21,.043,.346,iron)
  for(let x of [-6.65,6.65])roofBox(x,2.2,.062,4.47,.205,.211,iron)
  box(0,2.89,4.49*d,13.38,.114,.177,steel)
  for(let x of [-6.05,6.05]){
   part(16,[0,0,d*.8]);beam([x,2.88,4.49*d],[x,2.41,4.08*d],.107,.11,steel)
   cyl(x,1.06,4.08*d,.062,2.77,steel);beam([x,-.32,4.08*d],[x,-.51,4.4*d],.103,.104,steel)
  }
 }
 for(let [dir,start,at,last,t,holes] of walls.slice(4)){
   let p=start
   for(let [x,l,s,h] of [...holes,[last,0]]){
    part(18,[0,1.5,0]);let mid=(at+t/2)/100-(dir==='x'?Z:X)
    strip(dir,mid,p,x,0,2.7,.1,white)
    if(l)strip(dir,mid,x,x+l,h/100,2.7-h/100,.1,white)
    p=x+l
   }
 }
 for(let i=0;i<15;i++){
   part(19,[0,1,0]);box(-5.6933+i*12.2/15,2.826,0,.8,.237,7.61,0xe6c37c)
 }
 // The installer works away from the first corner. Show the diagonal supports with the wall, not after the roof.
 const corner=levels[6].children
 if(!film)corner.splice(1,0,corner.splice(2,1)[0])
 const course=levels[7].children
 const north=course.filter(p=>!temp.includes(p)&&p.children[0].position.z===-3.85)
 const west=course.filter(p=>!temp.includes(p)&&!north.includes(p))
 const braces=course.filter(p=>temp.includes(p))
 course.splice(0,course.length,...(film?west.reverse():west),braces[0],...north.slice(0,4),braces[1],...north.slice(4))
 const panels=levels[8].children
 const south=panels.filter(p=>!temp.includes(p)&&p.children[0].position.z===3.85)
 const east=panels.filter(p=>!temp.includes(p)&&!south.includes(p))
 const ties=panels.filter(p=>temp.includes(p))
 panels.splice(0,panels.length,...south.slice(0,6),ties[0],...south.slice(6),east[0],ties[1],...east.slice(1))
 // Batch repeated parts within each moving piece to keep mobile draw calls low.
 const mv=new T.MeshStandardMaterial({vertexColors:true,roughness:.84})
 const fallback=new T.LineBasicMaterial({color:0x39362c,transparent:true,opacity:.22})
 let discard=new Set()
 levels.forEach((g,level)=>g.children.forEach(piece=>{
   let list=[],lines=[]
   for(let m of piece.children){
    m.updateMatrix()
    let geo=m.geometry.index?m.geometry.toNonIndexed():m.geometry.clone()
    geo.applyMatrix4(m.matrix);geo.deleteAttribute('uv')
    const rgb=m.material.color,colors=new Float32Array(geo.attributes.position.count*3)
    for(let i=0;i<colors.length;i+=3)rgb.toArray(colors,i)
    geo.setAttribute('color',new T.BufferAttribute(colors,3));list.push(geo)
    if(level<13&&m.geometry===cube&&m.scale.length()>.36){let borders=new T.EdgesGeometry(geo);lines.push(borders)}
    discard.add(m.geometry)
   }
   if(!list.length)return
   piece.clear()
   let merged=mergeGeometries(list),body=new T.Mesh(merged,mv);body.castShadow=body.receiveShadow=true;piece.add(body)
   if(lines.length)piece.add(new T.LineSegments(mergeGeometries(lines),fallback))
   for(let a of [...list,...lines])a.dispose()
   piece.userData.initial=piece.position.clone()
 }))
 discard.forEach(g=>g.dispose());cache.forEach(m=>m.dispose())
 return {root,levels,temp,pads,featured}
}
