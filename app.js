import {editor} from './house108/editor.js'
import {spots} from './walkPlan.js'
import {initHeader} from './site/header.js'
import {duration,story} from './film/story.js'
import {film} from './film/player.js'
import {gardenView, gardenWorkspace} from './garden/viewer.js'
import {manual} from './manual.js'
import {walk,walkPanel,walkControls} from './walk.js'
import {assembly} from './assembly.js'
import {cad} from './cad.js'
import {createIcons,Undo2,Redo2,RotateCw,Mouse,ArrowDown,BookOpen,Wrench,ShoppingCart,Trees,Tags,CircleCheck,Play,Pause,SkipBack,SkipForward,List,LayoutDashboard,Box,House,PanelsTopLeft,Layers,Maximize2,Minimize2,Plus,Minus,Scan,ChevronDown,ChevronRight,ChevronLeft,Download,X,Armchair,BedDouble,Baby,Monitor,ShowerHead,DoorOpen,WashingMachine,Footprints,FileText,Images,Zap,Lightbulb,Droplets,Wind,RotateCcw,Move3d,SquareDashed,FileSpreadsheet,Printer,Check,Info,Grid2x2,ClipboardList,PackageOpen,Ruler,Waypoints,Calculator,PanelTop,Fullscreen,Eye,Image} from 'lucide'
import {rooms,fmt,total,openings,voids,grossWall,panelRate,roofArea} from './geometry.js'
import {plan,T,P,R} from './drawing.js'
import {section,facades,panel,network,networks} from './technical.js'
import {display,glb} from './model.js'
import {phases,refs,costs} from './data.js'
const $=q=>document.querySelector(q), $$=q=>[...document.querySelectorAll(q)], main=$('main'), dialog=$('dialog')
const icons={Undo2,Redo2,RotateCw,Mouse,ArrowDown,BookOpen,Wrench,ShoppingCart,Trees,Tags,CircleCheck,Play,Pause,SkipBack,SkipForward,List,LayoutDashboard,Box,House,PanelsTopLeft,Layers,Maximize2,Minimize2,Plus,Minus,Scan,ChevronDown,ChevronRight,ChevronLeft,Download,X,Armchair,BedDouble,Baby,Monitor,ShowerHead,DoorOpen,WashingMachine,Footprints,FileText,Images,Zap,Lightbulb,Droplets,Wind,RotateCcw,Move3d,SquareDashed,FileSpreadsheet,Printer,Check,Info,Grid2x2,ClipboardList,PackageOpen,Ruler,Waypoints,Calculator,PanelTop,Fullscreen,Eye,Image}
function icon(name){return '<i data-lucide="'+name+'"></i>'}
function paint(){createIcons({icons,attrs:{width:19,height:19,'stroke-width':1.75}})}
initHeader()
const nav=['Архитектура','Инженерия','Конструкции','Этапы работ','Смета','Сборка в 3D','Справочник'], views=[['План','panels-top-left'],['3D-модель','box'],['Разрез','panel-top'],['Фасады','house'],['Прогулка','footprints'],['Участок','trees']], tools=[['Стена','layers'],['Разрез','panel-top'],['Проёмы','grid-2x2']]
const sectionOrder=[0,5,6,1,2,3,4]
const sections=$('.project-nav')
sections.innerHTML=sectionOrder.map(i=>btn('p'+i,i===5?'play':'',nav[i])).join('')
$('.to-project').insertAdjacentHTML('afterend','<div class="mobile-sections" role="group" aria-label="Разделы проекта">'+
 sectionOrder.map(i=>btn('p'+i,'',nav[i])).join('')+'</div>')
