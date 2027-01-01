import {Vector3,Quaternion} from 'three'
import {floorHeight,moveBy} from './walkPlan.js'

// Both smooth motion and teleport use the same 17 cm footprint as the plan.
// Reject a slide along a wall even if the final point is in a free room.
export function clearPath(person,x,z,bounds){
  const p={x:person.x,z:person.z}
  const dx=x-p.x,dz=z-p.z
  const n=Math.ceil(Math.hypot(dx,dz)/5)
  for(let i=1;i<=n;i++){
    moveBy(p,dx/n,dz/n,bounds)
    if(Math.hypot(p.x-person.x-dx*i/n,p.z-person.z-dz*i/n)>.1)return false
  }
  return true
}

export function landing(person,origin,dir,bounds){
  if(dir.y>-.1)return null
  let y=floorHeight(person.x,person.z),x,z,t
  // Reproject to follow the porch, terrace, lawn and pier elevations.
  for(let i=0;i<4;i++){
    t=(y-origin.y)/dir.y
    x=900+100*(origin.x+t*dir.x)
    z=300+100*(origin.z+t*dir.z)
    y=floorHeight(x,z)
  }
  if(t<=0||t>6)return null
  return {x,z,y,valid:Math.abs(origin.y+t*dir.y-y)<.04&&clearPath(person,x,z,bounds)}
}

export function vrMotion(person,bounds,rig){
  const local=new Vector3(),last=new Vector3(),delta=new Vector3()
  const forward=new Vector3(),rotation=new Quaternion()
  let offset,latched=false
  return function step(transform,dt,axes,turn){
    const {position,orientation}=transform
    local.copy(position)
    forward.set(0,0,-1).applyQuaternion(rotation.copy(orientation))
    const yaw=Math.atan2(forward.x,-forward.z)
    if(offset===undefined){
      offset=person.yaw-yaw
      last.copy(local)
    }
    delta.subVectors(local,last).applyQuaternion(rig.quaternion)
    last.copy(local)
    // A reference-space reset must not throw the visitor across the model.
    if(Math.hypot(delta.x,delta.z)<.45)moveBy(person,delta.x*100,delta.z*100,bounds)
    if(!latched&&Math.abs(turn)>.7){
      offset+=Math.sign(turn)*Math.PI/6
      latched=true
    }
    if(Math.abs(turn)<.35)latched=false
    person.yaw=offset+yaw
    person.pitch=Math.asin(Math.max(-1,Math.min(1,forward.y)))
    const s=axes?.[2]||0,f=-(axes?.[3]||0),length=Math.hypot(s,f)
    if(length>.18){
      const pace=120*Math.min(.05,dt)*(Math.min(1,length)-.18)/(.82*length)
      const sin=Math.sin(person.yaw),cos=Math.cos(person.yaw)
      moveBy(person,pace*(s*cos+f*sin),pace*(s*sin-f*cos),bounds)
    }
    // Rotate around the actual head, not the tracking origin. Leave the
    // headset Y untouched so local-floor supplies standing or seated height.
    rig.rotation.y=-offset
    delta.copy(local).applyQuaternion(rig.quaternion)
    rig.position.set((person.x-900)/100-delta.x,floorHeight(person.x,person.z),(person.z-300)/100-delta.z)
    rig.updateMatrixWorld(true)
  }
}
