import * as T from 'three'
import {pond,edge,lotWidth,drive,inside,fire,jetty} from './layout.js'
const {sin,cos,hypot}=Math
const W=lotWidth*10
const index=(x,z)=>Math.floor((x+edge)*10)+W*Math.floor((z+25)*10)
export function meadow(plot,mask,shade,compact=false){
  let seed=814
  const rand=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)
  // Distance to the nearest hard edge in decimetres. Retain the survey
  // heights at decks, structures, beds, paths and faces of stepping stones.
  const dist=new Uint8Array(mask.length)
  for(let i=0;i<dist.length;i++){
    const x=(i%W+.5)/10-edge,z=(Math.floor(i/W)+.5)/10-25
    if(inside(x,z,drive,.05)||inside(x,z,jetty,.02)||hypot(x-fire[0],z-fire[1])<3.51||((x-pond[0])/6.32)**2+((z-pond[1])/5.48)**2<1)mask[i]=1
    dist[i]=mask[i]?0:Math.min(i%W,W-1-i%W,Math.floor(i/W),Math.floor((dist.length-i-1)/W),12)
  }
  for(let i=W;i<dist.length;i++)dist[i]=Math.min(dist[i],1+Math.min(dist[i-1],dist[i-W]))
  for(let i=dist.length-W-1;i>=0;i--)dist[i]=Math.min(dist[i],1+Math.min(dist[i+1],dist[i+W]))
  const ground=plot.getObjectByName('Field_grass'),g=new T.PlaneGeometry(lotWidth,50,compact?56:175,compact?80:250).rotateX(-Math.PI/2)
  const {position:p,uv}=g.attributes,col=[]
  for(let i=0;i<p.count;i++){
    const x=p.getX(i),z=p.getZ(i),k=index(x,z)
    const f=T.MathUtils.smoothstep(dist[k]||0,2,12)
    const rise=(.044+.028*cos(x*2+z*.75)+.022*sin(z*2.7-x)+.007*cos(z*7+x*4))*f
    p.setY(i,rise);uv.setXY(i,x/3.3,z/3.3)
    const a=sin(x*1.65+z)*.5+cos(z*2.2-x*.78)*.25+cos(x*4.2+z*2)*.25
    col.push(.26-a*.022,.32+a*.044,.102+a*.018)
  }
  g.setAttribute('color',new T.Float32BufferAttribute(col,3))
  g.computeVertexNormals()
  // Keep the continuous plane beyond the fence, remove the old flat lawn.
  ground.geometry.setDrawRange(0,6)
  const turf=new T.Mesh(g,ground.material.clone())
  turf.name='Lawn';turf.receiveShadow=true;turf.renderOrder=ground.renderOrder
  plot.add(turf)
  if(compact)return
  function height(x,z){
    const u=(x+edge)*5,v=(z+25)*5,i=Math.floor(u)+Math.floor(v)*176
    const a=u%1,b=v%1,base=p.getY(i),diag=p.getY(i+177)
    return a+b<1?base*(1-a-b)+p.getY(i+1)*a+p.getY(i+176)*b:diag*(a+b-1)+p.getY(i+1)*(1-b)+p.getY(i+176)*(1-a)
  }
  function tuft(detail){
    const geo=new T.BufferGeometry(),pos=[],rgb=[],norm=[],ids=[]
    for(let j=0;j<(detail?11:8);j++){
      const a=j*2.4,r=Math.sqrt(rand())*.078,dx=cos(a),dz=sin(a)
      const spread=.028+.09*rand(),h=.066+.088*rand(),width=.004+.005*rand()
      const i=pos.length/3
      for(const f of detail?[0,.59,1]:[0,1]){
        const R=r+spread*f*f,w=width*(1-.48*f),b=.26+1.11*f
        for(const side of f===1?[0]:[-1,1]){
          pos.push(dx*R+dz*w*side,h*f,dz*R-dx*w*side)
          rgb.push(b*(.82+.45*f),b,b*.81)
          norm.push(dx*.19,1,dz*.19)
        }
      }
      if(detail)ids.push(i,i+1,i+2,i+1,i+3,i+2,i+2,i+3,i+4)
      else ids.push(i,i+1,i+2)
    }
    for(const [name,data] of [['position',pos],['color',rgb],['normal',norm]])geo.setAttribute(name,new T.Float32BufferAttribute(data,3))
    geo.setIndex(ids)
    return geo
  }
  const tmp=new T.Object3D(),color=new T.Color()
  for(const detail of [true,false]){
    const blade=tuft(detail),mat=new T.MeshLambertMaterial({vertexColors:true,side:T.DoubleSide})
    mat.onBeforeCompile=s=>{s.fragmentShader=s.fragmentShader.replace('#include <normal_fragment_begin>','#include <normal_fragment_begin>\nnormal=normalize(mat3(viewMatrix)*vec3(0.,1.,0.));')}
    const N=detail?1900:1008
    for(let i=-edge;i<edge;i+=5)for(let j=-25;j<25;j+=5){
      const grass=new T.InstancedMesh(blade,mat,N)
      let count=0
      for(let k=0;k<N;k++){
        const x=i+5*rand(),z=j+5*rand(),id=index(x,z)
        if(mask[id])continue
        const lush=.5+.24*cos(x*1.6+z)+.19*sin(z*2.7+x*.61)+.07*sin(8*x-5*z)
        const margin=1+.64*Math.max(0,1-dist[id]/5)
        tmp.position.set(x,height(x,z)-.009,z)
        tmp.rotation.y=rand()*6.28
        tmp.scale.set(1,(.37+rand()*.54+lush*.63)*margin,1)
        tmp.updateMatrix()
        grass.setMatrixAt(count,tmp.matrix)
        color.setHSL(.187+.051*rand()+.04*lush,.41+.28*rand(),.142+.109*rand()+.024*lush)
        if(rand()<.028)color.setHex(0xb7a458)
        grass.setColorAt(count++,color.multiplyScalar(shade[id]/255))
      }
      if(!count)continue
      grass.count=count
      grass.receiveShadow=true
      grass.name='Grass'
      grass.userData.range=detail?6:15
      plot.add(grass)
    }
  }
}
