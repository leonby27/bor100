import {showStudio} from './studio/show.js'
import {createIcons,ArrowUpRight,ArrowDownRight,ArrowDown,ArrowUp,ArrowLeft,ArrowRight,Plus,Menu,Sun,Snowflake,X,Expand,Box,Play,Pause,RotateCcw,Scan,Minus,MousePointer2,List,ChevronDown,Printer} from 'lucide'
import {plan} from '../drawing.js'
import {rooms,fmt} from '../geometry.js'
import {budget} from './budget.js'
const $=s=>document.querySelector(s),all=s=>[...document.querySelectorAll(s)]
const paint=()=>createIcons({icons:{ArrowUpRight,ArrowDownRight,ArrowDown,ArrowUp,ArrowLeft,ArrowRight,Plus,Menu,Sun,Snowflake,X,Expand,Box,Play,Pause,RotateCcw,Scan,Minus,MousePointer2,List,ChevronDown,Printer},attrs:{width:19,height:19,'stroke-width':1.7}})
const modal=$('#modal'),header=$('header'),bar=$('.bar')
function show(html){
 const inner=$('.sheet')
 inner.oninput=null;inner.innerHTML=html;modal.showModal();modal.scrollTop=0;return inner
}
budget(show)
$("#contact").style.setProperty("--photo", "url("+$(".pictures img:nth-child(2)").src+")")
for(const dialog of all('dialog')){
 dialog.querySelector('.close').onclick=()=>dialog.close()
 dialog.addEventListener('click',e=>{if(e.target===dialog)dialog.close()})
}
function menu(open){
 bar.classList.toggle('open',open)
 $('.burger').setAttribute('aria-expanded',open)
 $('.burger').innerHTML='<i data-lucide="'+(open?'x':'menu')+'"></i>';paint()
}
$('.burger').onclick=()=>menu(!bar.classList.contains('open'))
for(const item of all('[data-season]'))item.onclick=()=>{
 const snowy=item.dataset.season==='winter'
 header.classList.toggle('snow',snowy)
 $('.winter').setAttribute('aria-hidden',!snowy);$('.summer').setAttribute('aria-hidden',snowy)
 for(const b of all('[data-season]'))b.setAttribute('aria-pressed',b===item)
}
const info=[
 ['Фальцевая кровля','Два ската под углом 26°. Под металлической кровлей находится холодный чердак, а утепление проходит по потолку.'],
 ['Два вида на сад','Южное окно шириной 3,2 м и трёхметровый проём на запад дают гостиной свет с двух сторон.'],
 ['Терраса 12,7 м²','На настиле 4,9 × 2,6 м помещаются кресла и небольшой стол. В расчёте террасу можно добавить отдельно.']
]
const pop=$('#annotation')
function closePin(){pop.hidden=true;all('.pin').forEach(p=>p.setAttribute('aria-expanded',false))}
for(const pin of all('.pin'))pin.onclick=()=>{
 const open=pin.getAttribute('aria-expanded')==='true'
 closePin();if(open)return
 pin.setAttribute('aria-expanded',true)
 const [title,desc]=info[+pin.dataset.pin]
 pop.querySelector('a').href=pin.dataset.pin==='0'?'#roof':'#build'
 pop.querySelector('h3').textContent=title;pop.querySelector('p').textContent=desc;pop.hidden=false
 const r=pin.getBoundingClientRect(),y=r.top-header.getBoundingClientRect().top
 pop.style.left=Math.min(header.clientWidth-pop.offsetWidth-18,Math.max(18,r.left+r.width/2-pop.offsetWidth/2))+'px'
 pop.style.top=(y-pop.offsetHeight<104?y+r.height+18:y-pop.offsetHeight-18)+'px'
}
document.addEventListener('click',e=>{
 if(!e.target.closest('.pin'))closePin()
 if(!e.composedPath().includes($('.burger'))&&bar.classList.contains('open'))menu(false)
})
window.addEventListener('resize',closePin)
const gallery=$('.gallery'),pictures=all('.pictures img')
const names=['Вид с террасы','Фасад со стороны сада','Пример участка · 20 соток']
let pic=0,swipe
function slide(delta){
 pic=(pic+delta+pictures.length)%pictures.length
 pictures.forEach((v,i)=>{v.classList.toggle('current',i===pic);v.setAttribute('aria-hidden',i!==pic)})
 $('.gallery-footer small').textContent='0'+(pic+1)+' / 03'
 $('.gallery-footer span').textContent=names[pic]
}
slide(0)
all('[data-dir]').forEach(x=>x.onclick=()=>slide(+x.dataset.dir))
function zoom(){
 const large=gallery.classList.toggle('large')
 const el=$('.enlarge')
 el.setAttribute('aria-label',large?'Закрыть':'Открыть на весь экран')
 el.innerHTML='<i data-lucide="'+(large?'x':'expand')+'"></i>';paint()
 if(!large)gallery.scrollIntoView({block:'center',behavior:'instant'})
}
$('.enlarge').onclick=zoom
$('.pictures').ontouchstart=e=>swipe=e.touches[0].clientX
$('.pictures').ontouchend=e=>{const d=swipe-e.changedTouches[0].clientX;if(Math.abs(d)>45)slide(Math.sign(d))}
document.addEventListener('keydown',e=>{
 if(e.key==='Escape'){
  if(bar.classList.contains('open'))menu(false)
  closePin()
  if(gallery.classList.contains('large'))zoom()
 }
 if(gallery.classList.contains('large')&&['ArrowLeft','ArrowRight'].includes(e.key))slide(e.key==='ArrowRight'?1:-1)
})
const descriptions=[
 'Стол у кухни, диван у окна и прямая дверь на террасу. Вся семья может быть рядом, пока кто-то готовит ужин.',
 'Кровать шириной 160 см, две тумбы и шкаф вдоль стены. Окно выходит в сад.',
 'У окна поместился письменный стол. У противоположной стены осталось место для кровати и хранения.',
 'Отдельная комната для работы. У восточного окна стоит стол, рядом есть место для гостевого дивана.',
 'В одном помещении собраны метровая душевая, раковина и туалет. Стиральная машина вынесена за стену.',
 'Две двери между домом и улицей. У входа есть шкаф и скамья, чтобы разуться.',
 'Здесь размещены стиральная машина и водонагреватель. Дверь выходит в холл.',
 'Из холла можно пройти в любую комнату. Кухня-гостиная открывается в его дальнем конце.'
]
$('.drawing svg').innerHTML=plan({dims:false,names:false})
$('.room-list').innerHTML=rooms.map(({i,area,name})=>'<div><button aria-controls="desc'+i+'"><small>0'+(i+1)+'</small>'+name+'<b>'+fmt(area)+' м²</b></button><div id="desc'+i+'"><p>'+descriptions[i]+'</p></div></div>').join('')
const targets=all('.drawing .room')
function select(i){
 targets.forEach((item,j)=>{
  const chosen=j===i;item.classList.toggle('active',chosen)
  item.setAttribute('aria-pressed',chosen)
  const desc=$('#desc'+j)
  desc.hidden=!chosen
  desc.previousElementSibling.setAttribute('aria-expanded',chosen)
  item.querySelector('circle').setAttribute('fill',chosen?'#ffda8b':'#fcfbf6')
 })
}
targets.forEach((item,i)=>{
 const r=rooms[i]
 item.insertAdjacentHTML('beforeend','<g transform="translate('+r.x+' '+r.y+')" pointer-events="none"><circle r="33" fill="white"/><text y="9" text-anchor="middle" fill="#192b20">0'+(i+1)+'</text></g>')
 item.setAttribute('tabindex','0');item.setAttribute('aria-label',r.name);item.setAttribute('role','button')
 item.onclick=()=>select(i)
 item.onkeydown=e=>{if(['Enter',' '].includes(e.key)){e.preventDefault();select(i)}}
 $('#desc'+i).previousElementSibling.onclick=()=>select(i)
})
select(0)
paint()
const reveal=new IntersectionObserver(items=>items.forEach(e=>{if(e.isIntersecting){e.target.classList.add('seen');reveal.unobserve(e.target)}}),{rootMargin:'0px 0px -3% 0px'})
all('.reveal').forEach(n=>reveal.observe(n))
showStudio(paint)