function revealSection(){
 const active=sections.querySelector('.current')
 if(!active)return
 const bounds=sections.getBoundingClientRect(),tab=active.getBoundingClientRect()
 if(tab.left<bounds.left||tab.right>bounds.right-14)
  sections.scrollLeft+=tab.left-bounds.left
}
window.addEventListener('resize',revealSection)
document.fonts.ready.then(revealSection)
const pageRoutes=['','engineering','structure','stages','cost','assembly','manual']
const viewRoutes=['','3d','section','facades','walk','garden']
function route(){
 const [name,part]=location.hash.slice(1).split('/')
 const page=Math.max(0,pageRoutes.indexOf(name))
 const mode=page ? Number(part)||0 : viewRoutes.indexOf(name)
 const tabs=page===1?networks:page===2?tools:views
 return [page,page<3&&tabs[mode]?mode:0]
}
let [page,mode]=route(),projectView=[0,0]
let measuring=false,points=[];let sel=-1,zoom=1,tx=0,ty=0,viewer,full=false,photo=0,viewBox='',drawing='',drag=null
const walking=()=>page===0&&mode===4
const onPlot=()=>page===0&&mode===5
let eyeHeight=read('eyeHeight',169)
let options={names:true,furn:true,dims:true,roof:false,cut:true}
const roomI=['armchair','bed-double','baby','monitor','shower-head','door-open','washing-machine','footprints']
function btn(act,ic='',label='',title='',classes=''){return '<button class="'+classes+'" data-act="'+act+'" '+(title?'aria-label="'+title+'" title="'+title+'"':'')+'>'+(ic?icon(ic):'')+label+'</button>'}
function read(k,d){try{return JSON.parse(localStorage.getItem('bor-'+k))??d}catch{return d}}
function save(k,d){try{localStorage.setItem('bor-'+k,JSON.stringify(d))}catch{}}
let done=read('stages',[]),price=read('price',costs.map((v,i)=>i===2?panelRate:v[2]).concat(12))
const money=n=>fmt(n,0)+' BYN',count=Math.ceil(grossWall/3.5)
const info=t=>'<div class="info">'+icon('info')+'<span>'+t+'</span></div>'
const head=(k,t)=>'<div class="kicker">'+k+'</div><h2>'+t+'</h2>'
const list=()=>rooms.map(({i,area,name})=>'<button class="row '+(sel==i?'chosen':'')+'" data-room="'+i+'">'+icon(roomI[i])+'<span>'+name+'</span><b>'+fmt(area)+' м²</b>'+icon('chevron-right')+'</button>').join('')
const housePhotos=['03-garden.png','interior.jpg']
const gardenLink='<a class="garden-link" href="#garden">'+icon('house')+'Участок в 3D · 20 соток'+icon('chevron-right')+'</a>'
const filmLength=Math.floor(duration/60)+':'+String(duration%60).padStart(2,'0')
function filmLink(step=1,title='Сборка дома в 3D'){
 const meta=step===1?filmLength:'Этап '+step
 return '<a class="film-link" href="#assembly/'+step+'">'+icon('play')+'<span>'+title+'</span><small>'+meta+'</small>'+icon('chevron-right')+'</a>'
}
const phaseSteps=[0,0,0,1,6,11,5,21]
const stepLink=step=>step?filmLink(step,story[step-1].title+' в 3D'):''
function sidebar(){
 if(walking())return walkPanel(eyeHeight,roomI,icon)+gardenLink
 if(page==1){let [title,ic,legend,a,b]=networks[mode]
 return head('Инженерия',title)+(mode===2?stepLink(5):'')+'<div class="legend">'+legend.map(([c,t])=>'<div><i style="background:'+c+'"></i>'+t+'</div>').join('')+'</div>'+(mode===0?btn('power','calculator','Проверить мощность','','power'):'')+'<p>'+a+'</p><h3>До монтажа</h3><p>'+b+'</p>'+info('Точки и связи условные. Для монтажа нужны рабочие схемы, расчёты и привязка к участку.')}
 if(page==2&&mode==0)return head('Конструкции','Наружная стена')+stepLink(8)+'<p>Для планировки заложено 300 мм от фасада до внутренней отделки. СИП толщиной 174 мм занимает центральную часть стены.</p><h3>Как собрать узел</h3><p>Снаружи предусмотреть защиту от ветра и осадков, непрерывную вентиляцию за доской и отливы. Изнутри оставить полость для сетей и обшивку по испытанной системе.</p><h3>Что проверить</h3><p>Уточнить состав слоёв по теплотехнике, влажностному режиму и пожарным требованиям. Стыки, соединительный брус, герметизацию и крепёж брать из расчёта и альбома производителя.</p>'+info('Мембраны и крепления условно скрыты. Толщины слоёв даны для оценки габарита.')
 if((!page&&mode==2)||(page==2&&mode==1))return head('Восток — запад','Поперечный разрез')+stepLink(11)+'<p>Сечение через кабинет, холл и спальню. Цель по чистой высоте — 2,70 м. Ноль на схеме соответствует чистому полу.</p><h3>Крыша</h3><p>Два ската по 26°, свесы по 400 мм. Отдельные фермы на пролёт 8 м позволяют оставить внутренние перегородки ненесущими. Чердак холодный, утепление по перекрытию.</p><h3>Основание</h3><p>Для сравнения затрат принята утеплённая плита. Проверить по геологии, грунтовым водам, рельефу и нагрузкам. Заложить гильзы до бетонирования.</p>'+info('Фермы, толщина плиты и опорные узлы показаны условно. Их рассчитывает конструктор под снег, ветер и грунт участка.')
 if((mode===3&&!page)||page===2)return head('Наружные стены','Ведомость проёмов')+stepLink(9)+'<p>Размеры по ширине и высоте, мм. Отметка низа от чистого пола.</p><table><thead><tr><th>Фасад</th><th>Проём</th><th>Низ</th></tr></thead><tbody>'+openings.map(o=>'<tr><td>'+o.face+'</td><td>'+o.w*10+' × '+o.h*10+'</td><td>'+o.s*10+'</td></tr>').join('')+'</tbody></table><h3>Окна в пол</h3><p>На западе — дверь на настил и два фиксированных поля, на юге — глухое остекление. Для экономии можно сузить южное окно с 3,2 до 2,4 м. Это уберёт 1,88 м² остекления.</p>'+info('Заказывать только после обмера. Рассчитать простенки, перемычки, стекло, примыкания и защиту от перегрева.')
 if(sel>=0){let r=rooms[sel]
 return btn('back','chevron-left','Все помещения','','back')+head('Помещение',r.name)+'<div class="big">'+fmt(r.area,2)+' м²</div><h3>'+r.size+'</h3><p>'+r.desc+'</p><div class="break"></div><h3>Инженерия дома</h3>'+networks.map(([n,i],j)=>btn('net'+j,i,n+icon('chevron-right'),'','link')).join('')}
 return '<button class="photo" data-act="photo" aria-label="Посмотреть визуализации"><img alt="Западный фасад дома и терраса" src="'+housePhotos[0]+'"><span>'+icon('images')+' 2</span></button>'+filmLink()+gardenLink+'<div class="titleline"><h2>СИП-дом</h2><span class="country">Беларусь</span></div><div class="facts"><div><strong>100 м²</strong>По контуру</div><div><strong>12,5 × 8 м</strong>Габариты</div><div><strong>1</strong>Этаж</div></div><div class="break"></div><div class="titleline"><h3>Помещения</h3><b class="muted">8</b></div><div class="roomlist">'+list()+'</div><div class="sum"><span>Внутри стен</span><strong>'+fmt(total)+' м²</strong></div>'+(mode===1?info('Вращайте мышью или пальцем. В «Слоях» можно включить крышу и полную высоту стен.'):info('Предварительный проект. Размеры в мм. Нажмите на комнату, чтобы увидеть детали.'))}
