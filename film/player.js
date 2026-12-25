import {notes,guide,clips,csv,csvRows,panelRows} from '../kit/guide.js'
import {frameAt} from './details.js'
import {chapters,steps} from '../assemblySteps.js'
import {duration,story,locate,clamp} from './story.js'
import {createView} from './view.js'
import {styles} from './style.js'

const icon=k=>'<i data-lucide="'+k+'"></i>'
const pad=n=>String(n).padStart(2,'0')
const clock=t=>Math.floor(t/60)+':'+pad(Math.floor(t)%60)
const button=(k,title,ic,txt='')=>'<button data-film="'+k+'" title="'+title+'" aria-label="'+title+'">'+(ic?icon(ic):'')+(txt?'<span>'+txt+'</span>':'')+'</button>'
const control=k=>'[data-film="'+k+'"]'
const outline=()=>chapters.map((name,j)=>{
 const start=steps.findIndex(s=>s[0]===j)
 return '<button data-film="jump'+start+'"><i></i>'+name+'</button>'
}).join('')
function markup(){
 return `<style>${styles}</style>
 <div class="film-world" aria-label="Интерактивная модель сборки дома">
  <svg class="film-line" aria-hidden="true"><path/><circle r="5"/></svg><span class="film-pin" hidden></span>
 </div>
 <div class="film-top">
  <span class="film-name">Сборка в 3D</span>
  <div class="film-nav">
   ${button('kit','Домокомплект и крепёж','wrench','Домокомплект')}
   ${button('list','Все этапы','list','Все этапы')}
   <a class="film-book" title="Открыть справочник по этому этапу">${icon('book-open')}<span>Справочник</span></a>
   ${button('more','О модели и режимах просмотра','info')}
   <button data-act="leaveFilm" title="Вернуться в проект" aria-label="Вернуться в проект">${icon('x')}</button>
  </div>
 </div>
 <div class="film-copy">
  <div class="film-index"><b></b><em></em><span></span></div>
  <h1></h1>
  <p></p>
  <div class="film-spec"></div>
  <button class="film-check" data-film="kit"></button>
  <div class="film-hint">${icon('mouse')}<span>Листайте вниз</span><strong>Смахните вверх</strong>${icon('arrow-down')}</div>
 </div>
 <div class="film-camera">
  ${button('plus','Приблизить','plus')}${button('reset','Вернуть камеру','scan')}${button('minus','Отдалить','minus')}
 </div>
 <div class="film-bottom">
  <div class="film-track">
   <div class="film-bars">${story.map(s=>'<i style="flex:'+s.seconds+'"></i>').join('')}</div>
   <div class="film-cursor"></div>
   <input type="range" min="0" max="${duration}" step=".01" aria-label="Время сборки">
   <output hidden></output>
  </div>
  <div class="film-controls">
   ${button('previous','Предыдущий этап','skip-back')}
   ${button('play','Смотреть сборку','play')}
   ${button('next','Следующий этап','skip-forward')}
   <div class="film-clock"><b></b> / ${clock(duration)}</div>
   <div class="film-parts">${outline()}</div>
   ${button('restart','Повторить этап','rotate-ccw')}
   ${button('speed','Изменить скорость','','1×')}
   ${button('expand','На весь экран','maximize-2')}
  </div>
 </div>`
}
export function film(main,{paint,dialog,modal,download}){
 main.className='film'
 main.innerHTML=markup()
 const $=s=>main.querySelector(s),btn=k=>$(control(k)),host=$('.film-world'),slider=$('.film-track input')
 const bars=[...main.querySelectorAll('.film-bars i')],parts=[...main.querySelectorAll('.film-parts button')]
 const abort=new AbortController()
 const on=(el,ev,fn,o={})=>el.addEventListener(ev,fn,{...o,signal:abort.signal})
 const start=Math.max(0,Math.min(story.length-1,parseInt(location.hash.split('/')[1],10)-1))||0
 let time=story[start].start,goal=time,frame=0,last=0,playing=false,rate=1,scene=-1,view,drag,failed=false
 let currentDetail=null
 const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches
 function status(){
  const b=btn('play'),finish=time>=duration
  const ic=playing?'pause':finish?'rotate-ccw':'play'
  if(b.dataset.state===ic)return
  b.title=b.ariaLabel=playing?'Пауза':finish?'Сначала':'Смотреть сборку'
  b.innerHTML=icon(ic);b.dataset.state=ic;paint()
 }
 function render(){
  const [i,t]=locate(time),s=story[i]
  if(scene!==i){
   scene=i
   const c=steps[i][0]
   $('.film-index b').textContent=pad(i+1)+' / '+story.length
   $('.film-index span').textContent=chapters[c]

   $('.film-book').href='#manual/'+(i+1)
   btn('previous').disabled=i===0;btn('next').disabled=i===story.length-1
   parts.forEach((b,j)=>b.classList.toggle('active',j===c))
   const hash='#assembly/'+(i+1)
   if(location.hash!==hash)try{history.replaceState(null,'',hash)}catch{}
  }
  const {base,detail,u}=frameAt(s,t)
  const cue=(detail?.steps||s.cues).findLast(([at])=>(detail?u:base)>=at)[1],p=$('.film-copy p')
  const title=detail?.title||s.title
  if(currentDetail!==detail||$('.film-copy h1').textContent!==title){
   currentDetail=detail
   $('.film-copy h1').textContent=title
   main.classList.toggle('sample',!!detail)
   $('.film-spec').innerHTML=detail?'<b>'+detail.spec+'</b>'+(detail.summary?'<span>'+detail.part+' · '+detail.summary+'</span>':''):''
   $('.film-check').innerHTML='<b>Эскиз Э1'+(detail?' · Узел':'')+' ↗</b><span>'+notes[i]+'</span>'
  }
  if(p.textContent!==cue)p.textContent=cue
  $('.film-hint').hidden=time>2||playing
  $('.film-clock b').textContent=clock(time)
  slider.value=time
  slider.setAttribute('aria-valuetext',clock(time)+' · '+s.title)
  $('.film-track').style.setProperty('--pos',time/duration*100+'%')
  bars.forEach((el,j)=>el.style.setProperty('--filled',(j<i?100:j===i?t*100:0)+'%'))
  view?.draw(i,base,detail,u);status()
 }
 function request(){if(!frame)frame=requestAnimationFrame(tick)}
 function tick(now){
  frame=0
  const dt=last?Math.min(.2,(now-last)/1000):.016
  last=now
  if(playing){
   goal=time=Math.min(duration,time+dt*rate)
   if(time===duration)playing=false
  }else if(goal!==time){
   time+= (goal-time)*(1-Math.exp(-dt*17))
   if(Math.abs(time-goal)<.006)time=goal
  }
  render()
  if(playing||time!==goal)request()
  else last=0
 }
 function pause(){
  goal=time;playing=false;status()
 }
 function seek(to,smooth=false){
  playing=false
  view?.reset()
  goal=Math.max(0,Math.min(duration,to))
  if(!smooth||reduce)time=goal
  request()
 }
 function jump(index){seek(story[Math.max(0,Math.min(story.length-1,index))].start)}
 function list(){
  pause()
  modal('<h2>Все этапы</h2>'+chapters.map((name,c)=>'<div class="chapter"><h3>'+name+'</h3>'+story.map((s,i)=>steps[i][0]===c?'<button data-film="jump'+i+'" class="'+(scene===i?'here':'')+'"><span>'+pad(i+1)+'</span>'+s.title+'<time>'+clock(s.start)+'</time></button>':'').join('')+'</div>').join(''),'step-modal film-menu')
  dialog.querySelector('.here').scrollIntoView({block:'center'})
 }
 function more(){
  pause()
  modal(`<h2>Сборка в 3D</h2><p>Колесо или вертикальный жест двигают сборку вперёд и назад. Потяните модель мышью или проведите пальцем вбок для поворота.</p>
  <p>Пробел запускает и останавливает показ. Стрелки ← и → меняют этап, ↑ и ↓ перематывают по секунде.</p>
  <h3>О модели</h3><p>Это эскиз «Бор 100» на винтовых сваях. Траектории, размеры, временные связи, состав изоляции и крепления показаны условно. Для монтажа нужны рабочий проект, документация изготовителя и план безопасного производства работ.</p>
  <a class="link" href="#assembly/layers/${scene+1}">${icon('layers')}По слоям · прежний вариант и GLB</a>
  <a class="link" href="#manual/${scene+1}">${icon('book-open')}Справочник по этапу</a>
  <a class="link" href="#manual/shop">${icon('shopping-cart')}Материалы</a>`,'step-modal film-menu')
 }
 function action(k){
  if(k.startsWith('jump')){dialog.close();jump(+k.slice(4));return}
  if(k.startsWith('clip')){
   dialog.close()
   const c=clips[+k.slice(4)]
   seek(c.start+.03)
   return
  }
  switch(k){
   case 'kit':pause();modal(guide(scene,currentDetail),'step-modal film-menu kit-menu');dialog.scrollTop=0;break
   case 'saveFix':case 'saveParts':download(k==='saveFix'?'Э1-крепёж.csv':'Э1-детали.csv',csv(k==='saveFix'?csvRows():panelRows()),'text/csv;charset=utf-8');break
   case 'play':
    if(playing)pause()
    else{if(time>=duration)time=goal=0;view?.reset();playing=true;last=0}
    request();break
   case 'next':jump(scene+1);break
   case 'previous':jump(scene-1);break
   case 'restart':if(currentDetail)seek(currentDetail.start+.03);else jump(scene);if(!failed)action('play');break
   case 'speed':rate=rate===1?1.5:rate===1.5?2:rate===2?.5:1;btn(k).textContent=String(rate).replace('.',',')+'×';break
   case 'list':list();break
   case 'more':more();break
   case 'expand':
    if(document.fullscreenElement)document.exitFullscreen()
    else if(main.requestFullscreen)main.requestFullscreen().catch(()=>main.classList.toggle('film-clean'))
    else main.classList.toggle('film-clean')
    break
   case 'plus':case 'minus':pause();view?.scale(k==='plus'?1.2:1/1.2);request();break
   case 'reset':view?.reset();request();break
  }
 }
 on(document,'fullscreenchange',()=>{
  const b=btn('expand')
  b.title=b.ariaLabel=document.fullscreenElement?'Свернуть':'На весь экран'
  b.innerHTML=icon(document.fullscreenElement?'minimize-2':'maximize-2');paint()
 })
 on(document,'click',e=>{
  if(e.target.closest('.film-menu a:not([target]):not([download])'))dialog.close()
  const k=e.target.closest('[data-film]')?.dataset.film
  if(k)action(k)
 })
 on(slider,'input',()=>seek(+slider.value))
 const output=$('.film-track output')
 on(slider,'pointermove',e=>{
  if(e.pointerType!=='mouse')return
  const r=slider.getBoundingClientRect(),f=clamp((e.clientX-r.left)/r.width)
  const [i,t]=locate(f*duration)
  output.textContent=clock(f*duration)+' · '+(frameAt(story[i],t).detail?.title||story[i].title)
  output.hidden=false
  const pad=output.offsetWidth/2
  output.style.left=Math.min(r.width-pad,Math.max(pad,f*r.width))+'px'
 })
 on(slider,'pointerleave',()=>output.hidden=true)
 on(main,'wheel',e=>{
  if(e.ctrlKey||e.metaKey||dialog.open)return
  e.preventDefault()
  const delta=e.deltaY*(e.deltaMode===1?28:e.deltaMode===2?600:1)
  seek(goal+Math.max(-450,Math.min(delta,450))*.009,true)
 },{passive:false})
 on(main,'pointerdown',e=>{
  if(drag||e.button!==0||e.target.closest('button,a,input,.film-bottom'))return
  pause();main.setPointerCapture(e.pointerId)
  drag={id:e.pointerId,x:e.clientX,y:e.clientY,mode:e.pointerType==='mouse'?'orbit':null}
 })
 on(main,'pointermove',e=>{
  if(e.pointerId!==drag?.id)return
  const dx=e.clientX-drag.x,dy=e.clientY-drag.y
  if(!drag.mode&&Math.abs(dx)+Math.abs(dy)<5)return
  drag.mode??=Math.abs(dx)>Math.abs(dy)?'orbit':'scroll'
  if(drag.mode==='orbit'){view?.rotate(dx,dy);request()}
  else seek(goal-dy*.022,true)
  drag.x=e.clientX;drag.y=e.clientY
 })
 on(main,'lostpointercapture',()=>drag=null)
 on(document,'keydown',e=>{
  if(e.target.closest?.('.site-head.open')||dialog.open||e.altKey||e.ctrlKey||e.metaKey)return
  if(e.code==='Escape'){main.classList.remove('film-clean');return}
  if(e.code==='Space'&&e.target.closest?.('.site-head'))return
  if(e.code==='Space'){e.preventDefault();if(!e.repeat&&!failed)action('play');return}
  if(e.key==='Home')seek(0)
  else if(e.key==='End')seek(duration)
  else if(e.key==='ArrowRight')jump(scene+1)
  else if(e.key==='ArrowLeft')jump(scene-1)
  else if(e.key==='ArrowUp'||e.key==='ArrowDown')seek(goal+(e.key==='ArrowUp'?-1:1),true)
  else return
  e.preventDefault()
 })
 on(document,'visibilitychange',()=>{if(document.hidden)pause()})
 try{view=createView(host,request)}
 catch(err){
  console.error(err);failed=true;btn('play').disabled=true
  host.innerHTML='<div class="film-error">Для 3D нужен WebGL 2. Откройте файл в браузере с аппаратным ускорением.<a href="#manual/'+(start+1)+'">Открыть справочник</a></div>'
 }
 render()
 return {dispose(){abort.abort();cancelAnimationFrame(frame);view?.dispose();if(document.fullscreenElement===main)document.exitFullscreen()},pause}
}
