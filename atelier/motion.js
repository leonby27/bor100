const last=[86,94,115],duration=[8000,5950,7200]
const reduce=matchMedia('(prefers-reduced-motion: reduce)')
const pad=h=>String(h).padStart(2,'0')
const frameBase=new URL('assets/frames/',document.currentScript?.src||location.href).href
let frames
export function motion(el){
 const i=+el.dataset.scene,n=last[i],img=el.querySelector('img'),bar=el.querySelector('figcaption')
 const name=['Время дня','Раскрой','Доставка'][i]
 bar.innerHTML='<button aria-label="Запустить"><i data-lucide="play"></i><i data-lucide="pause"></i></button><span></span><input aria-label="'+name+'" type="range" min="0" max="'+n+'" step="1" value="0">'
 const button=bar.querySelector('button'),range=bar.querySelector('input'),state=bar.querySelector('span')
 const cache=new Map()
 let k=-1,run=false,raf=0,entered=false,visible=false,manual=false,at=0
 function fetchFrame(j){
  if(cache.has(j))return cache.get(j)
  const key=i+'-'+j+'.webp',a=new Image()
  a.src=frames?'data:image/webp;base64,'+frames[key]:frameBase+key
  cache.set(j,a)
  if(cache.size>10)cache.delete(cache.keys().next().value)
  return a
 }
 function draw(j){
  if(k===j)return
  const blob=document.getElementById('sequences')
  if(blob&&!frames){frames=JSON.parse(blob.textContent);blob.remove()}
  k=j
  const next=fetchFrame(j),show=()=>{if(k===j&&next.naturalWidth)img.src=next.src}
  if(next.complete)show()
  else next.onload=show
  const t=k/n
  range.value=j;range.style.setProperty('--at',100*t+'%')
  if(i===0){
   const mins=420+Math.round(t*144)*5
   el.querySelector('strong').textContent=pad(Math.floor(mins/60))+':'+pad(mins%60)
   el.querySelector('.readout span').textContent=t<.31?'Восток':t<.67?'Юг':'Запад'
  }
  state.textContent=i===0?(t<.31?'Утро':t<.67?'День':'Вечер'):i===1?(t<.12?'Заготовка':t<.65?'Раскрой':t<.78?'Отделение':'Маркировка'):(t<.44?'Погрузка':t<.54?'Крепление':'В пути')
  range.setAttribute('aria-valuetext',state.textContent+' '+(i===0?el.querySelector('strong').textContent:Math.round(t*100)+'%'))
  if(j<n)fetchFrame(j+1)
 }
 function tick(now){
  if(!run)return
  const j=Math.min(n,Math.max(0,Math.round((now-at)*n/duration[i])))
  draw(j)
  if(j===n)play(false)
  else raf=requestAnimationFrame(tick)
 }
 function play(on){
  run=on;cancelAnimationFrame(raf)
  button.dataset.play=String(on)
  button.setAttribute('aria-label',on?'Пауза':k===n?'Повторить':'Запустить')
  if(!run)return
  at=performance.now()-(k<n?Math.max(k,0):0)/n*duration[i]
  raf=requestAnimationFrame(tick)
 }
 range.oninput=()=>{manual=true;play(false);draw(+range.value)}
 button.onclick=()=>{manual=true;play(!run)}
 new IntersectionObserver(([entry])=>{
  visible=entry.intersectionRatio>=.38
  if(!visible){if(run)play(false);if(!entry.isIntersecting&&!manual)entered=false;return}
  if(entered||manual)return
  entered=true
  if(reduce.matches)draw([36,94,79][i])
  else{draw(0);play(true)}
 },{threshold:[0,.38]}).observe(img)
 reduce.addEventListener('change',()=>{if(reduce.matches)play(false)})
 document.addEventListener('visibilitychange',()=>{if(document.hidden)play(false)})
}