function layers(){
let keys=page==1?['furn','dims']:mode==1?['roof','cut','furn']:['furn','names','dims'],labels={roof:'Кровля',cut:'Срез стен',furn:'Мебель',names:'Подписи',dims:'Размеры'}
return btn('layers','layers','<span>Слои</span>'+icon('chevron-down'),'Настроить слои','pill')+'<div class="popover" hidden>'+keys.map(k=>'<label><input type="checkbox" data-key="'+k+'" '+(options[k]?'checked':'')+(k=='cut'&&options.roof?' disabled':'')+'>'+labels[k]+'</label>').join('')+'</div>'}
function workspace(){
let tabs=page===1?networks:page===2?tools:views
let canLayer=page===1||(!page&&mode<2)
const order=page===0?[0,1,5,4,2,3]:tabs.map((_,j)=>j)
const buttons=order.map(j=>btn('m'+j,tabs[j][1],tabs[j][0],'',j===mode?'active':'')).join('')
const bar='<div class="top"><div class="tabs">'+buttons+'</div>'
if(onPlot())return gardenWorkspace(bar+'</div>',btn,icon)
if(walking())return '<section class="canvas walk">'+bar+'</div><div id="drawing"></div>'+walkControls(btn,full)+'</section><aside class="walk-panel">'+sidebar()+'</aside>'
return '<section class="canvas">'+bar+(canLayer?'<div class="layers">'+layers()+'</div>':'')+'</div><div id="drawing"></div>'+(page==1||(!page&&!mode)?'<div class="compass">С<svg style="transform:rotate(-90deg)" width="30" height="34" viewBox="0 0 32 36"><path d="M16 3L5 31 16 24 27 31Z" fill="#fff" stroke="#353c3c" stroke-width="1.6"/><path d="M16 3L5 31 16 24Z" fill="#353c3c"/></svg></div>':'')+'<div class="bottom"><div class="zoom">'+btn('minus','minus','','Уменьшить')+'<button data-act="reset" title="Исходный масштаб" id="percent">100%</button>'+btn('plus','plus','','Увеличить')+'<i></i>'+btn('reset','scan','','Вписать')+'</div>'+((page==1||(!page&&!mode))?btn('measure','ruler','','Измерить расстояние','pill measure'):'')+(!page&&mode===1?'<span class="hint">Перетащите для вращения</span>':(page===1||(!page&&!mode)?'<div class="scale"><div>0<span>1</span>2 м</div><em></em></div>':''))+btn('full',full?'minimize-2':'maximize-2','',full?'Выйти из просмотра':'На весь экран','pill')+'</div></section><aside>'+sidebar()+'</aside>'}
function svgstr(s,v){return '<svg xmlns="http://www.w3.org/2000/svg" font-family="Inter, Arial, sans-serif" viewBox="'+v+'" preserveAspectRatio="xMidYMid meet" class="sheet">'+s+'</svg>'}
function redraw(){
 let el=$('#drawing');if(!el)return
 viewer?.dispose();viewer=null
 if(walking()){
   try{
     const spot=location.hash.split('/')[1]
     if(spot==='edit'){
       history.replaceState(null,'','#walk/living')
       dialog.addEventListener('close',()=>{if(!viewer&&walking())render()},{once:true})
       openEditor()
       return
     }
     viewer=walk(el,eyeHeight,h=>{eyeHeight=h;save('eyeHeight',h)})
     const index=spots[spot]
     if(index!==undefined)viewer.visit(index)
   }
   catch(e){el.innerHTML='<div class="error">Для прогулки нужен WebGL 2. Откройте проект в браузере с аппаратным ускорением.</div>';console.warn(e)}
   return
 }
 if(!page&&mode==1){try{viewer=display(el,options,z=>$('#percent').textContent=Math.round(z*100)+'%');return}catch(e){el.innerHTML='<div class="error">Для 3D нужен WebGL 2. Скачайте GLB через меню экспорта или откройте план.</div>';console.warn(e);return}}
 if(page===1||(!page&&!mode)){drawing=plan({...options,sel,net:page?network(mode):''});viewBox=options.dims?'-127 -125 1470 1014':'-25 -45 1300 874'}
 else if((!page&&mode===3)||(page===2&&mode===2)){drawing=facades();viewBox='-100 -285 2450 1470'}
 else if(page===2&&mode===0){drawing=panel();viewBox='-40 -30 1340 760'}
 else{drawing=section();viewBox='-103 10 1080 755'}
 el.innerHTML=svgstr(drawing,viewBox);move()}
