import {pillow,blanket,fittings} from './furnishing.js'
import * as T from 'three'
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js'
import {model} from './model.js'
import {items,walls} from './geometry.js'

// The original Bor 100 interior is still used in the workshop presentation.
const porch = [315, -280, 350, 280], terrace = [730, 800, 490, 260]
const barriers = []
for (const [axis, start, at, end, depth, holes] of walls) {
  let prev = start
  function segment(to) {
    if (to > prev) barriers.push(axis === 'x' ? [prev, at, to-prev, depth] : [at, prev, depth, to-prev])
  }
  for (const [x, w, sill, , type] of holes) {
    if (sill || !type) continue
    // Only the central panel opens onto the terrace.
    const inset = type === 'patio' ? w/3 + 3 : 3
    segment(x + inset)
    prev = x + w - inset
  }
  segment(end)
}

const {sin,cos,PI}=Math
const V=T.Vector3
const oak=0xb88153,ink=0x343b3c,trim=0xe6dfd1,white=0xf5f2ea
const surface={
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

// Rounded edges and fine subdivisions for interpolation of indirect light.
function solid(w,h,d,r,step){
  r=Math.min(r,w*.49,h*.49,d*.49)
  const n=a=>Math.ceil(a/step)+(r?4:0)
  const g=new T.BoxGeometry(w,h,d,n(w),n(h),n(d))
  if(!r)return g
  const p=g.attributes.position,normal=g.attributes.normal
  const v=new V(),c=new V(),half=new V(w/2,h/2,d/2)
  function coord(a,b){
    const t=n(b*2),i=Math.round((a/b+1)*t*.5)
    if(i<2)return -b+r*i*.5
    if(i>t-2)return b-r*(t-i)*.5
    return (b-r)*((i-2)/(t-4)*2-1)
  }
  for(let i=0;i<p.count;i++){
    v.fromBufferAttribute(p,i)
    for(const k of ['x','y','z']){
      v[k]=coord(v[k],half[k])
      c[k]=T.MathUtils.clamp(v[k],r-half[k],half[k]-r)
    }
    v.sub(c).normalize()
    normal.setXYZ(i,v.x,v.y,v.z)
    c.addScaledVector(v,r)
    p.setXYZ(i,c.x,c.y,c.z)
  }
  return g
}

export function interior(){
  const groups=new Map(),tmp=new T.Object3D()
  let seed=513
  const rand=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)
  function add(g,k,x,z,y,rx=0,ry=0,rz=0){
    tmp.position.set(x-625,y,z-400)
    tmp.rotation.set(rx,ry,rz,'YXZ')
    tmp.updateMatrix()

    const {position:p,normal:n,uv}=g.attributes
    const scale=surface[k]?.[2]||100
    const axis=new V(),pos=new V()
    const offset=rand()
    if(k==='hills'||k==='dunes'||k==='foliage'||k==='olive'){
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
    if(!groups.has(k))groups.set(k,[])
    groups.get(k).push(g)
    return g
  }
  function box(x,z,y,w,d,h,k='cream',r=0,rx=0,ry=0,rz=0){
    const step=k==='deck'?20:k==='rug'?6:k==='stone'?7:Math.min(w,h,d)<3?20:8
    return add(solid(w,h,d,r,step),k,x+w/2,z+d/2,y+h/2,rx,ry,rz)
  }
  function cyl(x,z,y,r,h,k,b=r,tilt=0,rot=0,depth=1){
    const seg=r<1.6?8:r<7?14:36
    return add(new T.CylinderGeometry(r,b,h,seg,Math.ceil(h/9)).scale(1,1,depth),k,x,z,y+h/2,tilt,0,rot)
  }
  const shell=model(true,false,false,()=>{})
  for(const layer of shell.children.slice(1,3))for(const m of layer.children){
    const k=finishes.get(m.material.color.getHex())??'metal'
    const {x,y,z}=m.position,{x:w,y:h,z:d}=m.scale
    if(m.geometry.type!=='BoxGeometry'){
      const geo=m.geometry.clone()
      geo.setIndex(Array.from({length:geo.attributes.position.count},(_,i)=>i))
      add(geo,k,625+x,400+z,y,m.rotation.x,m.rotation.y)
    }else{
      const detail=k==='paint'?8:k==='exterior'?18:48
      add(solid(w,h,d,0,detail),k,625+x,400+z,y,m.rotation.x,m.rotation.y)
    }
  }
  add(new T.PlaneGeometry(1250,800,145,94).rotateX(PI/2),'paint',625,400,270)
  add(solid(1250,28.6,800,0,85),'stone',625,400,-14.7)
  // Only the visible face of the floor needs fine tessellation.
  function plane(x,z,w,d,y,k){
    add(new T.PlaneGeometry(w,d,Math.ceil(w/5),Math.ceil(d/5)).rotateX(-PI/2),k,x+w/2,z+d/2,y)
  }
  plane(0,0,1250,800,0,'floor')
  plane(355,30,625,270,.3,'stone')
  plane(985,30,235,165,.3,'stone')
  for(const [x,z,w,d] of barriers){
    if(d===10||d===30)box(x,z-1,0,w,d+2,7,'cream')
    else box(x-1,z,0,w+2,d,7,'cream')
  }
  for(const [x,z,w,d] of [porch,terrace]){
    for(let i=0;i<d;i+=14)box(x,z+i,-14,w,Math.min(13.55,d-i),14,'deck')
  }
  box(438,30,1,5,97,217,'metal')
  box(443,110,85,4,3,44,'brass',.6)
  box(446,42,.65,83,56,.7,'mat')
  for(const a of [401,564]){
    box(a,-8,140,11,6,36,'metal',.6)
    box(a+2,-9,143,7,2,30,'led')
  }
  // Narrow frames and timber jambs for the main entrance.
  box(437,-2,0,3,32,220,'metal')
  box(536,-2,0,3,32,220,'metal')
  box(438,-2,217,100,32,3,'metal')
  box(435,-2,0,106,32,.8,'metal')
  // Slim reveals and sills.
  for(const [x,z,w,y] of [[110,20,150,90],[635,20,80,150],[1040,20,120,105],[135,735,150,90],[485,735,150,90]])
    box(x-2,z,y-3,w+4,z===20?15:45,3,'oak',.5)
  box(30,467,0,3,277,113,'walnut')
  for(let i=0;i<46;i++)box(33,468+i*6,1,1,5,112,'oak')
  for(const z of [492,714]){
    cyl(57,z,104,.42,166,'metal')
    cyl(57,z,95,6,14,'brass',11)
    cyl(57,z,94.9,10,.5,'led')
  }
  function piping(x,z,y,w,d){
    const pts=[]
    for(let i=0;i<48;i++){
      const a=i*PI/24
      const edge=t=>Math.sign(t)*Math.pow(Math.abs(t),.27)
      pts.push(new V(edge(cos(a))*(w/2-.6),0,edge(sin(a))*(d/2-.6)))
    }
    const cord=new T.CatmullRomCurve3(pts,true)
    add(new T.TubeGeometry(cord,56,.36,6,true),'upholstery',x,z,y)
  }
  function vase(x,z,y,r,h,k){
    const pts=[[0,0],[.65,0],[.86,.02],[1,.25],[.92,.56],[.46,.78],[.4,.85],[.4,1],[.31,1],[.29,.8],[0,.7]]
    add(new T.LatheGeometry(pts.map(([u,v])=>new T.Vector2(r*u,h*v)),24),k,x,z,y)
  }
  function plant(x,z,y,r,h){
    const profile=[[0,0],[.66,0],[.71,.02],[.85,.21],[.94,.52],[1,.93],[1,1],[.91,1],[.91,.92],[0,.91]]
    add(new T.LatheGeometry(profile.map(([u,v])=>new T.Vector2(u*r,h*.26*v)),42),'cream',x,z,y)
    cyl(x,z,y+h*.248,r*.893,.4,'mat')
    if(h>100){
      // Three arching stems, each with a spiral of independently bent leaves.
      for(let j=0;j<3;j++){
        const a=j*2.39+z*.01,stem=h*(.68-j*.089)
        const point=t=>new V(sin(a)*r*(.09+.57*t*t),stem*t,cos(a)*r*(.09+.57*t*t))
        const path=new T.CatmullRomCurve3([point(0),point(.5),point(1)])
        add(new T.TubeGeometry(path,15,.68,7),'walnut',x,z,y+h*.246)
        for(let l=0;l<12;l++){
          const t=.21+l*.071,p=point(t),b=a+l*2.4
          const length=(.9+rand()*.45)*r*(1.28-.4*t),rise=t*.8+.11+rand()*.4
          const geo=new T.PlaneGeometry(1,1,6,12),pos=geo.attributes.position
          for(let m=0;m<pos.count;m++){
            const v=pos.getY(m)+.5,u=pos.getX(m)
            const width=.59*length*(.01+sin(PI*v)**.78)
            const fold=(.08*Math.abs(u)+.016*sin(v*17+l)*u)*sin(PI*v)
            pos.setXYZ(m,width*u,length*(v*rise-.82*v*v+fold),length*v*(1.12-.46*t))
          }
          geo.computeVertexNormals()
          add(geo,l%4?'foliage':'olive',x+p.x,z+p.z,y+h*.246+p.y,0,b,.3*sin(b))
        }
      }
      return
    }
    for(let i=0;i<20;i++){
      const a=i*2.3999,t=(.5+rand()*.45)*h,reach=r*(.45+rand()*.89)
      const geo=new T.PlaneGeometry(1,1,4,9),pos=geo.attributes.position
      for(let j=0;j<pos.count;j++){
        const f=.5+pos.getY(j),u=pos.getX(j)
        const width=r*.78*(.02+Math.sin(PI*f)**.72)
        pos.setXYZ(j,width*u,t*(f-.39*f*f+u*u*.1),reach*f*f*1.35)
      }
      geo.computeVertexNormals()
      add(geo,i%3?'foliage':'olive',x+sin(a)*r*.23,z+cos(a)*r*.23,y+h*.22,0,a)
    }
  }
  function books(x,z,y){
    for(let i=0;i<3;i++){
      const a=i*.102
      box(x,z,y+i*3,20,27,3,['mat','clay','sage'][i],.2,0,a)
      box(x-.1,z+.2,y+i*3+.4,20.2,26.6,2.2,'cream',0,0,a)
    }
  }
  function curtain(x,z,w,h,side=false){
    const g=new T.PlaneGeometry(1,1,86,38),p=g.attributes.position
    for(let i=0;i<p.count;i++){
      const a=p.getX(i),v=p.getY(i)+.5
      const u=a*w*(1.28-.35*v)+sin(a*35+v*5)*.8
      p.setXYZ(i,u,v*h+1.8+cos(34*a)*.6,sin(a*39+v*.65+cos(a*13)*.53)*4.6+sin(81*a-v)*1.27+cos(11*a+v*2)*2.1+sin(a*130+v*3)*.44)
    }
    g.computeVertexNormals()
    add(g,'linen',x,z,0,0,side?-PI/2:0)
    for(let i=-3;i<=3;i++)
      add(new T.TorusGeometry(2.35,.4,5,14),'brass',x+(side?0:5.7*i),z+(side?5.7*i:0),265.5,0,side?0:PI/2)
  }
  for(const [a,b] of [[135,285],[485,635],[838,1138]]){
    box(a-37,748,265,b-a+74,3,3,'metal')
    for(let x of [a-11,b+10])curtain(x,748,40,265)
  }
  for(const z of [381,722])curtain(1205,z,42,265,true)
  box(1204,354,265,3,402,3,'metal')
  // Upholstery and furniture follow the footprints used for collisions.
  for(const [kind,x,z,w,d,angle=0] of items){
    const X=x+w/2,Z=z+d/2
    const block=(y,h,k,r=0)=>box(x,z,y,w,d,h,k,r)
    if(kind==='plant')plant(X,Z,0,w*.29,126)
    if(kind==='rug'){
      block(.1,1.1,'rug')
      for(let a of [5,8]){
        for(let l of [x+a,x+w-a])box(l,z+a,1.2,.9,d-2*a,.15,'cream')
        for(let j of [z+a,z+d-a])box(x+a,j,1.2,w-2*a,.9,.15,'cream')
      }
    }
    if(kind==='sofa'){
      const left=angle===90
      for(let i of [x+10,x+w-10])for(let j of [z+10,z+d-10])cyl(i,j,0,3,12,'walnut',2)
      block(10,21,'upholstery',6)
      const back=left?x:x+w-16
      box(back,z,25,16,d,50,'upholstery',6)
      for(let v of [z,z+d-15])box(x,v,21,w,15,42,'upholstery',6)
      const length=(d-30)/3
      for(let j=0;j<3;j++){
        const u=z+15+j*length
        box(x+(left?14:0),u,28,w-14,length-.6,17,'upholstery',6)
        piping(X+(left?7:-7),u+(length-.6)/2,40.5,w-14,length-.6)
        box(back+(left?13:-13),u,42,19,length-.6,42,'upholstery',8,0,0,left?.16:-.16)
      }
      for(const j of [1,-1])add(pillow(45,45,19,j),j>0?'sage':'clay',X+(left?0:4),Z+j*(d/2-39),62,j*.15,j*.24,left?1.18:-1.18)
      if(!left){
        const g=new T.PlaneGeometry(1,1,44,28),p=g.attributes.position
        for(let i=0;i<p.count;i++){
          const t=p.getX(i)+.5,v=p.getY(i)
          const curl=Math.min(1,Math.max(0,(t-.49)*9))
          const fold=sin(v*24+t*6)+.6*sin(v*37-t*3)+.35*cos(v*60)
          p.setXYZ(i,53-51*Math.min(1,t/.5)-8*sin(curl*PI/2)+fold*curl,
            1.6*fold*(1-curl)-7*(1-cos(curl*PI/2))-Math.max(0,t-.60)*83,48*v+sin(t*6)*2.5)
        }
        g.computeVertexNormals()
        for(let i=0;i<42;i++){
          const v=i/41-.5,f=sin(v*24+6)+.6*sin(v*37-3)+.35*cos(v*60)
          const h=4+rand()*2.2
          cyl(x-6+f,Z+48*v+sin(6)*2.5,7.4-h,.36,h+.45,'sage',.52,.23*sin(i*1.6),.14*cos(3*i))
        }
        add(g,'sage',x,Z,47.5)
      }
    }
    if(kind==='bed'||kind==='child'){
      const small=kind==='child'
      block(6,25,'oak',2)
      block(30,21,'linen',6)
      if(small){
        add(pillow(75,49,21), 'linen',X,z+27,59,.11)
        add(blanket(d-50,w,29,.3),'clay',X,z+52+(d-50)/2,58,0,-PI/2)
        add(blanket(24,w+7,28,2),'linen',X,z+75,63,0,-PI/2)
        add(blanket(46,w+7,32,1),'rug',X,z+d-34,63,0,-PI/2)
      }else{
        for(let j of [-1,1]){
          add(pillow(55,74,22,j),'linen',x+34,Z+j*38,60,0,j*.06,-.25)
          add(pillow(47,65,21,j+.6),'upholstery',x+43,Z+j*35,72,.06,j*.1,-.38)
        }
        add(blanket(w-57,d,31,2),'linen',x+59+(w-57)/2,Z,60)
        add(blanket(33,d+7,29,3),'linen',x+78,Z,65)
        add(blanket(60,d+7,35,3.8),'sage',x+w-39,Z,65)

      }
    }
    if(kind==='night'){
      block(5,42,'walnut',1)
      box(x+w,z+1,19,1,d-2,1,'metal')
      if(z>600)books(x+10,z+6,47)
      else vase(X,Z,47,7,19,'ceramic')
    }
    if(kind==='table'||kind==='coffee'){
      const dinner=kind==='table',height=dinner?74:38
      const r=w*.5,profile=[[0,-4],[r-3,-4],[r-.7,-2.6],[r,-1.7],[r,-.75],[r-.46,-.1],[r-1,0],[0,0]]
      add(new T.LatheGeometry(profile.map(q=>new T.Vector2(...q)),72).scale(1,1,d/w),'oak',X,Z,height)
      cyl(X,Z,0,w*.17,height-4,'walnut',w*.28,0,0,d/w)
      for(let j=0;j<52;j++){
        const a=j*2*PI/52
        const rib=new T.CylinderGeometry(.98,1.36,height-6,7)
        const p=rib.attributes.position
        for(let i=0;i<p.count;i++){
          const t=.5-p.getY(i)/(height-6)
          p.setXYZ(i,p.getX(i)+w*(.169+.11*t)*cos(a),p.getY(i),p.getZ(i)+d*(.169+.11*t)*sin(a))
        }
        rib.computeVertexNormals()
        add(rib,'walnut',X,Z,height/2-1.3)
      }
      if(dinner){
        vase(X,Z,height,10,26,'cream')
      }else{
        books(x+18,z+25,height)
        cyl(X+16,Z+17,height,7,7,'ceramic',3)
        cyl(X+16,Z+17,height+7,6,.1,'mat')
      }
    }
    if(kind==='chair'){
      const a=-angle*PI/180
      for(const i of [-1,1])for(const j of [-1,1])
        cyl(X+i*15,Z+j*15,0,2.1,43,'walnut',1.45,-j*.12,i*.12)
      box(x+1,z+1,40,w-2,d-2,6,'oak',2)
      box(x+2,z+2,45,w-4,d-4,5,'sage',2)
      for(let i of [-1,1])cyl(X+sin(a)*17.3+cos(a)*i*15,Z+cos(a)*17.3-sin(a)*i*15,44,1.28,30,'walnut')
      const bent=solid(45,15,3.8,1.7,3)
      const p=bent.attributes.position
      for(let j=0;j<p.count;j++){
        const u=p.getX(j)/22.5
        p.setXYZ(j,p.getX(j),p.getY(j)-u*u*1.4,p.getZ(j)-u*u*7)
      }
      bent.computeVertexNormals()
      add(bent,'oak',X+sin(a)*21,Z+cos(a)*21,75,-.13,a)
      for(let i of [-1,1])cyl(X+i*15,Z,21,1.18,30,'walnut',1.18,PI/2)
    }
    if(kind==='desk'||kind==='bench'){
      const h=kind==='desk'?76:46
      block(h-4,4,'oak',1)
      for(const i of [x+6,x+w-6])for(const j of [z+6,z+d-6])cyl(i,j,0,2.4,h-4,'walnut',1.8)
      if(kind==='desk'){
        const sign=z<200?-1:1
        const base=sign>0?90:h
        box(X-12,Z-7+sign*10,base,24,14,1,'metal')
        cyl(X,Z+sign*11,base,2,22,'metal')
        box(X-32,Z-1+sign*11,base+12,64,3,38,'device',1)
        box(X-18,Z-5-sign*14,h,36,11,1.2,'metal',.45)
        for(let j=0;j<4;j++)for(let i=0;i<13;i++)box(X-17+i*2.6,Z-4.4-sign*14+j*2.5,h+1.2,2.2,1.9,.35,'black')
        books(x+7,z+17,h)
      }else block(h,6,'sage',2)
    }
    if(kind==='tv'){
      block(10,30,'walnut',1.5)
      box(x+2,z+9,61,4,d-18,86,'device',1.3)
      box(x+6,z+10,62,.25,d-20,84,'screen')
      books(x+7,z+9,40)
      vase(X,z+d-17,40,10,17,'cream')
    }
    if(kind==='cab')block(1,210,'walnut')
    if(kind==='shower'){block(0,6,'stone');box(x+w-2,z,7,2,d,191,'glass')}
    if(kind==='tank')cyl(X,Z,0,w*.49,146,'ceramic')
    if(kind==='toilet')cyl(X,Z,0,w*.42,42,'ceramic',w*.27,0,0,.62)
    if(kind==='fridge')block(0,211,'metal',2)
    if(kind==='washer')block(0,87,'ceramic',1)
    if(['sink','kitchen','counter'].includes(kind)){
      block(6,kind==='kitchen'?66:79,'walnut')
      if(kind!=='kitchen')block(85,4,'stone',.7)
      if(kind==='counter'){
        box(x+5,z+34,89,49,60,1,'device',.35)
        for(let i of [-1,1])for(let j of [-1,1])
          add(new T.TorusGeometry(9,.2,4,28),'cream',X+11*i,z+64+15*j,90.1,PI/2)
      }
      if(kind==='kitchen'){
        for(const [u,v,a,b] of [[0,0,20,d],[86,0,w-86,d],[20,0,66,10],[20,50,66,d-50]])
          box(x+u,z+v,85,a,b,4,'stone',.2)
        box(x+20,z+10,72,66,40,1,'metal')
        for(const [u,v,a,b] of [[20,10,66,1],[20,49,66,1],[20,11,1,38],[85,11,1,38]])
          box(x+u,z+v,73,a,b,16.3,'metal',.4)
        cyl(x+53,z+29,73,4,.4,'steel')
        cyl(x+53,z+29,73.4,2.7,.1,'black')
        plant(x+108,z+24,89,10,39)
        for(let j=0;j<3;j++)cyl(x+155+j*17,z+15,89,7,14+j*5,'ceramic')
      }
    }
  }
  for(const [kind,x,z,w,d] of items) {
    if(kind==='rug')continue
    if(kind==='shower'){
      box(x+14,z,94,4,5,114,'metal',1.2)
      box(x+14,z,206,4,31,3,'metal')
      box(x+4,z+20,203,24,24,3,'metal',1)
      box(x+4,z+2,98,24,5,5,'metal')
    }
    if(kind==='cab'){
      const wide=w>d
      const front=(x===306||x===931||x===327)?x-1:x+w
      const n=Math.ceil(Math.max(w,d)/53)
      for(let i=0;i<n;i++) {
        if(wide)box(x+i*w/n,z+d,5,w/n-.6,1,204,'oak')
        else {
          const a=z+i*d/n
          box(front,a,5,1,d/n-.65,204,'oak')
          box(front-1,a+6,91,3,1.5,26,'metal')
        }
      }
    }
    if(kind==='sink'){
      box(x+1,z+4,85,46,d-8,3.9,'stone',.9)
    }
    if(kind==='toilet'){
      box(x+48,z,41,17,40,43,'ceramic',3.3)
      box(x+50,z+14,84,6,12,1,'metal')
      cyl(x+26,z+20,42,22,3,'ceramic',22,0,0,.81)
      cyl(x+26,z+20,45,20,.48,'cream',20,0,0,.78)
      cyl(x+26,z+20,45.48,22,1.44,'ceramic',22,0,0,.81)
      box(x+41,z+12,45,5,16,2,'steel',.72)
    }
    if(kind==='washer'){
      box(x+5,z+d+2,69,20,1,8,'metal')
      cyl(x+47,z+d+3,72,4,2,'metal',4,PI/2)
      box(x-1,z+d,2,w,2,83,'ceramic')
      cyl(x+30,z+d+3,40,20,5,'device',20,PI/2)
    }
    if(kind==='kitchen'){
      for(let i=0;i<5;i++){
        box(x+i*46,z+d,7,45.4,1,73,'oak')
        if(i===0||i===4)box(x+i*46,z,144,45.4,35,83,'cream')
      }
      cyl(x+54,z+6,89,2.2,7,'brass')
    }
    if(kind==='counter')for(let i=0;i<4;i++)box(x-1,z+i*50,7,1,49.4,73,'oak')
    if(kind==='fridge')box(x,z+d,149,w,1,1,'metal')
  }
  // Recessed seals, levers and catches sit inside the structural frames.
  for(const [x,z,w,y,h,sign] of [[135,784,150,90,140,-1],[485,784,150,90,140,-1],
      [110,16,150,90,140,1],[1040,16,120,105,125,1]]){
    const c=x+w/2
    for(const a of [c-5,c+4])box(a,z-2,y+5,1.3,4,h-10,'metal',.35)
    box(c-1.6,z+sign*5-1,y+h*.5-5,3.2,2,10,'metal',.55)
    cyl(c,z+sign*7,y+h*.5,1.12,6,'metal',1.12,PI/2)
    cyl(c,z+sign*10,y+h*.5-11,.98,12,'metal')
  }
  // Handles and curtain rails.
  for(const x of [932,1041]){
    cyl(x,761,77,.9,53,'metal')
    for(let y of [81,126])cyl(x,770,y,1,18,'metal',1,PI/2)
  }
  for(const [x,z] of [[485,164],[220,363],[630,363],[200,166],[666,144],[884,162],[186,590],[552,588],[1104,202],[820,537],[1110,630]]){
    cyl(x,z,268,7,2,'cream')
    cyl(x,z,267.8,5.6,.2,'led')
  }
  cyl(983,400,190,.45,80,'black')
  const dome=[[23,172],[24,172.6],[22,174],[17,176.8],[13,180],[10,184],[8,188],[6,189],[2,189],[2,193],[0,193]]
  add(new T.LatheGeometry(dome.map(q=>new T.Vector2(...q)),64),'metal',983,400,0)
  cyl(983,400,171.85,24,.82,'brass')
  cyl(983,400,188,4.4,5,'brass')
  cyl(983,400,171.65,23,.15,'led')
  // Framed reliefs in the vestibule and living space.
  for(const [x,z,width,height,sign] of [[554,173,68,82,-1],[731,700,62,81,1]]){
    box(x-1,z-width/2,115,2,width,height,'walnut')
    box(x+sign*1.1-.3,z-width/2+2,117,.6,width-4,height-4,'cream')
    for(let i=0;i<3;i++){
      const geo=new T.CircleGeometry(width*(.15+i*.02),48)
      add(geo,['clay','sage','walnut'][i],x+sign*(1.55+i*.1),z+(i-1)*width*.13,115+height*(.67-.18*i),0,sign*PI/2)
    }
  }
  fittings({add,box,cyl,plant,vase})
  const house=new T.Group()
  house.scale.setScalar(.01)
  for(const [k,list] of groups){
    const [color,roughness,,metalness=0]=surface[k]
    const g=mergeGeometries(list)
    const m=new T.MeshStandardMaterial({color,roughness,metalness})
    m.name=k
    if(['foliage','olive','linen','clay','sage','rug'].includes(k))m.side=T.DoubleSide
    if(k==='glass')Object.assign(m,{transparent:true,opacity:.043,depthWrite:false})
    if(k==='led')m.emissive.set(0xffdb9c).multiplyScalar(3)
    const obj=new T.Mesh(g,m)
    obj.castShadow=obj.receiveShadow=k!=='glass'
    house.add(obj)
  }
  return house
}