function choose(group,content){
 const buttons=all(group+' button'),pages=all(content)
 buttons.forEach((v,i)=>v.onclick=()=>{
  buttons.forEach((b,j)=>b.setAttribute('aria-pressed',j===i))
  pages.forEach((el,j)=>el.hidden=j!==i)
 })
}
choose('.roles','#duty p')
choose('.milestones','.sample article')
const checks=[
 'Получить схему с номерами стеновых панелей.',
 'Сверить расположение окон и дверей с согласованным планом.',
 'Посмотреть крупные снимки узлов до отделки.',
 'Записать замечания, исполнителя и дату повторной проверки.',
 'Получить отчёт об устранении замечаний.'
]
const marked=new Set()
$('#checklist').onclick=()=>{
 const panel=show('<h3>Осмотр стен</h3><p>Образец для заказчика. Отметьте, что уже обсудили с прорабом. Отметки сохраняются до перезагрузки страницы.</p>'+checks.map((s,i)=>'<label class="tick"><input type="checkbox" '+(marked.has(i)?'checked':'')+'>'+s+'</label>').join('')+'<p role="status"></p><button class="cta gold">Скачать лист проверки</button>')
 const update=()=>panel.querySelector('[role=status]').textContent='Отмечено '+marked.size+' из '+checks.length
 panel.querySelectorAll('input').forEach((el,i)=>el.onchange=()=>{el.checked?marked.add(i):marked.delete(i);update()})
 update()
 panel.querySelector('button').onclick=()=>{
  const text=['Бор 100 · Осмотр стен · Пример для заказчика','Дата __________   Прораб ______________',...checks.map((s,i)=>(marked.has(i)?'[x] ':'[ ] ')+s),'Замечания и сроки ______________________________________'].join('\r\n\r\n')
  const a=document.createElement('a')
  a.href=URL.createObjectURL(new Blob(['\ufeff'+text],{type:'text/plain;charset=utf-8'}))
  a.download='Бор 100 — осмотр стен.txt';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),2000)
 }
}

$('.bureau-copy .jump').onclick=()=>$('.milestones button:nth-child(3)').click()
$('.sample article:last-child a').onclick=()=>$('.qa details').open=true
