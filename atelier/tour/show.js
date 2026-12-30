import {renderer} from './render.js'

const phases=[
 [0,'Всё начинается с линий','На плане видны комнаты, проёмы и выходы на террасу. Три модуля по 36 м² образуют один дом.','108 м²','по внешнему контуру'],
 [.1,'Сваи уходят в грунт','На опоры опускаются оголовки. Сверху ложится обвязка, которая соединит их в одно основание.','24 сваи','в примере сборки'],
 [.28,'Пол над землёй','Панели перекрытия ложатся на балки. Так появляется основание для наружных стен и перегородок.','18 × 6 м','размеры дома'],
 [.435,'Стены встают на место','Начинаем с угла. В стенах остаются проёмы для входной двери, окон и двух выходов на террасу.','2,7 м','высота стен'],
 [.675,'Дом под крышей','Фермы перекрывают пролёт. На двух скатах появляются листы фальцевой кровли.','26°','уклон скатов'],
 [.915,'Дом в саду','Фасад закрыт деревянной обшивкой. Из гостиной и мастер-спальни можно выйти на крытую террасу.','11,2 × 3 м','размеры террасы']
]

window.borTour=()=>{
 const root=document.querySelector('#build'),q=s=>root.querySelector(s)
 const pin=q('.t-pin'),host=q('.t-stage'),bar=q('input'),play=q('.t-play')
 const reduce=matchMedia('(prefers-reduced-motion: reduce)')
 let draw,position=0,phase=-1,pending=0,playing=false,time=0,visible=false,drag,turn=0,tilt=0
 function invalidate(){
  if(!pending&&visible&&!document.hidden)pending=requestAnimationFrame(frame)
 }
 function pause(){
  if(!playing)return
  playing=false
  play.setAttribute('aria-label','Воспроизвести')
  play.querySelector('path').setAttribute('d','M7 4L20 12 7 20Z')
 }
 function seek(p){
  position=p
  if(!reduce.matches){
   const y=root.getBoundingClientRect().top+scrollY+(root.offsetHeight-pin.offsetHeight)*position
   scrollTo({top:y,behavior:'instant'})
  }
  invalidate()
 }
 bar.oninput=()=>{pause();seek(+bar.value/1000)}
 play.onclick=()=>{
  if(playing)return pause()
  if(position>.997)seek(0)
  playing=true;time=performance.now()
  play.setAttribute('aria-label','Пауза')
  play.querySelector('path').setAttribute('d','M6 4H10V20H6ZM14 4H18V20H14Z')
  invalidate()
 }
 function sync(){
  if(!visible||playing||reduce.matches||draw===false)return
  const p=-root.getBoundingClientRect().top/(root.offsetHeight-pin.offsetHeight)
  const value=Math.min(1,Math.max(0,p))
  if(position===value)return
  position=value
  invalidate()
 }
 function frame(now){
  pending=0
  if(!visible||draw===false||document.hidden)return
  if(!draw){
   try{draw=renderer(host);q('.t-wait').remove()}
   catch(e){
    console.warn(e)
    draw=false
    pause()
    root.classList.add('t-unavailable')
    q('.t-wait').textContent='Для модели нужен WebGL 2. План дома доступен в проекте.'
    return
   }
  }
  if(playing){
   seek(Math.min(1,position+Math.max(0,Math.min(now-time,90))/14500))
   time=now
   if(position>=1)pause()
  }
  let i=0
  while(i+1<phases.length&&position>=phases[i+1][0])i++
  if(i!==phase){
   phase=i
   const [,title,body,value,unit]=phases[i]
   q('.t-number').textContent='0'+(i+1)+' / 06   ·   Сборка'
   q('h2').textContent=title
   q('.t-copy p').textContent=body
   q('.t-stat').innerHTML=value+'<span>'+unit+'</span>'
   q('.t-copy small').hidden=i!==1
  }
  bar.value=Math.round(position*1000)
  bar.style.setProperty('--progress',position*100+'%')
  bar.setAttribute('aria-valuetext',phases[i][1]+' · '+Math.round(position*100)+' %')
  draw(position,turn,tilt)
 }
 host.onpointerdown=e=>{
  pause();host.setPointerCapture(e.pointerId)
  drag={x:e.clientX,y:e.clientY,turn,tilt}
 }
 host.onpointermove=e=>{
  if(!drag)return
  turn=drag.turn+(e.clientX-drag.x)*.009
  tilt=Math.max(-.24,Math.min(.55,drag.tilt+(e.clientY-drag.y)*.006))
  invalidate()
 }
 host.onlostpointercapture=()=>drag=null
 addEventListener('bor-theme',invalidate)
 addEventListener('scroll',sync,{passive:true})
 for(const event of ['touchstart','wheel'])addEventListener(event,e=>{if(playing&&!play.contains(e.target))pause()},{passive:true})
 addEventListener('keydown',e=>{if(playing&&!play.contains(e.target)&&['PageDown','PageUp','Home','End','ArrowDown','ArrowUp',' '].includes(e.key))pause()})
 function reset(){
  q('.t-hint').textContent=reduce.matches?'Двигайте ползунок':'Прокручивайте вниз ↓'
  sync();invalidate()
 }
 reduce.addEventListener('change',()=>{pause();reset()})
 new ResizeObserver(reset).observe(host)
 new IntersectionObserver(([entry])=>{
  visible=entry.isIntersecting
  if(!visible)pause()
  else reset()
 }).observe(pin)
 document.addEventListener('visibilitychange',()=>{if(document.hidden)pause();else reset()})
}