function move(){if(!$('.sheet'))return
 $('.sheet').style.transform='translate('+tx+'px,'+ty+'px) scale('+zoom+')';$('#percent').textContent=Math.round(zoom*100)+'%'
 if($('.scale')){let [, ,w,h]=viewBox.split(' ').map(Number),el=$('#drawing'),meters=zoom>2?1:zoom<.75?4:2;let d=Math.min(el.clientWidth/w,el.clientHeight/h)*100*zoom*meters;$('.scale').style.width=d+'px';$('.scale div').innerHTML='0<span>'+fmt(meters/2,meters==1?1:0)+'</span>'+meters+' м'}}
function reset(){zoom=1;tx=ty=0;viewer?.home?.();move()}
function render(){
 document.title=walking()?'Бор 108 · Прогулка по дому и саду':onPlot()?'Бор 108 · Участок':'Бор 100 · Проект СИП-дома'
 measuring=false;points=[];$('#toast').textContent='';
 viewer?.dispose();viewer=null;zoom=1;tx=ty=0
 for(const el of $$('.project-nav button,.mobile-sections button')){
  const current=el.dataset.act==='p'+page
  el.classList.toggle('current',current)
  if(current)el.setAttribute('aria-current','page')
  else el.removeAttribute('aria-current')
 }
 revealSection()
 $('#export').innerHTML=icon('download')+'<span>Экспорт</span>'
 $('#export').ariaLabel='Экспорт'
 if(page===6){viewer=manual(main,{paint,dialog,modal,read,save,download});paint();return}
 if(page===5){
  const show=location.hash.startsWith('#assembly/layers')?assembly:film
  viewer=show(main,{paint,dialog,modal,download});paint();return
 }
 main.className=page>=3?'reading':full?'full':''
 main.innerHTML=page==3?stages():page==4?estimate():workspace()
 if(onPlot())viewer=gardenView(main)
 else if(page<3)redraw();else{main.scrollTop=0;if(page==4)calc()}
 paint()}
function select(i){sel=i;$$('.room').forEach(e=>e.classList.toggle('chosen',+e.dataset.room===sel));$('aside').innerHTML=sidebar();$('aside').scrollTop=0;paint()
 if(innerWidth<=820&&i!==-1)$('aside').scrollIntoView({behavior:'smooth'})}
