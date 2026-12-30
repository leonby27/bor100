import {diagram} from './diagram.js'
const stages=BOR_STAGES
const get=s=>document.querySelector(s),all=s=>[...document.querySelectorAll(s)]
const reduced=matchMedia('(prefers-reduced-motion: reduce)')
const size=n=>n.toLocaleString('ru-RU',{minimumFractionDigits:2,maximumFractionDigits:2})+' м²'
const header=get('header'),menu=get('#menu')
function toggle(on){
 header.classList.toggle('open',on)
 menu.setAttribute('aria-expanded',on)
 menu.setAttribute('aria-label',on?'Закрыть меню':'Меню')
 menu.querySelector('path').setAttribute('d',on?'M5 5l14 14M5 19 19 5':'M3 8h18M3 16h18')
}
document.addEventListener('click',e=>toggle(menu.contains(e.target)&&!header.classList.contains('open')))
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&header.classList.contains('open')){toggle(false);menu.focus()}})
header.addEventListener('focusout',e=>{if(e.relatedTarget&&!header.contains(e.relatedTarget))toggle(false)})

const info={
 '36':['Первый дом','В общей комнате поместились кухня, диван и стол. Летом можно обедать на крытой террасе.'],
 left:['Две комнаты слева','В комнате у сада есть место для рабочего стола. Вторая спальня выходит к улице. У холла появляется своя кладовая.'],
 right:['Личное пространство','Из спальни можно выйти в сад. Рядом с ней кабинет и гардеробная. Ванная и туалет теперь раздельные, а прихожая стала просторнее.'],
 '108':['Оба крыла','Гостиная объединяет две части дома. По одну сторону две комнаты и кладовая, по другую — спальня с выходом на террасу и кабинет.']
}
const host=get('#model'),plan=get('#plan'),list=get('#rooms')
let stage,update
const play=get('#play')
let timer,firstWing='left'
function stop(){
 clearTimeout(timer)
 timer=null
 play.setAttribute('aria-pressed','false')
 play.querySelector('b').textContent='Показать рост'
 play.querySelector('path').setAttribute('d','M6 3l14 9-14 9Z')
}
play.onclick=()=>{
 if(timer)return stop()
 play.setAttribute('aria-pressed','true')
 play.querySelector('b').textContent='Остановить'
 play.querySelector('path').setAttribute('d','M6 4h4v16H6ZM14 4h4v16h-4Z')
 setStage('36')
 timer=setTimeout(()=>{
  setStage(firstWing)
  timer=setTimeout(()=>{setStage('108');timer=setTimeout(stop,950)},2300)
 },1550)
}
document.addEventListener('visibilitychange',()=>{if(document.hidden)stop()})
new IntersectionObserver(([entry])=>{if(!entry.isIntersecting)stop()}).observe(host)
function choose(wing){
 stop()
 setStage(stage===wing?'36':stage==='36'?wing:stage==='108'?(wing==='left'?'right':'left'):'108')
}
function url(route){return '../project.html?stage='+stage+'&finish=full#'+route}
function highlight(id){
 for(const el of all('#rooms a,#plan [data-room]'))el.classList.toggle('chosen',el.dataset.room===id)
}
function renderPlan(spec){
 const drawing=get('.drawing')
 drawing.dataset.id=stage
 plan.replaceChildren(get('#floor-'+stage).content.cloneNode(true))
 list.replaceChildren()
 const svg=plan.firstElementChild
 for(const [j,{i,name,x,y,area}] of spec.rooms.entries()){
  const room=svg.querySelector('[data-room="'+i+'"]')
  const link=document.createElement('a')
  link.href=url('walk/'+i)
  link.dataset.room=i
  link.innerHTML='<b>'+(j+1)+'</b>'+name+'<span>'+size(area)+'</span><svg class="ne"><use href="#arrow"/></svg>'
  list.append(link)
  const r=spec.area===36?23:30
  room.setAttribute('role','link')
  room.setAttribute('aria-label',name+', '+size(area)+'. Войти в 3D')
  room.setAttribute('tabindex','0')
  room.insertAdjacentHTML('beforeend',`<circle cx="${x}" cy="${y}" r="${r}" fill="#243c32" stroke="#fffdf6" stroke-width="2"/><text x="${x}" y="${y}" fill="#fffdf6" font-size="${r*1.15}" text-anchor="middle" dominant-baseline="central" font-weight="570">${j+1}</text>`)
  room.onclick=()=>link.click()
  room.onkeydown=e=>{if(e.key==='Enter')link.click()}
  for(const node of [room,link]){
   node.onpointerenter=node.onfocus=()=>highlight(String(i))
   node.onpointerleave=node.onblur=()=>highlight(null)
  }
 }
 if(!reduced.matches)svg.animate([{opacity:.35,translate:'0 10px'},{}],{duration:420,easing:'ease-out'})
}
function setStage(id){
 if(stage===id)return
 stage=id
 if(id==='left'||id==='right')firstWing=id
 const spec=stages[id]
 for(const node of all('[data-wing]'))node.setAttribute('aria-pressed',stage==='108'||stage===node.dataset.wing)
 for(const node of all('.options button'))node.setAttribute('aria-pressed',stage===node.dataset.pick)
 for(const link of all('[data-link]'))link.href=url(link.dataset.link)
 const area=get('.total output')
 area.textContent=spec.area+' м²'
 if(!reduced.matches)area.animate([{opacity:.3,translate:'0 .1em'},{}],{duration:380,easing:'ease-out'})
 const stats=all('.stats b')
 stats[0].textContent=(spec.span/100)+' × 6 м'
 stats[1].textContent=size(spec.deckWidth*.03)
 get('.description h3').textContent=info[id][0]
 get('.description p').textContent=info[id][1]
 get('.inside b').textContent=size(spec.total)
 renderPlan(spec)
 update?.(id)
 const here=new URL(location.href)
 if(here.searchParams.get('stage')!==id){
  if(id==='36')here.searchParams.delete('stage')
  else here.searchParams.set('stage',id)
  try{history.replaceState(null,'',here)}catch{}
 }
}
for(const button of all('[data-wing]'))button.onclick=()=>choose(button.dataset.wing)
for(const button of all('[data-pick]'))button.onclick=()=>{stop();setStage(button.dataset.pick)}
for(const [i,link] of all('.stages a').entries()){
 const blocks=Array.from({length:i+1},(_,j)=>
  `<path transform="translate(${j*18} ${j*4})" d="M13 3l18 4 11 11v17l-18-4V14Z M24 14l18 4"/>`).join('')
 link.insertAdjacentHTML('afterbegin','<svg aria-hidden="true" viewBox="0 0 '+(46+i*18)+' 47"><path d="M2 14 13 3l11 11v17L2 36Z"/>'+blocks+'</svg>')
}
function restore(){
 stop()
 const id=new URL(location.href).searchParams.get('stage')
 setStage(Object.hasOwn(stages,id)?id:'36')
}
restore()
addEventListener('popstate',restore)
function fallback(){
 // Keep the configuration and room links usable without a GPU.
 get('.tools').hidden=true
 host.removeAttribute('tabindex')
 host.setAttribute('aria-label','План выбранного дома')
 update=id=>{
  const svg=get('#floor-'+id).content.firstElementChild.cloneNode(true)
  svg.classList.add('fallback')
  svg.querySelectorAll('.room').forEach(el=>el.remove())
  svg.querySelectorAll('[id]').forEach(el=>el.id='copy-'+el.id)
  svg.querySelectorAll('[fill^="url"]').forEach(el=>el.setAttribute('fill',el.getAttribute('fill').replace('#','#copy-')))
  host.replaceChildren(svg)
 }
 update(stage)
}
new IntersectionObserver(([entry],observer)=>{
 if(!entry.isIntersecting)return
 observer.disconnect()
 const script=document.createElement('script')
 script.src=host.dataset.src
 script.onload=()=>{
  try{
   update=window.createGrowthModel({host,facades:stages['108'].facades,select:choose,reduced})
   get('#loading').remove()
   update(stage)
  }catch{fallback()}
 }
 script.onerror=fallback
 document.head.append(script)
},{rootMargin:'20px'}).observe(host)

function showStep(step){
 all('.notes button').forEach((el,i)=>el.setAttribute('aria-pressed',i===step))
 const target=get('#diagram')
 target.innerHTML=diagram(step)
 if(!reduced.matches)target.firstChild.animate([{opacity:.38,translate:'0 12px'},{}],{duration:460,easing:'ease-out'})
}
all('.notes button').forEach((el,i)=>el.onclick=()=>showStep(i))
showStep(0)
if(!reduced.matches){
 const reveal=new IntersectionObserver(entries=>{
  for(const entry of entries){
   if(!entry.isIntersecting)continue
   reveal.unobserve(entry.target)
   entry.target.animate([{opacity:.2,translate:'0 22px'},{}],{duration:650,easing:'cubic-bezier(.2,.65,.25,1)'})
  }
 },{threshold:.12})
 all('.block h2,.ruler,#diagram,.end .inner').forEach(el=>reveal.observe(el))
}
