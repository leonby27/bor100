import {levels,level,setLevel,openRoom} from './house108/readiness.js'
import {lotSize} from './garden/layout.js'
import * as standard from './house108/stage.js'
import {roomHover} from './house108/roomHover.js'
import {editor} from './house108/editor.js'
import {spots} from './walkPlan.js'
import {initHeader} from './site/header.js'
import {gardenView, gardenWorkspace} from './garden/viewer.js'
import {walk,walkPanel,walkControls} from './walk.js'
import {cad} from './cad.js'
import {createIcons,RectangleGoggles,Undo2,Redo2,RotateCw,Trees,Box,House,PanelsTopLeft,Layers,Maximize2,Minimize2,Plus,Minus,Scan,ChevronDown,ChevronRight,ChevronLeft,Download,X,Armchair,BedDouble,Baby,Monitor,ShowerHead,DoorOpen,WashingMachine,Footprints,FileText,Droplets,RotateCcw,Move3d,SquareDashed,Printer,Info,Ruler,Eye,Shirt,Bath,Toilet,Package} from 'lucide'
import {fmt} from './geometry.js'
import {T,P,R} from './drawing.js'
import * as standardPlan from './house108/plan.js'
import {display,glb} from './house108/overview.js'
export function mount(wide){
const {area,span,stage}=wide||standard
const {shownRooms,plan,planBox}=wide||standardPlan
const $=q=>document.querySelector(q), $$=q=>[...document.querySelectorAll(q)], main=$('main'), dialog=$('dialog')
const icons={RectangleGoggles,Undo2,Redo2,RotateCw,Trees,Box,House,PanelsTopLeft,Layers,Maximize2,Minimize2,Plus,Minus,Scan,ChevronDown,ChevronRight,ChevronLeft,Download,X,Armchair,BedDouble,Baby,Monitor,ShowerHead,DoorOpen,WashingMachine,Footprints,FileText,Droplets,RotateCcw,Move3d,SquareDashed,Printer,Info,Ruler,Eye,Shirt,Bath,Toilet,Package}
function icon(name){return '<i data-lucide="'+name+'"></i>'}
function paint(){createIcons({icons,attrs:{width:19,height:19,'stroke-width':1.75}})}
initHeader()
let rooms=shownRooms()
const picker=$('.finish-picker:not(.width-picker)')
const summary=picker.querySelector('summary')
function updatePicker(){
 summary.querySelector('strong').textContent=level.title
 picker.querySelector('div').innerHTML=levels.map(({id,label,description},i)=>
  `<button type="button" value="${id}" aria-pressed="${level.id===id}"><b>0${i+1}</b><span>${label}<small>${description}</small></span></button>`).join('')
}
function finishURL(){
 const url=new URL(location.href)
 if(level.furnished)url.searchParams.delete('finish')
 else url.searchParams.set('finish',level.id)
 return url
}
updatePicker()
picker.addEventListener('click',e=>{
 const button=e.target.closest('button')
 if(!button)return
 picker.open=false
 summary.focus({preventScroll:true})
 if(button.value===level.id)return
 const previous=viewer?.snapshot?.()
 releaseParked()
 setLevel(button.value)
 if(level.furnished)options.furn=true
 updatePicker()
 // Some browsers restrict changing the query of a local file.
 try{history.replaceState(null,'',finishURL())}catch{}
 rooms=shownRooms()
 sel=-1
 if(mode==='3d'&&viewer){
  $('aside').innerHTML=sidebar()
  $('.layers').innerHTML=layers()
  viewer.update()
  paint()
 }else render(previous)
})
document.addEventListener('pointerdown',e=>{if(!picker.contains(e.target))picker.open=false})
picker.addEventListener('focusout',e=>{if(e.relatedTarget&&!picker.contains(e.relatedTarget))picker.open=false})
window.addEventListener('keydown',e=>{
 if(e.key==='Escape'&&picker.open){
  e.stopImmediatePropagation()
  picker.open=false
  summary.focus()
 }
},true)
const stageSwitch=$('.stage-switch')
for(const button of stageSwitch.querySelectorAll('button')){
 button.setAttribute('aria-pressed',String(button.value===stage))
 button.onclick=()=>{
  if(button.value===stage)return
  const url=finishURL()
  if(button.value!=='108')url.searchParams.set('stage',button.value)
  else url.searchParams.delete('stage')
  url.hash=mode
  location.assign(url)
 }
}

const views=[
 ['plan','План','panels-top-left'],['3d','3D-модель','box'],
 ['garden','Участок','trees'],['walk','Прогулка','footprints']
]
function route(){
 const name=location.hash.slice(1).split('/')[0]
 if(views.some(([key])=>key===name))return name
 if(location.hash)history.replaceState(null,'',location.href.split('#')[0])
 return 'plan'
}
let mode=route()
const walking=()=>mode==='walk'
const onPlot=()=>mode==='garden'
let measuring=false,points=[],sel=-1,zoom=1,tx=0,ty=0,viewer,full=false,viewBox='',drag=null
let eyeHeight=read('eyeHeight',169)
let options={names:true,furn:true,dims:true,roof:false,cut:true}
const roomI=['armchair','bed-double','baby','monitor','shower-head','door-open','washing-machine','footprints','package','bath','shirt','toilet']
function btn(act,ic='',label='',title='',classes=''){return '<button class="'+classes+'" data-act="'+act+'" '+(title?'aria-label="'+title+'" title="'+title+'"':'')+'>'+(ic?icon(ic):'')+label+'</button>'}
function read(k,d){try{return JSON.parse(localStorage.getItem('bor-'+k))??d}catch{return d}}
function save(k,d){try{localStorage.setItem('bor-'+k,JSON.stringify(d))}catch{}}
const info=t=>'<div class="info">'+icon('info')+'<span>'+t+'</span></div>'
const head=(k,t)=>'<div class="kicker">'+k+'</div><h2>'+t+'</h2>'

const roomIcons=[wide?'baby':'bed-double',area===144?'baby':'monitor',wide?'toilet':'bed-double','package','footprints','armchair','door-open','footprints','bed-double','monitor','bath','shirt',null,null,null,'toilet']
const gardenLink='<a class="garden-link" href="#garden">'+icon('trees')+'Участок в 3D · '+lotSize+icon('chevron-right')+'</a>'
function sidebar(){
 if(walking())return walkPanel(eyeHeight,roomI,icon,wide)+gardenLink
 if(sel>=0){
  const r=rooms.find(r=>r.i===sel)
  return btn('back','chevron-left','Все помещения','','back')+head('Бор '+area+' · 01В',r.name)+
   '<div class="big">'+fmt(r.area,2)+' м²</div><h3>'+r.size+'</h3>'+(r.extra?'<p>'+r.extra+'</p>':'')+
   btn('visit','footprints','Войти в комнату','','garden-link')
 }
 const list=rooms.map(({i,area,name})=>`<button class="row" data-room="${i}">${icon(roomIcons[i])}<span>${name}</span><b>${fmt(area,2)} м²</b>${icon('chevron-right')}</button>`).join('')
 return `<div class="titleline"><h2>Бор ${area}</h2><span class="country">Планировка 01В</span></div>
  <div class="facts"><div><strong>${area} м²</strong>По контуру</div><div><strong>${span/100} × ${wide?8:6} м</strong>Габариты</div><div><strong>1</strong>Этаж</div></div>
  <div class="break"></div><div class="titleline"><h3>Помещения</h3><b class="muted">${rooms.length}</b></div>
  <div class="roomlist">${list}</div><div class="sum"><span>Внутри стен</span><strong>${fmt(rooms.reduce((sum,r)=>sum+r.area,0),2)} м²</strong></div>`+
  gardenLink+info(mode==='3d'?'Перетащите дом, чтобы повернуть его. В слоях можно показать кровлю и изменить высоту стен.':'Размеры указаны в миллиметрах. Выберите комнату на плане или в списке.')
}
function layers(){
let keys=mode==='3d'?['roof','cut','furn']:['furn','names','dims'],labels={roof:'Кровля',cut:'Срез стен',furn:'Мебель',names:'Подписи',dims:'Размеры'}
if(!level.furnished)keys=keys.filter(k=>k!=='furn')
return btn('layers','layers','<span>Слои</span>'+icon('chevron-down'),'Настроить слои','pill')+'<div class="popover" hidden>'+keys.map(k=>'<label><input type="checkbox" data-key="'+k+'" '+(options[k]?'checked':'')+(k=='cut'&&options.roof?' disabled':'')+'>'+labels[k]+'</label>').join('')+'</div>'}

function workspace(){
 const buttons=views.map(([key,title,ic])=>btn(key,ic,title,'',key===mode?'active':'')).join('')
 const bar='<div class="top"><div class="tabs">'+buttons+'</div>'
 if(onPlot())return gardenWorkspace(bar+'</div>',btn,icon,wide)
 if(walking())return '<section class="canvas walk">'+bar+'</div><div id="drawing"></div>'+walkControls(btn,full,wide)+'</section><aside class="walk-panel">'+sidebar()+'</aside>'

 const isPlan=mode==='plan'
 const compass='<div class="compass">С<svg style="transform:rotate(90deg)" width="30" height="34" viewBox="0 0 32 36"><path d="M16 3L5 31 16 24 27 31Z" fill="#fff" stroke="#353c3c" stroke-width="1.6"/><path d="M16 3L5 31 16 24Z" fill="#353c3c"/></svg></div>'
 const zoomBar='<div class="zoom">'+btn('minus','minus','','Уменьшить')+'<button data-act="reset" title="Исходный масштаб" id="percent">100%</button>'+btn('plus','plus','','Увеличить')+'<i></i>'+btn('reset','scan','','Вписать')+'</div>'
 const tools=isPlan?btn('measure','ruler','','Измерить расстояние','pill measure')+'<div class="scale"><div>0<span>1</span>2 м</div><em></em></div>':'<span class="hint">Перетащите для вращения</span>'
 return '<section class="canvas">'+bar+'<div class="layers">'+layers()+'</div></div><div id="drawing"></div>'+
  (isPlan?(wide?compass.replace('90deg','-90deg'):compass):'')+'<div class="bottom">'+zoomBar+tools+btn('full',full?'minimize-2':'maximize-2','',full?'Выйти из просмотра':'На весь экран','pill')+'</div></section><aside class="house-info">'+sidebar()+'</aside>'
}
function svgstr(s,v){return '<svg xmlns="http://www.w3.org/2000/svg" font-family="Inter, Arial, sans-serif" viewBox="'+v+'" preserveAspectRatio="xMidYMid meet" class="sheet">'+s+'</svg>'}
function walkIndex(spot){
 if(spot==='vr')return spots.living
 return wide?.aliases[spot]??spots[spot]??rooms.find(r=>r.i===Number(spot))?.i
}
function redraw(previous){
 let el=$('#drawing');if(!el)return
 viewer?.dispose();viewer=null
 if(walking()){
   try{
     const spot=location.hash.split('/')[1]
     if(spot==='edit'&&level.furnished){
       history.replaceState(null,'','#walk/living')
       dialog.addEventListener('close',()=>{if(!viewer&&walking())render()},{once:true})
       openEditor()
       return
     }
     viewer=walk(el,eyeHeight,h=>{eyeHeight=h;save('eyeHeight',h)},previous,wide)
     const index=walkIndex(spot)
     if(index!==undefined)viewer.visit(index)
   }
   catch(e){el.innerHTML='<div class="error">Для прогулки нужен WebGL 2. Откройте проект в браузере с аппаратным ускорением.</div>';console.warn(e)}
   return
 }
 if(mode==='3d'){try{viewer=display(el,options,z=>$('#percent').textContent=Math.round(z*100)+'%',wide);return}catch(e){el.innerHTML='<div class="error">Для 3D нужен WebGL 2. Скачайте GLB через меню экспорта или откройте план.</div>';console.warn(e);return}}

 viewBox=planBox(options.dims)
 el.innerHTML=svgstr(plan({...options,sel}),viewBox)
 roomHover(el.querySelector('.sheet'),rooms)
 move()
}
function move(){if(!$('.sheet'))return
 $('.sheet').style.transform='translate('+tx+'px,'+ty+'px) scale('+zoom+')';$('#percent').textContent=Math.round(zoom*100)+'%'
 if($('.scale')){let [, ,w,h]=viewBox.split(' ').map(Number),el=$('#drawing'),meters=zoom>2?1:zoom<.75?4:2;let d=Math.min(el.clientWidth/w,el.clientHeight/h)*100*zoom*meters;$('.scale').style.width=d+'px';$('.scale div').innerHTML='0<span>'+fmt(meters/2,meters==1?1:0)+'</span>'+meters+' м'}}
function reset(){zoom=1;tx=ty=0;viewer?.home?.();move()}

// Keep at most one recent 3D view, only while switching directly between
// the plot and walk. Never reuse a view after layout edits or renderer changes.
let parked,parkTimer,activeMode
function releaseParked(){
 clearTimeout(parkTimer)
 parked?.viewer.dispose()
 parked=null
}
function swapView(){
 const spot=location.hash.split('/')[1]
 const switching=mode==='garden'&&activeMode==='walk'||mode==='walk'&&activeMode==='garden'&&spot!=='edit'
 const reuse=switching&&parked?.mode===mode&&
   (!walking()||parked.viewer.classic===location.hash.endsWith('/classic'))
 const previous=reuse?parked:null
 if(reuse)parked=null
 releaseParked()
 if(switching&&viewer?.pause?.()){
   parked={mode:activeMode,viewer,nodes:[...main.childNodes]}
   parkTimer=setTimeout(releaseParked,45000)
 }else viewer?.dispose()
 viewer=null
 activeMode=mode
 if(!previous)return false
 main.replaceChildren(...previous.nodes)
 viewer=previous.viewer
 const toggle=$('[data-act="full"]')
 toggle.title=toggle.ariaLabel='На весь экран'
 toggle.innerHTML=icon('maximize-2')
 viewer.resume(walking()?walkIndex(spot):spot)
 return true
}
function render(previous){
 for(const link of $$('.site-links a[href^="#"]')){
  if(link.hash==='#'+mode)link.setAttribute('aria-current','page')
  else link.removeAttribute('aria-current')
 }
 document.title='Бор '+area+' · '+views.find(([key])=>key===mode)[1]
 measuring=false;points=[];drag=null;$('#toast').textContent=''
 zoom=1;tx=ty=0
 $('#export').innerHTML=icon('download')+'<span>Экспорт</span>'
 $('#export').ariaLabel='Экспорт'
 main.className=full?'full':''
 if(swapView()){paint();return}
 main.innerHTML=workspace()
 $('.top .tabs .active').setAttribute('aria-current','page')
 if(onPlot())viewer=gardenView(main,previous,wide)
 else redraw(previous)
 paint()
}
function select(i){sel=i;$$('.room').forEach(e=>e.classList.toggle('chosen',+e.dataset.room===sel));$('aside').innerHTML=sidebar();$('aside').scrollTop=0;paint()
 if(innerWidth<=820&&i!==-1)$('aside').scrollIntoView({behavior:'smooth'})}
function modal(str,cls=''){viewer?.stop?.();dialog.className=cls;dialog.innerHTML='<div class="modal">'+btn('close','x','','Закрыть','close')+str+'</div>';if(!dialog.open)dialog.showModal();paint()}
function download(name,data,type){let url=URL.createObjectURL(new Blob([data],{type})),a=document.createElement('a');a.href=url;a.download='Бор-'+area+'-'+stage+'-'+(level.furnished?'':level.id+'-')+name;a.click();setTimeout(()=>URL.revokeObjectURL(url),20000);dialog.close()}
function openEditor(){
 if(!walking()||dialog.open)return
 viewer?.stop()
 editor(dialog,paint,(room,target,saved)=>{
   render()
   viewer.visit(room,wide?[1200-target[0],...target.slice(1)]:target)
   if(!saved)$('#toast').textContent='Браузер запретил сохранение. Скачайте JSON в редакторе.'
 },wide)
}

function goto(key,fromHistory=false){
 const hash=key==='plan'?'':'#'+key
 if(!fromHistory&&location.hash!==hash)history.pushState(null,'',hash||location.href.split('#')[0])
 mode=key;sel=-1;full=false;render()
 window.scrollTo(0,0)
}
function scale(f,x=0,y=0){if(viewer)return viewer.scale?.(f)
 let z=Math.min(5,Math.max(.45,zoom*f));tx=x+(tx-x)*z/zoom;ty=y+(ty-y)*z/zoom;zoom=z;move()}
let ignore=false
document.addEventListener('click',async e=>{
 let r=e.target.closest('[data-room]'),a=e.target.closest('[data-act]')?.dataset.act
 if(!e.target.closest('.layers')&&$('.popover'))$('.popover').hidden=true
 if(e.target===dialog)dialog.close()
 if(measuring&&e.target.closest('#drawing')&&!ignore){measure(e);return}if(r&&(!ignore||e.detail==0)){if(full){full=false;main.className='';reset()}select(sel==r.dataset.room?-1:+r.dataset.room)}
 if(!a)return

 if(views.some(([key])=>a===key))goto(a)
 if(a==='visit')location.hash='walk/'+sel
 if(a==='terrace'){location.hash='walk/terrace'}
 if(a==='furniture')openEditor()
 if(a==='toGarden')viewer?.visit?.(wide?spots.terrace:spots.garden)
 if(a==='entrance')viewer?.visit?.()
 if(a=='back')select(-1)
 if(a=='measure')toggleMeasure();if(a=='plus'||a=='minus')scale(a=='plus'?1.25:.8)
 if(a=='reset')reset()
 if(a=='full')toggleFull()
 if(a=='layers')$('.popover').hidden=!$('.popover').hidden

 if(a==='close')dialog.close()
 if(a==='export')modal(`<h2>Экспорт · Бор ${area}</h2>`+
  btn('svg','ruler','План этажа · SVG','','link')+
  btn('dxf','square-dashed','План в миллиметрах · DXF','','link')+
  btn('glb','box','Модель дома · GLB','','link')+
  btn('print','printer','Печать / PDF','','link')+'<p>Предварительный проект. Размеры нужно проверить до строительства.</p>')
 if(a==='dxf')download('план.dxf',cad(wide),'application/dxf')
 if(a==='svg'){
  const layers=mode==='plan'?options:{dims:true}
  download('план.svg',svgstr(plan(layers),planBox(layers.dims)),'image/svg+xml')
 }
 if(a=='glb'){try{download('дом.glb',await glb(wide),'model/gltf-binary')}catch(err){modal('<p>Не удалось создать файл модели. Попробуйте открыть проект в Chrome.</p>');console.error(err)}}

 if(a==='print'){dialog.close();reset();window.print()}
})
document.addEventListener('change',e=>{
 const key=e.target.dataset.key
 if(!key)return
 if(measuring)toggleMeasure()
 options[key]=e.target.checked
 if($('[data-key="cut"]'))$('[data-key="cut"]').disabled=options.roof
 if(viewer?.update)viewer.update()
 else redraw()
})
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
window.addEventListener('keydown',e=>{if(dialog.open)return;if(e.key=='Escape'){if(measuring){toggleMeasure();return}if($('.popover')&&!$('.popover').hidden){$('.popover').hidden=true;return}if(full)toggleFull();else if(walking())goto('3d');else if(onPlot())goto('plan');else if(sel>=0)select(-1)}if(!walking()&&!onPlot()&&['+','=','-','0'].includes(e.key)&&!e.metaKey&&!e.ctrlKey)e.key=='0'?reset():scale(e.key=='-'?.8:1.25)})
window.addEventListener('resize',move)
window.addEventListener('hashchange',()=>{
 // History entries for other views may predate the current readiness choice.
 const url=finishURL()
 if(url.href!==location.href)try{history.replaceState(null,'',url)}catch{}
 const next=route(),spot=location.hash.split('/')[1]
 if(next==='walk'&&walking()&&spot!=='edit'&&viewer?.classic===location.hash.endsWith('/classic')&&!dialog.open){
  viewer.visit(walkIndex(spot))
  return
 }
 goto(next,true)
})
goto(mode,true)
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
 const snap=wide?wide.corners():level.divided?standardPlan.corners:standardPlan.corners.filter(([x,y])=>
  [openRoom.x-20,openRoom.x,openRoom.x+openRoom.w,openRoom.x+openRoom.w+20].includes(x)&&[0,20,580,600].includes(y))
 let d=Math.min(14,11*unit),raw=[x,y]
 for(let p of snap){let len=Math.hypot(p[0]-x,p[1]-y);if(len<d){d=len;raw=[...p]}}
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

}
