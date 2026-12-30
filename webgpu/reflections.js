import {reflector} from 'three/tsl'

export function createReflections(){
  const maps=[]
  const cameras=new WeakMap()
  let refresh=true,soft=true
  // These passes never nest inside one another. Each finishes rendering to
  // its own texture before the next repositions the dedicated mirror camera.
  // Never reuse the main camera or its lighting cache during a nested render.
  function cameraFor(source){
    if(!cameras.has(source))cameras.set(source,source.clone())
    return cameras.get(source)
  }
  function create(options,blurred=false){
    const map=reflector({...options,bounces:false})
    maps.push(map)
    const base=map.reflector
    base.getVirtualCamera=cameraFor
    const render=base.updateBefore.bind(base)
    base.updateBefore=frame=>{
      if(!base.forceUpdate&&(!refresh||blurred&&!soft&&base.hasOutput))return false
      return render(frame)
    }
    return map
  }
  return {create,cameraFor,refresh(value,updateSoft=true){refresh=value;soft=updateSoft},dispose(){for(const map of maps)map.dispose()}}
}
