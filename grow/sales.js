import {estimate} from './estimate.js'
import {readSettings,quoteURL} from './selection.js'
import {open,save} from '../atelier/sections.js'

const q=s=>document.querySelector(s),all=s=>[...document.querySelectorAll(s)]
const names={'36':'36 м²','left':'72 м² · левое крыло','right':'72 м² · правое крыло','108':'108 м²'}
const money=n=>n.toLocaleString('ru-RU',{minimumFractionDigits:2,maximumFractionDigits:2})
const short=n=>Math.round(n).toLocaleString('ru-RU')+' BYN'
const extra=all('.extra-fields input')
const controls=all('.settings select')
const values=()=>Object.fromEntries(controls.map(el=>[el.id,el.value]))
export function restoreSettings(){
 const params=new URL(location.href).searchParams
 const state=readSettings(params)
 for(const el of controls){
  let value=state[el.id]
  if(!params.has(el.id)){
   try{value=sessionStorage.getItem('bor-'+el.id)||value}catch{}
  }
  if([...el.options].some(o=>o.value===value)) el.value=value
 }
}
function planPreview(link){
 const id=link.dataset.pick
 const plan=q('#floor-'+id).content.firstElementChild.cloneNode(true)
 plan.setAttribute('aria-hidden','true')
 plan.querySelectorAll('.room,title').forEach(el=>el.remove())
 plan.querySelectorAll('[id]').forEach(el=>el.id=id+'-'+el.id)
 plan.querySelectorAll('[fill^="url"]').forEach(el=>el.setAttribute('fill',el.getAttribute('fill').replace('#','#'+id+'-')))
 const preview=document.createElement('div')
 preview.append(plan)
 link.querySelector('b').after(preview)
 link.insertAdjacentHTML('beforeend','<strong></strong>')
}
const variants=all('.variants a')
variants.forEach(planPreview)
let goal='108'
const changes={
 left:['Две комнаты с отдельными входами и кладовая. Санузел остаётся в центре.','Заранее предусмотрите проход из гостиной в левое крыло.'],
 right:['Спальня с выходом в сад, кабинет, гардеробная и раздельный санузел.','Обсудите перенос санузла вправо, разводку сетей и расширение прихожей.'],
 '108':['Оба крыла и общая гостиная. Все комнаты предусмотрены в одном проекте.','Оставьте место с обеих сторон. Определите очерёдность крыльев и перенос санузла.']
}
function stages(){
 q('#target').value=goal
 const {partitions,crew,reserve}=values()
 const cost=id=>short(estimate(id,partitions==='yes',crew,+reserve).total)
 for(const el of all('[data-goal]'))el.setAttribute('aria-pressed',el.dataset.goal===goal)
 q('#whole-label').textContent='Сразу '+names[goal]
 q('#whole').textContent='≈ '+cost(goal)
 q('#first').textContent='≈ '+cost('36')
 q('#whole-info').textContent=changes[goal][0]
 q('#later').textContent='Плюс пристройка по отдельной смете. '+changes[goal][1]
 q('#choose-whole').onclick=()=>q('#price [data-pick="'+goal+'"]').click()
}
for(const button of all('[data-goal]'))button.onclick=()=>{goal=button.dataset.goal;stages()}
async function copy(text,status){
 try{
  await navigator.clipboard.writeText(text)
  status.textContent='Скопировано'
 }catch{
  const area=document.createElement('textarea')
  area.readOnly=true
  area.value=text
  status.replaceChildren('Скопируйте выделенный текст',area)
  area.focus()
  area.select()
 }
}
function extras(total){
 const filled=extra.filter(el=>el.value!=='')
 const invalid=extra.some(el=>!el.validity.valid)
 const sum=filled.reduce((v,el)=>v+Number(el.value),total)
 const label=invalid?'Введите целые суммы от 0 до 9 999 999 BYN.':
  'Контур и ваши расходы · '+filled.length+' из 4 статей — '+short(sum)
 q('.budget').textContent=label
 return invalid?null:filled.length?[...filled.map(el=>el.parentElement.textContent+' — '+short(+el.value)),label]:[]
}
let lastStage
export function sales(id,quote){
 const state=values()
 const {partitions,crew,reserve}=state
 const total=short(quote.total)
 const name='Бор '+names[id]
 const link=quoteURL(location.href,id,state)
 if(lastStage!==id&&id!=='36')goal=id
 lastStage=id
 stages()
 for(const el of variants){
  const key=el.dataset.pick
  if(key===id)el.setAttribute('aria-current','true')
  else el.removeAttribute('aria-current')
  el.querySelector('strong').textContent='≈ '+short(estimate(key,partitions==='yes',crew,+reserve).total)
 }
 const settings=controls.map(el=>el.selectedOptions[0].textContent)
 if(+reserve)settings[2]='Резерв '+reserve+' %'
 for(const anchor of all('a[data-link],#rooms a')){
  const target=new URL(anchor.href)
  for(const key in state)target.searchParams.set(key,state[key])
  anchor.href=target.href
 }
 q('#approach').onchange=()=>{
  q('#future').hidden=id!=='36'||!q('#approach').selectedIndex
  q('#target').value=goal
 }
 q('#approach').onchange()
 q('#target').onchange=()=>{goal=q('#target').value;stages()}
 q('#compare .basis').textContent='Тёплый контур за один этап · '+settings.join(' · ')+'. Площади указаны по внешним стенам.'
 q('.plan-cost span').textContent='Тёплый контур · ≈ '+total
 q('#summary').textContent=name+' · ≈ '+total
 q('#copy-result').replaceChildren()
 q('#share').onclick=async()=>{
  const status=q('#copy-result')
  await copy(link,status)
  if(!status.children.length){
   const anchor=document.createElement('a')
   anchor.href=link
   anchor.textContent='Открыть смету'
   anchor.target='_blank'
   anchor.rel='noopener'
   status.append(' · ',anchor)
  }
 }
 extras(quote.total)
 for(const input of extra)input.oninput=()=>extras(quote.total)
 const description=[q('.spec span').textContent,settings[1]].join(' · ')
 const scope='В смету входят материалы контура, фасад и доставка. Отдельно нужно учесть изыскания, рабочий проект, инженерные сети, отделку, террасы и подготовку участка. Расширение дома требует отдельного расчёта.'
 const rows=[...quote.rows,['Итого за контур, BYN',quote.total]]
 const printable=()=>[name,'Минск · Тёплый контур за один этап · Пример в BYN · 29.12.2026',description,q('#laborNote').textContent,...rows.map(([t,v])=>t+' — '+money(v)),scope,...(extras(quote.total)||[]),'Ссылка на расчёт контура',link].join('\n')
 function validExtras(){
  const invalid=extra.find(el=>!el.validity.valid)
  if(!invalid)return true
  q('.extras').open=true
  invalid.focus()
  invalid.reportValidity()
  return false
 }
 q('#estimate').onclick=()=>{
  if(!validExtras())return
  open('Смета в BYN','<p>'+name+'<br>'+description+'</p>'+rows.map(([t,v])=>'<div class="entry">'+t+'<b>'+money(v)+'</b></div>').join('')+'<small>'+scope+'</small><button class="pill" id="save">Скачать смету ↓</button><a href="#brief" class="textlink" id="to-brief">Подготовить запрос подрядчику</a>')
  const items=extras(quote.total)
  if(items.length){
   const note=document.createElement('small')
   note.textContent='Дополнительно в файле будут ваши оценки. '+items.at(-1)
   q('#save').before(note)
  }
  q('#save').onclick=()=>save(printable(),name+' — пример сметы.txt')
  q('#to-brief').onclick=()=>q('dialog').close()
 }
 q('#request').onsubmit=e=>{
  e.preventDefault()
  if(!validExtras())return
  const district=q('#district').value.trim(),question=q('#question').value.trim()
  const plan=q('#approach').selectedIndex
  const target=id==='36'&&plan?names[goal]:names[id]
  const targetName=target.replace(' · ', ', ')
  const text=['Здравствуйте! Прошу рассчитать строительство дома «Бор» площадью '+targetName+'.',district?'Район строительства — '+district+'.':'Участок пока не указан.',q('#approach').value+'.',
   plan?'Прошу отдельно оценить первый модуль и расширение до '+targetName+', включая повторные работы и коммуникации.':'',
   'Уточните, что входит в стоимость, сроки, график платежей, условия гарантии и бюджет до переезда.',question,
   '\nПредварительный расчёт для сравнения',printable()].filter(Boolean).join('\n')
  open('Запрос подрядчику','<textarea class="letter" rows="11" aria-label="Текст запроса"></textarea><button class="pill" id="copy-brief">Скопировать запрос</button><button class="textlink" id="save-brief">Скачать текст ↓</button><div role="status" id="brief-status"></div>')
  const field=q('.letter')
  field.value=text
  q('#copy-brief').onclick=()=>copy(field.value,q('#brief-status'))
  q('#save-brief').onclick=()=>save(field.value,name+' — запрос.txt')
  field.oninput=()=>q('#brief-status').replaceChildren()
 }
}
