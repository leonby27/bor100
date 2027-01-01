import {entryDeck,entryStep} from '../house108/layout.js'
import {span,mid,deckWidth} from '../house108/stage.js'
const wideStage=typeof location==='undefined'?0:Number(new URLSearchParams(location.search).get('stage'))
const wide=[48,96,144].includes(wideStage)
// Site coordinates in metres, +X north, +Z east. Rectangles use centre, width and depth.
export const originalBuildings=[
 {id:'Workshop',name:'Мастерская',rect:[-15.4,-4.2,4.3,5.4]},
 {id:'Sauna',name:'Баня',rect:[-11,-18.7,4.6,4.8]},
 {id:'Guesthouse',name:'Гостевой домик',rect:[3.6,-18.7,8,4.6]}
]
export const originalOrchard=[[-16.8,-14,6],[-6.3,-7.2,3.9],[-9.35,-.75,3.55],[-3.6,-2.5,2.88],[11.3,-14,4.7],[15,-19,4.2],[17,-12,3.3],[15.2,21.3,3.8],[-17,17.8,4.8],[-24,-6,5],[-23,13,6]]
export const originalLamps=[[-6,23],[-4.3,23],[.52,16],[2.5,10],[2.44,4.91],[1.45,.4],[4.18,-4.4],[5,-9.6],[-9,-13.1],[-12.68,-2.5],[-10.78,4.86],[-7.4,5.47],[-2.25,5.83],[9.7,21],[-12.7,7.06],[.23,21]]
export const originalPaths=[
 [[-5.13,25],[-5.13,20]],
 [[-5.13,21.4],[-1.5,20.9],[1,19],[1.6,12],[3.3,8.1],[3.2,3],[2,-1],[4,-5.7],[7.6,-7.6],[5,-11],[3.6,-15.8]],
 [[-10.15,7.36],[-11.4,5.1],[-13,3],[-13,1],[-11.2,-4],[-10.5,-11.6],[-11,-15]],
 [[-13,1],[-15,0]],
 [[-10.5,-11.6],[-7,-13.1],[-2,-12.1],[3.8,-13.2]],
 [[-8.9,7.47],[-6.5,6.1],[-2,6.75],[1.3,6.2],[3.25,4]]
]
// Bor 108, plan 01V. Retain the old layout for the Bor 100 CAD export.
export const lotWidth=35,lotDepth=50,edge=lotWidth/2
export const lotSize=(lotWidth*lotDepth/100).toLocaleString('ru-RU')+' сотки'
export const buildings=[
 {id:'Workshop',name:'Хозблок',rect:[-13.35,-4.2,4.3,5.4]},
 {id:'Sauna',name:'Баня',rect:[3.6,-18.7,8,4.6]}
]
export const home=wide?[5,11.5,wideStage/8,8]:[edge-3.5-9,12.5,span/100,6]
export const footprint=wide?[wideStage===48?-1:wideStage===144?-1:2,12.5,wideStage/8,8]:[home[0]+(mid-900)/100,...home.slice(1)]
export const terrace=wide?(wideStage===48?[-1.035,7,5.27,3]:[.9,7,9,3]):[home[0]+(635+deckWidth/2-900)/100,home[1]-4.5,deckWidth/100,3]
export const sitePoint=(x,z)=>[home[0]+(x-900)/100,home[1]+(z-300)/100]
const siteRect=([x,z,w,d])=>[...sitePoint(x+w/2,z+d/2),w/100,d/100]
export const porch=siteRect(wide?[147,800,208,156]:entryDeck)
export const frontStep=siteRect(wide?[191,956,120,33]:entryStep)
// The bays and vehicle gate stay in place as the right wing is built.
export const carport=[home[0]+5.5,20.2,6.4,5.8]
export const gate=[carport[0],5.6]
export const drive=[carport[0],21.95,6.6,9.7]
export const cars=[-1.54,1.54].map(dx=>[carport[0]+dx,carport[1]+.25,2.06,4.4])
export function supports([x,z,w,d]){
 return [x-w/2+.12,x,x+w/2-.12].flatMap(n=>[z-d/2+.12,z+d/2-.12].map(e=>[n,e,.17,.17]))
}
export const posts=supports(carport)
export const greenhouse=[-14.65,13.4,2.46,5.25]
export const beds=[18.5,20.65,22.8].map(z=>[-14.3,z,3.55,1.22])
export const pond=[8.35,-.9,6.12,5.31]
export const jetty=[pond[0]-4.9,pond[1],3.28,2.45]
export const fire=[.1,-8.6]
export const seatsAt=([x,z])=>Array.from({length:7},(_,i)=>{
 const a=i*2*Math.PI/7
 return [x+Math.sin(a)*2,z+Math.cos(a)*2,a]
})
export const fireSeats=seatsAt(fire)
export const orchard=[[-14,-15,5.5],[-8,-18,4.4],[-6.3,-7.2,3.9],[-8.75,-.75,3.55],[-3.6,-2.5,2.88],
 [10.6,-14,4.7],[13.2,-19,4.2],[14.7,-11,3.3],wideStage===144?[-14.5,8,3.8]:[-7.45,12,4.6],[-9,21.8,3.8],[-24,-6,5],[-23,13,6]]
