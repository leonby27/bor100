import {open,calendar,phases,save} from './sections.js'
import {choices,estimate,extras} from './budget.js'
const q=s=>document.querySelector(s),all=s=>[...document.querySelectorAll(s)]
const format=x=>x.toLocaleString('ru-RU'),byn=x=>format(x)+' BYN'
q('.intro a').onclick=()=>q('#meeting details').open=true
q('#report').onclick=()=>open('Перед отделкой','<p>Пример записи прораба по восточной стене.</p><div class="entry">Проверили <b>Номера панелей и проёмы</b></div><div class="entry">Осталось <b>Добавить крупный план стыка В01 у окна</b></div><div class="entry">Ответственный <b>Прораб</b></div><p>До отделки согласуем с вами результаты повторного осмотра. Снимки останутся в папке проекта.</p>')
let pack=0,opts=[],sum=0,rows=[],site='',status=0
const classes=['Проект и доставка','Основание и коробка','Окна и фасад','Сети и отделка','Резерв','Опции']
const color=['#9eab96','var(--foundation,#22251e)','#be6d45','#75878e','#b6a997','#d4c3a9']
q('[data-base]').textContent=format(estimate(0).sum)
const showSchedule=calendar(choices.map(([name])=>name))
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
 showSchedule(pack)
 opts=all('[name=extra]:checked').map(el=>+el.value)
 try{sessionStorage.setItem('bor-config',JSON.stringify({pack,opts}))}catch{}
 const calc=estimate(pack,opts)
 sum=calc.sum;rows=calc.rows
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
refresh()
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
