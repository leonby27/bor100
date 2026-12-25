import {HalfFloatType,RGFormat,NearestFilter} from 'three/webgpu'
import {Fn,If,Loop,float,vec2,vec4,uniform,screenSize,screenCoordinate,
  getViewPosition,smoothstep,rtt} from 'three/tsl'

// Read one definite depth sample per pixel, leaving hardware 4x MSAA to
// resolve colour. Never interpolate depths across a silhouette.
export function contactLight(depth,camera){
  const inv=uniform(camera.projectionMatrixInverse)
  const raw=Fn(()=>{
    const at=offset=>{
      const pixel=screenCoordinate.add(offset).clamp(.5,screenSize.sub(.5))
      return getViewPosition(pixel.div(screenSize),depth.load(pixel).r,inv)
    }
    const p=at(vec2(0)).toVar()
    const z=p.z.negate().toVar()
    const shadow=float(0).toVar()
    const border=screenSize.sub(screenCoordinate).min(screenCoordinate)
    If(z.lessThan(13).and(border.x.min(border.y).greaterThan(1)),()=>{
      // Estimate normals with the neighbour on the same side of each edge.
      const slope=axis=>{
        const a=p.sub(at(axis.negate())),b=at(axis).sub(p)
        return a.z.abs().lessThan(b.z.abs()).select(a,b)
      }
      const n=slope(vec2(1,0)).cross(slope(vec2(0,-1))).normalize().toVar()
      const radius=screenSize.y.mul(.125).div(z.mul(inv.element(1).y)).min(110)
      // Interleave four fixed spirals. No changing random seed between frames.
      const dir=vec2(screenCoordinate.floor().mod(2).mul(2).sub(1)).normalize().toVar()
      Loop(16,({i})=>{
        const t=float(i).add(1).div(16)
        const offset=dir.mul(radius.mul(t.mul(t)).max(1)).round()
        const v=at(offset).sub(p).toVar()
        const d2=v.dot(v).add(.000004)
        const facing=n.dot(v).sub(.0015).mul(d2.inverseSqrt()).sub(.075).max(0)
        shadow.addAssign(facing.mul(d2.mul(15).oneMinus().max(0)))
        dir.assign(vec2(dir.x.mul(-.73737).sub(dir.y.mul(.67549)),
          dir.x.mul(.67549).sub(dir.y.mul(.73737))))
      })
      shadow.assign(shadow.mul(.175).min(.78).mul(smoothstep(6,13,z).oneMinus()))
    })
    return vec4(shadow,z,0,1)
  })()
  const buffer=rtt(raw,null,null,{format:RGFormat,type:HalfFloatType,depthBuffer:false,
    minFilter:NearestFilter,magFilter:NearestFilter})
  // Filter only occlusion, with a depth threshold measured in metres.
  const contact=Fn(()=>{
    const center=buffer.rg.toVar()
    const sum=center.x.mul(2).toVar(),total=float(2).toVar()
    for(let y=-1;y<=1;y++)for(let x=-1;x<=1;x++){
      if(!x&&!y)continue
      const tap=buffer.load(screenCoordinate.add(vec2(x,y)).clamp(.5,screenSize.sub(.5))).rg
      const weight=float(x*y ? .7 : 1).div(tap.y.sub(center.y).abs().mul(86).add(1))
      sum.addAssign(tap.x.mul(weight))
      total.addAssign(weight)
    }
    return sum.div(total).mul(.76).oneMinus()
  })()
  return {contact,buffer}
}
