import {hasRight,hasLeft} from './stage.js'
import {lamps} from './layout.js'

export const plumbing=hasRight?[[1053],[1243,false],[1330,false],[1395],[1463]]:[[1053],[798,false],[899]]
// Locations are schematic. All runs behind the boards terminate at these points.
export function roughIn({box,rod,tube,cyl}){
 function socket(x,z,y,dx,dz,count=2){
  for(let i=0;i<count;i++){
   const shift=(i-(count-1)/2)*7.2
   const a=x+dz*shift,b=z-dx*shift
   const point=(t,h=0)=>[a+dx*t,b+dz*t,y+h]
   rod(point(-.2),point(.8),3.45,'socket')
   rod(point(.8),point(.88),2.96,'black')
   tube([point(.9),point(5,1.3),point(8,-.5),point(9,-5)],.42,'cable')
  }
 }
 socket(767,20,30,0,1)
 socket(950,474,110,1,0,3)
 socket(930,405,30,0,-1)
 socket(754,405,95,0,-1,1)
 socket(620,248,53,1,0,3)
 socket(620,449,95,1,0,1)
 if(hasLeft){
  for(const z of [55,244,326,538])socket(20,z,32,1,0)
  socket(528,280,30,0,-1,3)
  socket(518,415,95,0,1,1)
 }
 if(hasRight){
  socket(1440,278,33,0,-1)
  socket(1495,235,95,1,0,1)
  for(const z of [57,294])socket(1780,z,32,-1,0)
  socket(1315,580,105,0,-1)
  socket(1660,580,32,0,-1)
 }
 for(const [x,z] of lamps){
  cyl(x,z,269.3,2.4,.8,'socket')
  tube([[x,z,270],[x+1,z,262],[x-2,z+2,253],[x,z+4,248]],.56,'cable')
  cyl(x,z+4,245,1.3,3,'cream')
 }
 for(const [x,both=true] of plumbing){
  const z=580
  for(const side of both?[-1,1]:[1]){
   const X=x+side*7.5
   rod([X,z,53],[X,z-7,53],1.45,'brass')
   rod([X,z-6,53],[X,z-9,53],1.86,side<0?'hotPipe':'coldPipe')
  }
  rod([x,z,33],[x,z-10,33],3.1,'socket')
  rod([x,z-10,33],[x,z-10.3,33],2.55,'black')
 }
 // Recessed distribution board in the entry.
 box(620,490,117,4,43,59,'steel')
 box(624,492,119,.4,39,55,'socket')
 for(const y of [125,141,157])for(let i=0;i<8;i++){
  box(624.4,495+i*4,y,2,3.8,10,'cream')
  box(626.4,495.5+i*4,y+3,1.25,2.8,3,i?'black':'coldPipe')
 }
}
