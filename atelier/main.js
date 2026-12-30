import {initHeader} from '../site/header.js'
import {createIcons,ArrowUpRight,ArrowDownRight,ArrowUp,Sun,Moon,PencilRuler,X,Play,Pause,Download} from 'lucide'
import {choices,estimate,extras} from './budget.js'
import {elevation,wallMap} from './drawings.js'
import {motion} from './motion.js'
const q=s=>document.querySelector(s),all=s=>[...document.querySelectorAll(s)]
const format=x=>x.toLocaleString('ru-RU'),byn=x=>format(x)+' BYN'

const icons=()=>createIcons({icons:{ArrowUpRight,ArrowDownRight,ArrowUp,Sun,Moon,PencilRuler,X,Play,Pause,Download},attrs:{width:20,height:20,'stroke-width':1.65}})
initHeader()
q('.wire svg').innerHTML=elevation()
const looks=all('.modes button')
let chosen=false
function look(i,manual=true){
 if(manual)chosen=true
 q('.hero').dataset.look=i
 looks.forEach((v,j)=>v.setAttribute('aria-pressed',j===i))
 all('.hero>img,.wire').forEach((el,j)=>el.setAttribute('aria-hidden',j!==i))
}
looks.forEach((b,i)=>b.onclick=()=>look(i))
function defaultView(){
 if(!chosen)look(document.documentElement.dataset.theme==='dark'?2:0,false)
}
defaultView()
addEventListener('bor-theme',defaultView)
let start
q('.hero').ontouchstart=e=>{start=e.touches[0].clientX}
q('.hero').ontouchend=e=>{const d=start-e.changedTouches[0].clientX;if(Math.abs(d)>70)look((+q('.hero').dataset.look+Math.sign(d)+3)%3)}
all('.scene').forEach(motion)
const modal=q('dialog')
function open(title,html){
 q('dialog .body').innerHTML='<div class="tag">Бор 100 &nbsp; / &nbsp; Образец</div><h3 id="modalTitle">'+title+'</h3>'+html
 modal.showModal();modal.scrollTop=0
}
q('.close').onclick=()=>modal.close()
modal.onclick=e=>{if(e.target===modal)modal.close()}
const mark=q('.identity svg')
for(let j=0;j<12;j++){
 const x=18+j*10.6,y=58-j*3.3
 mark.insertAdjacentHTML('beforeend','<path style="--j:'+j+';--shift:'+(-j*10.6)+'px;--raise:'+(j*3.3)+'px" d="M'+x+' '+(y+132)+'v-90l77-38 77 38v90z"/>')
}
q('#team').onclick=()=>{
 open('Кто ведёт проект','<p>Руководитель проекта связывает три команды. На примере одной панели видно, какая информация переходит из рук в руки.</p><div class="chain">'+[
 ['Архитектор','На схеме восточной стены задаёт место детали В01 и размер проёма по соседству.'],
 ['Мастер цеха','Сверяет размер с картой раскроя, наносит номер и отмечает деталь в ведомости отгрузки.'],
 ['Прораб','Находит В01 в пачке, проверяет положение на стене и фиксирует узел до отделки.']
 ].map(([n,t],i)=>'<div style="--j:'+i+'"><strong>0'+(i+1)+' &nbsp; '+n+'</strong><p>'+t+'</p></div>').join('')+'</div><button class="pill" id="see">Перейти к раскрою</button>')
 q('#see').onclick=()=>{modal.close();q('#work').scrollIntoView()}
}
q('.intro a').onclick=()=>q('#meeting details').open=true
q('#passport').onclick=()=>open('Восточная стена',wallMap()+'<p>В01 стоит у северо-восточного угла, слева от первого окна на схеме. Маркировку проверяют при отгрузке и ещё раз перед установкой.</p><div class="entry">Размер по эскизу <b>967 × 2 800 мм</b></div><div class="entry">Толщина <b>174 мм</b></div><div class="entry">Всего на этой стене <b>12 деталей</b></div><small>Проектная схема. Для производства требуется рабочая карта раскроя.</small>')
q('#report').onclick=()=>open('Перед отделкой','<p>Пример записи прораба по восточной стене.</p><div class="entry">Проверили <b>Номера панелей и проёмы</b></div><div class="entry">Осталось <b>Добавить крупный план стыка В01 у окна</b></div><div class="entry">Ответственный <b>Прораб</b></div><p>До отделки согласуем с вами результаты повторного осмотра. Снимки останутся в папке проекта.</p>')
let pack=0,opts=[],sum=0,rows=[],site='',status=0
const milestones=['До закрытия контура','До готовности инженерных сетей','До передачи дома с отделкой']
const phases=[['Проект',0,2],['Основание',2,5],['Цех',2,4],['Стены и крыша',5,9],['Окна и фасад',9,12],['Инженерия',12,16],['Отделка',16,20]]
const classes=['Проект и доставка','Основание и коробка','Окна и фасад','Сети и отделка','Резерв','Опции']
const color=['#9eab96','var(--foundation,#22251e)','#be6d45','#75878e','#b6a997','#d4c3a9']
const schedule=q('.gantt')
schedule.innerHTML='<div class="weeks"><span>Недели</span><div>'+[1,4,8,12,16,20].map(v=>'<span style="left:'+((v-1)/19*100)+'%">'+v+'</span>').join('')+'</div></div>'+phases.map(([name,a,b],i)=>'<div class="phase"><span>'+name+'</span><div><i style="left:'+a*5+'%;width:'+(b-a)*5+'%;--delay:'+i*90+'ms"></i></div></div>').join('')
q('[data-base]').textContent=format(estimate(0).sum)
q('.switches').innerHTML=choices.map(([name])=>'<button>'+name+'</button>').join('')
function option(i,title,desc,cost,extra=false){
 return '<label><input type="'+(extra?'checkbox':'radio')+'" name="'+(extra?'extra':'pack')+'" value="'+i+'"><span>'+title+'</span><b>'+(extra?'+ ':'')+byn(cost)+'</b>'+(desc?'<small>'+desc+'</small>':'')+'</label>'
}
q('#packages').innerHTML=choices.map(([name,desc],i)=>option(i,name,desc,estimate(i).sum)).join('')
q('#extras').innerHTML=extras.map(([name,desc,n],i)=>option(i,name,desc,n,true)).join('')
// Keep just the selected package and extras when returning from the project.
try{
 const saved=JSON.parse(sessionStorage.getItem('bor-config'))
 if(Number.isInteger(saved?.pack)&&choices[saved.pack]){
  pack=saved.pack
  all('[name=extra]').forEach((el,i)=>el.checked=saved.opts.includes(i))
 }
}catch{}
const weeks=()=>phases[pack+4][2]
function refresh(){
 all('[name=pack]').forEach((el,i)=>el.checked=i===pack)
 all('.switches button').forEach((el,i)=>el.setAttribute('aria-pressed',i===pack))
 opts=all('[name=extra]:checked').map(el=>+el.value)
 try{sessionStorage.setItem('bor-config',JSON.stringify({pack,opts}))}catch{}
 const calc=estimate(pack,opts)
 sum=calc.sum;rows=calc.rows
 q('[data-weeks]').textContent=weeks()
 q('#milestone').textContent=milestones[pack]
 all('.phase').forEach((el,i)=>el.classList.toggle('off',i>4+pack))
 q('#selection').textContent=choices[pack][0]+' · '+weeks()+' нед. по примеру'
 q('#amount').textContent=byn(sum)
 const groups=[0,0,0,0,0,0]
 rows.forEach(([,v],i)=>{
  const idx=[0,1,1,1,1,2,2,0,3,3,3][i]
  const reserve=rows.length-1-opts.length
  groups[i===reserve?4:i>reserve?5:idx]+=v
 })
 q('.ribbon').innerHTML=groups.map((n,i)=>'<i style="width:'+100*n/sum+'%;background:'+color[i]+'"></i>').join('')
 q('.legend').innerHTML=groups.map((n,i)=>!n?'':'<div><i style="background:'+color[i]+'"></i>'+classes[i]+'<span>'+format(n)+'</span></div>').join('')
}
all('.switches button').forEach((el,i)=>el.onclick=()=>{pack=i;refresh()})
q('.pricing').onchange=e=>{if(e.target.name==='pack')pack=+e.target.value;refresh()}
function save(text){
 const a=document.createElement('a')
 a.href=URL.createObjectURL(new Blob(['\ufeff'+text],{type:'text/plain;charset=utf-8'}))
 a.download='Бор 100 — проект и расчёт.txt';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),3000)
}
function documentText(){
 return ['Бор 100 · Пример расчёта в BYN',choices[pack][0],choices[pack][1],...rows.map(([t,v])=>t+' — '+format(v)),'Сумма — '+byn(sum),'Основные этапы · пример графика',...phases.slice(0,5+pack).map(([name,a,b])=>name+' · недели '+(a+1)+'–'+b),'Опции могут изменить сроки. Земля, мебель и озеленение не включены.'].join('\n')
}
q('#estimate').onclick=()=>{
 open('Смета в BYN',rows.map(([t,n])=>'<div class="entry">'+t+'<b>'+format(n)+'</b></div>').join('')+'<div class="entry">Всего<b>'+byn(sum)+'</b></div><small>Ориентировочная стоимость. Резерв 12% рассчитан для основной комплектации с округлением итога до сотен рублей.</small><button class="pill" id="save">Скачать смету и график</button>')
 q('#save').onclick=()=>save(documentText())
}
all('.brief').forEach(b=>b.onclick=()=>{
 open('Разговор с архитектором','<p>'+choices[pack][0]+' · '+byn(sum)+'</p><label>Ваш участок<select><option>Уже есть</option><option>Пока выбираю</option></select></label><label>Что важно учесть?<textarea maxlength="1200" rows="3" placeholder="Район, вид из окна, сроки переезда…"></textarea></label><div id="prompt"></div><small>Демо. Ничего не отправляем. Сохраните вопросы, расчёт и график одним файлом.</small><button class="pill" id="save">Скачать запрос</button>')
 const type=q('select'),note=q('textarea')
 type.selectedIndex=status;note.value=site
 function update(){
  status=type.selectedIndex
  q('#prompt').textContent=status?'Какие размеры участка и условия подъезда подойдут для этого дома?':'Куда лучше повернуть террасу и где оставить подъезд для доставки?'
 }
 type.onchange=update;update()
 note.oninput=()=>site=note.value
 q('#save').onclick=()=>save(['Здравствуйте! Меня интересует проект «Бор 100».','Участок · '+type.value,site,q('#prompt').textContent,'Прошу уточнить актуальные сроки, комплектацию и условия гарантии.',documentText()].join('\n'))
})
refresh();icons()
const observer=new IntersectionObserver(items=>items.forEach(e=>{
 if(e.isIntersecting){e.target.classList.add('seen');observer.unobserve(e.target)}
}),{threshold:.13})
all('.intro,.timeline,.pricing,.detail').forEach(el=>observer.observe(el))

// Keep Three.js off the initial landing request. The offline edition already
// carries the viewer inline, and the static edition can also run via file://.
const tour=q('#build'),src=document.currentScript.src
const loadTour=()=>{
 if(window.borTour)return window.borTour()
 const script=document.createElement('script')
 script.src=new URL('house.js?v=108-site20',src)
 script.onload=()=>window.borTour()
 script.onerror=()=>{
  tour.classList.add('t-unavailable')
  q('.t-wait').textContent='Не удалось загрузить модель. Обновите страницу.'
 }
 document.head.append(script)
}
const near=new IntersectionObserver(items=>{
 if(!items.some(e=>e.isIntersecting))return
 near.disconnect()
 loadTour()
},{rootMargin:'220px'})
near.observe(tour)

// When opened from Finder go directly to the self-contained file. This also
// avoids fetching the project fonts twice during the file:// redirect.
if(location.protocol==='file:'){
 for(const link of all('a[href*="project.html#"]')){
  link.href=new URL('../../Bor-100.html'+link.hash,link.href).href
 }
}
