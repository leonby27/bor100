import {slider} from './slider.js'
import {renderer,sections,ramp} from './render.js'
import {study} from './study.js'
const names=['Сборка','Слои','Панель В01','Рентген','Из плана в дом']
const stops=[0,.31,.465,.665,.824,1]
const jump=[.127,.412,.48,.72,.88]
const layerNames=['Фасад','Панели','Фермы','Электрика','Вода','Горячая вода','Стоки','Вентиляция','Сваи']
const facts=['24 опоры · 6 рядов по 4','Балки связывают опоры','30 панелей · 224 мм','33 панели · 174 мм','Уклон скатов 26°','Два ската с фальцевым покрытием']
const phases=[
 [0,'Всё начинается с линий','Контур дома занимает 12,5 × 8 метров. На плане уже видны будущие комнаты.','100 м²','по внешнему контуру'],
 [.1,'Сваи уходят в грунт','На опоры опускаются оголовки. Сверху ложится обвязка, которая соединит их в одно основание.','24 сваи','в варианте Э1'],
 [.28,'Пол над землёй','Три ряда утеплённых панелей ложатся на балки. В двух деталях предусмотрены проходы для труб.','30 панелей','толщина 224 мм'],
 [.435,'Стены встают на место','Начинаем с угла. В стенах остаются проёмы для входной двери, окон и выхода на террасу.','33 детали','наружных стен'],
 [.693,'Дом под крышей','Фермы перекрывают пролёт. На скатах появляются мембрана, рейки и металлические листы.','26°','уклон скатов'],
 [.925,'Дом в саду','Деревянная обшивка закрывает панели. У гостиной появляется настил. Теперь заглянем под отделку.','12,5 × 8 м','размеры дома']
]
const panelSteps=[
 [0,'Из чего сделана В01','Между двумя листами ОСП лежит утеплитель. Посмотрите на торец, пока слои сходятся.','12 + 150 + 12','толщина слоёв, мм'],
 [.365,'Обработка кромки','Фреза проходит вдоль торца. На готовой детали появляется её номер в комплекте.','967 × 2 800','размеры В01, мм'],
 [.61,'Первая на востоке','Панель В01 занимает место слева от первого окна на схеме восточной стены. В модели она выделена цветом.','В01','одна из 33 деталей']
]
const lines=['Перемещайте круг по дому. Под отделкой видны стены и инженерные сети.','Передвигайте плоскость через дом. Смените направление, чтобы снять крышу или открыть фасад.','Выберите, что оставить в цвете. Остальные части дома станут полупрозрачными.']
const buttonRow=(labels,index,kind='')=>'<div class="t-buttons '+kind+'">'+labels.map((n,i)=>'<button aria-pressed="'+(i===index)+'">'+n+'</button>').join('')+'</div>'
function controls(el,fn){
 const input=el.querySelector('input'),b=el.querySelector('b')
 input.oninput=()=>{b.textContent=fn(+input.value)}
}
window.borTour=()=>{
 study()
 const q=s=>document.querySelector('#build '+s)
 const root=document.querySelector('#build'),pin=q('.t-pin'),host=q('.t-stage'),tools=q('.t-tools'),nav=q('.t-nav'),dots=q('.t-dots'),bar=q('.t-transport input'),play=q('.t-play')
 const reduce=matchMedia('(prefers-reduced-motion: reduce)')
 const s={chapter:-1,turn:0,tilt:0,focus:-1,spread:null,mode:0,layer:-1,axis:0,cut:null,radius:.26,lens:null,reduced:reduce.matches}
 let view,position=0,last='',pending=0,playing=false,time=0,drag,visible=false,lastPulse=0
 const open=document.querySelector('.project-link').getAttribute('href').replace('/terrace','/living')
 const invalidate=()=>{if(!pending&&visible)pending=requestAnimationFrame(draw)}
 const setMode=(key,i)=>{s[key]=i;last='';invalidate()}
 function pause(){
   playing=false
   play.setAttribute('aria-label','Смотреть сборку')
   play.querySelector('path').setAttribute('d','M7 4L20 12 7 20Z')
 }
 function seek(p){
   position=Math.min(1,Math.max(0,p))
   if(!s.reduced){
     const y=root.getBoundingClientRect().top+scrollY+(root.offsetHeight-pin.offsetHeight)*position
     scrollTo({top:y,behavior:'instant'})
   }
   invalidate()
 }
 function manual(p){pause();seek(p)}
 nav.innerHTML=names.map((n,i)=>'<button><b>0'+(i+1)+'</b>'+n+'</button>').join('')
 Array.from(nav.children).forEach((b,i)=>b.onclick=()=>{s.spread=null;s.focus=-1;s.turn=s.tilt=0;s.mode=0;s.lens=null;s.cut=null;last='';manual(jump[i])})
 bar.oninput=()=>manual(+bar.value/1000)
 play.onclick=()=>{
  if(playing)return pause()
  if(position>.997)seek(0)
  playing=true;time=performance.now()
  play.setAttribute('aria-label','Пауза')
  play.querySelector('path').setAttribute('d','M6 4H10V20H6ZM14 4H18V20H14Z')
  invalidate()
 }
 function sync(){
  if(playing||s.reduced||view===false)return
  const p=-root.getBoundingClientRect().top/(root.offsetHeight-pin.offsetHeight)
  position=Math.min(1,Math.max(0,p))
  invalidate()
 }
 function modeButton(selector,key,delta=0){
   tools.querySelectorAll(selector+' button').forEach((b,i)=>b.onclick=()=>{pause();setMode(key,i+delta)})
 }
 function focus(id){pause();setMode('focus',id===s.focus?-1:id)}
 function copy(){
   const {chapter:c,t,mode,focus:id}=s
   const step=(c===0?phases:panelSteps).filter(a=>t>=a[0]).at(-1)
   const key=[c,c===0||c===2?step[0]:c===1?id:c===3?[mode,s.layer,s.axis]:t>.57].join()
   if(key===last)return
   last=key
   q('.t-number').textContent='0'+(c+1)+' / 05   ·   '+names[c]
   Array.from(nav.children).forEach((b,i)=>b.setAttribute('aria-pressed',String(i===c)))
   let title,body,aside='',html=''
   if(c===0||c===2){
    ;[,title,body]=step
    html='<div class="t-stat">'+step[3]+'<span>'+step[4]+'</span></div>'
    aside=c===0?'Эскиз Э1 на сваях. В базовой смете предусмотрена плита.':'Условный показ обработки детали.'
   }
   if(c===1){
    title=id<0?'Дом по слоям':sections[id][0]
    body=id<0?'Поверните модель и выберите часть дома. Ползунок меняет расстояние между слоями.':facts[id]
    html=slider('Расстояние между слоями',0,100,Math.round((s.spread??ramp(t,0,.52))*100),' %')+buttonRow(['Все',...sections.map(o=>o[0])],id+1,'t-sub')
   }
   if(c===3){
    title=['За обшивкой','Дом в разрезе','Что внутри'][mode]
    body=lines[mode]
    html=buttonRow(['Лупа','Разрез','Слои'],mode,'t-mode')
    if(mode===0)html+=slider('Размер лупы',14,45,Math.round(s.radius*100),' %')
    if(mode===1)html+=buttonRow(['Поперёк','По высоте','Вдоль'],s.axis,'t-sub')+slider('Положение',0,100,Math.round((s.cut??(.1+.8*t))*100),' %')
    if(mode===2)html+=buttonRow(['Все сети',...layerNames],s.layer+1,'t-sub')
    aside='Трассы по схемам проекта. Высоты и движение показаны условно.'
   }
   if(c===4){
    title=t>.57?'На уровне глаз':'От линий к объёму'
    body=t>.57?'Камера опускается в гостиную. Откройте прогулку, чтобы пройти через панорамную дверь в сад.':'Из стен на чертеже вырастают перегородки. На плане появляются мебель и отделка.'
    html='<a class="pill" href="'+open+'">Войти в гостиную ↗</a>'
   }
   q('h2').textContent=title;q('.t-copy p').textContent=body;q('.t-copy small').textContent=aside
   tools.innerHTML=html
   if(c===1){
    controls(tools,v=>{pause();s.spread=v/100;invalidate();return v+' %'})
    modeButton('.t-sub','focus',-1)
   }
   if(c===3){
    modeButton('.t-mode','mode')
    modeButton('.t-sub',mode===1?'axis':'layer',mode===1?0:-1)
    if(mode!==2)controls(tools,v=>{pause();s[mode?'cut':'radius']=v/100;invalidate();return v+' %'})
   }
   host.style.cursor=c===3&&mode===0?'crosshair':c===4?'default':'grab'
 }
 function labels(pins){
   if(pins.length!==dots.children.length){
     dots.replaceChildren()
     for(const pin of pins){
       const b=document.createElement('button')
       b.textContent=pin.name
       if(s.chapter===1)b.onclick=()=>focus(pin.i)
       else {b.disabled=true;b.style.pointerEvents='none'}
       dots.append(b)
     }
   }
   if(s.chapter===1&&pins.length){
    const space=Math.min(32,(host.clientHeight-34)/(pins.length-1))
    for(let i=pins.length-2;i>=0;i--)pins[i].y=Math.max(pins[i].y,pins[i+1].y+space)
    pins[0].y=Math.min(host.clientHeight-18,pins[0].y)
    for(let i=1;i<pins.length;i++)pins[i].y=Math.min(pins[i].y,pins[i-1].y-space)
   }
   pins.forEach((p,i)=>{
    const b=dots.children[i],m=b.offsetWidth/2+2
    b.style.left=Math.max(m,Math.min(host.clientWidth-m,p.x))+'px'
    b.style.top=Math.max(16,Math.min(host.clientHeight-16,p.y))+'px'
    b.setAttribute('aria-pressed',String(s.chapter===1&&s.focus===i))
   })
 }
 function draw(now){
   pending=0
   if(!visible||view===false)return
   if(playing){
     seek(position+Math.max(0,Math.min(now-time,90))/46000)
     time=now
     if(position>=1)pause()
   }
   const c=stops.slice(1).findIndex(end=>position<end)
   const chapter=c<0?4:c
   if(chapter!==s.chapter){
     Object.assign(s,{chapter,turn:0,tilt:0,focus:-1,spread:null,lens:null,cut:null})
     dots.replaceChildren()
   }
   s.t=(position-stops[chapter])/(stops[chapter+1]-stops[chapter])
   copy()
   let percent=null
   if(chapter===1&&s.spread===null)percent=ramp(s.t,0,.52)
   if(chapter===3&&s.mode===1&&s.cut===null)percent=.1+.8*s.t
   if(percent!=null){
    const val=Math.round(percent*100)
    tools.querySelector('input').value=val;tools.querySelector('b').textContent=val+' %'
   }
   bar.value=Math.round(position*1000)
   bar.style.setProperty('--progress',position*100+'%')
   bar.setAttribute('aria-valuetext',names[chapter]+' · '+Math.round(s.t*100)+' %')
   q('.t-note').textContent=chapter===4?'':chapter===3&&s.mode===0?'Лупа · ведите по дому':'Тяните в сторону для поворота'
   if(!view){
    try{view=renderer(host);q('.t-wait').remove()}
    catch(e){
     console.warn(e)
     view=false
     pause()
     root.classList.add('t-unavailable')
     q('.t-wait').textContent='Для модели нужен WebGL 2. Расчёты и чертежи ниже доступны без 3D.'
     return
    }
   }
   const pins=view.draw(s,now)
   if(pins)labels(pins)
   clearTimeout(lastPulse)
   if(chapter===3&&!s.reduced&&!playing&&!document.hidden&&(s.mode!==2||s.layer<0||s.layer>=3&&s.layer<=7))lastPulse=setTimeout(invalidate,65)
 }
 function local(e){
   const b=host.getBoundingClientRect()
   return [(e.clientX-b.left)/b.width,(e.clientY-b.top)/b.height]
 }
 host.onpointerdown=e=>{
  if(e.target.closest('button')||s.chapter===4)return
  pause();host.setPointerCapture(e.pointerId)
  drag={x:e.clientX,y:e.clientY,turn:s.turn,tilt:s.tilt}
  if(s.chapter===3&&s.mode===0){s.lens=local(e);invalidate()}
 }
 host.onpointermove=e=>{
   if(s.chapter===3&&s.mode===0){s.lens=local(e);invalidate();return}
   if(!drag)return
   s.turn=drag.turn+(e.clientX-drag.x)*.009
   s.tilt=Math.max(-.24,Math.min(.55,drag.tilt+(e.clientY-drag.y)*.006))
   invalidate()
 }
 host.onpointerup=e=>{
   if(drag&&view&&s.chapter===1&&Math.hypot(e.clientX-drag.x,e.clientY-drag.y)<5)focus(view.pick(...local(e)))
 }
 host.onlostpointercapture=()=>drag=null
 addEventListener('scroll',sync,{passive:true})
 for(const event of ['touchstart','wheel'])addEventListener(event,e=>{if(playing&&!play.contains(e.target))pause()},{passive:true})
 addEventListener('keydown',e=>{if(playing&&!play.contains(e.target)&&['PageDown','PageUp','Home','End','ArrowDown','ArrowUp',' '].includes(e.key))pause()})
 const reset=()=>{
   s.reduced=reduce.matches
   q('.t-hint').textContent=s.reduced?'Выберите главу':'Прокручивайте вниз ↓'
   sync();invalidate()
 }
 reduce.addEventListener('change',reset)
 new ResizeObserver(reset).observe(host)
 new IntersectionObserver(([entry])=>{
   visible=entry.isIntersecting
   if(!visible){clearTimeout(lastPulse);pause()}
   else reset()
 }).observe(pin)
 document.addEventListener('visibilitychange',()=>{if(document.hidden)pause();else invalidate()})
 reset()
}
