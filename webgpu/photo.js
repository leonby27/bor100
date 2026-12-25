import * as T from 'three/webgpu'
import {texture, uniform, vec4} from 'three/tsl'

// Accumulate linear HDR samples on the GPU. Only the displayed result is
// tone mapped. Jitter the lens, subpixel and sun disk independently.
export function photoMode(renderer,world,camera,fx){
  const count=32
  const linear=new T.PostProcessing(renderer,fx.outputNode)
  linear.outputColorTransform=false
  const target=()=>new T.RenderTarget(1,1,{type:T.HalfFloatType,depthBuffer:false})
  const sample=target(),sum=target()
  const add=new T.QuadMesh(new T.NodeMaterial())
  add.material.fragmentNode=vec4(texture(sample.texture).rgb,1)
  Object.assign(add.material,{depthTest:false,depthWrite:false,transparent:true,blending:T.AdditiveBlending})
  const weight=uniform(1)
  const show=new T.PostProcessing(renderer,vec4(texture(sum.texture).rgb.mul(weight),1))
  const sun=world.scene.children.find(o=>o.isDirectionalLight)
  const start=new T.Vector3(),light=new T.Vector3(),size=new T.Vector2()
  let index=0,focus=3,active=false,shift=0
  return {
    get active(){return active},
    start(distance){
      active=true;index=0;focus=distance
      const view=camera.view
      shift=view?.enabled?view.offsetY/view.fullHeight:0
      start.copy(camera.position)
      light.copy(sun.position)
      renderer.getDrawingBufferSize(size)
      sample.setSize(size.width,size.height)
      sum.setSize(size.width,size.height)
    },
    dispose(){
      sample.dispose()
      sum.dispose()
      add.material.dispose()
      linear.dispose()
      show.dispose()
    },
    stop(){
      active=false
      sun.position.copy(light)
      sun.shadow.needsUpdate=true
      camera.position.copy(start)
      camera.clearViewOffset()
      sample.setSize(1,1)
      sum.setSize(1,1)
    },
    render(){
      const i=index
      if(i<count){
        const angle=i*2.39996323
        const radius=Math.sqrt((i+.5)/count)
        const aperture=focus>10?.018:.011
        const dx=aperture*radius*Math.cos(angle),dy=aperture*radius*Math.sin(angle)
        const scale=size.height/(2*focus*Math.tan(camera.fov*Math.PI/360))
        camera.position.copy(start)
        camera.translateX(dx);camera.translateY(dy)
        camera.setViewOffset(size.x,size.y,(i*.75487766+.5)%1-.5-dx*scale,
          shift*size.y+(i*.56984029+.5)%1-.5+dy*scale,size.x,size.y)
        const spread=light.distanceTo(sun.target.position)*.009*radius
        sun.position.copy(light)
        sun.position.x+=Math.cos(angle*3)*spread
        sun.position.y+=Math.sin(angle*3)*spread
        sun.shadow.needsUpdate=true
        renderer.setRenderTarget(sample)
        linear.render()
        renderer.setRenderTarget(sum)
        renderer.autoClear=i===0
        add.render(renderer)
        renderer.autoClear=true
        renderer.setRenderTarget(null)
        weight.value=1/++index
      }
      show.render()
      return index/count
    }
  }
}
