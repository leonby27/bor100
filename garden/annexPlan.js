import {buildings,planRect} from './layout.js'

// Local centimetres from the back left corner as seen from the garden.
// A partition ends on both sides of each clear opening.
export const [shed,bath]=buildings.map(({id,rect})=>{
 const [x,z,w,d]=planRect(rect).map(Math.round)
 return {id,x,z,w,d,walls:[[0,0,w,20],[0,20,20,d-40],[w-20,20,20,d-40]],objects:[],doors:[],rooms:[]}
})
// Door line, hinge and signed width. Vertical doors swing towards +x.
// Opening spans, sill and head are shared by wall geometry and view culling.
bath.facades=[[[480,240,92,205,'glass']],
 [[66,128,133,194,'frost'],[217,172,0,207],[406,182,2,207,'glass'],[606,128,133,194,'frost']]]
shed.facades=[[],[[43,344,0,207]]]
bath.walls.push([0,440,217,20],[389,440,411,20],
 [208,20,10,128],[208,228,10,212],[218,250,96,10],[398,250,37,10],[425,20,10,230],
 [584,305,10,135],[594,305,26,10],[700,305,80,10])
bath.doors.push([217,456,86,'entry'],[389,456,-86,'entry'],[213,228,-80,'steam'],[314,255,84,'wash'],[620,310,80,'wc'])
bath.objects.push(
 [21,21,74,222,'bench'],[95,62,33,160,'step'],[95,21,111,41,'bench'],[89,262,72,72,'stove'],[25,373,60,56,'tub'],
 [221,24,95,96,'drain'],[316,21,2,82,'screen'],[387,35,37,99,'bench'],[221,262,80,38,'bench'],
 [462,22,244,77,'sofa'],[462,99,77,75,'sofa'],[555,126,116,60,'table'],[728,99,50,175,'tea'],
 [596,387,38,51,'basin'],[713,355,66,40,'toilet'])
shed.walls.push([0,520,43,20],[387,520,43,20])
shed.doors.push([43,536,172,'gate'],[387,536,-172,'gate'])
shed.objects.push([21,30,51,234,'rack'],[94,21,241,54,'rack'],[374,44,35,188,'tools'],
 [40,294,74,151,'mower'],[22,279,12,190,'rail'],
 ...[242,298,354].map((x,i)=>[x-25,277+i%2*23,50,181,'bike']))
export const annexes=[bath,shed]
export const blocked=r=>r[4]!=='drain'
export const annexObstacles=annexes.flatMap(b=>[...b.walls,...b.objects.filter(blocked)].map(([x,z,w,d])=>[b.x+x,b.z+z,w,d]))
export const annexAt=(x,z)=>annexes.find(b=>x>=b.x&&x<=b.x+b.w&&z>=b.z&&z<=b.z+b.d)
export const stops=[]
function stop(b,key,name,x,z,X,Z,pitch,area){
 const id=24+stops.length
 const view=[b.x+x,b.z+z,Math.atan2(X-x,z-Z)*180/Math.PI,pitch]
 const room={id,key,name,view,area}
 b.rooms.push(room)
 stops.push(room)
}
const m2=(w,d)=>w*d/10000
stop(bath,'lounge','Комната отдыха',473,308,600,116,-.18,m2(345,420)+m2(217,180)-m2(196,135))
stop(bath,'wash','Душевая',365,221,291,54,-.27,m2(207,230))
stop(bath,'steam','Парная',173,247,72,103,-.24,m2(188,420))
stop(bath,'heater','Каменка',163,139,112,318,-.37)
stop(bath,'wc','Санузел бани',650,331,707,413,-.56,m2(186,125))
stop(shed,'storage','Хозблок',186,518,210,218,-.27,m2(390,500))
stop(shed,'bikes','Велосипеды',133,179,308,397,-.32)
stop(shed,'tools','Садовый инвентарь',177,280,170,57,-.2)
export function annexRoom(b,x,z){
 x-=b.x;z-=b.z
 if(b===shed)return b.rooms[0]
 return b.rooms[x<213?2:x<430&&z<255?1:x>589&&z>310?4:0]
}