function stages(){return '<article>'+head('Порядок строительства','Этапы работ')+'<p>Отмечайте этап после проверки результата. Прогресс хранится в этом браузере. В 3D показан вариант на сваях. Монтаж ведётся по рабочей документации.</p>'+filmLink()+'<div class="progress"></div>'+phases.map(([title,who,a,b,c],i)=>'<details '+(i===phases.findIndex((_,k)=>!done[k])||(!i&&!done.length)?'open':'')+'><summary><span class="num">'+(done[i]?icon('check'):'0'+(i+1))+'</span>'+title+icon('chevron-down')+'</summary><div class="body"><b>'+who+'</b><p>'+a+'</p><p>'+b+'</p>'+stepLink(phaseSteps[i])+'<div class="control"><b>Перед переходом дальше</b><p>'+c+'</p></div><label><input type="checkbox" data-done="'+i+'" '+(done[i]?'checked':'')+'>Этап проверен</label></div></details>').join('')+'<h3>Для сверки с проектировщиком</h3><p>'+refs+'</p><p>Уточнить действующие редакции и местные условия. Материалы SIPA приведены как рекомендации по технологии.</p></article>'}
function progress(){let n=done.filter(Boolean).length;$('.progress').innerHTML='<b>Проверено '+n+' из 8</b><div><i style="width:'+n*12.5+'%"></i></div>'}
const inp=i=>'<input type="number" step="any" min="0" max="'+(i==11?100:10000000)+'" value="'+price[i]+'" data-price="'+i+'" aria-label="'+(costs[i]?.[0]||'Резерв')+'">'
let pilePrice=read('pileQuote',['','',''])
const pileFields=['Сваи, монтаж и оголовки','Балки, изоляция и крепёж','Утеплённый пол, вводы и защита снизу']
function pileSummary(){
 const box=$('#pile-result')
 if(!box)return
 if(pilePrice.some(x=>x==='')){box.textContent='Для сравнения введите все три суммы.';return}
 const q=pilePrice.reduce((a,b)=>a+Number(b),0),d=q-price[1]
 box.textContent='Основание на сваях — '+money(q)+'. '+(d===0?'Столько же, сколько плита.':(d>0?'Дороже':'Дешевле')+' плиты на '+money(Math.abs(d))+' до резерва.')+' Весь дом с резервом — '+money((sum()+d)*(1+price[11]/100))+'.'
}
function comparison(){
 return '<details class="compare"><summary>Сравнить плиту и сваи'+icon('chevron-down')+'</summary><p>Базовую смету и CSV считаем для плиты. Для варианта из раздела «Сборка» замените весь раздел основания тремя предложениями подрядчиков в BYN. Учтите доставку, работы и защиту труб от промерзания. Остальные статьи считаем одинаковыми.</p>'+pileFields.map((f,i)=>'<label class="kw">'+f+'<input type="number" placeholder="BYN" min="0" max="10000000" step="any" data-pile="'+i+'" value="'+pilePrice[i]+'"></label>').join('')+'<p id="pile-result"></p></details>'
}
document.addEventListener('input',e=>{let i=e.target.dataset.pile;if(i!==undefined){pilePrice[i]=e.target.value===''?'':Math.max(0,Math.min(+e.target.value||0,10000000));save('pileQuote',pilePrice);pileSummary()}})
document.addEventListener('change',e=>{let i=e.target.dataset.pile;if(i!==undefined)e.target.value=pilePrice[i]})
function estimate(){return '<article>'+head('Планирование затрат','Смета в BYN')+'<p>Пример для проверки бюджета. Суммы по этапам я задал для сценария, они не подтверждены предложениями подрядчиков. Замените их ценами с доставкой, работой и налогами. Изменения хранятся в этом браузере.</p><div class="budget"><div>С резервом<strong id="grand"></strong></div><div>За м² внутри<strong id="unit"></strong></div><div>Резерв, %'+inp(11)+'</div></div>'+comparison()+'<h3>Объёмы по геометрии</h3><p>Периметр 41 м × 2,8 м = 114,8 м² стен до вычета проёмов. Проёмы занимают '+fmt(voids,2)+' м². Остаётся '+fmt(grossWall-voids,2)+' м². Кровля со свесами ≈ '+fmt(roofArea)+' м² без нахлёстов и отходов.</p><p>Для примера взята цена <a href="https://russip.by/predlozheniya/prices.html" target="_blank" rel="noopener">«Руссип» на 30.04.2025</a> за панель 2800 × 1250 × 174 мм. По полной площади стен получается '+count+' шт. Это эквивалент по площади. Количество для закупки определит раскрой с учётом углов, проёмов и отходов.</p><div class="pricehead">Статья <span>Сумма, BYN</span></div>'+costs.map(([n,t],i)=>'<div class="cost"><div><b>'+n+'</b><small>'+t+'</small></div>'+(i==2?'<div class="rate">'+count+' × '+inp(i)+'<b id="panels"></b></div>':inp(i))+'</div>').join('')+'<div class="pricehead">До резерва <b id="sub"></b></div><p>За пределами бюджета остаются земля, мебель, кухня, техника, настил в саду, благоустройство и проценты по кредиту. Экономить в первую очередь можно на отделке, размере южного окна и настиле.</p><div class="actions">'+btn('csv','download','Скачать CSV','','black')+btn('defaults','rotate-ccw','Вернуть пример')+'</div></article>'}
const line=i=>price[i]*(i===2?count:1),sum=()=>costs.reduce((a,_,i)=>a+line(i),0)
function calc(){let g=sum()*(1+price[11]/100);$('#grand').textContent=money(g);$('#unit').textContent=money(g/total);$('#sub').textContent=money(sum());$('#panels').textContent=money(line(2));pileSummary()}

