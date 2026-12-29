import * as T from 'three'

// Leaf clusters for the forest fringe and fine individual leaves on the
// orchard trees that can be approached on foot.
export function foliage(root){
  const data=root.userData.clusters
  let seed=762
  const rnd=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)
  const canvas=document.createElement('canvas')
  canvas.width=canvas.height=256
  const ctx=canvas.getContext('2d')
  for(let j=0;j<64;j++){
    const t=j*2.39,r=99*Math.sqrt(rnd()),x=128+r*Math.sin(t),y=128+r*Math.cos(t)
    for(let i=0;i<25;i++){
      const a=rnd()*Math.PI*2,l=Math.sqrt(rnd())*22
      const b=.43+.55*rnd()
      ctx.fillStyle='rgb('+Math.round(250*b)+','+Math.round(250*b)+','+Math.round(222*b)+')'
      ctx.beginPath();ctx.ellipse(x+Math.sin(a)*l,y+Math.cos(a)*l,1+rnd()*2.2,2+rnd()*4.6,-a,0,Math.PI*2);ctx.fill()
    }
  }
  const map=new T.CanvasTexture(canvas);map.colorSpace=T.SRGBColorSpace
  const mat=new T.MeshLambertMaterial({map,alphaTest:.39,side:T.DoubleSide})
  // A soft upward normal keeps foliage light on both sides, even with
  // intersecting sprays. Tilt and offset each spray around its branch.
  mat.onBeforeCompile=shader=>{
    shader.fragmentShader=shader.fragmentShader.replace('#include <normal_fragment_begin>',`
      #include <normal_fragment_begin>
      normal=normalize(normal*.58+mat3(viewMatrix)*vec3(0.,1.,0.));
    `)
  }
  const card=new T.PlaneGeometry(1,1,3,3)
  const {position,normal}=card.attributes
  const v=new T.Vector3()
  for(let j=0;j<position.count;j++){
    const x=position.getX(j),y=position.getY(j)
    position.setZ(j,-.38*(x*x+y*y))
    v.set(2*x,2*y,.63).normalize()
    normal.setXYZ(j,v.x,v.y,v.z)
  }
  const sprays=new T.InstancedMesh(card,mat,data.length*8)
  const leafShape=new T.BufferGeometry()
  leafShape.setAttribute('position',new T.Float32BufferAttribute([0,0,-.55,-.26,.04,0,0,.13,.55,.26,.04,0,0,-.055,0],3))
  leafShape.setIndex([0,1,4,1,2,4,2,3,4,3,0,4])
  leafShape.computeVertexNormals()
  const leaves=new T.InstancedMesh(leafShape,new T.MeshLambertMaterial({side:T.DoubleSide}),data.filter(o=>o.orchard).length*300)
  const tmp=new T.Object3D(),col=new T.Color()
  let i=0,b=0
  for(const {X,y,Z,s,k,c,a,orchard,pine,birch,drop} of data){
    for(let j=0;j<(orchard?4:8);j++){
      const u=j*2.4+a
      tmp.position.set(X+Math.cos(u)*s*.38,y+(rnd()-.5)*s*.95,Z+Math.sin(u)*s*.38)
      tmp.rotation.set(-rnd()*1.34,u,rnd()*2.9,'YXZ')
      const w=s*(orchard?1.58:2.05)
      if(drop)tmp.rotation.set(-.21,u,(rnd()-.5)*.44,'YXZ')
      tmp.scale.set(drop?w*.64:w,w*(drop?1.64:pine?.88:birch?1.19:1),w)
      tmp.updateMatrix();sprays.setMatrixAt(i,tmp.matrix)
      sprays.setColorAt(i++,col.setHex(c).multiplyScalar(.92+rnd()*.45))
    }
    if(!orchard)continue
    for(let j=0;j<300;j++){
      const u=j*2.4+a,l=.54+.53*rnd(),h=rnd()*2-1,r=l*Math.sqrt(1-h*h)
      tmp.position.set(X+Math.cos(u)*s*r,y+s*l*h,Z+Math.sin(u)*s*r)
      tmp.rotation.set(rnd()*1.46-.61,u,rnd()*1.1-.55,'YXZ')
      tmp.scale.setScalar(.074+.086*rnd())
      tmp.updateMatrix();leaves.setMatrixAt(b,tmp.matrix)
      leaves.setColorAt(b++,col.setHex(c).multiplyScalar((.6+rnd()*.65)*(.93+h*.42)))
    }
  }
  sprays.count=i
  leaves.count=b
  for(const tree of [sprays,leaves]){
    tree.castShadow=true
    tree.receiveShadow=tree===leaves
    tree.name='Foliage'
    root.add(tree)
  }
}
