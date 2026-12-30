import {plan} from '../house108/plan.js'
import {items,applied,save} from '../house108/placement.js'
import {rooms} from '../house108/layout.js'
import fs from 'node:fs'
import {defaults} from '../house108/defaults.js'
save(defaults)
const html=plan()
console.log(items.size,applied)
fs.writeFileSync('review/plans/base.svg','<svg xmlns="http://www.w3.org/2000/svg" viewBox="-110 -366 1980 1180">'+html+'</svg>')
fs.writeFileSync('review/plans/base.json',JSON.stringify({rooms,items:[...items.values()],applied}))
