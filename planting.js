import * as T from 'three'

// Bend individual leaves and flower spikes around the planting locations
// supplied by the landscape plan. Use a single draw call per bed group.
export function planting(plot,compact=false){
  const {sin,cos,PI}=Math
  let seed=887
  const rand=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)
  const leaves=[0x47632e,0x697f32,0x718450,0x97a363,0x4c683c].map(c=>new T.Color(c))
  const petals=[0xf7eed3,0x9a71c5,0xe2c181,0x9e7899].map(c=>new T.Color(c))
  const sections=new Map()
  for(const {x,z,size,kind,base:soil=0} of plot.userData.plants){
    const key=Math.floor(x/9)+','+Math.floor(z/9)
    if(!sections.has(key))sections.set(key,{positions:[],colors:[],indices:[]})
    const {positions:p,colors:c,indices:t}=sections.get(key)
    const near=Math.hypot(x+6.5,z-14)<12
    const count=compact?12:soil?19:near?108:92
    function blade(X,Z,h,r,a,w,color,flower){
      const dx=sin(a),dz=cos(a)
      const steps=compact?2:flower?4:Math.hypot(X-8,Z+1)<9?7:near?5:3
      for(let j=0;j<=steps;j++){
        const f=j/steps,l=r*f*f,half=w*(flower?1-f*.52:Math.sin(f*2.99+.15))
        const x=X+dx*l,z=Z+dz*l,y=soil+h*f*(flower?1:1.84-.98*f)
        const i=p.length/3
        p.push(x-dz*half,y,z+dx*half,x+dz*half,y,z-dx*half)
        for(let side of [.92,1.08])c.push(...color.clone().multiplyScalar((.19+f*.9)*side).toArray())
        if(j)t.push(i-2,i-1,i,i,i-1,i+1)
      }
      if(!flower)return
      const base=petals[kind]
      const n=compact?4:kind===2?18:kind===1?17:11
      for(let j=0;j<n;j++){
        const b=j*2.399,f=j/n,radius=(kind===0?.046:.014)*size*(1-.46*f)
        const height=kind===0?0:f*size*(kind===1?.176:.209)
        const bend=r*(1-height/h)**2
        const x=X+bend*dx+cos(b)*radius,z=Z+bend*dz+sin(b)*radius,y=h-height
        const i=p.length/3,rad=(kind===2?.005:kind===0?.017:.01)*size
        const length=kind===2?.036:.016
        p.push(x-rad,y,z,x,y+.007,z+rad,x+rad,y,z,x,y+.006,z-rad,x+cos(b)*rad,y+length,z+sin(b)*rad)
        for(let q of [.74,.91,.89,.82,1.35])c.push(...base.clone().multiplyScalar(q*(1-f*.25)).toArray())
        t.push(i,i+1,i+4,i+1,i+2,i+4,i+2,i+3,i+4,i+3,i,i+4)
      }
    }
    for(let i=0;i<count;i++){
      const a=i*2.3999,r=rand()*.63*size
      const flower=i<count*.085&&kind!==3
      blade(x+sin(a)*r,z+cos(a)*r,(flower?.65+rand()*.48:.3+rand()*.44)*size,
        (flower?.15:.09+rand()*.34)*size,a,(flower?.003:near?.015:.012)*size,leaves[i%5],flower)
    }
  }
  for(const {positions,colors,indices} of sections.values()){
    const g=new T.BufferGeometry()
    g.setAttribute('position',new T.Float32BufferAttribute(positions,3))
    g.setAttribute('color',new T.Float32BufferAttribute(colors,3))
    g.setIndex(indices)
    g.computeVertexNormals()
    const m=new T.MeshStandardMaterial({vertexColors:true,side:T.DoubleSide,roughness:.89})
    const bed=new T.Mesh(g,m)
    bed.castShadow=bed.receiveShadow=true
    bed.name='Flowers'
    plot.add(bed)
  }
}
