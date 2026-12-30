import {calendar,open,save} from '../atelier/sections.js'
import {stage,loadModel} from './main.js'
import {estimate} from './estimate.js'

const q=s=>document.querySelector(s)
const showSchedule=calendar(['Закрытый контур','С инженерией','С отделкой'])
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
const money=n=>n.toLocaleString('ru-RU',{minimumFractionDigits:2,maximumFractionDigits:2})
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
 q('.starting>span').textContent='Контур · '+names[stage].split(' · ')[0]
 q('.starting strong span').textContent='≈ '+total
 q('.spec strong').textContent=names[stage]
 q('.spec span').textContent=quote.parts?quote.parts.toLocaleString('ru-RU')+' м перегородок':'Без перегородок'
 q('#laborNote').textContent={
  all:'Работы на участке входят в расчёт.',
  some:'Вы берёте на себя утепление и подшивку потолка, защиту дерева и отделку фасада.',
  none:'В смете остаются материалы, раскрой, чертежи, упаковка, доставка и прокат.'
 }[crew.value]
 q('#estimate').onclick=()=>{
  const title='Бор '+names[stage]
  const description=[q('.spec span').textContent,crew.selectedOptions[0].textContent].join(' · ')
  const scope=q('#scope').textContent+' Межмодульные стены остаются в обоих вариантах. Изыскания и рабочий проект здания оплачиваются отдельно.'
  const rows=[...quote.rows,['Итого, BYN',quote.total]]
  open('Смета в BYN','<p>'+title+'<br>'+description+'</p>'+rows.map(([t,v])=>'<div class="entry">'+t+'<b>'+money(v)+'</b></div>').join('')+'<small>'+scope+'</small><button class="pill" id="save">Скачать смету ↓</button>')
  q('#save').onclick=()=>save([title,'Минск · Тёплый контур · Пример в BYN',description,q('#laborNote').textContent,...rows.map(([t,v])=>t+' — '+money(v)),scope].join('\n'),title+' — пример сметы.txt')
 }
 preview()
}
for(const el of [part,crew,reserve]){
 try{const v=sessionStorage.getItem('bor-'+el.id);if([...el.options].some(o=>o.value===v))el.value=v}catch{}
 el.onchange=()=>{
  try{sessionStorage.setItem('bor-'+el.id,el.value)}catch{}
  if(el===part)closed=false
  calculate()
 }
}
document.addEventListener('bor-stage',calculate)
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
