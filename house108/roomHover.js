import {level,openRoom,visibleDoors} from './readiness.js'
import {activeRoom} from './stage.js'
import {rooms} from './layout.js'
import {fmt} from '../geometry.js'

// Each recess has its own camera stop, but belongs to its parent room.
const dimensions=([,,,w,d])=>fmt(w/100,2)+' × '+fmt(d/100,2)+' м'
const area=([,,,w,d])=>w*d
export const spaces=rooms.map((room,i)=>{
 const [name,x,z,w,d]=room
 const nook=i===5?rooms[12]:null
 return {
  i,x,z,w,d,name,area:(area(room)+(nook?area(nook):0))/10000,size:dimensions(room),
  extra:nook?'Ниша '+dimensions(nook):'',
  path:nook?`M${x} ${z}h${w}v${d+nook[4]}h-${nook[3]}v-${nook[4]}H${x}Z`:`M${x} ${z}h${w}v${d}h-${w}Z`
 }
})
export function planRoom(x,z){
 if(!level.divided){
  const {x:a,z:b,w,d}=openRoom
  return x>=a&&x<a+w&&z>=b&&z<b+d?openRoom:undefined
 }
 // Ignore walls, gaps and the surrounding site, even when furniture is hit.
 const i=rooms.findIndex(([,a,b,w,d],i)=>activeRoom(i)&&x>=a&&x<a+w&&z>=b&&z<b+d)
 return spaces[i===12?5:i===1?0:i]
}

// The transparent room selection paths are above the door symbols in the SVG.
// Hit-test the leaf, opening and swing arc in plan coordinates, regardless of zoom.
export function doorAt(x,z){
 return visibleDoors().findIndex(({vertical,hinge,width,side,reverse,center})=>{
  const u=((vertical?z:x)-hinge)*(reverse?-1:1)
  const v=((vertical?x:z)-center)*side
  return u>=-7&&v>=-7&&u<=width+7&&v<=width+7&&
   (Math.abs(u)<=7||Math.abs(v)<=7||Math.abs(Math.hypot(u,v)-width)<=5)
 })
}

export function roomHover(svg,legacyRooms,signal){
 const doors=svg.querySelectorAll('[data-door]')
 const wideDoors=[...svg.querySelectorAll('[data-wide-door]')]
 function swingAt(e){
  const pt=new DOMPoint(e.clientX,e.clientY)
  return wideDoors.find(g=>{
   const {x,y}=pt.matrixTransform(g.getScreenCTM().inverse())
   const width=parseFloat(g.dataset.wideDoor)
   return x>=-6&&y>=-22&&x<=width+6&&y<=width+6&&
    (x<=6||y<=6||Math.abs(Math.hypot(x,y)-width)<6)
  })
 }
 const host=svg.parentElement
 const tip=document.createElement('div')
 tip.className='room-hint'
 tip.hidden=true
 tip.setAttribute('role','tooltip')
 host.append(tip)
 let outline,current,item
 if(!legacyRooms){
  outline=document.createElementNS(svg.namespaceURI,'path')
  outline.setAttribute('class','room-outline')
  outline.setAttribute('vector-effect','non-scaling-stroke')
  svg.append(outline)
 }
 function hide(){
  if(!current)return
  current=null
  tip.hidden=true
  outline?.removeAttribute('d')
 }
 function show(e){
  if(e.buttons||svg.closest('.measuring,.walk-panel.outside')||e.target.closest('[data-win]'))return hide()
  const p=new DOMPoint(e.clientX,e.clientY).matrixTransform(svg.getScreenCTM().inverse())
  const door=doors.length?doors[doorAt(p.x,p.y)]:swingAt(e)
  const room=legacyRooms?legacyRooms.find(r=>r.i===Number(e.target.closest('[data-room]')?.dataset.room)||r.boxes?.some(([x,z,w,d])=>p.x>=x&&p.x<x+w&&p.y>=z&&p.y<z+d)):planRoom(p.x,p.y)
  if(!room&&!door)return hide()
  const label=door?.dataset.planLabel??e.target.closest('[data-plan-label]')?.dataset.planLabel
  if(current!==(door||room)||label!==item){
   current=door||room;item=label
   if(door){
    outline?.removeAttribute('d')
    if(door.dataset.wideDoor){
     const [leaf,frame,opening,trim]=door.dataset.wideDoor.split(' ').map(v=>Math.round(Number(v)*10))
     tip.innerHTML='<strong>'+label+'</strong><b>мм</b><span>Полотно '+leaf+' · Коробка '+frame+'</span><span>Проём '+opening+' · С наличниками '+trim+'</span>'
    }else tip.textContent=label
   }else{
    outline?.setAttribute('d',room.path)
    tip.innerHTML='<strong>'+room.name+'</strong><b>'+fmt(room.area,2)+' м²</b><span>'+room.size+'</span>'+
     (room.extra?'<span>'+room.extra+'</span>':'')
    if(label)tip.appendChild(document.createElement('small')).textContent=label
   }
   tip.hidden=false
  }
  const box=host.getBoundingClientRect(),x=e.clientX-box.left,y=e.clientY-box.top
  const w=tip.offsetWidth,h=tip.offsetHeight
  let left=x+w+20<box.width?x+14:x-w-14
  let top=y>=h+18?y-h-12:y+16
  const bounds=(door||outline||e.target.closest('[data-room]')?.querySelector('polygon'))?.getBoundingClientRect()
  if(bounds){
   const above=bounds.top-box.top-h-10,below=bounds.bottom-box.top+10
   if(above>=4||below+h<=box.height-4){
    left=bounds.left-box.left+(bounds.width-w)/2
    top=above>=4?above:below
   }else if(bounds.right+w+14<=box.right)left=bounds.right-box.left+10
   else if(bounds.left-w-14>=box.left)left=bounds.left-box.left-w-10
  }
  tip.style.transform='translate('+Math.max(4,Math.min(left,box.width-w-4))+'px,'+
    Math.max(4,Math.min(top,box.height-h-4))+'px)'
 }
 signal?.addEventListener('abort',()=>{tip.remove();outline?.remove()},{once:true})
 svg.addEventListener('pointermove',show,{signal})
 for(const event of ['pointerdown','pointerleave','pointercancel','wheel'])svg.addEventListener(event,hide,{passive:true,signal})
 return hide
}
