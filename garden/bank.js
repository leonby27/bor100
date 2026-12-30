import * as T from 'three'
import {pond} from './layout.js'
const {cos,sin,PI}=Math

// A chipped, flattened granite cobble. Distort in object space so that
// positions on shared edges agree even on the UV seam.
export function granite(){
  const g=new T.IcosahedronGeometry(1,3)
  const p=g.attributes.position
  for(let i=0;i<p.count;i++){
    const x=p.getX(i),y=p.getY(i),z=p.getZ(i)
    const r=1+.088*sin(5*x+4*z)*sin(3*y+z)+.05*cos(z*8-y*2)
    p.setXYZ(i,r*x+.19*y,r*(y-y**3*.19),r*z)
  }
  g.computeVertexNormals()
  return g
}

// Notched pads with rolled rims and radial veins, and two whorls of
// petals at different angles. Water is at y=.062 in the plot coordinate system.
export function lilies(plot){
  const pos=[],rgb=[],idx=[],tint=new T.Color()
  function vertex(x,y,z,c,b){
    pos.push(x,y,z)
    tint.setHex(c).multiplyScalar(b)
    rgb.push(tint.r,tint.g,tint.b)
  }
  let seed=444
  const rand=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)
  for(const [cx,cz,n,size] of [[-1.91,1.77,42,1],[-2.8,1.01,11,.66],[1.73,-3.45,23,.84],[3.77,1.9,14,.68]]){
    for(let i=0;i<n;i++){
      const a=i*2.3999+rand()*.33,r=Math.sqrt(i)*.206*size
      const x=pond[0]+cx+cos(a)*r,z=pond[1]+cz+sin(a)*r*.77
      const y=.066+rand()*.005,w=size*(.076+rand()*.112),A=rand()*6.28
      const col=[0x476637,0x617c40,0x355738,0x799142,0x4c733f][i%5]
      for(let j=0;j<=54;j++){
        const s=j/54,t=A+s*5.87
        const l=w*(1-.19*cos(s*2*PI)+.028*sin(6*t)+.06*cos(3*t))
        const k=pos.length/3,vein=j%3===0
        for(const f of [.0,.38,.84,1]){
          const h=f*f*(.011+.006*sin(4*t)+.003*cos(9*t))
          vertex(x+cos(t)*l*f,y+h+(vein?.001:0),z+sin(t)*l*f,col,(vein?1.12:.9)*(.57+.57*f))
        }
        if(j)for(let m=k;m<k+3;m++)idx.push(m-4,m,m+1,m-4,m+1,m-3)
      }
      if(i%11!==1)continue
      for(let j=0;j<28;j++){
        const k=pos.length/3,t=A+j*2.4,c=j>19?0xffba39:j<11?0xffdfdf:0xfff9ef
        const length=j>19?.022:j<11?.094:.062,tilt=j<11?.038:.062
        for(const f of [0,.4,.73,1]){
          for(const d of [-1,1]){
            const u=d*sin(f*PI)*(j>19?.008:.017)
            vertex(x+(cos(t)*length*f-sin(t)*u)*size,y+.008+size*(tilt*f*f+.012*f+Math.abs(u)*.18),z+(sin(t)*length*f+cos(t)*u)*size,c,.61+f*.79)
          }
        }
        for(let l=k;l<k+6;l+=2)idx.push(l,l+1,l+2,l+1,l+3,l+2)
      }
    }
  }
  const geo=new T.BufferGeometry()
  geo.setAttribute('position',new T.Float32BufferAttribute(pos,3))
  geo.setAttribute('color',new T.Float32BufferAttribute(rgb,3))
  geo.setIndex(idx);geo.computeVertexNormals()
  const pads=new T.Mesh(geo,new T.MeshStandardMaterial({side:T.DoubleSide,roughness:.43,vertexColors:true}))
  pads.name='LilyPads'
  pads.receiveShadow=pads.castShadow=true
  plot.add(pads)
}
