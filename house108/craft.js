import * as T from 'three'
const {sin,cos,PI}=Math,V=T.Vector3
// Rounded edges and fine subdivisions for interpolation of indirect light.
export function solid(w,h,d,r,step){
  r=Math.min(r,w*.49,h*.49,d*.49)
  const n=a=>Math.ceil(a/step)+(r?4:0)
  const g=new T.BoxGeometry(w,h,d,n(w),n(h),n(d))
  if(!r)return g
  g.userData.rounded=true
  const p=g.attributes.position,normal=g.attributes.normal
  const v=new V(),c=new V(),half=new V(w/2,h/2,d/2)
  function coord(a,b){
    const t=n(b*2),i=Math.round((a/b+1)*t*.5)
    if(i<2)return -b+r*i*.5
    if(i>t-2)return b-r*(t-i)*.5
    return (b-r)*((i-2)/(t-4)*2-1)
  }
  for(let i=0;i<p.count;i++){
    v.fromBufferAttribute(p,i)
    for(const k of ['x','y','z']){
      v[k]=coord(v[k],half[k])
      c[k]=T.MathUtils.clamp(v[k],r-half[k],half[k]-r)
    }
    v.sub(c).normalize()
    normal.setXYZ(i,v.x,v.y,v.z)
    c.addScaledVector(v,r)
    p.setXYZ(i,c.x,c.y,c.z)
  }
  return g
}

export function craft({add,box,cyl,rand}){
  function piping(x,z,y,w,d){
    const pts=[]
    for(let i=0;i<48;i++){
      const a=i*PI/24
      const edge=t=>Math.sign(t)*Math.pow(Math.abs(t),.27)
      pts.push(new V(edge(cos(a))*(w/2-.6),0,edge(sin(a))*(d/2-.6)))
    }
    const cord=new T.CatmullRomCurve3(pts,true)
    add(new T.TubeGeometry(cord,56,.36,6,true),'upholstery',x,z,y)
  }
  function vase(x,z,y,r,h,k){
    const pts=[[0,0],[.65,0],[.86,.02],[1,.25],[.92,.56],[.46,.78],[.4,.85],[.4,1],[.31,1],[.29,.8],[0,.7]]
    add(new T.LatheGeometry(pts.map(([u,v])=>new T.Vector2(r*u,h*v)),24),k,x,z,y)
  }
  function plant(x,z,y,r,h){
    const profile=[[0,0],[.66,0],[.71,.02],[.85,.21],[.94,.52],[1,.93],[1,1],[.91,1],[.91,.92],[0,.91]]
    add(new T.LatheGeometry(profile.map(([u,v])=>new T.Vector2(u*r,h*.26*v)),42),'cream',x,z,y)
    cyl(x,z,y+h*.248,r*.893,.4,'mat')
    if(h>100){
      // Three arching stems, each with a spiral of independently bent leaves.
      for(let j=0;j<3;j++){
        const a=j*2.39+z*.01,stem=h*(.68-j*.089)
        const point=t=>new V(sin(a)*r*(.09+.57*t*t),stem*t,cos(a)*r*(.09+.57*t*t))
        const path=new T.CatmullRomCurve3([point(0),point(.5),point(1)])
        add(new T.TubeGeometry(path,15,.68,7),'walnut',x,z,y+h*.246)
        for(let l=0;l<12;l++){
          const t=.21+l*.071,p=point(t),b=a+l*2.4
          const length=(.9+rand()*.45)*r*(1.28-.4*t),rise=t*.8+.11+rand()*.4
          const geo=new T.PlaneGeometry(1,1,6,12),pos=geo.attributes.position
          for(let m=0;m<pos.count;m++){
            const v=pos.getY(m)+.5,u=pos.getX(m)
            const width=.59*length*(.01+sin(PI*v)**.78)
            const fold=(.08*Math.abs(u)+.016*sin(v*17+l)*u)*sin(PI*v)
            pos.setXYZ(m,width*u,length*(v*rise-.82*v*v+fold),length*v*(1.12-.46*t))
          }
          geo.computeVertexNormals()
          add(geo,l%4?'foliage':'olive',x+p.x,z+p.z,y+h*.246+p.y,0,b,.3*sin(b))
        }
      }
      return
    }
    for(let i=0;i<20;i++){
      const a=i*2.3999,t=(.5+rand()*.45)*h,reach=r*(.45+rand()*.89)
      const geo=new T.PlaneGeometry(1,1,4,9),pos=geo.attributes.position
      for(let j=0;j<pos.count;j++){
        const f=.5+pos.getY(j),u=pos.getX(j)
        const width=r*.78*(.02+Math.sin(PI*f)**.72)
        pos.setXYZ(j,width*u,t*(f-.39*f*f+u*u*.1),reach*f*f*1.35)
      }
      geo.computeVertexNormals()
      add(geo,i%3?'foliage':'olive',x+sin(a)*r*.23,z+cos(a)*r*.23,y+h*.22,0,a)
    }
  }
  function books(x,z,y){
    for(let i=0;i<3;i++){
      const a=i*.102
      box(x,z,y+i*3,20,27,3,['mat','clay','sage'][i],.2,0,a)
      box(x-.1,z+.2,y+i*3+.4,20.2,26.6,2.2,'cream',0,0,a)
    }
  }
  function curtain(x,z,w,h,side=false){
    const g=new T.PlaneGeometry(1,1,86,38),p=g.attributes.position
    for(let i=0;i<p.count;i++){
      const a=p.getX(i),v=p.getY(i)+.5
      const u=a*w*(1.28-.35*v)+sin(a*35+v*5)*.8
      p.setXYZ(i,u,v*h+1.8+cos(34*a)*.6,sin(a*39+v*.65+cos(a*13)*.53)*4.6+sin(81*a-v)*1.27+cos(11*a+v*2)*2.1+sin(a*130+v*3)*.44)
    }
    g.computeVertexNormals()
    add(g,'linen',x,z,0,0,side?-PI/2:0)
    for(let i=-3;i<=3;i++)
      add(new T.TorusGeometry(2.35,.4,5,14),'brass',x+(side?0:5.7*i),z+(side?5.7*i:0),265.5,0,side?0:PI/2)
  }

  return {piping,vase,plant,books,curtain}
}
