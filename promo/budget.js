import {costs} from '../data.js'
import {grossWall,panelRate} from '../geometry.js'

const format=(v,d=0)=>v.toLocaleString('ru-RU',{minimumFractionDigits:d,maximumFractionDigits:d})
const base=[0,1,2,3,4,5,6,10]
const networks=[...base,7,9]
export const choices=[
 ['Закрытый контур','Проект, плита, стены и перегородки, крыша, окна, входная дверь, фасад и крыльцо.',base],
 ['С инженерией','Весь закрытый контур, наружные сети, электрика, вода, отопление и вентиляция.',networks],
 ['С отделкой','Дом с инженерией, отделкой стен и пола, межкомнатными дверями и сантехникой.',[...networks,8]]
]
export const extras=[
 ['Терраса 12,7 м²','Деревянный настил у гостиной, как на визуализации.',6800],
 ['Встроенная кухня','Шкафы и столешница по плану кухни, без техники.',9500]
]
export function estimate(pack,opts=[]){
 const rows=choices[pack][2].map(i=>[costs[i][0],i===2?Math.ceil(grossWall/3.5)*panelRate:costs[i][2]])
 const raw=rows.reduce((sum,[,n])=>sum+n,0)
 const total=Math.round(raw*1.12/100)*100
 rows.push(['Резерв 12% с округлением итога',total-raw])
 let sum=total
 for(const i of opts){sum+=extras[i][2];rows.push([extras[i][0],extras[i][2]])}
 return {rows,sum}
}
export function budget(show){
 const q=s=>document.querySelector(s)
 const label=(title,desc,amount,i,extra=false)=>'<label><input type="'+(extra?'checkbox':'radio')+'" name="'+(extra?'addition':'pack')+'" value="'+i+'" '+(!extra&&!i?'checked':'')+'>'+title+'<b>'+(extra?'+ ':'')+format(amount)+' BYN</b><span>'+desc+'</span></label>'
 const start=format(estimate(0).sum)
 q('[data-base]').textContent=q('[data-start]').textContent=start
 q('[data-example=base]').textContent='Закрытый контур · '+start+' BYN'
 q('[data-example=deck]').textContent=extras[0][0]+' · +'+format(extras[0][2])+' BYN'
 q('[data-example=total]').textContent=format(estimate(0,[0]).sum)+' BYN'
 q('#packages').innerHTML=choices.map(([t,d],i)=>label(t,d,estimate(i).sum,i)).join('')
 q('#options').innerHTML=extras.map(([t,d,n],i)=>label(t,d,n,i,true)).join('')
 let pack,opts,amount,rows,address='',comment='',site='Участок выбран'
 function refresh(){
  pack=+q('[name=pack]:checked').value
  opts=[...document.querySelectorAll('[name=addition]:checked')].map(e=>+e.value)
  const calc=estimate(pack,opts);amount=calc.sum;rows=calc.rows
  const additions=opts.length?'Дополнительно — '+opts.map(i=>extras[i][0].toLowerCase()).join(', ')+'.':'Терраса и кухня рассчитываются отдельно.'
  q('#print-cost').innerHTML='<div><h3>'+choices[pack][0]+'</h3><b>'+format(amount)+' BYN</b></div><p>'+choices[pack][1]+' '+additions+'</p><p>Включены доставка и резерв 12% на основную комплектацию. Показаны эскиз и пример цены. Участок, благоустройство и свободно стоящая мебель в расчёт не входят.</p>'
  q('#money').textContent=format(amount)+' BYN'
  q('#per').textContent=format(amount/100)+' BYN за м² по внешнему контуру'
 }
 q('#print').onclick=()=>window.print()
 q('#cost').addEventListener('change',refresh)
 refresh()
 function makeText(){
  return ['Здравствуйте! Хочу уточнить стоимость дома «Бор 100».','Комплектация — '+choices[pack][0].toLowerCase()+'.',site,address&&'Район — '+address,comment,'Вопросы для встречи',...questions(),'Предварительная смета в BYN',...rows.map(([t,v])=>t+' — '+format(v)),'Итого около '+format(amount)+' BYN.','Прошу уточнить состав работ, цену и сроки.'].filter(Boolean).join('\n')
 }
 function download(){
  const url=URL.createObjectURL(new Blob(['\ufeff'+makeText()],{type:'text/plain;charset=utf-8'}))
  const a=document.createElement('a');a.href=url;a.download='Бор-100 — расчёт и заявка.txt';a.click();setTimeout(()=>URL.revokeObjectURL(url),5000)
 }
 q('.breakdown').onclick=()=>{
  const inner=show('<h3>'+choices[pack][0]+'</h3><p>Ориентировочная смета в белорусских рублях по проекту на плите.</p>'+rows.map(([t,n])=>'<div class="row">'+t+'<b>'+format(n)+'</b></div>').join('')+'<div class="row">Всего<b>'+format(amount)+' BYN</b></div><p>Резерв учитывается в основной комплектации. Итог по ней округлён до сотен рублей. Дополнения рассчитаны отдельно.</p><button class="cta gold" id="save">Скачать расчёт</button>')
  inner.querySelector('#save').onclick=download
 }
 function questions(){
  return [site==='Участок выбран'?'Как лучше расположить дом и подъезд на моём участке?':'Какие данные об участке собрать до покупки?',
   pack===0?'Какие работы ещё нужны до переезда?':'Какие подключения к сетям учтены в смете?',
   opts.includes(0)?'Где расположить террасу с учётом солнца?':'Можно ли добавить террасу позднее?',
   'Какой график оплаты, приёмки и гарантийного обслуживания вы предлагаете?']
 }
 q('#brief').onclick=q('#prepare').onclick=()=>{
  const inner=show('<h3>Вопросы для встречи</h3><p>Бор 100 · '+[choices[pack][0],...opts.map(i=>extras[i][0])].join(' · ')+'<br>Ориентир — '+format(amount)+' BYN</p><label>Участок<select><option>Участок выбран</option><option>Пока ищу участок</option></select></label><label>Где планируете строить?<input placeholder="Например, Минский район" maxlength="160"></label><label>Что хотите уточнить?<textarea rows="3" placeholder="Изменения планировки, участок, сроки…"></textarea></label><details><summary>Вопросы для архитектора</summary><ul></ul></details><small>Демо. Вопросы, пожелания и смету можно сохранить или скопировать. Данные никуда не отправляются.</small><button class="cta gold" id="copy">Скопировать заявку</button><button class="cta" id="save">Скачать текст со сметой</button><small role="status"></small>')
  const field=inner.querySelector('input'),note=inner.querySelector('textarea'),status=inner.querySelector('[role=status]')
  const stage=inner.querySelector('select')
  function refreshQuestions(){inner.querySelector('ul').innerHTML=questions().map(t=>'<li>'+t+'</li>').join('')}
  field.value=address;note.value=comment;stage.value=site
  stage.onchange=()=>{site=stage.value;refreshQuestions()}
  refreshQuestions()
  inner.oninput=()=>{address=field.value.trim();comment=note.value.trim();status.textContent=''}
  inner.querySelector('#save').onclick=download
  inner.querySelector('#copy').onclick=async()=>{
   try{await navigator.clipboard.writeText(makeText());status.textContent='Заявка и смета скопированы.'}
   catch{
    const box=document.createElement('textarea');box.value=makeText();inner.append(box);box.select()
    if(document.execCommand('copy')){box.remove();status.textContent='Заявка и смета скопированы.'}
    else status.textContent='Текст выделен. Скопируйте его с помощью клавиатуры.'
   }
  }
 }
}
