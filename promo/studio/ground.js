import * as T from 'three'
import {group,box,shape,surface,batch,rng,shadow,deg} from './parts.js'

// Hand-modelled alpine branches. A sprig is a tapering fan, with needles
// carried on each side of its stem. All the branches share one geometry.
function conifers(parent,winter,rand){
 const p=[],col=[]
 function triangle(a,b,c,color){
  p.push(...a,...b,...c)
  for(const s of [.83,1,.97])col.push(color.r*s,color.g*s,color.b*s)
 }
 const trunk=surface(0x513328)
 for(const [x,z,height] of [[-7.5,-3.7,6.1],[-7.55,-1.2,3.8],[-6.3,-5.24,4.4],[5.47,-5.45,5.55],[7.34,-4.2,3.7],[7.7,2.77,2.2],[-7.51,3.85,2.8]]){
  shape(parent,new T.CylinderGeometry(.025,.114,height,8),trunk,x,height*.5,z)
  const levels=17
  for(let i=0;i<levels;i++){
   const h=(.13+i*(.85/levels))*height,n=12-i*.2
   for(let j=0;j<n;j++){
    const a=2*Math.PI*j/n+rand()*.45+i*1.7
    const l=height*(1.12-h/height)*(.155+rand()*.11)
    const X=Math.cos(a),Z=Math.sin(a)
    const point=(u,v,k)=>[x+l*(u*X+v*Z),h+l*(k-u*.31+u*u*.18)+.05*u,z+l*(u*Z-v*X)]
    const c=new T.Color(winter?(rand()<.72?0xc0d9eb:0x294552):[0x335741,0x405c34,0x476637,0x234d41][Math.floor(rand()*4)])
    c.multiplyScalar(.62+rand()*.55)
    for(const side of [-1,1]){
     triangle(point(0,0,0),point(.58,.14*side,-.068),point(1,0,.026),c)
     for(let q=0;q<7;q++){
      const u=.1+q*.113
      const w=(.3-u*.19)*(.65+.57*rand())
      const tip=point(u+.197,w*side,-w*.44+rand()*.088)
      triangle(point(u,.017*side,.043),tip,point(u+.185,0,.035),c)
      triangle(point(u,.041*side,-.018),tip,point(u+.194,.025*side,-.028),c)
     }
    }
   }
  }
 }
 const g=new T.BufferGeometry()
 g.setAttribute('position',new T.Float32BufferAttribute(p,3))
 g.setAttribute('color',new T.Float32BufferAttribute(col,3));g.computeVertexNormals()
 shape(parent,g,surface(0xffffff,{vertexColors:true,side:T.DoubleSide,roughness:.96}))
}
export function ground(root,m,winter){
 const g=group(root,0,-.34,0),random=rng(8811)
 const soil=surface(winter?0x49566c:0x695447),stone=surface(winter?0xa9bbc7:0xc2b59b)
 const turf=surface(winter?0xe4f0ff:0x829154,winter?{roughness:1}:{map:m.grass})
 box(g,soil,0,-.396,.25,17.92,.59,14.4,.15)
 box(g,turf,0,-.113,.25,18,.22,14.46,.096)
 shadow(g,0,-.71,.25,28,23,.57,winter?'#08122a':'#2e2418')
 conifers(g,winter,random)
 const bushes=new T.IcosahedronGeometry(1,1)
 const leaves=[0x495928,0x7d8034,0x565e2e,0x73764b,0xaaa588].map(c=>surface(winter?0xe1edf8:c))
 const grasses=[],colors=[]
 for(const [x,z,w,d] of [[-7.39,1.3,1.82,8.6],[-3.4,4.69,5.31,1.03],[7.14,-1.43,1.7,6.4],[6.88,4.88,2.04,1.45],[-6.8,-5.5,2.7,1.33],[.4,5.54,1.1,2.24]]){
  for(let i=0;i<26;i++){
   const u=x+(random()-.5)*w,v=z+(random()-.5)*d
   const r=.088+random()*.29
   const leaf=shape(g,bushes,leaves[Math.floor(random()*leaves.length)],u,r*.24,v)
   leaf.scale.set(r*1.12,r*(.66+random()*.63),r)
   leaf.rotation.y=random()*6
  }
  for(let i=0;i<(winter?75:480);i++){
   const u=x+(random()-.5)*w,v=z+(random()-.5)*d
   const h=.14+random()*.47
   const c=new T.Color(random()>.88?0xeaca9c:0xa7a052)
   c.multiplyScalar(.53+random()*.85)
   for(let k=0;k<3;k++){
    grasses.push(u-.018,0,v,u+.016,0,v+.01,u+random()*.26-.12,h*(.76+random()*.34),v+random()*.28-.16)
    colors.push(c.r*.25,c.g*.25,c.b*.25,c.r*.28,c.g*.28,c.b*.28,c.r,c.g,c.b)
   }
  }
 }
 const grass=new T.BufferGeometry()
 grass.setAttribute('position',new T.Float32BufferAttribute(grasses,3))
 grass.setAttribute('color',new T.Float32BufferAttribute(colors,3));grass.computeVertexNormals()
 shape(g,grass,surface(0xffffff,{vertexColors:true,side:T.DoubleSide}))
 for(let j=0;j<7;j++)box(g,stone,-5.8+j*.92,.012,6.16+Math.sin(j*.5)*.24,.81,.052,.48,.019)
 batch(g)
}
export function snowflakes(root){
 const rand=rng(165),n=1150,xyz=new Float32Array(3*n)
 for(let i=0;i<n;i++)xyz.set([rand()*21-10.5,rand()*12,rand()*15-7.5],3*i)
 const geo=new T.BufferGeometry()
 geo.setAttribute('position',new T.BufferAttribute(xyz,3))
 const mat=new T.ShaderMaterial({
  transparent:true,depthWrite:false,uniforms:{time:{value:0},pixel:{value:1}},
  vertexShader:`
   uniform float time,pixel;
   varying float opacity;
   void main(){
    vec3 p=position;
    float f=fract(p.x*42.13);
    p.y=mod(p.y-time*(.48+f*.79),12.)-.48;
    p.x+=.22*sin(time*.89+p.z*8.1)+.08*p.y;
    opacity=(.31+.51*f)*smoothstep(0.,1.,p.y+.48)*(1.-smoothstep(5.3,9.,p.y));
    gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);
    gl_PointSize=(1.1+f*2.7)*pixel;
   }`,
  fragmentShader:`varying float opacity; void main(){gl_FragColor=vec4(.91,.97,1.,opacity*(1.-smoothstep(.15,.5,length(gl_PointCoord-.5))));}`
 })
 root.add(new T.Points(geo,mat))
 return (seconds,density)=>{mat.uniforms.time.value=seconds;mat.uniforms.pixel.value=density}
}
