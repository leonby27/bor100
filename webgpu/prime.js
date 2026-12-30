import {RenderTarget,HalfFloatType,DepthTexture} from 'three/webgpu'

// Warm the two cameras used at runtime. Three caches camera uniforms with
// the lighting program, so each pass needs its own build even for equal lights.
export async function prime(renderer,world,camera,closed){
  const scene=world.scene
  camera.coordinateSystem=renderer.coordinateSystem
  camera.updateProjectionMatrix()
  camera.updateMatrixWorld()
  scene.updateMatrixWorld(true)
  const sun=scene.children.find(o=>o.isDirectionalLight)
  const previous=renderer.getRenderTarget()
  world.detail(false)
  const culled=[]
  scene.traverse(o=>{if(o.isMesh&&o.frustumCulled){culled.push(o);o.frustumCulled=false}})
  world.refresh(false)
  sun.shadow.needsUpdate=false
  try{
    for(const samples of [4,0]){
      const target=new RenderTarget(16,16,{type:HalfFloatType,samples})
      if(samples)target.depthTexture=new DepthTexture(16,16)
      try{
        renderer.setRenderTarget(target)
        await renderer.compileAsync(scene,samples?camera:world.reflections.cameraFor(camera))
      }finally{
        renderer.setRenderTarget(previous)
        target.dispose()
      }
      if(closed())break
    }
  }finally{
    for(const o of culled)o.frustumCulled=true
    world.refresh(true)
    sun.shadow.needsUpdate=true
  }
}