function modal(str,cls=''){viewer?.stop?.();dialog.className=cls;dialog.innerHTML='<div class="modal">'+btn('close','x','','Закрыть','close')+str+'</div>';if(!dialog.open)dialog.showModal();paint()}
function download(name,data,type){let url=URL.createObjectURL(new Blob([data],{type})),a=document.createElement('a');a.href=url;a.download='Бор-100-'+name;a.click();setTimeout(()=>URL.revokeObjectURL(url),20000);dialog.close()}
function csv(){let c=[['Статья','Кол-во','Цена BYN','Сумма BYN'],...costs.map(([n],i)=>[n,i==2?count:1,price[i],line(i)]),['Резерв '+price[11]+'%','','',sum()*price[11]/100],['Итого','','',sum()*(1+price[11]/100)]]
download('смета.csv','\ufeff'+c.map(row=>row.map(x=>typeof x=='number'?x.toFixed(2).replace('.',','):x).join(';')).join('\r\n'),'text/csv;charset=utf-8')}
function showPhoto(){modal('<img src="'+housePhotos[photo]+'" alt="Визуализация"><div class="photos">'+btn('other','chevron-left','','Предыдущий вид')+'<b>'+(photo?'Кухня-гостиная':'Вид из сада')+' · '+(photo+1)+' / 2</b>'+btn('other','chevron-right','','Следующий вид')+'</div><p>Визуализация передаёт материалы и атмосферу. Ориентируйтесь на размеры в чертежах. Настил можно добавить позже.</p>','gallery')}
function openEditor(){
 if(!walking()||dialog.open)return
 viewer?.stop()
 editor(dialog,paint,(room,target,saved)=>{
   render()
   viewer.visit(room,target)
   if(!saved)$('#toast').textContent='Браузер запретил сохранение. Скачайте JSON в редакторе.'
 })
}
function goto(p,m=0,fromHistory=false){
 const name=p?pageRoutes[p]+(m?'/'+m:''):viewRoutes[m]
 const hash=name?'#'+name:''
 if(!fromHistory&&location.hash!==hash){
   try{history.pushState(null,'',hash||location.href.split('#')[0])}catch{}
 }
 if(p===5&&page!==5)projectView=[page,mode]
 page=p;mode=m;sel=-1;full=false;render()
 if(page===3)progress()
 window.scrollTo(0,0)
}
function scale(f,x=0,y=0){if(viewer)return viewer.scale(f)
 let z=Math.min(5,Math.max(.45,zoom*f));tx=x+(tx-x)*z/zoom;ty=y+(ty-y)*z/zoom;zoom=z;move()}
