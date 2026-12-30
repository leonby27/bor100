// Stage selection in the project is fixed at import time. Build each in its own process.
import {area,stage,span,left,deckWidth} from '../house108/stage.js'
import {plan,indoor,total} from '../house108/plan.js'
import {visibleWalls} from '../house108/readiness.js'
const svg=plan({names:false,dims:false})
const rooms=indoor.map(({i,name,area,x,z,w,d})=>({i,name,area,x:x+w/2,y:z+d/2}))
const walls=visibleWalls(),facades=walls.slice(0,4)
console.log(JSON.stringify({stage,area,span,left,deckWidth,total,rooms,facades,walls,svg}))
