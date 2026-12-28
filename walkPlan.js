import {buildings,decks,fireSeats,inside,jetty,lamps,orchard,planPoint,planRect,pond,sitePoint,porch,terrace} from './garden/layout.js'
import {rooms,roomAt,solids,fixtures} from './house108/layout.js'

// Centimetres from the garden-side corner of the house. Yaw 0 looks west.
const pitch=[-.30,-.31,-.25,-.48,-.13,-.219,-.20,-.14,-.27,-.31,-.34,-.25,-.20,-.08,-.075]
export const viewpoints=rooms.map(([,,,,,x,z,X,Z],i)=>[x,z,Math.atan2(X-x,z-Z)*180/Math.PI,pitch[i]])
export const entrance=viewpoints[14]
export const spots={living:5,bedroom:8,bath:11,kitchen:12,office:10,terrace:13,pond:15,fire:16,facade:17,buildings:18,garden:21,door:21,site:22,shared:3,entry:6}
viewpoints.push(
  [...planPoint(5.96,2.04),96], [...planPoint(4.3,-6.5),72],
  [...planPoint(-11.8,1.35),164], [...planPoint(-13.1,3.8),344],
  [...planPoint(-10.2,-10.65),354], [...planPoint(3.5,-9.6),0],
  [694,108,11,-.07]
)
const [minX,minZ,width,depth]=planRect([0,0,39.44,49.44])
// Walls and furniture above also drive the indoor light bake. Keep exterior
// collisions separate and derive them from the site used by the renderer.
const outside=[
  ...buildings.map(b=>b.rect), [16.9,14,2.46,5.25],
  ...[12,14,16].map(z=>[12.4,z,3.55,1.22]),
  ...[3.23,6.81].map(x=>[x,17.65,1.92,4.32]),
  ...[1.32,5,8.68].flatMap(x=>[14.62,20.18].map(z=>[x,z,.17,.17])),
  [-12.66,-15.86,1.12,.54], [6.4,-15.58,1.65,.67]
].map(planRect)
const roundObstacles=[
  ...orchard.map(([x,z,h])=>[x,z,h*.019]),
  ...lamps.map(([x,z])=>[x,z,.075]),
  ...fireSeats.map(([x,z])=>[x,z,.48]),[7.6,-7.6,.76],[5.42,2.8,.47],
].map(([x,z,r])=>[...planPoint(x,z),r*100+17])

const [cx,cz,rx,rz]=pond
function inWater(x,z){
  const [n,e]=sitePoint(x,z)
  if(inside(n,e,jetty,-.19)||inside(n,e,[3.55,2.7,.98,2.05]))return false
  return ((n-cx)/(rx+.46))**2+((e-cz)/(rz+.46))**2<1
}
const ramp=t=>Math.max(0,Math.min(1,t))
function deckLift(n,e,[x,z,w,d],height){
  const edge=Math.max(Math.abs(x-n)-w/2,Math.abs(z-e)-d/2)
  return height*ramp(.68-edge/.52)
}
// The finished floor is 29 cm above grade. Smooth the eye motion over steps.
export function floorHeight(x,z){
  if(!outdoors(x,z))return 0
  const [n,e]=sitePoint(x,z)
  return -.29+Math.max(deckLift(n,e,porch,.29),deckLift(n,e,terrace,.29),
    deckLift(n,e,jetty,.38),...decks.map(rect=>deckLift(n,e,rect,.165)))
}
export function outdoors(x,z){return x<0||x>1800||z<0||z>600}
export function locationAt(x,z) {
  if(outdoors(x,z)){
    const [n,e]=sitePoint(x,z)
    if(inside(n,e,porch))return 'Крыльцо'
    if(inside(n,e,terrace))return 'Терраса'
    if(inside(n,e,jetty))return 'Причал'
    for(const b of buildings)if(inside(n,e,b.rect,2.1))return b.name
    if(Math.hypot(n-7.6,e+7.6)<3.65)return 'Костровая'
    if(Math.hypot(n-cx,e-cz)<8.1)return 'У пруда'
    if(n>10&&e>9)return 'Огород'
    if(e>18)return 'У въезда'
    if(n>1&&e>13)return 'Навес'
    return 'Сад'
  }
  return roomAt(x,z)
}

// Resolve a circular footprint against the plan in small steps so the user
// can slide around corners and along walls, even at low frame rates.
export function moveBy(person, dx, dz) {
  const count = Math.ceil(Math.hypot(dx,dz)/5), radius = 17
  for (let i=0; i<count; i++) {
    let x = person.x + dx/count, z = person.z + dz/count
    const exterior=outdoors(x,z)
    // Also test the outside face of the house when walking back towards it.
    for(const list of exterior?[solids,fixtures,outside]:[solids,fixtures])for(const [a,b,w,d] of list){
      const u = x - Math.max(a,Math.min(x,a+w)), v = z - Math.max(b,Math.min(z,b+d))
      const sq = u*u + v*v
      if (sq < radius*radius && sq > 0) {
        const push = radius / Math.sqrt(sq) - 1
        x += u*push
        z += v*push
      }
    }
    if(exterior){
      x=Math.max(minX,Math.min(minX+width,x))
      z=Math.max(minZ,Math.min(minZ+depth,z))
      for(const [a,b,r] of roundObstacles){
        const u=x-a,v=z-b,sq=u*u+v*v
        if(sq<r*r&&sq>0){
          const k=r/Math.sqrt(sq)
          x=a+u*k;z=b+v*k
        }
      }
      if(inWater(x,z)){
        if(!inWater(person.x,z))x=person.x
        else if(!inWater(x,person.z))z=person.z
        else continue
      }
    }
    person.x = x
    person.z = z
  }
}