export const lamps=[[-6,23],[-.65,19.5],[4.33,17.72],[6.5,19.6],[-11.15,14.7],[-10.87,8.35],
 [2.18,wideStage>=96?5.15:5.42],[.25,2.37],[1.5,-2.16],[-3.23,-4.42],[-4.7,-9],[-1.2,-14.1],[1.15,-14.88],[-10.96,-2.45],[-7.3,5.76],[wide?-2.99:-1.5,5.24]]
const stair=wide?[-1.79,5.15]:[home[0]-1.61,home[1]-6.33]
const landing=[frontStep[0],frontStep[1]+.14]
const branch=[2.85,18.75]
export const paths=[
 [[-5.13,25],[-5.13,22.85],[-3.75,21],...(wide?[]:[[.5,19.85],branch]),landing],
 [...(wide?[landing]:[]),branch,[5.3,18.53],[drive[0]-drive[2]/2,19]],
 [[-3.75,21],[-7,19],[-11.95,16.75],[-12.09,10.15],[-11.35,6.38],[-10.35,4.85],[-11.1,1],[-9.55,-4],[-6.5,-11.6],[-3.65,-13.7]],
 [[-11.1,1],[-12.8,.05]],
 [[-3.65,-13.7],[-.6,-13.25],[2.63,-14.8]],
 [[-11.95,16.75],[-13.37,17.05],[-14.65,16.97],[-14.65,16.03]],
 [[-11.95,16.75],[-11.6,19.1],[-11.6,23.5]],
 ...(wide?[[stair,[-1.65,4.47]]]:[]),
 [...(wide?[]:[stair]),[2.65,4.72],[-1.65,4.47],[-6.3,5.18],[-10.35,4.85]],
 [[2.65,4.72],[1.1,2.2],[.52,.05],[1.1,jetty[1]],[jetty[0]-1.65,jetty[1]]],
 [[1.1,jetty[1]],[-2,-3.85],[-3.94,-8.5],[-3.65,-13.7]],
 [[-3.94,-8.5],[-3.05,-8.5]]
]
export function clearGround(x,z,margin=0){
 return ![footprint,porch,frontStep,terrace,drive,greenhouse,...beds,...buildings.map(b=>b.rect),...decks].some(r=>inside(x,z,r,margin))
}
export const planPoint=(north,east)=>[900+100*(north-home[0]),300+100*(east-home[1])]
export const planRect=([n,e,w,d])=>[...planPoint(n-w/2,e-d/2),w*100,d*100]
export function inside(x,z,[cx,cz,w,d],margin=0){
 return Math.abs(x-cx)<=w/2+margin&&Math.abs(z-cz)<=d/2+margin
}
export const decks=buildings.map(({rect:[x,z,w,d]})=>[x,z+d/2+.8,w,1.6])
