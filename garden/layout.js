// Site coordinates in metres, +X north, +Z east. Rectangles use centre, width and depth.
export const buildings=[
 {id:'Workshop',name:'Мастерская',rect:[-15.4,-4.2,4.3,5.4]},
 {id:'Sauna',name:'Баня',rect:[-11,-18.7,4.6,4.8]},
 {id:'Guesthouse',name:'Гостевой домик',rect:[3.6,-18.7,8,4.6]}
]
export const orchard=[[-16.8,-14,6],[-6.3,-7.2,3.9],[-9.35,-.75,3.55],[-3.6,-2.5,2.88],[11.3,-14,4.7],[15,-19,4.2],[17,-12,3.3],[15.2,21.3,3.8],[-17,17.8,4.8],[-24,-6,5],[-23,13,6]]
export const lamps=[[-6,23],[-4.3,23],[.52,16],[2.5,10],[2.44,4.91],[1.45,.4],[4.18,-4.4],[5,-9.6],[-9,-13.1],[-12.68,-2.5],[-10.78,4.86],[-7.4,5.47],[-2.25,5.83],[9.7,21],[-12.7,7.06],[.23,21]]
export const paths=[
 [[-5.13,25],[-5.13,20]],
 [[-5.13,21.4],[-1.5,20.9],[1,19],[1.6,12],[3.3,8.1],[3.2,3],[2,-1],[4,-5.7],[7.6,-7.6],[5,-11],[3.6,-15.8]],
 [[-10.15,7.36],[-11.4,5.1],[-13,3],[-13,1],[-11.2,-4],[-10.5,-11.6],[-11,-15]],
 [[-13,1],[-15,0]],
 [[-10.5,-11.6],[-7,-13.1],[-2,-12.1],[3.8,-13.2]],
 [[-8.9,7.47],[-6.5,6.1],[-2,6.75],[1.3,6.2],[3.25,4]]
]
export const fireSeats=Array.from({length:7},(_,i)=>{
 const a=i*2*Math.PI/7
 return [7.6+Math.sin(a)*2,-7.6+Math.cos(a)*2,a]
})
export const jetty=[5,2.7,3.28,2.45]
export const pond=[9.9,2.7,6.12,5.31]
export const planPoint=(north,east)=>[-25-100*north,1800-100*east]
export const sitePoint=(x,z)=>[-.25-x/100,18-z/100]
export const planRect=([n,e,w,d])=>[...planPoint(n+w/2,e+d/2),w*100,d*100]
export function inside(x,z,[cx,cz,w,d],margin=0){
 return Math.abs(x-cx)<=w/2+margin&&Math.abs(z-cz)<=d/2+margin
}
export const decks=buildings.map(({rect:[x,z,w,d]})=>[x,z+d/2+.8,w,1.6])
