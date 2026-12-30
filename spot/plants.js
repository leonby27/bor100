import * as T from 'three'
// Seeded clusters of ornamental grasses on the architectural maquette.
export function border(){
 const verts=[],colors=[]
 let seed=127
 const rand=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)
 function clump(x,z,h){
   for(let i=0;i<152;i++){
    const a=rand()*6.283,bend=rand()*.63,r=rand()*.18,y=h*(1-bend*.86)*(.67+rand()*.51)
    const s=Math.sin(a),c=Math.cos(a),w=.008+.011*rand()
    const base=new T.Vector3(x+s*r,-.932,z+c*r)
    const tone=new T.Color().setHSL(.158+.103*rand(),.28+rand()*.11,.135+.16*rand())
    let l,rgt
    for(let k=0;k<=4;k++){
     const u=k/4,b=bend*u*u*h*1.35
     const v=base.clone().add(new T.Vector3(b*s,y*u,b*c)),side=new T.Vector3(w*c,0,-w*s).multiplyScalar(1-.94*u)
     const left=v.clone().add(side),right=v.clone().sub(side)
     if(k)for(const p of [l,rgt,left,right,left,rgt]){
       verts.push(p.x,p.y,p.z)
       const f=.17+(p.y+.932)/h*1.17
       colors.push(tone.r*f,tone.g*f,tone.b*f*.8)
     }
     l=left;rgt=right
    }
   }
 }
 for(let i=0;i<27;i++)clump(-6.48+i*.272,4.6+.47*rand(),.49+.58*rand())
 for(let i=0;i<30;i++)clump(6.6+.45*rand(),-3.85+.313*i,.71+.53*rand())
 const geo=new T.BufferGeometry()
 geo.setAttribute('position',new T.Float32BufferAttribute(verts,3));geo.setAttribute('color',new T.Float32BufferAttribute(colors,3))
 geo.computeVertexNormals()
 const bush=new T.Mesh(geo,new T.MeshStandardMaterial({vertexColors:true,side:T.DoubleSide}))
 bush.castShadow=bush.receiveShadow=true
 return bush
}
