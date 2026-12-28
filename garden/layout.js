// Site coordinates in metres, +X north, +Z east. Rectangles use centre, width and depth.
export const buildings=[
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
export const home=[-8.6,14.9,18,6]
export const terrace=[-5.65,10.7,11.2,2.4],porch=[-8.775,18.6,2.45,1.4]
export const orchard=originalOrchard.map(p=>p[0]===-17?[-17,20.7,3.8]:p)
export const lamps=originalLamps.map(p=>p[0]===.52?[.67,16]:p)
export const paths=[
 [[-5.13,25],[-5.13,23.1],[-8.75,21],[-8.75,19.65]],
 [[-6.95,22.05],[-1.5,20.9],[1.08,20.2],[1.03,12],...originalPaths[1].slice(4)],
 [[-10.3,9.2],...originalPaths[2]],
 originalPaths[3],originalPaths[4],
 [originalPaths[2][0],...originalPaths[5].slice(1)]
]
export const fireSeats=Array.from({length:7},(_,i)=>{
 const a=i*2*Math.PI/7
 return [7.6+Math.sin(a)*2,-7.6+Math.cos(a)*2,a]
})
export const jetty=[5,2.7,3.28,2.45]
export const pond=[9.9,2.7,6.12,5.31]
export const planPoint=(north,east)=>[900+100*(north-home[0]),300+100*(east-home[1])]
export const sitePoint=(x,z)=>[home[0]+(x-900)/100,home[1]+(z-300)/100]
export const planRect=([n,e,w,d])=>[...planPoint(n-w/2,e-d/2),w*100,d*100]
export function inside(x,z,[cx,cz,w,d],margin=0){
 return Math.abs(x-cx)<=w/2+margin&&Math.abs(z-cz)<=d/2+margin
}
export const decks=buildings.map(({rect:[x,z,w,d]})=>[x,z+d/2+.8,w,1.6])
