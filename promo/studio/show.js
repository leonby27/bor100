import {sequence} from './sequence.js'

// Each section takes its normal place in the document. One WebGL viewport
// follows the visible model, keeping the other three completely idle.
const finish=[.47,1,.98,.98]
const duration=[2850,5300,4500,3600]
function caption(i,t){
 return i===0?(t<.35?'Слои стены':t<.58?'Состав панели':'Соединение слоёв'):
  i===1?(t<.48?'Наружные стены':t<.67?'Стропильные фермы':t<.885?'Кровля и окна':t<.98?'Отделка фасада':'Дом собран'):
  i===2?(t<.35?'Листы кровли':t<.77?'Сгиб металла':'Вода на скате'):(t<.43?'Зимний фасад':'Тёплый контур')
}
export function showStudio(paint){
 const q=s=>document.querySelector(s),view=q('.exhibit'),host=q('#map-data')
 const reduced=matchMedia('(prefers-reduced-motion: reduce)')
 const parts=[...document.querySelectorAll('.showroom')].map(el=>{
  const i=+el.dataset.scene
  return {i,el,stage:el.querySelector('.stage'),slider:el.querySelector('input'),label:el.querySelector('.explore-label'),button:el.querySelector('.demonstrate'),t:finish[i],ratio:0}
 })
 let engine,loading,active,raf=0,next=0,anim,spin=false,fallback=false,was=-1
 function sync(p){
  const {i,t,button}=p
  const playing=anim&&p===active
  const phase=playing?'pause':i===0&&t>=.36&&t<.78?'close':t<.04?'start':'repeat'
  if(button.dataset.mode!==phase){
   button.dataset.mode=phase
   button.title={pause:'Приостановить',close:'Соединить слои',start:'Запустить анимацию',repeat:'Повторить анимацию'}[phase]
   button.setAttribute('aria-label',button.title)
  }
  const value=Math.round(1000*t)
  if(+p.slider.value!==value)p.slider.value=value
  const text=caption(i,t)
  if(p.label.textContent!==text)p.label.textContent=text
  p.slider.style.setProperty('--pos',value/10+'%')
 }
 function schedule(moving=false){
  if(moving===true)spin=true
  clearTimeout(next)
  if(!raf)raf=requestAnimationFrame(render)
 }
 function render(now){
  raf=0
  if(!engine||!active||document.hidden||active.ratio<=0)return
  const p=active
  if(anim){
   anim.start??=now
   const x=Math.min(1,(now-anim.start)/anim.ms)
   p.t=anim.from+(anim.to-anim.from)*x*x*(3-2*x)
   if(x===1)anim=null
  }
  const moving=spin||!!anim||was!==p.t
  spin=false;was=p.t;sync(p)
  let live=false
  try{
   live=engine.draw(p.i,p.t,reduced.matches?0:now/1000,moving)
   p.el.classList.add('ready')
  }catch(e){if(fallback)throw e;console.warn(e);useFrames();return}
  if(anim)schedule()
  else if(moving||live&&!reduced.matches)next=setTimeout(schedule,engine.slow?110:36)
 }
 function useFrames(){
  fallback=true;engine=sequence(view)
  parts.forEach(p=>p.el.classList.add('fallback'))
  schedule()
 }
 async function start(){
  if(loading)return
  loading=true
  try{
   if(!window.WebGL2RenderingContext)return useFrames()
   if(!window.makeStudio)await new Promise((ok,fail)=>{
    const el=document.createElement('script')
    el.src='models.js';el.onload=ok;el.onerror=fail;document.head.append(el)
   })
   engine=await window.makeStudio(view,host,schedule)
   schedule()
  }catch(e){console.warn(e);useFrames()}
 }
 function activate(p){
  if(active===p)return
  anim=null;was=-1
  if(active){
   active.el.classList.remove('ready')
   active.t=finish[active.i];sync(active)
  }
  active=p
  if(!p){clearTimeout(next);return}
  p.stage.append(view)
  if(fallback)view.querySelector('.still').src=p.stage.querySelector('.poster').src
  engine?.reset()
  start();schedule()
 }
 function play(p,from,to){
  activate(p);engine?.reset()
  if(reduced.matches){p.t=to;anim=null}
  else{
   p.t=from
   anim={from,to,ms:Math.max(950,duration[p.i]*Math.abs(to-from))}
  }
  sync(p);schedule()
 }
 function pause(){
  if(!active)return
  anim=null;sync(active);schedule()
 }
 for(const p of parts){
  p.button.innerHTML='<i data-lucide="pause"></i><i data-lucide="play"></i><i data-lucide="rotate-ccw"></i>'
  p.button.onclick=()=>{
   if(active===p&&anim){pause();return}
   const end=p.i===0&&p.t>=.36&&p.t<.78?1:finish[p.i]
   play(p,p.t>=end-.02?0:p.t,end)
  }
  p.slider.oninput=()=>{
   activate(p);anim=null;p.t=+p.slider.value/1000
   sync(p);schedule(true)
  }
  p.el.querySelector('.restore').onclick=()=>{activate(p);engine?.reset();schedule()}
  sync(p)
 }
 for(const [name,v] of [['in',1.18],['out',1/1.18]])q('[data-camera='+name+']').onclick=()=>{pause();engine?.scale(v)}
 view.addEventListener('pointerdown',e=>{if(e.pointerType==='mouse')pause()})
 let enter
 const observer=new IntersectionObserver(entries=>{
  for(const entry of entries){
   const p=parts.find(p=>p.stage===entry.target)
   p.ratio=entry.intersectionRatio
  }
  const best=parts.reduce((a,b)=>a.ratio>b.ratio?a:b)
  if(!best.ratio){activate(null);return}
  if(best!==active&&best.ratio>=.5){
   clearTimeout(enter)
   enter=setTimeout(()=>{if(best.ratio>=.5&&best!==active)play(best,0,finish[best.i])},115)
  }
 },{threshold:[0,.01,.25,.5,.75,1]})
 parts.forEach(p=>observer.observe(p.stage))
 document.addEventListener('visibilitychange',()=>{if(!document.hidden)schedule()})
 reduced.addEventListener('change',()=>{if(active&&reduced.matches)play(active,0,finish[active.i])})
 const legacy={'#tour':'build','#studio':'build'}
 if(legacy[location.hash])document.getElementById(legacy[location.hash]).scrollIntoView()
 paint()
}
