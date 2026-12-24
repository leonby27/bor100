import {pages,refs} from './manualData.js'
import {goods,stock,classes} from './supplies.js'
import {chapters} from './assemblySteps.js'
import {diagram,marks} from './details.js'
import {openJoint} from './connections.js'
import {fmt} from './geometry.js'

const num=n=>String(n+1).padStart(2,'0')
const esc=s=>String(s??'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
const icon=n=>'<i data-lucide="'+n+'"></i>'
const ui=(key,label,ic='',cl='')=>'<button data-book="'+key+'" class="'+cl+'">'+(ic?icon(ic):'')+label+'</button>'

const modeInfo=['Для предварительной подготовки. Количество инструментов можно изменить под бригаду.','Укажите одобренную систему, артикул и норму из технического листа. Проверьте температуру, основание и совместимость.','Перенесите марку, размеры, количество и ссылку на лист из утверждённой спецификации. Для нескольких типоразмеров добавьте отдельные строки.']
const foamInfo='<div class="advice"><b>До открытия баллона</b><p>Проверьте совместимость с пенополистиролом и ОСП, температуру воздуха и самого баллона, срок годности и время сборки. Увлажняйте только по инструкции конкретного состава. Сделайте пробу на обрезке. Работайте с вентиляцией, в защитных очках и подходящих по паспорту перчатках, вдали от огня. При необходимости используйте указанную защиту дыхания. Пена не заменяет крепёж.</p></div>'

export function manual(main,{paint,dialog,modal,read,save,download}){
 const find=s=>main.querySelector(s),state=read('manual-v1',{marks:{},lines:{},notes:{},extra:[]})
 let step=Math.max(0,Math.min(pages.length-1,+(location.hash.match(/^#manual\/(\d+)/)?.[1]||read('manual-step',8))-1))
 const initialZone=i=>[2,3,4,7,17,19].includes(i)?1:[5,9,14].includes(i)?2:0
 let screen=location.hash==='#manual/shop'?'stock':'guide',tab=0,zone=initialZone(step),filter='all',search='',only=false,navOpen=false
 let ctrl=new AbortController(),on=(el,e,f)=>el.addEventListener(e,f,{signal:ctrl.signal})
 main.className='manual'
 const persist=()=>save('manual-v1',state)
 const all=()=>goods.flatMap(g=>[g,...state.extra.filter(q=>q.parent===g.id).map(q=>({...g,id:q.id,parent:q.parent,qty:null}))])
 function line(g){return state.lines[g.id]??={qty:g.qty||'',pack:1,cost:'',spec:'',verified:false,bought:false}}
 function result(g){
  let l=line(g),n=l.qty>0&&l.pack>0?Math.ceil(+(l.qty/l.pack).toFixed(9)):0
  let ready=(g.type===0||l.verified&&l.spec.trim().length>0)&&n>0
  return {n,ready,bought:ready&&l.bought,total:ready&&l.cost!==''?n*Number(l.cost):null}
 }
 const done=i=>[0,1,2,3,4].filter(k=>state.marks[i+'-'+k]).length
 const link=k=>'<a target="_blank" rel="noopener" href="'+refs[k][1]+'">'+refs[k][0]+'</a>'
 function summary(){
  let rows=all().map(result),n=rows.filter(q=>q.ready).length,h=rows.filter(q=>q.bought).length,quoted=rows.filter(q=>q.total!==null)
  return '<b>'+n+' из '+rows.length+' подготовлено</b><span>В наличии '+h+'</span><span>С ценой '+quoted.length+' · '+fmt(quoted.reduce((v,q)=>v+q.total,0),2)+' BYN</span>'
 }
 function nav(){
  return '<div class="toc '+(navOpen?'open':'')+'"><div class="nav-cap"><b>Инструкция</b>'+ui('toc',icon('x'),'','only-phone')+'</div>'+ui('shop','Список покупок','shopping-cart',screen==='stock'?'toc-shop selected':'toc-shop')+ui('start','Перед началом','info','toc-shop')+
   chapters.map((t,j)=>'<h4>'+t+'</h4>'+pages.filter(p=>p.chapter===j).map(p=>'<button class="toc-item '+(screen==='guide'&&p.i===step?'selected':'')+'" data-book="step'+p.i+'"><small>'+num(p.i)+'</small><span>'+p.title+'</span><i class="toc-check" data-checked="'+(done(p.i)===5)+'">✓</i></button>').join('')).join('')+'</div>'
 }
 function picture(i){
  let [x,y,t,c,s]=marks[i][zone]
  return '<div class="cross">'+diagram(i,zone)+'</div><div class="cross-info" style="--marker:'+c+'"><div class="zone-btns">'+marks[i].map((v,n)=>'<button data-book="zone'+n+'" aria-label="'+v[2]+'" aria-pressed="'+(n===zone)+'" style="--marker:'+v[3]+'">'+(n+1)+'</button>').join('')+'</div><b>'+t+'</b><p>'+s+'</p><small>Выберите метку на схеме</small></div>'
 }
 function row(g){
  let l=line(g),{n,ready,bought,total}=result(g)
  const field=(k,name)=>'<label>'+name+'<input type="number" step="any" min="0" max="10000000" data-value="'+k+'" value="'+esc(l[k])+'" placeholder="—"></label>'
  return '<details class="good" data-row="'+g.id+'"><summary><div><span class="type type'+g.type+'">'+classes[g.type]+'</span><b>'+g.name+'</b><small class="row-desc">'+esc(l.spec)+'</small></div><span class="amount">'+status(g)+'</span>'+icon('chevron-down')+'</summary><div class="good-body"><p>'+g.note+'</p><p class="item-hint">'+modeInfo[g.type]+'</p><label>Марка, размер и документ<input type="text" maxlength="240" autocomplete="off" placeholder="'+(g.type===2?'Артикул, размер, номер узла или листа':'Название, марка, типоразмер')+'" data-value="spec" value="'+esc(l.spec)+'"></label><div class="good-fields">'+field('qty','Нужно, '+g.unit)+field('pack',g.unit+' в упаковке')+field('cost','BYN за упак.')+'</div>'+
  (g.type===0?'':'<label class="verify"><input type="checkbox" data-value="verified" '+(l.verified?'checked':'')+'>Сверил марку и количество '+(g.type===1?'с паспортом системы':'с рабочей спецификацией')+'</label>')+
  '<div class="stock-state">'+detailResult(g)+'</div><div class="good-tools">'+(!g.parent?ui('add'+g.id,'Ещё типоразмер','plus'):ui('del'+g.id,'Убрать строку','x'))+calcButton(g)+'</div></div></details>'
 }
 function status(g){
  let {n,ready,bought}=result(g)
  return '<span class="'+(ready?'green':'')+'">'+(bought?'Есть ✓':ready?n+' упак.':g.type&&(!line(g).spec.trim()||!line(g).verified)?'Уточнить':'Ввести объём')+'</span>'
 }
 function detailResult(g){
  let {n,ready,bought,total}=result(g)
  return '<span>'+(n?n+' упак.'+(total!==null?' · '+fmt(total,2)+' BYN':''):'Укажите объём и фасовку')+(n&& !ready?' · Требуется сверка':'')+'</span><label><input type="checkbox" data-value="bought" '+(ready?'':'disabled')+(bought?' checked':'')+'>В наличии</label>'
 }
 function calcButton(g){return ui('calc'+g.id,'Рассчитать','calculator')}
 function shown(g){
  const res=result(g)
  return (filter==='all'||filter===String(g.type)||filter==='ready'&&res.ready&&!res.bought||filter==='pending'&&!res.ready||filter==='have'&&res.bought)&&[g.name,g.note,line(g).spec].join(' ').toLowerCase().replaceAll('ё','е').includes(search.trim().toLowerCase().replaceAll('ё','е'))
 }
 function shelf(){
  let rows=all().filter(shown)
  return rows.length?rows.map(row).join(''):'<p class="empty">По этому фильтру позиций нет. '+ui('resetFilter','Показать всё')+'</p>'
 }
 function shop(){
  let filters=[['all','Все'],['ready','К покупке'],['pending','Уточнить'],['have','В наличии'],...classes.map((s,i)=>[String(i),s])]
  return '<div class="book-head"><div><div class="chapter-label">Бор 100 · Винтовые сваи</div><h1>Список покупок</h1></div><div class="book-acts">'+ui('csvbook','Скачать CSV','download','dark')+ui('printbook','Печать','printer')+'</div></div><p class="pre">Раскройте строку и укажите объём, фасовку и цену. Для поштучной покупки оставьте в упаковке 1. В сумму входят только подготовленные позиции с ценой. Это ведомость материалов и инструмента, без стоимости работ.</p><div class="book-total">'+summary()+'</div><div class="search-bar"><input type="search" aria-label="Поиск по списку" placeholder="Например, пена или лента" value="'+esc(search)+'"><select aria-label="Фильтр ведомости">'+filters.map(([k,t])=>'<option value="'+k+'" '+(k===filter?'selected':'')+'>'+t+'</option>').join('')+'</select></div><div class="shop-rows">'+shelf()+'</div><p class="footnote">Список сохраняется в этом браузере. Перечень покрывает показанные узлы. Дополните его по рабочей документации производителя. Печать и CSV учитывают текущий фильтр.</p>'
 }
 function checkRow(p,k,s){
  let id=p.i+'-'+k
  return '<label class="tick"><input type="checkbox" data-tick="'+id+'" '+(state.marks[id]?'checked':'')+'><span>'+s+'</span></label>'
 }
 function run(p){
  let pu=p.items.includes('foam')||p.items.includes('winfoam')
  return '<section class="actions-page">'+p.actions.map((s,i)=>checkRow(p,i,s)).join('')+'</section><div class="fix"><div>'+icon('wrench')+'<b>Крепёж и соединения</b></div><p>'+p.fix+'</p><small>Числа из примеров действуют только для названного узла. Подтвердите их для вашего комплекта до заказа.</small></div><div class="stop"><b>Частая ошибка</b><p>'+p.stop+'</p></div>'+(pu?foamInfo:'')+'<h3>Перед тем как закрыть узел</h3>'+p.checks.map((s,i)=>checkRow(p,3+i,s)).join('')+'<label class="journal">Заметка к шагу<textarea data-note="'+p.i+'" placeholder="Марка, замер, что переспросить у бригады…">'+esc(state.notes[p.i])+'</textarea></label>'+sourceBlock(p)
 }
 function sourceBlock(p){
  let ids=[...new Set([...p.links,...(p.items.includes('foam')||p.items.includes('winfoam')?['pu','safety']:[])])]
  return '<div class="ref-links"><b>Сверить с руководством</b>'+ids.map(link).join('')+'</div>'
 }
 function article(p){
  let items=all().filter(g=>p.items.includes(g.parent||g.id))
  return '<div class="book-head"><div><div class="chapter-label">'+chapters[p.chapter]+' · Шаг '+num(step)+' из 21</div><h1>'+p.title+'</h1></div><div class="book-acts">'+ui('jointbook','Узел в 3D','box')+ui('shop','Покупки','shopping-cart','dark')+'</div></div>'+
  '<p class="pre">'+p.intro+'</p><div class="figure-bar"><div>Схема узла · Без масштаба</div><a href="#assembly/'+(step+1)+'">'+icon('play')+'Анимация шага</a></div>'+
  '<div class="book-figure">'+picture(step)+'</div>'+
  '<div class="book-tabs">'+['Порядок работ','Материалы · '+items.length].map((t,i)=>ui('tab'+i,t,'',tab===i?'on':'')).join('')+'<span class="completed">'+done(p.i)+' / 5</span></div>'+
  (tab===0?run(p):'<p class="short">Откройте позицию для подбора и расчёта. Изменения попадут в общий список покупок. До сверки не заказывайте несущий крепёж.</p>'+items.map(row).join('')+ui('shop','Все покупки и инструменты','shopping-cart','more-goods')+sourceBlock(p))+
  '<div class="page-turn">'+(p.i?ui('step'+(p.i-1),'Назад','chevron-left'):ui('start','Подготовка','info'))+ui(p.i<20?'step'+(p.i+1):'shop',p.i<20?'Следующий шаг':'К покупкам','','dark')+'</div>'
 }
 function render(){
  let y=find('.toc')?.scrollTop||0
  main.innerHTML='<div class="manual-bar">'+ui('toc','Оглавление','list')+ui('shop','Покупки','shopping-cart')+'</div>'+nav()+'<section class="book-pages"><div class="leaf">'+(screen==='stock'?shop():article(pages[step]))+'</div></section>'
  find('.toc').scrollTop=y
  let el=find('.toc .selected')
  if(el&&!navOpen&&el.offsetTop>find('.toc').clientHeight+y-45||el&&el.offsetTop<y)find('.toc').scrollTop=Math.max(0,el.offsetTop-130)
  let target=screen==='stock'?'#manual/shop':'#manual/'+(step+1)
  try{history.replaceState(null,'',target)}catch{}
  paint();window.scrollTo(0,0)
 }
 function manualStart(){
  modal('<h2>До похода в магазин</h2><p>В книге разобран дом на винтовых сваях с СИП-полом и холодным чердаком. Рабочие узлы, расчёты и разрешительные условия в Беларуси нужно получить для вашего участка. На схемах показаны зоны материалов, размеры не задаются.</p><h3>Получите четыре документа</h3><ol><li>Геология и расчёт свай, оголовков и деревянной обвязки.</li><li>Заводская раскладка СИП, схема пазов и герметизации, ведомость метизов с шагами, отступами и рядами.</li><li>Расчёты перемычек и ферм, схемы временной устойчивости и подъёма.</li><li>Детали проходок, окон, вентиляции, гидрозащиты и кровли с артикулами совместимых материалов.</li></ol><h3>Как читать книгу</h3><p>ОСП — древесная обшивка СИП. Вставка связывает соседние панели. Цветные зоны показывают, где выполняют соединение. Показан один из вариантов с пеной. У другого завода в этом месте может быть мастика или уплотнитель.</p><p>Иностранные примеры помогают читать спецификацию. Схемы разных систем не комбинируйте без согласования. Перед закрытием снимите узел с линейкой и номером шага. Отметки в книге служат для вашего учёта.</p><h3>Границы самостоятельной работы</h3><p>Свайные работы, подъём тяжёлых деталей, монтаж на высоте и ввод сетей планируйте с подготовленными специалистами. До монтажа нужны безопасный доступ, план раскрепления и защита от падения. Под грузом находиться нельзя.</p>'+ui('prep','Инструменты для подготовки','shopping-cart','black'),'step-modal')
 }
 function csv(){
  let data=[['Статус','Позиция','Марка и документ','Основание','Ед.','Нужно','В упаковке','Упаковок','BYN за упак.','Сумма BYN','Шаги','Как выбрать'],...all().filter(shown).map(g=>{
   let l=line(g),s=result(g)
   return [s.bought?'В наличии':s.ready?'К покупке':'Уточнить',g.name,l.spec,classes[g.type],g.unit,l.qty,l.pack,s.n||'',l.cost,s.total===null?'':fmt(s.total,2),g.at.map(i=>i+1).join(', '),g.note]
  })]
  let quote=v=>{let t=String(v);return '"'+(/^[\s]*[=+@-]/.test(t)?"'":'')+t.replaceAll('"','""')+'"'}
  download('покупки.csv','\ufeff'+data.map(row=>row.map(quote).join(';')).join('\r\n'),'text/csv;charset=utf-8')
 }
 function refreshRow(el,g){
  let l=line(g)
  el.querySelector('.amount').innerHTML=status(g)
  el.querySelector('.stock-state').innerHTML=detailResult(g)
  el.querySelector('.row-desc').textContent=l.spec
  if(find('.book-total'))find('.book-total').innerHTML=summary()
 }
 function calc(g){
  let key=g.parent||g.id
  let mode=key==='cut'?0:['foam','winfoam'].includes(key)?1:['edgefix','cornerfix','batfix','cladscrew'].includes(key)?2:key==='underlay'?3:4
  let labels=[['Оголовки, шт.','Ширина контакта, мм','Длина контакта, мм','Число слоёв'],['Длина шва, м','Число полос','Пробный выход, м на баллон'],['Одинаковые отрезки, шт.','Между крайними точками, мм','Макс. шаг по чертежу, мм','Рядов, включая обе стороны'],['Длина ската по наклону, м','Длина карниза, м','Ширина полотна, м','Нахлёст между рядами, м'],['На один участок, '+g.unit,'Число одинаковых участков']][mode]
  let hints=['Число опор × площадь контакта × слои. Для разных оголовков посчитайте типы отдельно. Проверьте раскрой.','Введите выход из пробного шва той же формы. Объём баллона в литрах не даёт длину шва.','Один ряд начинается и заканчивается точкой крепления. Расстояние указывают уже за вычетом отступов от торцов. Разные шаги и ряды считайте отдельно.','Прикидка для двух одинаковых скатов без поперечных соединений и подрезки кромок. Считаем полные горизонтальные полотна по всей длине, без доборов и отходов.','Для разных марок добавляйте отдельные строки.'][mode]
  modal('<h2>'+g.name+'</h2><p>'+hints+'</p><div class="qty-calc">'+labels.map((t,i)=>'<label>'+t+'<input type="number" min="0" max="100000" step="any" value="'+(mode===3&&i<2?[4.90,13.3][i]:'')+'"></label>').join('')+'<b id="computed">Введите параметры</b><button class="black" disabled>Перенести в строку</button></div>','step-modal')
  const box=dialog.querySelector('.qty-calc'),inputs=[...box.querySelectorAll('input')],btn=box.querySelector('button')
  let val
  box.oninput=()=>{
   let arr=inputs.map(o=>o.valueAsNumber),[a,b,c,d]=arr
   let ok=arr.every(x=>x>0&&x<=100000)&&[[a,d],[b],[a,d],[],[b]][mode].every(Number.isInteger)
   let calc=mode===0?a*b*c*d/1e6:mode===1?Math.ceil(a*b/c):mode===2?a*(Math.ceil(b/c)+1)*d:mode===3&&c>d?2*(1+Math.ceil(Math.max(0,a-c)/(c-d)))*c*b:mode===4?a*b:NaN
   val=Math.ceil((calc-1e-10)*1e4)/1e4
   btn.disabled=!ok||!Number.isFinite(val)||val<=0||val>10000000
   box.querySelector('b').textContent=btn.disabled?'Проверьте значения и единицы':val.toLocaleString('ru-RU',{maximumFractionDigits:4})+' '+g.unit
  }
  btn.onclick=()=>{
   let l=line(g);l.qty=val;l.bought=false;l.verified=false;persist();dialog.close()
   const row=find('[data-row="'+g.id+'"]')
   row.querySelector('[data-value=qty]').value=val
   let el=row.querySelector('[data-value=verified]');if(el)el.checked=false
   refreshRow(row,g)
  }
 }

 function preparePrint(){
  let printable=document.createElement('div')
  printable.className='manual-print'
  if(screen==='guide'){
   printable.innerHTML=pages.map((p,i)=>'<section><small>БОР 100 · ВИНТОВЫЕ СВАИ · '+num(i)+' / 21 · УЧЕБНЫЙ УЗЕЛ БЕЗ МАСШТАБА</small><h2>'+p.title+'</h2><p>'+p.intro+'</p>'+diagram(i,initialZone(i)).replace(/m(timber|skin|foam)/g,m=>m+'-print-'+i)+'<ol>'+p.actions.map((a,j)=>'<li>'+(state.marks[i+'-'+j]?'☑ ':'☐ ')+a+'</li>').join('')+'</ol><p class="print-fix"><b>Крепёж</b> · '+p.fix+'</p><p class="print-stop"><b>Внимание</b> · '+p.stop+'</p>'+p.checks.map((s,j)=>'<p>'+(state.marks[i+'-'+(3+j)]?'☑ ':'☐ ')+s+'</p>').join('')+'<p><b>Подготовить</b> · '+p.items.map(k=>stock[k][1]).join(', ')+'</p><p>'+esc(state.notes[p.i])+'</p>'+sourceBlock(p)+'<p>Перед работой подтвердите узел и спецификацию у производителя и проектировщика. Для химии соблюдайте паспорт безопасности. Монтаж на высоте и подъём выполняет подготовленная бригада.</p></section>').join('')
  }else{
   printable.innerHTML='<h2>Бор 100 · Список покупок</h2><p>До согласования не закупать позиции «Уточнить». Расчёт по текущему фильтру.</p>'+all().filter(shown).map(g=>{
    let l=line(g),s=result(g)
    return '<div><b>'+(s.bought?'☑ ':'☐ ')+g.name+' · '+(s.bought?'в наличии':s.ready?'к покупке':'уточнить')+'</b><p>'+esc(l.spec)+' · '+(l.qty||'—')+' '+g.unit+' · '+(s.n||'—')+' упак. · '+(s.total===null?'цена не указана или нужна сверка':fmt(s.total,2)+' BYN')+'</p><p>'+g.note+'</p></div>'
   }).join('')
  }
  document.body.append(printable)
 }
 const clearPrint=()=>document.querySelector('.manual-print')?.remove()
 on(window,'beforeprint',()=>{clearPrint();preparePrint()});on(window,'afterprint',clearPrint)
 function saveCopy(){
  download('журнал.json',JSON.stringify({format:'bor100-manual-v1',state,step:step+1},null,2),'application/json')
 }
 function loadCopy(){
  const picker=document.createElement('input')
  picker.type='file';picker.accept='.json,application/json'
  picker.onchange=async()=>{
   let f=picker.files[0];if(!f)return
   try{
    if(f.size>5000000)throw Error()
    let x=JSON.parse(await f.text()),s=x.state
    if(x.format!=='bor100-manual-v1'||!Array.isArray(s.extra)||s.extra.length>500||!Number.isInteger(x.step)||x.step<1||x.step>21)throw Error()
    const out={extra:[],lines:{},notes:{},marks:{}}
    const keys=new Set(goods.map(g=>g.id))
    for(const {id,parent} of s.extra){
     if(!goods.some(g=>g.id===parent)||typeof id!=='string'||!id.startsWith(parent)||!/^\d{13}$/.test(id.slice(parent.length))||keys.has(id))throw Error()
     out.extra.push({id,parent});keys.add(id)
    }
    for(const k of keys){
     let l=s.lines[k];if(!l)continue
     if(typeof l.spec!=='string'||l.spec.length>240||![l.qty,l.pack,l.cost].every(n=>n===''||Number.isFinite(n)&&n>=0&&n<=1e7))throw Error()
     out.lines[k]={qty:l.qty,pack:l.pack,cost:l.cost,spec:l.spec,verified:l.verified===true,bought:l.bought===true}
    }
    for(let i=0;i<pages.length;i++){
     if(typeof s.notes[i]==='string')out.notes[i]=s.notes[i].slice(0,5000)
     for(let j=0;j<5;j++)if(s.marks[i+'-'+j]===true)out.marks[i+'-'+j]=true
    }
    if(ctrl.signal.aborted||!confirm('Заменить текущие отметки, заметки и покупки данными из файла? В нём отмечено действий и проверок — '+Object.keys(out.marks).length+'.'))return
    Object.assign(state,out);persist();dialog.close();filter='all';search='';handle('step'+(x.step-1))
   }catch{alert('Файл не удалось прочитать. Выберите сохранённый журнал Бор 100 в формате JSON.')}
  }
  picker.click()
 }
 function handle(k){
  if(k==='savecopy'){saveCopy();return}
  if(k==='loadcopy'){loadCopy();return}
  if(k==='toc'){navOpen=!navOpen;find('.toc').classList.toggle('open',navOpen);return}
  if(k==='start'){manualStart();return}
  if(k==='jointbook'){openJoint(step,modal,dialog);return}
  if(k==='printbook'){dialog.close();window.print();return}
  if(k==='csvbook'){csv();return}
  if(k.startsWith('zone')){zone=Number(k.slice(4));find('.book-figure').innerHTML=picture(step);return}
  if(k.startsWith('tab')){
    let top=find('.book-pages').scrollTop,y=window.scrollY
    tab=+k.slice(-1);render();find('.book-pages').scrollTop=top;window.scrollTo(0,y);return
  }
  if(k.startsWith('calc')){calc(all().find(g=>g.id===k.slice(4)));return}
  if(k.startsWith('add')||k.startsWith('del')){
   let id=k.slice(3),parent=k.startsWith('add')?id:state.extra.find(q=>q.id===id).parent
   if(k.startsWith('del')){
    if(state.lines[id]?.spec||state.lines[id]?.qty){if(!confirm('Убрать дополнительный типоразмер из ведомости?'))return}
    delete state.lines[id];state.extra=state.extra.filter(q=>q.id!==id)
    find('[data-row="'+id+'"]').remove()
   }else{
    let key=parent+Date.now()
    state.extra.push({id:key,parent})
    let el=find('[data-row="'+parent+'"]')
    el.insertAdjacentHTML('afterend',row(all().find(g=>g.id===key)))
    el.nextElementSibling.open=true
    el.nextElementSibling.querySelector('input').focus();paint()
   }
   if(find('.book-total'))find('.book-total').innerHTML=summary();persist();return
  }
  if(k==='shop'||k==='prep'||k==='resetFilter'){screen='stock';search='';filter=k==='prep'?'0':'all';dialog.close()}
  if(k.startsWith('step')){screen='guide';step=+k.slice(4);save('manual-step',step+1);tab=0;zone=initialZone(step)}
  navOpen=false;render()
 }
 on(document,'click',e=>{
   let b=e.target.closest('[data-book]'),zone=e.target.closest('[data-zone]')
   if(b)handle(b.dataset.book)
   if(zone)handle('zone'+zone.dataset.zone)
 })
 on(main,'input',e=>{
   let el=e.target,{tick,note,value}=el.dataset
   if(tick!==undefined){
    state.marks[tick]=el.checked;find('.completed').textContent=done(step)+' / 5'
    find('.toc .selected .toc-check').dataset.checked=done(step)===5;persist()
   }
   if(note!==undefined){state.notes[note]=el.value;persist()}
   if(value){
    const row=el.closest('[data-row]'),g=all().find(g=>g.id===row.dataset.row),l=line(g)
    l[value]=el.type==='checkbox'?el.checked:el.type==='number'?(el.value===''?'':Math.max(0,Math.min(el.valueAsNumber||0,10000000))):el.value
    if(!['cost','bought'].includes(value)){
     l.bought=false
     if(value!=='verified'){l.verified=false;let checkbox=row.querySelector('[data-value=verified]');if(checkbox)checkbox.checked=false}
    }
    persist();refreshRow(row,g)
   }
   if(el.closest('.search-bar')){
    if(el.tagName==='SELECT')filter=el.value;else search=el.value
    find('.shop-rows').innerHTML=shelf();paint()
   }
 })
 on(main,'change',e=>{let el=e.target;if(el.dataset.value&&el.type==='number')el.value=state.lines[el.closest('[data-row]').dataset.row][el.dataset.value]})
 on(document,'keydown',e=>{
  if(dialog.open||['INPUT','TEXTAREA','SELECT'].includes(e.target.tagName))return
  if(e.key==='Escape'&&navOpen)handle('toc')
  if(screen==='guide'&&e.key==='ArrowRight'&&step<20)handle('step'+(step+1))
  if(screen==='guide'&&e.key==='ArrowLeft'&&step>0)handle('step'+(step-1))
 })
 render()
 return {dispose(){ctrl.abort();clearPrint()},menu(){modal('<h2>Инструкция</h2>'+ui('printbook',screen==='guide'?'Печать всей книги / PDF':'Печать покупок / PDF','printer','link')+ui('csvbook','Список покупок · CSV','download','link')+'<p>В CSV войдут строки текущего фильтра. Позиции для уточнения отмечены отдельно.</p><h3>Перенос на другое устройство</h3><p>Отметки, заметки и покупки хранятся в этом браузере. Для переноса сохраните журнал и загрузите его в другой копии книги.</p>'+ui('savecopy','Сохранить журнал · JSON','download','link')+ui('loadcopy','Загрузить журнал','','link'))}}
}

