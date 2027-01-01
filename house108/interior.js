import {solid,craft} from './craft.js'
import {compactGrid} from './vrGeometry.js'
import {level,visibleWalls} from './readiness.js'
import {windows,wallAt} from './windows.js'
import {reframe} from './reframe.js'
import {walls} from './layout.js'
import {items,catalogue,applied,transform} from './placement.js'
import {pillow,blanket} from './furnishing.js'
import * as T from 'three'
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js'
const {sin,cos,PI}=Math
const V=T.Vector3
const oak=0xb88153,ink=0x343b3c,trim=0xe6dfd1,white=0xf5f2ea
import {build} from './design.js'
const surface={
  osb:[0xffffff,.86,240],drywall:[0xffffff,.94,240],screed:[0xbfb9af,.95,190],
  socket:[0x454947,.74],cable:[0x333532,.6],hotPipe:[0xd54629,.55],coldPipe:[0x196ba9,.55],
  forestArt:[0xffffff,.88],groveArt:[0xffffff,.91],lake:[0xffffff,.91],plaid:[0xb97047,.89],grove:[0x506355,.92],ochreThrow:[0xc99554,.9],graphite:[0x454947,.33,80,.27],
  moss:[0x738378,.85,135],plasterRose:[0xc99d86,.86,140],pine:[0x405953,.48],
  travertine:[0xe0cdb6,.56,120],limestone:[0xe4ded3,.55,180],putty:[0xc3bcb0,.68],
  pineFabric:[0x46635c,.94,56],honey:[0xc99a58,.9,45],parchment:[0xffe6bc,.7],
  loom:[0xe4c6a9,.94],weave:[0xd8c6b3,.95],herbarium:[0xfff9ed,.9],abstract:[0xfff4e3,.91],
  frost:[0xd9e1df,.88],privacy:[0xd9e1df,.88],
  ember:[0xff7931,.6],top:[0xfdfbf5,.86,250],roof:[0x343b3c,.52,100,.32],clothes:[0xa2a39b,.8,53],
  hills:[0xffffff,.82],dunes:[0xffffff,.82],ivory:[0xfff8ea,.48],coffee:[0x351e11,.14],
  tile:[0xeeeae4,.36,220],basket:[0xd0ad7b,.89,35],steel:[0xa2a4a4,.29,70,.63],
  sageGlaze:[0x61776a,.22],amber:[0x874624,.24],greenGlass:[0x344c50,.14,60,.26],
  pear:[0x9ca942,.49],ochre:[0xe29825,.56],
  deck:[0xb88e66,.65,190],oak:[0xe6c698,0.52,180],walnut:[0x98724e,.48,145],floor:[0xc4a684,.49,201],
  paint:[0xfdfbf5,.86,250],stone:[0xe6e1d8,.39,218],rug:[0xd9cdb6,.92,52],
  linen:[0xf1ebdd,.88,46],sage:[0x859382,.85,60],clay:[0xc57b51,.89,64],
  upholstery:[0xddd2bb,.91,72],metal:[0x373a3a,.28,80,.47],ceramic:[0xfffdfa,.26,100],
  led:[0xffe6bf,.32],device:[0x15181b,.18,60,.23],brass:[0xd69d50,.32,60,.68],
  screen:[0x141b1c,.17,100,.32],glass:[0xcde1ed,.09],black:[0x15191b,.6],mat:[0x685748,.92,40],
  foliage:[0x587238,.52],olive:[0x849651,.52],cream:[0xebe0cd,.6],
  exterior:[0xb27c4e,.65,160],shade:[0x995932,.77,135]
}
const finishes=new Map([[oak,'oak'],[0xcc9965,'exterior'],[0x996c44,'shade'],[0xb78a60,'oak'],[ink,'metal'],[0x32383b,'metal'],[trim,'cream'],[white,'paint'],[0x98c6d9,'glass']])

