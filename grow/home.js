import {calendar} from '../atelier/sections.js'
import {stage,loadModel} from './main.js'
import {sales,restoreSettings} from './sales.js'
import {estimate} from './estimate.js'
import './portfolio.js'

const q=s=>document.querySelector(s)
const updateSchedule=calendar(['Тёплый контур','С инженерией','С отделкой'])
function showSchedule(index){
 updateSchedule(index)
 q('#calendar-note').textContent=['Калькулятор показывает стоимость тёплого контура.','Инженерные сети оплачиваются сверх стоимости контура.','Инженерные сети и отделка оплачиваются сверх стоимости контура.'][index]
}
document.querySelectorAll('.switches button').forEach((el,i)=>el.onclick=()=>showSchedule(i))
showSchedule(0)

function near(el,init,fallback){
 new IntersectionObserver(([entry],observer)=>{
  if(!entry.isIntersecting)return
  observer.disconnect()
  loadModel().then(init).catch(fallback)
 },{rootMargin:'180px'}).observe(el)
}
near(q('#build'),()=>window.borTour(),()=>{
 q('#build').classList.add('t-unavailable')
 q('.t-wait').textContent='Не удалось загрузить модель. Обновите страницу.'
})

const walls=BOR_WALLS
const crew=q('#crew'),part=q('#partitions'),reserve=q('#reserve')
const cut=q('#cutaway'),roof=q('#roof')
const names={'36':'36 м²','left':'72 м² · левое крыло','right':'72 м² · правое крыло','108':'108 м²'}
let render,closed=false
function preview(){
 roof.setAttribute('aria-pressed',closed)
 roof.textContent=closed?'Снять крышу':'Показать крышу'
 render?.(walls[stage],part.value==='yes',closed)
}
function calculate(){
 const quote=estimate(stage,part.value==='yes',crew.value,+reserve.value)
 const total=Math.round(quote.total).toLocaleString('ru-RU')+' BYN'
 q('#amount').textContent=total
 q('.starting>span').textContent='Тёплый контур · '+names[stage].split(' · ')[0]
 q('.starting strong span').textContent='≈ '+total
 q('.spec strong').textContent=names[stage]
 q('.spec span').textContent=quote.parts?quote.parts.toLocaleString('ru-RU')+' м перегородок':'Без перегородок'
 q('#laborNote').textContent={
  all:'Сборка контура бригадой входит в расчёт.',
  some:'Вы берёте на себя утепление и подшивку потолка, защиту дерева и отделку фасада.',
  none:'В смете остаются материалы, раскрой, чертежи, упаковка, доставка и прокат.'
 }[crew.value]
 sales(stage,quote)
 preview()
}
restoreSettings()
for(const el of [part,crew,reserve]){
 el.onchange=()=>{
  const url=new URL(location.href)
  for(const control of [part,crew,reserve]){
   url.searchParams.set(control.id,control.value)
   try{sessionStorage.setItem('bor-'+control.id,control.value)}catch{}
  }
  try{history.replaceState(null,'',url)}catch{}
  if(el===part)closed=false
  calculate()
 }
}
document.addEventListener('bor-stage',calculate)
addEventListener('popstate',()=>{restoreSettings();calculate()})
calculate()
roof.onclick=()=>{closed=!closed;preview()}
near(cut,()=>{
 render=window.createCutaway(cut,q('#recenter'))
 preview()
},()=>{
 // The same shell without furniture or optional partitions on non-WebGL devices.
 q('.perspective').hidden=true
 cut.removeAttribute('tabindex')
 cut.setAttribute('aria-label','План тёплого контура')
 render=(list,divided)=>{
  let svg='<svg viewBox="'+(list[0][1]-30)+' -30 '+(list[0][3]+60)+' 660">'
  for(const [axis,x,z,len,t,openings] of list){
   if(t===10&&!divided)continue
   const rect=(p,w,col)=>'<rect x="'+(axis==='x'?p:x)+'" y="'+(axis==='x'?z:p)+'" width="'+(axis==='x'?w:t)+'" height="'+(axis==='x'?t:w)+'" fill="'+col+'"/>'
   svg+=rect(axis==='x'?x:z,len,t===10?'var(--hot)':'var(--ink)')
   for(const [p,w,,,type] of openings)svg+=rect(p,w,type?'var(--ash)':'#67a6bf')
  }
  cut.innerHTML=svg+'</svg>'
 }
 preview()
})
