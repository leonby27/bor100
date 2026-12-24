import * as T from 'three'

// Bend individual leaves and flower spikes around the planting locations
// supplied by the landscape plan. Use a single draw call per bed group.
export function planting(plot){
  const {sin,cos,PI}=Math
  let seed=887
  const rand=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)
  const leaves=[0x47632e,0x697f32,0x718450,0x8e9a47,0x4c683c].map(c=>new T.Color(c))
  const petals=[0xf7eed3,0x9a71c5,0xe2c181,0x7e9439].map(c=>new T.Color(c))
  const sections=new Map()
  for(const {x,z,size,kind,base:soil=0} of plot.userData.plants){
    const key=Math.floor(x/9)+','+Math.floor(z/9)
    if(!sections.has(key))sections.set(key,{positions:[],colors:[],indices:[]})
    const {positions:p,colors:c,indices:t}=sections.get(key)
    const near=Math.hypot(x+6.5,z-14)<12
    const count=soil?19:near?100:42
    function blade(X,Z,h,r,a,w,color,flower){
      const dx=sin(a),dz=cos(a)
      const steps=near?5:3
      for(let j=0;j<=steps;j++){
        const f=j/steps,l=r*f*f,half=w*Math.sin(f*2.99+.15)
        const x=X+dx*l,z=Z+dz*l,y=soil+h*f*(flower?1:1.4-.5*f)
        const i=p.length/3
        p.push(x-dz*half,y,z+dx*half,x+dz*half,y,z-dx*half)
        for(let side of [.92,1.08])c.push(...color.clone().multiplyScalar((.19+f*.9)*side).toArray())
        if(j)t.push(i-2,i-1,i,i,i-1,i+1)
      }
      if(!flower)return
      const base=petals[kind]
      const n=kind===0?8:9
      for(let j=0;j<n;j++){
        const b=j*2.399,rad=(kind===0?.049:.019)*size
        const x=X+r*dx+cos(b)*rad,z=Z+r*dz+sin(b)*rad,y=h-(kind===0?0:j*.016*size)
        const i=p.length/3
        p.push(x-rad,y,z,x,y+.015,z+rad,x+rad,y,z,x,y+.023,z-rad,x,y+.041,z)
        for(let q of [.74,.91,.89,.82,1.35])c.push(...base.clone().multiplyScalar(q).toArray())
        t.push(i,i+1,i+4,i+1,i+2,i+4,i+2,i+3,i+4,i+3,i,i+4)
      }
    }
    for(let i=0;i<count;i++){
      const a=i*2.3999,r=rand()*.63*size
      const flower=i<count*.19&&kind!==3
      blade(x+sin(a)*r,z+cos(a)*r,(flower?.65+rand()*.48:.3+rand()*.44)*size,
        (flower?.15:.19+rand()*.29)*size,a,(flower?.005:near?.026:.06)*size,leaves[i%5],flower)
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
