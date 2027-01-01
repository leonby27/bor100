import {hasLeft,hasRight,area,stage,mid,span} from './stage.js'
import {defaults,samePose,sameLayout,restored} from './defaults.js'
import {windows,opening,slide,changedWindow,windowPoint,fits} from './windows.js'
import {applied,save,items,conflict,moved,transform,identity,serialize,parse,routes,rectangles} from './placement.js'
import {ensureCatalogue} from './interior.js'
import {planArt,guides,windowArt} from './planArt.js'
import {roomHover} from './roomHover.js'
import {roomAt} from './layout.js'

export function editor(dialog,paint,done,wide){
 if(!wide)ensureCatalogue()
 const model=wide?.editing()??{hasLeft,hasRight,area,stage,mid,span,defaults,sameLayout,restored,windows,opening,windowPoint,applied,save,items,conflict,moved,serialize,parse,routes,planArt,guides,windowArt,roomAt}
 return openLayout(dialog,paint,done,model)
}
function openLayout(dialog,paint,done,model){
 const {hasLeft,hasRight,area,stage,mid,span,defaults,sameLayout,restored,windows,opening,windowPoint,applied,save,items,conflict,moved,serialize,parse,routes,planArt,guides,windowArt,roomAt}=model
 const $=q=>dialog.querySelector(q)
 const button=(act,icon,label,cls='')=>`<button data-edit="${act}" class="${cls}" title="${label}" aria-label="${label}"><i data-lucide="${icon}"></i><span>${label}</span></button>`
 dialog.className='fp'
 dialog.innerHTML=`<div class="fp-wrap">
  <div class="fp-row fp-top"><div class="fp-title"><small>БОР ${area} &nbsp; / &nbsp; 01В</small><h2>Мебель и окна</h2></div>
  <div class="fp-group">${button('import','file-text','Загрузить')}${button('export','download','Скачать JSON')}<input hidden type="file" accept=".json,application/json"></div>
  ${button('apply','footprints','Применить в 3D','fp-go')}${button('close','x','Закрыть без изменений','fp-icon')}</div>
  <div class="fp-row fp-sub">
    <div class="fp-group fp-zones"><button data-edit="windows">Окна</button>${['Весь дом','Спальни','Гостиная','Правое крыло','Терраса'].map((name,i)=>(i===1&&!hasLeft||i===3&&!hasRight)?'':`<button data-zone="${i}">${name}</button>`).join('')}</div>
    <div class="fp-group">${button('undo','undo-2','Отменить','fp-icon')}${button('redo','redo-2','Повторить','fp-icon')}${button('reset','rotate-ccw','Исходный план')}</div>
  </div>
  <div class="fp-canvas">
   <svg class="fp-art" xmlns="http://www.w3.org/2000/svg" aria-label="План мебели и окон.">${planArt()}<g class="fp-measures" pointer-events="none"></g><g class="fp-windows"></g></svg>
   <div class="fp-group fp-zoom">${button('out','minus','Отдалить','fp-icon')}<button data-edit="fit" title="Вписать план">100%</button>${button('in','plus','Приблизить','fp-icon')}</div>
   <div class="fp-note" role="status"></div>
  </div>
  <div class="fp-row fp-tools">
    <div class="fp-fields" hidden>
      <label>Окно<select class="fp-window-list" aria-label="Выбрать окно">${Array.from(windows.values(),o=>'<option value="'+o.id+'">'+o.name+'</option>').join('')}</select></label>
      ${['От угла','Ширина','Подоконник','Высота'].map((l,i)=>'<label><span>'+l+', см</span><input type="number" step="0.5" min="0" data-field="'+i+'" aria-label="'+l+', см"></label>').join('')}
    </div>
    <div class="fp-info"><strong></strong><div></div></div>
    <div class="fp-gaps"></div>
    <label class="fp-link"><input type="checkbox" checked> <span>Вместе со стульями</span></label>
    <div class="fp-group fp-actions">${button('turn','rotate-cw','Повернуть')}${button('restore','rotate-ccw','На место')}</div>
    <label class="fp-step">Шаг <select><option value="1">1 см</option><option value="5" selected>5 см</option><option value="10">10 см</option></select></label>
  </div>
  <div class="fp-tip">Наведите на комнату, чтобы увидеть размеры. Окна и мебель можно перетаскивать. Стрелки сдвигают предмет, колесо меняет масштаб. Серые предметы закреплены.</div>
 </div>`
 paint();dialog.showModal();dialog.focus({preventScroll:true})
 const art=$('.fp-art'),note=$('.fp-note'),link=$('.fp-link input'),file=$('input[type=file]')
 const clearRoom=roomHover(art,model.spaces)
 const el=id=>$('[data-edit="'+id+'"]')
 const zones=[[900,240,1980,1200],[300,300,740,740],[900,300,745,740],[1500,300,745,740],[1195,-111,1210,410]]
 zones[0]=[mid,216,span+160,1200]
 zones[4]=hasRight?[1195,-145,1210,440]:[910,-145,680,440]
 if(model.zones)zones.splice(0,zones.length,...model.zones)
 let state=applied,selected='sofa',zone=0,cx,cz,scale,drag,pinch,timer
 const undo=[],redo=[],pointers=new Map()
 const picker=$('.fp-window-list'),inputs=[...dialog.querySelectorAll('[data-field]')]
 const tip=$('.fp-tip'),furnitureHint=tip.textContent
 const selectedWindow=()=>windows.get(selected)
 function selection(){
  const ids=[selected]
  if(link.checked)for(const o of items.values())if(o.parent===selected)ids.push(o.id)
  return ids
 }
 function selectWindow(id,zoomToRoom=false){
  selected=id
  if(zoomToRoom){
   const o=selectedWindow()
   zone=([0,1,2,3].includes(o.room)?1:[8,9,10,11].includes(o.room)?3:2)
   if(model.zones)zone=o.zone
   scale=0;view()
  }
  draw()
 }
 function fieldChange(input){
  const o=selectedWindow()
  if(!o)return
  const i=+input.dataset.field,v=opening(state,selected).slice()
  const n=input.valueAsNumber
  if(!Number.isFinite(n)){draw();return}
  v[i]=Math.round(n*2)/2+(i===0?o.origin:0)
  if(i===1&&v[1]<=o.max-o.min)v[0]=Math.min(v[0],o.max-v[1])
  if(!fits(o,v)){
   say(i===1?'Ширина от 30 до '+(o.max-o.min)+' см':i===0?'Отступ от '+(o.min-o.origin)+' до '+(o.max-o.origin-v[1])+' см':'Высота от 30 см. Верх окна до 265 см от пола.',true)
   draw();return
  }
  commit(changedWindow(state,o,v))
 }
 picker.onchange=()=>selectWindow(picker.value,true)
 for(const input of inputs){
  input.onchange=()=>fieldChange(input)
  input.onkeydown=e=>{if(e.key==='Enter'){e.preventDefault();input.blur();dialog.focus({preventScroll:true})}}
 }
 function say(msg='',bad=false){
  clearTimeout(timer);note.textContent=msg;note.classList.toggle('bad',bad)
  if(msg)timer=setTimeout(()=>say(),3500)
 }
 function view(){
  clearRoom()
  const {width:w,height:h}=art.getBoundingClientRect()
  if(!w||!h)return
  const factor=Math.min(w/zones[0][2],h/zones[0][3])
  if(!scale){
   const [x,z,u,v]=zones[zone];cx=x;cz=z
   scale=Math.min(w/u,h/v)/factor
  }
  const a=w/(factor*scale),b=h/(factor*scale)
  cx=Math.max(0,Math.min(1800,cx));cz=Math.max(-300,Math.min(model.depth??600,cz))
  art.setAttribute('viewBox',[cx-a/2,cz-b/2,a,b].join(' '))
  measure()
  el('fit').textContent=Math.round(scale*100)+'%'
  dialog.querySelectorAll('[data-zone]').forEach(b=>b.setAttribute('aria-pressed',+b.dataset.zone===zone))
 }
 const toPlan=(x,y)=>new DOMPoint(x,y).matrixTransform(art.getScreenCTM().inverse())
 function zoom(f,x,y){
  const next=Math.min(9,Math.max(1,scale*f))
  if(next===1){focus(0);return}
  const p=x===undefined?{x:cx,y:cz}:toPlan(x,y)
  cx=p.x+(cx-p.x)*scale/next;cz=p.y+(cz-p.y)*scale/next;scale=next;zone=-1;view()
 }
 function focus(i){
  zone=i;scale=0
  if(i)selected=model.zones?model.focus(i,!!selectedWindow()):selectedWindow()&&i<4?['','win.garden','win.lounge','win.suite'][i]:['','guest','sofa','master','patio960'][i]
  view();draw()
 }
 function measure(poses=state){
  const factor=art.getScreenCTM()?.a
  if(!factor)return
  $('.fp-windows').innerHTML=windowArt(poses,selected,factor)
  if(selectedWindow()){$('.fp-measures').innerHTML='';return}
  const {out,gaps}=guides(selected,poses,factor,link.checked)
  $('.fp-measures').innerHTML=out
  $('.fp-gaps').textContent='Зазоры, см   '+gaps.map((v,i)=>'←↑→↓'[i]+' '+v).join('   ')
 }
 const observer=new ResizeObserver(view);observer.observe(art)
 function draw(poses=state,error=''){
  const group=link.checked
  for(const o of items.values()){
   const [x,z,r]=transform(o,poses[o.id])
   const g=$('[data-piece="'+o.id+'"]')
   g.setAttribute('transform',`translate(${x} ${z}) rotate(${90*r})`)
   g.classList.toggle('picked',o.id===selected)
   g.classList.toggle('linked',group&&o.parent===selected)
  }
  art.classList.toggle('invalid',!!error)
  measure(poses)
  const win=selectedWindow()
  dialog.classList.toggle('editing-window',!!win)
  el('windows').setAttribute('aria-pressed',!!win)
  $('.fp-fields').hidden=!win
  el('undo').disabled=!undo.length;el('redo').disabled=!redo.length
  el('reset').disabled=sameLayout(state)
  el('restore').disabled=selection().every(id=>samePose(state[id],defaults[id]))
  if(win){
   const v=opening(poses,selected)
   picker.value=selected
   for(const [i,input] of inputs.entries()){
    input.value=v[i]-(i===0?win.origin:0)
    input.min=i===0?win.min-win.origin:i===1||i===3?30:0
    input.max=[win.max-win.origin-v[1],win.max-win.min,265-v[3],265-v[2]][i]
   }
   tip.textContent='Тяните за середину окна для перемещения, за оранжевые края для изменения ширины. Отступ считается от '+(win.vertical?'верхней':'левой')+' внутренней грани стены комнаты. Подоконник измеряется от пола.'
   return
  }
  tip.textContent=furnitureHint
  const o=items.get(selected),[x,z,r]=poses[selected]||identity
  const bounds=rectangles(o,poses[selected])
  const span=i=>Math.max(...bounds.map(a=>a[i]+a[i+2]))-Math.min(...bounds.map(a=>a[i]))
  const [baseX,baseZ]=defaults[selected]||identity
  $('.fp-info strong').textContent=o.name
  $('.fp-info div').textContent=span(0)+' × '+span(1)+' см  ·  '+r*90+'°  ·  ΔX '+(x-baseX)+'  ΔY '+(z-baseZ)+' см'
  $('.fp-link').hidden=![...items.values()].some(p=>p.parent===selected)
  $('.fp-link span').textContent=selected==='table'?'Со стульями':['desk','study'].includes(selected)?'Со стулом':'С тумбами'
  el('turn').disabled=selected==='tv'
 }
 function commit(next){
  const error=conflict(next)
  if(error){draw();say(error,true);return}
  if(!sameLayout(next,state)){
   undo.push(state);redo.length=0;state=next
  }
  draw();say()
 }
 function apply(){
  const check=routes(state)
  if(check.error){say(check.error,true);return}
  const saved=save(state),o=items.get(selected),[x,z]=state[selected]||identity
  const win=selectedWindow(),v=win&&opening(state,selected)
  const target=win?[...windowPoint(win,v),v[2]+v[3]/2]:[o.cx+x,o.cz+z],i=win?win.room:roomAt(...target)
  dialog.close()
  done(i<0?5:i,target,saved)
 }
 const step=()=>Number($('.fp-step select').value)
 const shift=(x,z,r=0,edge)=>{
  const o=selectedWindow()
  if(!o)return moved(state,selected,x,z,r,link.checked)
  return changedWindow(state,o,slide(o,opening(state,selected),o.vertical?z:x,edge))
 }
 const actions={
  windows:()=>{if(selectedWindow()){selected='sofa';draw()}else selectWindow(model.zones?model.focus(zone,true):['win.lounge','win.garden','win.lounge','win.suite','win.lounge'][zone]||'win.lounge',zone===4||zone<0)},
  apply,close:()=>dialog.close(),
  turn:()=>{if(!selectedWindow())commit(shift(0,0,1))},
  restore:()=>commit(restored(state,selection())),
  reset:()=>commit(defaults),
  undo:()=>{if(undo.length){redo.push(state);state=undo.pop();say();draw()}},
  redo:()=>{if(redo.length){undo.push(state);state=redo.pop();say();draw()}},
  fit:()=>focus(0),in:()=>zoom(1.34),out:()=>zoom(1/1.34),
  export:()=>{
   const a=document.createElement('a')
   a.href=URL.createObjectURL(new Blob([serialize(state)],{type:'application/json'}))
   a.download='Bor-'+stage+'-01V.json';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),2000)
  },
  import:()=>file.click()
 }
 file.onchange=async()=>{
  if(!file.files[0])return
  try{const p=parse(await file.files[0].text());commit(p);focus(0)}catch(e){say(e instanceof SyntaxError?'Не удалось прочитать JSON':e.message,true)}
  file.value=''
 }
 link.onchange=()=>draw()
 const ctl=new AbortController(),on=(node,event,handler,opts={})=>node.addEventListener(event,handler,{...opts,signal:ctl.signal})
 on(dialog,'click',e=>{
  const b=e.target.closest('button')
  if(!b||drag)return
  if(b.dataset.zone!=null)focus(+b.dataset.zone)
  else actions[b.dataset.edit]?.()
 })
 on(window,'keydown',e=>{
  if(!dialog.open)return
  if(e.target.matches('select,input[type=number]')||drag)return
  const arrows={ArrowUp:[0,-1],ArrowDown:[0,1],ArrowLeft:[-1,0],ArrowRight:[1,0]}
  if(arrows[e.key]){
   e.preventDefault();const [x,z]=arrows[e.key],d=e.shiftKey?1:step()
   commit(shift(x*d,z*d))
  }else if(e.code==='KeyZ'&&(e.ctrlKey||e.metaKey)){e.preventDefault();e.shiftKey?actions.redo():actions.undo()}
  else if(e.code==='KeyR'&&!e.ctrlKey&&!e.metaKey){e.preventDefault();actions.turn()}
 })
 on(art,'wheel',e=>{e.preventDefault();zoom(Math.exp(-e.deltaY*.0018),e.clientX,e.clientY)},{passive:false})
 const distance=()=>{const [a,b]=pointers.values();return Math.max(1,Math.hypot(a[0]-b[0],a[1]-b[1]))}
 on(art,'pointerdown',e=>{
  if(e.button!==0)return
  art.setPointerCapture(e.pointerId)
  pointers.set(e.pointerId,[e.clientX,e.clientY])
  if(pointers.size>1){drag=null;pinch=distance();draw();return}
  const frame=e.target.closest('[data-win]')
  const edge=e.target.closest('[data-edge]')?.dataset.edge
  const id=frame?.dataset.win||e.target.closest('[data-piece]')?.dataset.piece
  if(id)selected=id
  dialog.focus({preventScroll:true})
  const p=toPlan(e.clientX,e.clientY)
  drag={id,edge,p,cx,cz,u:e.clientX,v:e.clientY,k:art.getScreenCTM().a}
  say();draw()
 })
 on(art,'pointermove',e=>{
  if(!pointers.has(e.pointerId))return
  pointers.set(e.pointerId,[e.clientX,e.clientY])
  if(pointers.size>=2){
   const [a,b]=pointers.values(),d=distance()
   zoom(d/pinch,(a[0]+b[0])/2,(a[1]+b[1])/2);pinch=d;return
  }
  if(!drag)return
  if(!drag.id){
   cx=drag.cx-(e.clientX-drag.u)/drag.k;cz=drag.cz-(e.clientY-drag.v)/drag.k;zone=-1;view();return
  }
  const snap=n=>Math.round(n/drag.k/step())*step()
  drag.next=shift(selected==='tv'?0:snap(e.clientX-drag.u),snap(e.clientY-drag.v),0,drag.edge)
  const msg=conflict(drag.next);draw(drag.next,msg);say(msg,true)
 })
 function end(e){
  pointers.delete(e.pointerId)
  const next=drag?.next;drag=null
  if(e.type==='pointerup'&&next)commit(next)
  else draw()
 }
 on(art,'pointerup',end);on(art,'pointercancel',end);on(art,'lostpointercapture',e=>{if(pointers.has(e.pointerId))end(e)})
 on(dialog,'close',()=>{ctl.abort();observer.disconnect();clearTimeout(timer);dialog.className='';dialog.innerHTML=''})
 view();draw()
}
