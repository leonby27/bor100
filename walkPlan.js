import {items, walls, rooms} from './geometry.js'

// Plan coordinates in cm. Heading is clockwise from plan up (site east).
export const entrance = [488, -225, 180]
export const viewpoints = [
  [780, 366, 145], [306, 482, 222], [475, 486, 141], [278, 242, 323],
  [624, 248, 20], [483, 80, 180], [855, 245, 9], [460, 364, 90], [988, 854, 211]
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
for (const [x,z,w,d] of [porch, terrace]) {
  obstacles.push([x-30,z,30,d],[x+w,z,30,d],[x,z<0?z-30:z+d,w,30])
}

export function locationAt(x,z) {
  if (z < 0) return 'Крыльцо'
  if (z > 800) return 'Настил'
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
    for (const [a,b,w,d] of obstacles) {
      const u = x - Math.max(a,Math.min(x,a+w)), v = z - Math.max(b,Math.min(z,b+d))
      const sq = u*u + v*v
      if (sq < radius*radius && sq > 0) {
        const push = radius / Math.sqrt(sq) - 1
        x += u*push
        z += v*push
      }
    }
    person.x = x
    person.z = z
  }
}
