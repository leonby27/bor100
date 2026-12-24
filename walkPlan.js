import {buildings,decks,fireSeats,inside,jetty,lamps,orchard,planPoint,planRect,pond,sitePoint} from './garden/layout.js'
import {items, walls, rooms} from './geometry.js'

// Plan coordinates in cm. Heading is clockwise from plan up (site east).
export const entrance = [488, -225, 180]
export const viewpoints = [
  [780, 366, 145], [306, 482, 222], [475, 486, 141], [278, 242, 323],
  [624, 248, 20], [483, 80, 180], [855, 245, 9], [460, 364, 90], [988, 854, 180],
  [...planPoint(5.96,2.04),276], [...planPoint(4.3,-6.5),257],
  [...planPoint(-11.8,1.35),340], [...planPoint(-13.1,3.8),152],
  [...planPoint(-10.2,-10.65),174], [...planPoint(3.5,-9.6),180],
  [988,704,180]
]
export const porch = [315, -280, 350, 280], terrace = [730, 800, 490, 260]
export const barriers = []
for (const [axis, start, at, end, depth, holes] of walls) {
  let prev = start
  function segment(to) {
    if (to > prev) barriers.push(axis === 'x' ? [prev, at, to-prev, depth] : [at, prev, depth, to-prev])
  }
  for (const [x, w, sill, , type] of holes) {
    if (sill || !type) continue
    // Only the central panel opens onto the terrace.
    const inset = type === 'patio' ? w/3 + 3 : 3
    segment(x + inset)
    prev = x + w - inset
  }
  segment(end)
}
export const obstacles = barriers.concat(items.filter(([k]) => k !== 'rug').map(([,x,z,w,d]) => [x,z,w,d]))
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
  [-8.61,8.44,.47],[-11.41,8.44,.47],[-9.35,8.35,.25]
].map(([x,z,r])=>[...planPoint(x,z),r*100+20])
const exteriorBlocks=barriers.concat(outside)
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
  if(x>=0&&x<=1250&&z>=0&&z<=800)return 0
  const [n,e]=sitePoint(x,z)
  const entry=.29*ramp((z+331)/64)
  const patio=.29*ramp((1116-z)/70)
  if(z<0&&z>=-331&&x>=297&&x<=683)return entry*ramp((Math.min(x-315,665-x)+18)/32)-.29
  if(z>800&&z<=1116&&x>=712&&x<=1238)return patio*ramp((Math.min(x-730,1220-x)+18)/32)-.29
  return -.29+Math.max(deckLift(n,e,jetty,.38),...decks.map(rect=>deckLift(n,e,rect,.165)))
}
export function outdoors(x,z){return x<0||x>1250||z<0||z>800}
export function locationAt(x,z) {
  if(outdoors(x,z)){
    if(z<0&&z>=-280&&x>=315&&x<=665)return 'Крыльцо'
    if(z>800&&z<=1060&&x>=730&&x<=1220)return 'Настил'
    const [n,e]=sitePoint(x,z)
    if(inside(n,e,jetty))return 'Причал'
    for(const b of buildings)if(inside(n,e,b.rect,2.1))return b.name
    if(Math.hypot(n-7.6,e+7.6)<3.65)return 'Костровая'
    if(Math.hypot(n-cx,e-cz)<8.1)return 'У пруда'
    if(n>10&&e>9)return 'Огород'
    if(e>18)return 'У въезда'
    if(n>1&&e>13)return 'Навес'
    return 'Сад'
  }
  return rooms.findIndex(({p}) => {
    let inside = false
    for (let i=0, j=p.length-1; i<p.length; j=i++) {
      if ((p[i][1] > z) !== (p[j][1] > z) && p[i][0] > x) inside = !inside
    }
    return inside
  })
}

// Resolve a circular footprint against the plan in small steps so the user
// can slide around corners and along walls, even at low frame rates.
export function moveBy(person, dx, dz) {
  const count = Math.ceil(Math.hypot(dx,dz)/5), radius = 20
  for (let i=0; i<count; i++) {
    let x = person.x + dx/count, z = person.z + dz/count
    const exterior=outdoors(x,z)
    // Also test the outside face of the house when walking back towards it.
    for (const [a,b,w,d] of (exterior?exteriorBlocks:obstacles)) {
      const u = x - Math.max(a,Math.min(x,a+w)), v = z - Math.max(b,Math.min(z,b+d))
      const sq = u*u + v*v
      if (sq < radius*radius && sq > 0) {
        const push = radius / Math.sqrt(sq) - 1
        x += u*push
        z += v*push
      }
    }
    if(exterior){
      x=Math.max(-1997,Math.min(1947,x))
      z=Math.max(-672,Math.min(4272,z))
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
