import * as T from 'three'
import {fire,pond,edge,paths,orchard,clearGround} from './layout.js'

// Fine geometry close to the paths. Keep the centre line and intersections
// clear. The same distances are used to shade the grass beneath each bed.
export function borders(plot,patch){
  let seed=295
  const rand=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)
  const {sin,cos,sqrt}=Math
  const tmp=new T.Object3D(),color=new T.Color(),up=new T.Vector3(0,1,0)
  function batch(geom,capacity,name,cast=true){
    const material=new T.MeshLambertMaterial({vertexColors:!!geom.attributes.color,side:T.DoubleSide})
    const mesh=new T.InstancedMesh(geom,material,capacity)
    mesh.name=name
    mesh.castShadow=cast
    mesh.receiveShadow=true
    mesh.count=0
    plot.add(mesh)
    return (x,y,z,w,h,d,angle,tilt,c,brightness=1,axis)=>{
      if(mesh.count>=capacity)return
      tmp.position.set(x,y,z)
      tmp.scale.set(w,h,d)
      if(axis)tmp.quaternion.setFromUnitVectors(up,axis)
      else tmp.rotation.set(tilt,angle,0,'YXZ')
      tmp.updateMatrix()
      mesh.setMatrixAt(mesh.count,tmp.matrix)
      mesh.setColorAt(mesh.count++,color.setHex(c).multiplyScalar(brightness))
    }
  }
  const lines=paths.map(points=>new T.CatmullRomCurve3(points.map(([x,z])=>new T.Vector3(x,0,z))))
  const centers=lines.flatMap(line=>line.getSpacedPoints(Math.ceil(line.getLength()*6)))
  const onPath=(x,z,r)=>centers.some(p=>(p.x-x)**2+(p.z-z)**2<r*r)
  const pebble=batch(new T.IcosahedronGeometry(1,0),16000,'Pebbles',false)
  for(const line of lines){
    const n=Math.ceil(line.getLength()*40)
    for(let i=0;i<n;i++){
      const u=i/n,p=line.getPointAt(u),t=line.getTangentAt(u)
      for(const side of [-1,1]){
        const spread=.22+.46*rand()**.57,r=.006+.022*rand()**2
        const x=p.x+t.z*side*spread,z=p.z-t.x*side*spread
        if(Math.hypot(x-fire[0],z-fire[1])<3.46)continue
        pebble(x,spread>.543?.003:.021,z,r,r*.49,r*.75,6*rand(),.22*rand(),0xb7a88f,.32+rand()*1.04)
      }
    }
  }
  // Folded, pointed leaves and small flowers are shared across the drifts.
  const g=new T.BufferGeometry()
  g.setAttribute('position',new T.Float32BufferAttribute([0,0,0,-.45,.12,.43,0,.24,.52,.45,.12,.43,0,.04,1],3))
  g.setAttribute('color',new T.Float32BufferAttribute([.35,.35,.29,.88,.86,.82,.67,.73,.6,1,1,.87,1.3,1.24,1.02],3))
  g.setIndex([0,1,2,2,1,4,0,2,3,2,4,3])
  g.computeVertexNormals()
  const leaf=batch(g,64000,'Understory')
  const stem=batch(new T.CylinderGeometry(.63,1,1,4,1,true),8800,'Twigs')
  const bud=batch(new T.IcosahedronGeometry(1,0),14000,'Blooms')
  const dir=new T.Vector3()
  function twig(x,y,z,dx,h,dz,r,c){
    const length=dir.set(dx,h,dz).length()
    stem(x+dx/2,y+h/2,z+dz/2,r,length,r,0,0,c,1,dir.normalize())
  }
  function bush(x,z,r,h,flowers){
    if(Math.abs(x)+r>edge||!clearGround(x,z,r+.12)||onPath(x,z,r+.54))return
    if(((x-pond[0])/(pond[2]+r))**2+((z-pond[1])/(pond[3]+r))**2<1)return
    patch(x,z,r*.95,r*.95,r*.92,185)
    const green=[0x567138,0x597733,0x708840,0x405e31][Math.floor(rand()*4)]
    for(let j=0;j<46;j++){
      const a=j*2.3999,rho=sqrt(rand()),dx=r*rho*sin(a),dz=r*rho*cos(a)
      const H=h*(.68+rand()*.43)*sqrt(1-.72*rho*rho)
      twig(x,0,z,dx,H,dz,.009,0x564528)
      for(let k=0;k<14;k++){
        const f=.23+k*.057,l=(.115+rand()*.14)*(.82+h*.28)
        leaf(x+dx*f,H*f,z+dz*f,l*.59,l,l,k*2.4+a,.31-rand()*1.04,green,f*(.66+rand()*.72))
      }
      if(!flowers||rand()<.52)continue
      const X=x+dx,Z=z+dz,y=H+.055
      twig(X,H,Z,0,.065,0,.004,green)
      for(let k=0;k<13;k++){
        const t=k*2.4,d=sqrt(k)*.024
        bud(X+d*cos(t),y+.074-k*.005,Z+d*sin(t),.039,.028,.041,t,rand()*.6,flowers,.77+rand()*.42)
      }
    }
  }
  for(const [x,z,r,h] of [
    [-13.7,7.2,.89,1.21],[-12.97,6.42,.61,.8],[-14.5,8.2,.9,1.44],[-14.8,5.6,.57,.71],
    [-7.6,7.32,.62,.75],[-9.25,8.3,.8,.93],[-3.1,5.82,.48,.65],[.6,5.88,.42,.6],
    [-7.8,16.46,.72,1.05],[-10.6,20.36,.9,1.12],[-3.2,17,.65,.79],[6,17,.74,1.22],[9.2,14.3,.8,1.02],[11.3,16.2,.72,1.15],
    [-15.8,-.4,.85,.85],[-12.93,-6.8,.65,1.1],[-13,-7.7,.79,.78],[-14.2,-16,.71,1.21],
    [-7.9,-15.86,.75,1.22],[-1.57,-15.62,.76,1.02],[8.95,-15.6,.93,1.12],
    [11.84,-7.3,.86,1.22],[12.72,-6,.73,.82],[11.3,-4.88,.75,.9],[14.5,-2.62,.87,1.1],
    [15.6,.7,.85,1.45],[15.85,3,.97,1.19],[15.51,6.95,.89,1.1],[12.8,8.66,.74,.92],
    [11.7,5.25,.48,.48],[1.42,7,.6,.73],[-5.65,10.48,.73,.8]
  ])bush(x,z,r,h,rand()>.42?0xe4ddbb:0)
  // Low patches of oxeye daisies under the orchard and beside the terrace.
  function meadow(x,z,r){
    for(let j=0;j<108;j++){
      const t=j*2.4,d=r*sqrt(rand()),X=x+d*cos(t),Z=z+d*sin(t)
      if(!clearGround(X,Z,.2)||onPath(X,Z,.61))continue
      const H=(.17+rand()*.23)*(1-.32*d/r)
      for(let i=0;i<5;i++)leaf(X,0,Z,.03,H*.59,H*.6,t+i*2.4,-rand()*.97,0x6e893a,.58+rand()*.43)
      if(rand()<.66)continue
      const dx=.09*sin(t),dz=.09*cos(t)
      twig(X,0,Z,dx,H,dz,.0032,0x6d7f35)
      for(let k=0;k<9;k++)leaf(X+dx,H,Z+dz,.018,.024,.032,k*.698+t,rand()*.6-.33,0xfffaeb)
      bud(X+dx,H+.005,Z+dz,.012,.008,.012,0,0,0xe4a32b)
    }
  }
  for(const [x,z] of orchard.filter(([x])=>Math.abs(x)<edge)){
    patch(x,z,.56,.56,.88,170)
    meadow(x,z,1.13)
    for(let i=0;i<5;i++){
      const a=i*2.4
      twig(x+.27*sin(a),-.02,z+.27*cos(a),-.27*sin(a),.25,-.27*cos(a),.054,0x61432b)
    }
  }
  for(const [x,z] of [[-12.61,5.9],[-13.49,4.8],[-14.81,3.8],[-7.13,7.4],[-5,7.9],[-11.27,1.83],[-9.56,2.1],[-8.3,2.42],[-11.66,4.4],[.48,3.87],[-.65,1.67],[3.32,3.34],[1.68,5.63],[-2.2,-2.61],[3.18,-4.72],[9.1,5.32],[5.05,6.16],[5.71,-4.28],[7.6,-3.76],[-7.1,21.2]])meadow(x,z,.83)
  // Three rounded leaflets share one short stem. Cluster patches in
  // gaps between the larger flowers, keeping the path centre clear.
  const clover=new T.BufferGeometry()
  clover.setAttribute('position',new T.Float32BufferAttribute([
    0,0,0,-.52,.32,.61,-.32,.42,1,0,.38,.91,.32,.42,1,.52,.32,.61,0,.1,.57
  ],3))
  clover.setIndex([0,1,6,1,2,6,2,3,6,3,4,6,4,5,6,5,0,6])
  clover.computeVertexNormals()
  const trifoliate=batch(clover,12000,'Understory',false)
  for(const line of lines){
    const len=line.getLength()
    for(let i=0;i<len*.53;i++){
      const u=rand(),p=line.getPointAt(u),t=line.getTangentAt(u),r=(i%2?1:-1)*(.71+rand()*.21)
      for(let j=0;j<21;j++){
        const x=p.x+t.z*r+rand()*.62-.31,z=p.z-t.x*r+rand()*.62-.31
        if(!clearGround(x,z,.1)||onPath(x,z,.53)||Math.hypot(x-fire[0],z-fire[1])<3.54)continue
        const y=.044+rand()*.066,l=.022+rand()*.027
        for(let k=0;k<3;k++)trifoliate(x,y,z,l,l,l,j+k*2.094,rand()*.51-.37,0x537033,.72+rand()*.55)
      }
    }
  }
  // Narrow, arched blades with no broad fold at the base.
  const rush=new T.PlaneGeometry(1,1,1,5),rp=rush.attributes.position
  for(let i=0;i<rp.count;i++){
    const f=rp.getY(i)+.5
    rp.setXYZ(i,rp.getX(i)*(1-f*f),f*(1.22-.26*f),.23*f*f)
  }
  rush.computeVertexNormals()
  const reed=batch(rush,1800,'Understory')
  // Slim cattails lean out from the planted shelf into the water.
  for(const a of [.23,.44,1.49,2.46,3.94,4.14,5.24,5.55]){
    for(let j=0;j<21;j++){
      const t=a+rand()*.21,r=.84+rand()*.113,x=pond[0]+6.05*cos(t)*r,z=pond[1]+5.25*sin(t)*r
      const h=.55+rand()*.84
      for(let i=0;i<9;i++)reed(x,0,z,.014+rand()*.021,h*(.45+rand()*.53),h,t+i*2.4,rand()*.32,0x768947,.56+rand()*.6)
      if(j%3)continue
      const u=rand()*.24-.12
      twig(x,0,z,u,h,0,.009,0x778437)
      twig(x+u*.77,h*.77,z,u*.17,h*.17,0,.018,0x693e23)
    }
  }
}