// Collect the same footprints as the walk without meshing the entire interior.
export function ensureCatalogue(){
  if(items.size)return
  const layout=catalogue(),skip=()=>{}
  build({...layout,facade:skip,layer:skip,box:skip,cyl:skip,add:skip,plant:skip,vase:skip,
    piping:skip,curtain:skip,books:skip,pillow:skip,blanket:skip,rand:()=>.5,
    solid:(w,h,d)=>new T.BoxGeometry(w,h,d)})
  layout.finish()
}

export function interior(layers=false,staticOnly=false,overview=null,compact=false){
  // Only the furnished version uses precomputed lighting and rebuilds edited
  // openings separately. Other levels mesh the saved openings directly.
  const complete=level.furnished
  if(overview||!complete)ensureCatalogue()
  const cut=overview?.cut&&!overview.roof
  let furnished=false
  // The garden can hide the roof and the terrace independently. Split only
  // consecutive runs within each material to preserve the baked vertex order.
  const layout=complete?catalogue():{owner:()=>null,block:()=>{},finish:()=>{}}
  let part=''
  function layer(name){if(layers)part=name}
  let face=null,redrawing=false
  const facade=index=>{face=index}
  const extras=new Map()
  const groups=new Map(),tmp=new T.Object3D()
  let seed=513
  const rand=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)
  function add(g,k,x,z,y,rx=0,ry=0,rz=0){
    if(overview){
      if(furnished&&!overview.furn)return
      if(!overview.roof&&(part==='Roof'||part==='Canopy'||k==='top'))return
      // Truncate solids before merging so cut walls keep a closed top face.
      if(cut){
        const p=g.attributes.position
        let below=false
        for(let i=0;i<p.count;i++){
          if(p.getY(i)+y<115)below=true
          else p.setY(i,115-y)
        }
        if(!below)return
      }
    }
    tmp.position.set(x-900,y,z-300)
    tmp.rotation.set(rx,ry,rz,'YXZ')
    tmp.updateMatrix()

    const {position:p,normal:n,uv}=g.attributes
    const scale=surface[k]?.[2]||100
    const axis=new V(),pos=new V()
    const offset=rand()
    if(overview&&k!=='osb'&&k!=='drywall')g.applyMatrix4(tmp.matrix)
    else if(['groveArt','forestArt','lake','plaid','grove','ochreThrow','hills','dunes','herbarium','abstract','loom','weave'].includes(k)||k==='foliage'||k==='olive'){
      g.applyMatrix4(tmp.matrix)
      // Preserve the print's native UVs.
    }else if(k!=='linen'&&k!=='upholstery'&&k!=='clay'&&k!=='sage'&&k!=='rug'&&k!=='mat'){
      g.applyMatrix4(tmp.matrix)
      for(let i=0;i<p.count;i++){
        axis.fromBufferAttribute(n,i)
        pos.fromBufferAttribute(p,i)
        let u=Math.abs(axis.x)>.7?pos.z:pos.x,v=Math.abs(axis.y)>.7?pos.z:pos.y
        if(k==='floor'||k==='deck'||k==='walnut'||(k==='oak'&&y<0))[u,v]=[v,u]
        uv.setXY(i,u/scale+((k==='oak'||k==='walnut')?offset:0),v/scale)
      }
    }else{
      // Map in the unrotated sewing pattern, including curved hems.
      g.computeBoundingBox()
      const s=g.boundingBox.getSize(new V())
      for(let i=0;i<p.count;i++){
        pos.fromBufferAttribute(p,i)
        if(g.type==='BoxGeometry'){
          const face=g.groups.findIndex(group=>i<=g.index.getX(group.start+group.count-2))
          const axis=Math.floor(face/2)
          uv.setXY(i,(axis===0?pos.z:pos.x)/scale,(axis===1?pos.z:pos.y)/scale)
        }else if(g.type==='SphereGeometry'){
          uv.setXY(i,(pos.x+.25*pos.y)/scale,(pos.z+.19*pos.y)/scale)
        }else uv.setXY(i,uv.getX(i)*(s.x+s.y)/scale,uv.getY(i)*(s.z+s.y)/scale)
      }
      g.applyMatrix4(tmp.matrix)
    }
    if(compact)compactGrid(g)
    g.userData.owner=layout.owner()
    g.userData.facade=face
    if(redrawing){
      if(!extras.has(k))extras.set(k,[])
      extras.get(k).push(g)
      return g
    }
    if(!groups.has(k))groups.set(k,[])
    const runs=groups.get(k)
    if(!runs.length||runs.at(-1).part!==part)runs.push({part,list:[]})
    runs.at(-1).list.push(g)
    return g
  }
  function box(x,z,y,w,d,h,k='cream',r=0,rx=0,ry=0,rz=0){
    if(overview){
      if(cut&&y>=115)return
      return add(solid(w,h,d,Math.min(2,r),2000),k,x+w/2,z+d/2,y+h/2,rx,ry,rz)
    }
    const step=k==='deck'?20:k==='rug'?6:k==='stone'?7:Math.min(w,h,d)<3?20:8
    return add(solid(w,h,d,r,step),k,x+w/2,z+d/2,y+h/2,rx,ry,rz)
  }
  function cyl(x,z,y,r,h,k,b=r,tilt=0,rot=0,depth=1){
    const seg=r<1.6?8:r<7?14:36
    return add(new T.CylinderGeometry(r,b,h,seg,Math.ceil(h/9)).scale(1,1,depth),k,x,z,y+h/2,tilt,0,rot)
  }
  const {piping,vase,plant,books,curtain}=craft({add,box,cyl,rand})
  const rebuild=build({...layout,
    level,walls:overview||!complete?visibleWalls():walls,
    furnishing:()=>{furnished=true},facade,layer,box,cyl,add,plant,vase,piping,curtain,books,solid,pillow,blanket,rand})
  layout.finish()
  const changed=new Set(overview||!complete?[]:[...windows.values()].filter(o=>applied[o.id]).map(o=>o.wall))
  redrawing=true
  for(const index of changed)rebuild(index,wallAt(applied,index))
  // World-space centimetres, positive Z points towards the street. Keep the
  // original vertex order and UVs for both lighting and garden layers.
  for(const runs of groups.values())for(const {list} of runs)for(const g of list){
    const o=g.userData.owner
    if(!o||!applied[o.id])continue
    const [dx,dz,r]=transform(o,applied[o.id])
    g.translate(900,0,300).rotateY(-r*Math.PI/2).translate(dx-900,0,dz-300)
  }
  const house=new T.Group()
  house.scale.setScalar(.01)
  for(const [k,runs] of groups)for(const run of runs){
    const {part}=run,list=staticOnly?run.list.filter(g=>!g.userData.owner):run.list
    if(!list.length)continue
    const [color,roughness,,metalness=0]=surface[k]
    const g=changed.size?reframe(list,run===runs[0]?extras.get(k)||[]:[],changed):mergeGeometries(list)
    if(!g)continue
    const m=new T.MeshStandardMaterial({color,roughness,metalness})
    m.name=k
    if(['plaid','grove','ochreThrow','foliage','olive','linen','clay','sage','rug','parchment'].includes(k))m.side=T.DoubleSide
    if(k==='frost'||k==='privacy')Object.assign(m,{transparent:true,opacity:k==='privacy'?.98:.77,depthWrite:false})
    if(k==='glass')Object.assign(m,{transparent:true,opacity:.095,side:T.DoubleSide,depthWrite:false})
    if(k==='parchment')m.emissive.set(0xffc986).multiplyScalar(.48)
    if(k==='ember')m.emissive.set(0xff5110).multiplyScalar(5)
    if(k==='led')m.emissive.set(0xffdb9c).multiplyScalar(3)
    const obj=new T.Mesh(g,m)
    obj.castShadow=obj.receiveShadow=k!=='glass'
    obj.name=part
    house.add(obj)
  }
  return house
}
