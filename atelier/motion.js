const reduce=matchMedia('(prefers-reduced-motion: reduce)')
export function motion(el){
 const i=+el.dataset.scene,n=i===1?94:115,video=el.querySelector('video'),bar=el.querySelector('figcaption')
 const name=i===1?'Раскрой':'Доставка'
 bar.innerHTML='<button aria-label="Запустить"><i data-lucide="play"></i><i data-lucide="pause"></i></button><span></span><input aria-label="'+name+'" type="range" min="0" max="'+n+'" step="1" value="0">'
 const button=bar.querySelector('button'),range=bar.querySelector('input'),state=bar.querySelector('span')
 let k=-1,entered=false,manual=false,callback
 function draw(j){
  if(k===j)return
  k=j
  const t=k/n
  range.value=j;range.style.setProperty('--at',100*t+'%')
  const label=i===1?(t<.12?'Заготовка':t<.65?'Раскрой':t<.78?'Отделение':'Маркировка'):(t<.44?'Погрузка':t<.54?'Крепление':'В пути')
  if(state.textContent!==label)state.textContent=label
  range.setAttribute('aria-valuetext',label+' '+Math.round(t*100)+'%')
 }
 function tick(){
  if(video.paused)return
  if(video.duration)draw(Math.min(n,Math.floor(video.currentTime/video.duration*(n+1))))
  if(video.requestVideoFrameCallback)callback=video.requestVideoFrameCallback(tick)
 }
 function update(){
  button.dataset.play=String(!video.paused)
  button.setAttribute('aria-label',video.paused?k===n?'Повторить':'Запустить':'Пауза')
  if(callback!=null)video.cancelVideoFrameCallback(callback)
  if(!video.paused)tick()
 }
 video.onplay=video.onpause=update
 video.onended=()=>{draw(n);update()}
 if(!video.requestVideoFrameCallback)video.ontimeupdate=tick
 function load(){
  if(video.src)return
  video.preload='auto'
  video.src=document.documentElement.dataset.theme==='dark'&&video.dataset.darkSrc||video.dataset.src
 }
 function play(restart){
  load()
  if(restart){video.currentTime=0;draw(0)}
  video.play().catch(update)
 }
 function seekFrame(){
  load()
  const seek=()=>{video.currentTime=(k+.5)/(n+1)*video.duration}
  if(video.readyState)seek()
  else video.onloadedmetadata=seek
  update()
 }
 range.oninput=()=>{
  manual=true;video.pause();draw(+range.value);seekFrame()
 }
 button.onclick=()=>{
  manual=true
  if(video.paused)play(k===n)
  else video.pause()
 }
 new IntersectionObserver(([entry],observer)=>{
  if(entry.isIntersecting){video.poster=video.dataset.poster;observer.disconnect()}
 },{rootMargin:'400px'}).observe(video)
 // Drop the old opaque background without downloading a second clip offscreen.
 let visible=false
 if(video.dataset.darkSrc)addEventListener('bor-theme',()=>{
  if(!video.src)return
  const playing=!video.paused
  video.onloadedmetadata=null
  video.removeAttribute('src')
  video.load()
  if(visible&&(playing||manual)){
   seekFrame()
   if(playing)play(false)
  }
 })
 new IntersectionObserver(([entry])=>{
  visible=entry.isIntersecting
  if(visible&&manual&&!video.src)seekFrame()
  if(entry.intersectionRatio<.38){
   video.pause()
   if(!entry.isIntersecting)entered=false
   return
  }
  if(entered||manual||document.hidden)return
  entered=true
  if(!reduce.matches&&!navigator.connection?.saveData)play(true)
 },{threshold:[0,.38]}).observe(video)
 draw(+video.dataset.frame)
 reduce.addEventListener('change',()=>{if(reduce.matches)video.pause()})
 document.addEventListener('visibilitychange',()=>{if(document.hidden)video.pause()})
}
