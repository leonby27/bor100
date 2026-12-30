import {Light,LightingNode,Vector3,Vector4} from 'three/webgpu'
import {Fn,If,Loop,directPointLight,float,positionWorld,cameraViewMatrix,uniformArray,vec4,int} from 'three/tsl'

// The fixed, non-shadowing fixtures previously generated a complete copy of
// the BRDF for every bulb, in every material. Keep the same point-light math,
// but use one loop and skip lights whose finite range misses this fragment.
class FixtureGroup extends Light {}
class FixtureNode extends LightingNode {
  constructor(light){
    super()
    this.table=light.table
  }
  setup(builder){
    const {centres,radiance,count}=this.table
    const {directDiffuse,directSpecular}=builder.context.reflectedLight
    directDiffuse.toStack()
    directSpecular.toStack()
    Fn(()=>{
      Loop({start:int(0),end:int(count),type:'int'},({i})=>{
        const entry=centres.element(i)
        const delta=entry.xyz.sub(positionWorld).toVar()
        If(delta.dot(delta).lessThan(entry.w.mul(entry.w)),()=>{
          const lightVector=cameraViewMatrix.mul(vec4(delta,0)).xyz
          builder.lightsNode.setupDirectLight(builder,this,directPointLight({
            lightVector,color:radiance.element(i).xyz,cutoffDistance:entry.w,decayExponent:float(2)
          }))
        })
      })
    },'void')()
  }
}

export function groupFixtures(scene,renderer){
  const lights=[],positions=[],colors=[]
  scene.traverse(o=>{
    if(o.isPointLight&&!o.castShadow&&o.distance>0&&o.decay===2)lights.push(o)
  })
  if(!lights.length)return ()=>{}
  for(const light of lights){
    const p=light.getWorldPosition(new Vector3())
    positions.push(new Vector4(p.x,p.y,p.z,light.distance))
    colors.push(new Vector4())
    light.removeFromParent()
  }
  const group=new FixtureGroup()
  group.table={centres:uniformArray(positions),radiance:uniformArray(colors),count:lights.length}
  renderer.library.addLight(FixtureNode,FixtureGroup)
  scene.add(group)
  return ()=>{
    for(const [i,l] of lights.entries()){
      const {r,g,b}=l.color
      colors[i].set(r*l.intensity,g*l.intensity,b*l.intensity,0)
    }
  }
}