let ignore=false
document.addEventListener('click',async e=>{
 let r=e.target.closest('[data-room]'),a=e.target.closest('[data-act]')?.dataset.act
 if(!e.target.closest('.layers')&&$('.popover'))$('.popover').hidden=true
 if(e.target===dialog)dialog.close()
 if(measuring&&e.target.closest('#drawing')&&!ignore){measure(e);return}if(r&&(!ignore||e.detail==0)){if(full){full=false;main.className='';reset()}select(sel==r.dataset.room?-1:+r.dataset.room)}
 if(!a)return
 if(/^p\d/.test(a))goto(+a[1])
 if(/^m\d/.test(a))goto(page,+a[1])
 if(a==='terrace'){location.hash='walk/terrace'}
 if(a==='furniture')openEditor()
 if(a==='toGarden')viewer?.visit?.(spots.garden)
 if(a==='entrance')viewer?.visit?.()
 if(a.startsWith('net'))goto(1,+a[3])
 if(a=='home')goto(0)
 if(a==='leaveFilm')goto(...projectView)
 if(a=='back')select(-1)
 if(a=='measure')toggleMeasure();if(a=='plus'||a=='minus')scale(a=='plus'?1.25:.8)
 if(a=='reset')reset()
 if(a=='full')toggleFull()
 if(a=='layers')$('.popover').hidden=!$('.popover').hidden
 if(a=='power')power();if(a=='photo'){photo=0;showPhoto()}
 if(a=='other'){photo=1-photo;showPhoto()}
 if(a=='close')dialog.close()
 if(a=='export'&&page===6){viewer.menu();return}
 if(a=='export')modal('<h2>Экспорт проекта</h2>'+btn('svg','ruler',page<3&&!viewer?'Текущий чертёж · SVG':'План этажа · SVG','','link')+btn('dxf','square-dashed','План в миллиметрах · DXF','','link')+(page===5&&viewer?.exportGLB?btn('stepGLB','box','Текущий шаг на сваях · GLB','','link'):'')+btn('glb','box','Модель на плите · GLB','','link')+'<a class="link" href="B100-E1.pdf" download="Бор-100-Э1.pdf">'+icon('file-text')+'Чертежи Э1 на сваях · PDF</a><a class="link" href="B100-E1.zip" download="Бор-100-Э1.zip">'+icon('package-open')+'Домокомплект Э1 · ZIP</a>'+btn('csv','file-spreadsheet','Смета · CSV','','link')+btn('print','printer',''+(page===5?'Все шаги сборки / PDF':'Печать раздела / PDF')+'','','link')+'<p>Для обсуждения с проектировщиком. Все размеры нужно проверить до строительства.</p>')
 if(a=='dxf')download('план.dxf',cad(),'application/dxf');if(a=='svg'){let active=page<3&&!viewer&&!!$('.sheet');let src=svgstr(active?$('.sheet').innerHTML:plan(),active?viewBox:'-127 -125 1470 1014');download((active?(page==1?networks:page==2?tools:views)[mode][0]:'План')+'.svg',src.replaceAll('&nbsp;','&#160;'),'image/svg+xml')}
 if(a=='stepGLB'){try{let step=viewer.step();download('сборка-'+step+'.glb',await viewer.exportGLB(),'model/gltf-binary')}catch(err){modal('<p>Не удалось сохранить модель этого шага.</p>');console.error(err)}}
 if(a=='glb'){try{download('дом.glb',await glb(),'model/gltf-binary')}catch(err){modal('<p>Не удалось создать файл модели. Попробуйте открыть проект в Chrome.</p>');console.error(err)}}
 if(a=='csv')csv()
 if(a=='print'){dialog.close();if(page!==5)reset();let ds=$$('details:not([open])');ds.forEach(e=>e.open=true);window.print();ds.forEach(e=>e.open=false)}
 if(a=='defaults')modal('<h2>Вернуть пример?</h2><p>Введённые суммы заменятся исходными значениями.</p>'+btn('restore','','Вернуть пример','','black'))
 if(a=='restore'){price=costs.map((v,i)=>i===2?panelRate:v[2]).concat(12);save('price',price);dialog.close();render()}
})
document.addEventListener('input',e=>{let i=e.target.dataset.price;if(i!==undefined){price[i]=Math.min(+e.target.max,Math.max(0,+e.target.value||0));calc();save('price',price)}})
document.addEventListener('change',e=>{
 let {key,done:i,price:j}=e.target.dataset
 if(j!==undefined)e.target.value=price[j]
 if(key){if(measuring)toggleMeasure();options[key]=e.target.checked;if($('[data-key="cut"]'))$('[data-key="cut"]').disabled=options.roof;redraw()}
 if(i!==undefined){done[i]=e.target.checked;save('stages',done);e.target.closest('details').querySelector('.num').innerHTML=done[i]?icon('check'):'0'+(+i+1);paint();progress()}})
