import {initHeader} from '../site/header.js'
import {createIcons,ArrowUpRight,ArrowDownRight,ArrowUp,Sun,Moon,PencilRuler,X,Play,Pause,Download} from 'lucide'
import {elevation,wallMap} from './drawings.js'
import {motion} from './motion.js'
const q=s=>document.querySelector(s),all=s=>[...document.querySelectorAll(s)]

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
export function open(title,html){
 q('dialog .body').innerHTML='<div class="tag">Бор &nbsp; / &nbsp; Образец</div><h3 id="modalTitle">'+title+'</h3>'+html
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
q('#passport').onclick=()=>open('Восточная стена',wallMap()+'<p>В01 стоит у северо-восточного угла, слева от первого окна на схеме. Маркировку проверяют при отгрузке и ещё раз перед установкой.</p><div class="entry">Размер по эскизу <b>967 × 2 800 мм</b></div><div class="entry">Толщина <b>174 мм</b></div><div class="entry">Всего на этой стене <b>12 деталей</b></div><small>Проектная схема. Для производства требуется рабочая карта раскроя.</small>')
const milestones=['До закрытия контура','До готовности инженерных сетей','До передачи дома с отделкой']
export const phases=[['Проект',0,2],['Основание',2,5],['Цех',2,4],['Стены и крыша',5,9],['Окна и фасад',9,12],['Инженерия',12,16],['Отделка',16,20]]
const schedule=q('.gantt')
schedule.innerHTML='<div class="weeks"><span>Недели</span><div>'+[1,4,8,12,16,20].map(v=>'<span style="left:'+((v-1)/19*100)+'%">'+v+'</span>').join('')+'</div></div>'+phases.map(([name,a,b],i)=>'<div class="phase"><span>'+name+'</span><div><i style="left:'+a*5+'%;width:'+(b-a)*5+'%;--delay:'+i*90+'ms"></i></div></div>').join('')

export function calendar(names){
 q('.switches').innerHTML=names.map(name=>'<button>'+name+'</button>').join('')
 return pack=>{
  all('.switches button').forEach((el,i)=>el.setAttribute('aria-pressed',i===pack))
  q('[data-weeks]').textContent=phases[pack+4][2]
  q('#milestone').textContent=milestones[pack]
  all('.phase').forEach((el,i)=>el.classList.toggle('off',i>4+pack))
 }
}
export function save(text,filename){
 const a=document.createElement('a')
 a.href=URL.createObjectURL(new Blob(['\ufeff'+text],{type:'text/plain;charset=utf-8'}))
 a.download=filename||'Бор 100 — проект и расчёт.txt';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),3000)
}
icons()
const observer=new IntersectionObserver(items=>items.forEach(e=>{
 if(e.isIntersecting){e.target.classList.add('seen');observer.unobserve(e.target)}
}),{threshold:.13})
all('.intro,.timeline,.pricing,.detail').forEach(el=>observer.observe(el))
