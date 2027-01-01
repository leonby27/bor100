import {level,walkBounds} from './house108/readiness.js'
import {annexAt,annexObstacles,annexRoom,stops} from './garden/annexPlan.js'
import {left,right} from './house108/stage.js'
import {footprint,fire,lotWidth,lotDepth,carport,drive,cars,posts,greenhouse,beds,buildings,decks,fireSeats,inside,jetty,lamps,orchard,planPoint,planRect,pond,sitePoint,porch,terrace} from './garden/layout.js'
import {rooms,roomAt} from './house108/layout.js'

// Centimetres from the garden-side corner of the house. Yaw 0 looks west.
const pitch=[-.30,-.31,-.25,-.48,-.13,-.219,-.20,-.14,-.27,-.31,-.57,-.25,-.20,-.08,-.075,-.64]
export const viewpoints=rooms.map(([,,,,,x,z,X,Z],i)=>[x,z,Math.atan2(X-x,z-Z)*180/Math.PI,pitch[i]])
export const entrance=viewpoints[14]
export const spots={living:5,bedroom:8,bath:10,kitchen:12,office:9,terrace:13,pond:16,fire:17,facade:18,buildings:19,sauna:20,forest:21,garden:22,door:22,site:23,shared:3,pantry:3,entry:6,wardrobe:11,toilet:15}
viewpoints.push(
  [...planPoint(jetty[0]+.96,jetty[1]-.66),96], [...planPoint(fire[0]-3.3,fire[1]+1.1),72],
  [...planPoint(-.8,2.7),150], [...planPoint(-11.1,3.8),344],
  [...planPoint(1,-12.1),22], [1685,353,94,-.04],
  [694,108,11,-.07], [...planPoint(-1.9,17.1),0]
)
for(const {id,key,view} of stops){
  spots[key]=id
  viewpoints[id]=view
}
for(const [key,x,z,tx,tz,tilt] of [
  ['trail',2.65,4.72,1.18,1.7,-.21],['shore',1.15,2.45,4,1.48,-.23],
  ['pads',4.78,-.34,7.2,.7,-.43],['lawn',3.48,6.71,6,-.6,-.16]
]){
  spots[key]=viewpoints.length
  viewpoints.push([...planPoint(x,z),Math.atan2(tx-x,z-tz)*180/Math.PI,tilt])
}
spots.porch=viewpoints.length
viewpoints.push([667,1032,14,-.095])
const [minX,minZ,width,depth]=planRect([0,0,lotWidth-.56,lotDepth-.56])
// Walls and furniture above also drive the indoor light bake. Keep exterior
// collisions separate and derive them from the site used by the renderer.
const outside=[
  [-16,-.82,.56,.56],greenhouse,...beds,...cars,...posts,
  [.88,-15.96,1.14,.55], [6.4,-15.58,1.65,.67]
].map(planRect).concat(annexObstacles)
const roundObstacles=[
  ...orchard.map(([x,z,h])=>[x,z,h*.019]),
  ...lamps.map(([x,z])=>[x,z,.075]),
  ...fireSeats.map(([x,z])=>[x,z,.48]),[...fire,.76],[jetty[0]+.42,jetty[1]+.1,.47],
].map(([x,z,r])=>[...planPoint(x,z),r*100+17])

const [cx,cz,rx,rz]=pond
function inWater(x,z){
  const [n,e]=sitePoint(x,z)
  if(inside(n,e,jetty,-.19)||inside(n,e,[jetty[0]-1.45,jetty[1],.98,2.05]))return false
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
  if(annexAt(x,z))return -.125
  return -.29+Math.max(deckLift(n,e,porch,.29),deckLift(n,e,terrace,.29),
    deckLift(n,e,jetty,.38),...decks.map(([x,z,w,d])=>deckLift(n,e,[x,z-.3,w,d+.6],.165)))
}
const [x0,z0,w0,d0]=planRect(footprint).map(Math.round)
export function outdoors(x,z){return x<x0||x>x0+w0||z<z0||z>z0+d0}
export function locationAt(x,z) {
  if(outdoors(x,z)){
    const [n,e]=sitePoint(x,z)
    const b=annexAt(x,z)
    if(b)return annexRoom(b,x,z).name
    if(inside(n,e,porch))return 'Входная терраса'
    if(inside(n,e,terrace))return 'Терраса'
    if(inside(n,e,jetty))return 'Причал'
    for(const b of buildings)if(inside(n,e,b.rect,2.1))return b.name
    if(Math.hypot(n-fire[0],e-fire[1])<3.65)return 'Костровая'
    if(Math.hypot(n-cx,e-cz)<8.1)return 'У пруда'
    if(inside(n,e,greenhouse,1.3)||beds.some(r=>inside(n,e,r,1.3)))return 'Огород'
    if(inside(n,e,carport))return 'Навес'
    if(inside(n,e,drive)||e>17.15)return 'У въезда'
    return 'Сад'
  }
  return level.divided?roomAt(x,z):5
}

// Resolve a circular footprint against the plan in small steps so the user
// can slide around corners and along walls, even at low frame rates.
export function moveBy(person, dx, dz, [solids,fixtures]=walkBounds()) {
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