for(let ev of ['pointerover','pointerout'])document.addEventListener(ev,e=>{let r=e.target.closest('[data-room]');if(!r)return;$$('[data-room="'+r.dataset.room+'"]').forEach(el=>el.classList.toggle('hover',ev==='pointerover'))})
main.addEventListener('wheel',e=>{if(viewer||!e.target.closest('#drawing'))return;e.preventDefault();let b=$('#drawing').getBoundingClientRect();scale(Math.exp(-e.deltaY*.0016),e.clientX-b.left-b.width/2,e.clientY-b.top-b.height/2)},{passive:false})
main.addEventListener('pointerdown',e=>{ignore=false;if(viewer||!e.target.closest('#drawing'))return;drag=[e.clientX,e.clientY,tx,ty,e.pointerId]})
window.addEventListener('pointermove',e=>{if(!drag||drag[4]!=e.pointerId)return;let dx=e.clientX-drag[0],dy=e.clientY-drag[1];if(Math.abs(dx)+Math.abs(dy)>4){ignore=true;tx=drag[2]+dx;ty=drag[3]+dy;move()}})
for(let ev of ['pointerup','pointercancel','blur'])window.addEventListener(ev,()=>{drag=null;setTimeout(()=>ignore=false,100)})
function toggleFull(){
 full=!full
 if(!walking()&&!onPlot())return render()
 main.classList.toggle('full',full)
 const b=$('[data-act="full"]')
 b.title=b.ariaLabel=full?'Выйти из просмотра':'На весь экран'
 b.innerHTML=icon(full?'minimize-2':'maximize-2')
 paint()
}
window.addEventListener('keydown',e=>{if(dialog.open)return;if(e.key=='Escape'){if(measuring){toggleMeasure();return}if($('.popover')&&!$('.popover').hidden){$('.popover').hidden=true;return}if(full)toggleFull();else if(walking())goto(0,1);else if(onPlot())goto(0);else if(sel>=0)select(-1)}if(!walking()&&!onPlot()&&page<3&&['+','=','-','0'].includes(e.key)&&!e.metaKey&&!e.ctrlKey)e.key=='0'?reset():scale(e.key=='-'?.8:1.25)})
window.addEventListener('resize',move)
window.addEventListener('hashchange',()=>goto(...route(),true))
goto(page,mode,true)
function toggleMeasure(){
 measuring=!measuring;points=[]
 $('.measure')?.classList.toggle('on',measuring)
 $('#drawing')?.classList.toggle('measuring',measuring)
 $('#measurement')?.remove()
 $('#toast').textContent=measuring?'Выберите две точки на плане':''
}
function measure(e){
 let svg=$('.sheet'),matrix=svg.getScreenCTM(),{x,y}=new DOMPoint(e.clientX,e.clientY).matrixTransform(matrix.inverse()),unit=1/matrix.a
 if(points.length===2)points=[]
 let snap=rooms.flatMap(r=>r.p).concat([[0,0],[0,800],[1250,0],[1250,800]])
 let d=Math.min(14,11*unit),raw=[x,y]
 for(let p of snap){let len=Math.hypot(p[0]-x,p[1]-y);if(len<d){d=len;raw=p}}
 if(e.shiftKey&&points.length){let [a,b]=points[0];if(Math.abs(a-x)>Math.abs(b-y))raw[1]=b;else raw[0]=a}
 points.push(raw)
 let str=points.map(([a,b])=>'<circle cx="'+a+'" cy="'+b+'" r="'+5*unit+'" fill="#d94b17" stroke="white" stroke-width="'+unit*1.6+'"/>').join('')
 if(points.length===2){
 let [[x,y],[a,b]]=points,dist=fmt(Math.hypot(x-a,y-b)*10,0)+' мм'
 let mx=(x+a)/2,my=(y+b)/2-18*unit
 str=P('M'+x+' '+y+'L'+a+' '+b,'#d94b17',unit*2.5)+str+R(mx-unit*48,my-unit*13,unit*96,unit*26,'#242827',unit*5)+T(mx,my+unit*5,dist,unit*14,'white',600)
 $('#toast').textContent='≈ '+dist+' · Нажмите для нового замера'
 }else $('#toast').textContent='Укажите вторую точку'
 $('#measurement')?.remove();svg.insertAdjacentHTML('beforeend','<g id="measurement" pointer-events="none">'+str+'</g>')
}
let pinch
function gap(ev){let[a,b]=ev.touches;return Math.hypot(a.clientX-b.clientX,a.clientY-b.clientY)}
main.addEventListener('touchstart',ev=>{if(viewer||ev.touches.length!==2||!ev.target.closest('#drawing'))return;pinch=gap(ev);drag=null;ignore=true},{passive:true})
main.addEventListener('touchmove',ev=>{if(!pinch||ev.touches.length!==2)return;let a=gap(ev),r=$('#drawing').getBoundingClientRect(),[p,q]=ev.touches;scale(a/pinch,(p.clientX+q.clientX-r.left-r.right)/2,(p.clientY+q.clientY-r.top-r.bottom)/2);pinch=a},{passive:true})
main.addEventListener('touchend',()=>{pinch=0})


const devices=['Отопление','Бойлер','Плита и духовка','Стиральная машина','Чайник','Свет, вентиляция и прочее']
let loadScenario=read('load',[15,6,2,4,2,2,.8]),running=read('running',[true,true,true,false,true,true])
function power(){
 const field=i=>'<input type="number" step="0.1" min="0" max="500" aria-label="'+(devices[i-1]||'Лимит')+' в кВт" value="'+loadScenario[i]+'" data-load="'+i+'">'
 modal('<h2>Одновременная нагрузка</h2><p>Пример в кВт. Введите лимит из технических условий и мощности по паспортам. Отметьте приборы, которые могут работать вместе.</p><div class="kw"><b>Лимит по ТУ</b>'+field(0)+'</div>'+devices.map((n,i)=>'<div class="kw"><label><input type="checkbox" data-running="'+i+'" '+(running[i]?'checked':'')+'>'+n+'</label>'+field(i+1)+'</div>').join('')+'<div id="result"></div><p>Это сумма выбранных нагрузок. Подбор отопления, расчёт фаз, пусковых токов, кабелей и аппаратов защиты выполняет проектировщик.</p>','powerbox')
 watts()}
function watts(){let n=loadScenario.slice(1).reduce((a,v,i)=>a+(running[i]?v:0),0),d=loadScenario[0]-n
 $('#result').textContent=fmt(n)+' кВт · '+(d<-.001?'Превышение ':'Запас ')+fmt(Math.abs(d))+' кВт'
 $('#result').className=d<-.001?'alert':''}
dialog.addEventListener('input',e=>{let {load:i,running:j}=e.target.dataset
 if(i!==undefined){loadScenario[i]=Math.max(0,Math.min(+e.target.value||0,500));save('load',loadScenario);watts()}
 if(j!==undefined){running[j]=e.target.checked;save('running',running);watts()}})
dialog.addEventListener('change',e=>{let {load:i}=e.target.dataset;if(i!==undefined)e.target.value=loadScenario[i]})

