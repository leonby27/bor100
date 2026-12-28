import * as T from 'three'
const {cos,sin,PI,abs,pow}=Math

// A sewn cushion with rounded corners, compressed seams and small tension folds.
// The two broad faces lie parallel to the XZ plane before rotation.
export function pillow(w,d,h,phase=0){
  const g=new T.SphereGeometry(1,48,22),p=g.attributes.position
  const soft=(n,t)=>Math.sign(n)*pow(abs(n),t)
  for(let i=0;i<p.count;i++){
    const u=p.getX(i),v=p.getY(i),f=p.getZ(i)
    const x=soft(u,.42),z=soft(f,.42)
    const pinch=1-.048*Math.exp(-v*v*24)
    const wave=sin(x*14+phase)*cos(z*7)+.5*sin(z*18+phase)
    const folds=wave*(x*x+z*z)*.046
    p.setXYZ(i,x*w*.5*pinch,h*.5*(soft(v,.77)+folds-.055*cos(3*z+x)),z*d*.5*pinch)
  }
  g.computeVertexNormals()
  return g
}

// Woven cover with a different roll along each edge and a folded top seam.
export function blanket(w,d,overhang,phase){
  const g=new T.PlaneGeometry(1,1,76,72).rotateX(-PI/2)
  const p=g.attributes.position
  for(let j=0;j<p.count;j++){
    const q=p.getX(j)+.5,v=p.getZ(j)*2
    const u=Math.min(1,Math.max(0,(q-.05)/.9))
    const roll=Math.max(0,abs(q-.5)-.45)*31
    const loft=w>90?6.6:2.6
    const a=abs(v),t=Math.max(0,(a-.77)/.23)
    const z=Math.sign(v)*(Math.min(a/.77,1)*d*.5+sin(t*1.5)*5)
    const fall=overhang*(1-cos(t*1.55))
    const fold=sin(u*32+v*4+phase)*1.12+cos(23*v+u*5)*.49+sin(v*10+u*15)*.71
    const binding=2.3*Math.exp(-((u-.055)**2)*400)
    const rumple=sin(14*u+3*cos(v*5+phase))+sin(19*v+8*u+sin(3*v))+sin(44*v+12*u+phase)*.34
    const quilt=loft*(cos(roll)-1)-loft*.44*t*t
    // Keep the folded covers close to the duvet without piercing it.
    const soft=w>90?.71:.53
    const wrinkle=soft*(rumple*.94+fold*(.55+a*.48)+binding*.78)
    p.setXYZ(j,(u-.5)*w+Math.sign(q-.5)*sin(roll)*loft*.55+1.5*sin(v*4+phase)+.74*cos(11*v+u),quilt+wrinkle-fall,z+Math.sign(v)*t*fold*.68)
  }
  g.computeVertexNormals()
  return g
}
