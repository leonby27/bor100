import * as T from 'three'

// Leaf clusters for the forest fringe and fine individual leaves on the
// orchard trees that can be approached on foot.
export function foliage(root,compact=false){
  const data=root.userData.clusters
  let seed=762
  const rnd=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)
  const canvas=document.createElement('canvas')
  canvas.width=canvas.height=512
  const ctx=canvas.getContext('2d')
  // Branchlets taper towards the perimeter. The two sides of a leaf
  // have different values so they catch the light even on a distant card.
  function twig(x,y,a,l,weight){
    const X=x+Math.sin(a)*l,Y=y-Math.cos(a)*l
    ctx.strokeStyle='#75644a';ctx.lineWidth=weight
    ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(X,Y);ctx.stroke()
  }
  for(let j=0;j<29;j++){
    const t=j*2.399,l=106+136*rnd()
    twig(256,256,t,l,2)
    for(let k=0;k<8;k++){
      const d=(.2+.088*k)*l,x=256+d*Math.sin(t),y=256-d*Math.cos(t)
      const u=t+(k%2?1:-1)*(.5+.97*rnd()),len=31+49*rnd()
      twig(x,y,u,len,1.3)
      for(let i=0;i<13;i++){
        const f=.07+i*.077,L=11+13*rnd(),w=L*(.21+.19*rnd())
        const b=Math.floor((130+125*rnd())*(.78+d*.001))
        ctx.save();ctx.translate(x+Math.sin(u)*len*f,y-Math.cos(u)*len*f)
        ctx.rotate(u+(i%2?1:-1)*(.45+rnd()*.97))
        for(const h of [-1,1]){
          const g=Math.floor(b*(h<0?.85:1))
          ctx.fillStyle='rgb('+g+','+g+','+Math.floor(g*.9)+')'
          ctx.beginPath();ctx.moveTo(0,0);ctx.quadraticCurveTo(w*h*1.72,-L*.38,0,-L)
          ctx.lineTo(0,0);ctx.fill()
        }
        ctx.restore()
      }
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
  const card=new T.PlaneGeometry(1,1,compact?1:3,compact?1:3)
  const {position,normal}=card.attributes
  const v=new T.Vector3()
  for(let j=0;j<position.count;j++){
    const x=position.getX(j),y=position.getY(j)
    position.setZ(j,-.38*(x*x+y*y))
    v.set(2*x,2*y,.63).normalize()
    normal.setXYZ(j,v.x,v.y,v.z)
  }
  const sprays=new T.InstancedMesh(card,mat,data.length*(compact?3:8))
  const leafShape=new T.BufferGeometry()
  leafShape.setAttribute('position',new T.Float32BufferAttribute([0,0,-.55,-.26,.04,0,0,.13,.55,.26,.04,0,0,-.055,0],3))
  leafShape.setIndex([0,1,4,1,2,4,2,3,4,3,0,4])
  leafShape.computeVertexNormals()
  const leaves=new T.InstancedMesh(leafShape,new T.MeshLambertMaterial({side:T.DoubleSide}),compact?0:data.filter(o=>o.orchard).length*300)
  const tmp=new T.Object3D(),col=new T.Color()
  let i=0,b=0
  for(const {X,y,Z,s,k,c,a,orchard,pine,birch,drop} of data){
    for(let j=0;j<(compact?3:orchard?4:8);j++){
      const u=j*2.4+a
      tmp.position.set(X+Math.cos(u)*s*.38,y+(rnd()-.5)*s*.95,Z+Math.sin(u)*s*.38)
      tmp.rotation.set(-rnd()*1.34,u,rnd()*2.9,'YXZ')
      const w=s*(orchard?1.58:2.05)
      if(drop)tmp.rotation.set(-.21,u,(rnd()-.5)*.44,'YXZ')
      tmp.scale.set(drop?w*.64:w,w*(drop?1.64:pine?.88:birch?1.19:1),w)
      tmp.updateMatrix();sprays.setMatrixAt(i,tmp.matrix)
      sprays.setColorAt(i++,col.setHex(c).multiplyScalar(1.02+rnd()*.55))
    }
    if(compact||!orchard)continue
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
  for(const tree of compact?[sprays]:[sprays,leaves]){
    tree.castShadow=true
    tree.receiveShadow=tree===leaves
    tree.name='Foliage'
    root.add(tree)
  }
}
