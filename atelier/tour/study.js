import {walls,voids,grossWall} from '../../geometry.js'
import {panels,ports,floors} from '../../kit/layout.js'
import {calculations} from './calculations.js'
import wasm from './sun.wasm'
import {slider} from './slider.js'

const labels=['Свет','Раскрой','Тепло','Пересечения','Размеры и смета']
const examples=[
 ['Сколько солнца на полу?','Чем темнее оранжевый, тем дольше прямой свет попадает на пол. Поверните дом или измените ширину выхода в сад.','Пример для широты 54° с. ш. Шаг 15 минут. Учитываем стены и проёмы, без облаков, деревьев, рам и свесов.'],
 ['33 детали на листах','Сравните, сколько заготовок уйдёт на наружные стены. Детали одного цвета относятся к одной стене.','Ширина листа 1 250 мм. Без поворота деталей, с зазором между ними. Эскиз раскладки без припусков на обработку.'],
 ['Где уходит тепло?','Сравните теплопередачу через стены и проёмы при разных температурах. Чем ярче участок, тем больше поток на квадратный метр.','Учебная модель Q = U × площадь × разность температур. Внутри +20 °C. Без крыши, пола, вентиляции и мостиков холода.'],
 ['Труба и стык пола','Сместите гильзу водопровода В1 относительно раскладки пола. Красным отмечено пересечение со стыком.','Гильза Ø63 мм. Проверяем только её контур относительно границ панелей. Исходный ввод расположен в П08.'],
 ['Окно в сад','Меняйте ширину и высоту портала в западной стене. На схеме меняются пропорции, рядом — примерная стоимость остекления.','Условная ставка за м². Без монтажа, усиления и фурнитуры. Этот эксперимент не меняет основную смету и чертежи.']
]
const inputs=[
 [['День года',1,365,172,''],['Поворот дома',-180,180,0,'°',5],['Ширина проёма',180,390,300,' см',10]],
 [['Длина листа',2800,3200,2800,' мм',10],['Зазор',0,10,4,' мм']],
 [['На улице',-30,15,-10,' °C'],['U стен',.1,.6,.22,' Вт/(м²·К)',.01],['U проёмов',.6,2.4,1.3,' Вт/(м²·К)',.1]],
 [['Сдвиг по горизонтали',-600,1100,0,' мм',10],['Сдвиг по вертикали',-800,1800,0,' мм',10]],
 [['Ширина',180,390,300,' см',10],['Высота',190,250,235,' см',5],['Цена за м²',150,1000,460,' BYN',10]]
]
const palette=['#b9663c','#495d44','#ac914f','#455b67']
const fmt=(x,n=1)=>x.toLocaleString('ru-RU',{maximumFractionDigits:n})
const date=v=>new Date(Date.UTC(2025,0,v)).toLocaleDateString('ru-RU',{timeZone:'UTC',day:'numeric',month:'long'})
export function study(){
 const root=document.querySelector('#study'),q=s=>root.querySelector(s)
 const nav=q('.t-studies'),form=q('.t-form'),canvas=q('canvas'),ctx=canvas.getContext('2d')
 const note=q('.t-result div')
 let active=-1,worker,running=false,queued=null,seq=0
 const local=calculations()
 function run(job){
   running=true
   if(worker===undefined){
    try{
     const code='const compute=('+calculations.toString()+')(); self.onmessage=e=>self.postMessage(compute(e.data))'
     const url=URL.createObjectURL(new Blob([code],{type:'text/javascript'}))
     worker=new Worker(url);URL.revokeObjectURL(url)
    }catch{worker=null}
   }
   function done(result){
     running=false
     if(job.index===seq)job.paint(result)
     if(queued){const next=queued;queued=null;run(next)}
   }
   if(!worker)return setTimeout(()=>done(local(job.data)),0)
   worker.onmessage=e=>done(e.data)
   worker.onerror=e=>{e.preventDefault();worker.terminate();worker=null;done(local(job.data))}
   worker.postMessage(job.data)
 }
 function request(data,paint){
   const job={index:seq,data,paint}
   if(running)queued=job
   else run(job)
 }
 function show(value,description,legend){
   q('.t-stat').innerHTML=value+'<span>'+description+'</span>'
   note.textContent=legend
   canvas.setAttribute('aria-label',description+'. '+legend)
 }
 function rect(x,y,w,h,color){ctx.fillStyle=color;ctx.fillRect(x,y,w,h)}
 function text(s,x,y,size,color='#242721'){
   ctx.fillStyle=color;ctx.font='550 '+size+'px Inter, Arial';ctx.textAlign='center';ctx.fillText(s,x,y)
 }
 function clear(){ctx.setTransform(1,0,0,1,0,0);ctx.clearRect(0,0,1000,640)}
 function plan(aperture,wallColor,windowColor){
  for(const [i,[axis,a,b,end,t,holes]] of walls.entries()){
   const bar=(start,w,c)=>axis==='x'?rect(start,b,w,t,c):rect(b,start,t,w,c)
   bar(a,end-a,i<4?wallColor:'#73796d')
   for(let [x,w,,,type] of holes){
    if(type==='patio'){x+=(w-aperture)/2;w=aperture}
    bar(x,w,i<4?windowColor:'#e7e5d9')
   }
  }
 }
 function update(){
   seq++
   const [a,b,c]=Array.from(form.querySelectorAll('input'),(el,i)=>{
    const value=+el.value
    form.querySelectorAll('b')[i].textContent=!active&&!i?date(value):fmt(value,2)+inputs[active][i][4]
    return value
   })
   if(active===0){
    request({task:'sun',walls,wasm,day:a,azimuth:b,aperture:c},({grid,accelerated})=>{
     clear()
     let area=0,peak=0
     for(let i=0;i<grid.length;i++){
      const n=grid[i]
      if(n)area+=.01
      peak=Math.max(peak,n)
      rect(i%125*8,Math.floor(i/125)*8,8,8,n?'hsl('+Math.max(14,48-n*1.6)+' 85% '+Math.max(43,83-n*2)+'%)':'#d7dace')
     }
     ctx.scale(.8,.8);plan(c,'#373a34','#99a9a0')
     show(fmt(area)+' м²','получают прямой свет за день','Максимум в одной точке — '+fmt(peak/4,2)+' ч. '+(accelerated?'Расчёт в WebAssembly.':'Расчёт в JavaScript.'))
    })
   }else if(active===1){
    request({task:'pack',panels,length:a,kerf:b},sheets=>{
     clear()
     const scale=Math.min(96/1250,197/a)
     sheets.forEach((parts,i)=>{
      const x=12+i%10*99,y=7+Math.floor(i/10)*212
      rect(x,y,1250*scale,a*scale,'#d0d0c3')
      let z=y
      for(const p of parts){
        rect(x,z,p.w*scale,p.h*scale-1,palette[p.side])
        text(p.id,x+p.w*scale/2,z+26,17,'white')
        z+=(p.h+b)*scale
      }
     })
     const waste=1-panels.reduce((s,p)=>s+p.w*p.h,0)/(sheets.length*1250*a)
     show(sheets.length+' шт.','заготовок на 33 детали','Незанятая площадь — '+fmt(100*waste)+' %. На схеме она показана серым.')
    })
   }else if(active===2){
    clear()
    const delta=20-a,u=(grossWall-voids)*b*delta,v=voids*c*delta
    const hot=k=>'hsl('+Math.max(3,53-k*delta*.82)+' 88% '+Math.max(39,85-k*delta*.64)+'%)'
    ctx.scale(.8,.8);rect(0,0,1250,800,'#dedfd5');plan(300,hot(b),hot(c))
    show(fmt((u+v)/1000,2)+' кВт','через наружные стены и проёмы','Стены — '+fmt(u,0)+' Вт. Проёмы — '+fmt(v,0)+' Вт. Цвета условные.')
   }else if(active===3){
    clear()
    const port=ports[0],x=port.x+a,y=port.y+b
    const p=floors.find(o=>x>=o.x&&x<o.x+o.w&&y>=o.y&&y<o.y+o.h)
    const gap=Math.min(x-p.x,p.x+p.w-x,y-p.y,p.y+p.h-y)-port.sleeve/2
    ctx.scale(.19,.19);ctx.translate(-6400,-120)
    for(const o of floors){
     rect(o.x,o.y,o.w-12,o.h-12,o===p?'#b7c5ad':'#d6d5c9')
     text(o.id,o.x+o.w/2,o.y+395,130)
    }
    ctx.lineWidth=7;ctx.strokeStyle='#222'
    for(const r of [port.sleeve/2,115]){
     ctx.beginPath();ctx.arc(x,y,r,0,2*Math.PI)
     if(r<100){ctx.fillStyle=gap<=0?'#d64119':'#263628';ctx.fill()}
     else ctx.stroke()
    }
    show(fmt(Math.abs(gap))+' мм',gap<=0?'перекрытие стыка':'от гильзы до ближайшего стыка',p.id+' · '+(gap<=0?'Гильза заходит на стык.':'Контур гильзы внутри одной панели.'))
   }else{
    clear()
    const area=a*b/10000
    rect(25,231,950,213,'#c89565')
    for(let i=26;i<974;i+=10)rect(i,231,1.3,213,'#a16a42')
    rect(0,208,1000,25,'#363e3a')
    rect(35,444,930,14,'#52514b')
    for(let [x,w,y,h,type] of walls[1][5]){
     if(type==='patio'){x+=(w-a)/2;w=a;h=b}
     const l=25+x*.76,top=444-(y+h)*.76
     rect(l,top,w*.76,h*.76,'#373a34')
     rect(l+5,top+5,w*.76-10,h*.76-10,type?'#b9d1c9':'#c3c4b8')
     const n=type?3:2
     for(let i=1;i<n;i++)rect(l+w*.76*i/n-2,top,4,h*.76,'#373a34')
     if(type)text(a+' см',l+w*.38,510,27)
    }
    text('12,5 м',500,169,32)
    show(fmt(area*c,0)+' BYN',fmt(area,2)+' м² остекления','Западная стена. Изменение к исходному проёму — '+fmt((area-7.05)*c,0)+' BYN.')
   }
 }
 function select(index){
  active=index
  Array.from(nav.children).forEach((btn,i)=>btn.setAttribute('aria-pressed',String(i===index)))
  const [title,desc,tip]=examples[index]
  form.innerHTML='<h3>'+title+'</h3><p>'+desc+'</p>'+inputs[index].map(row=>slider(...row)).join('')+'<div class="t-stat" aria-live="polite">…</div><small>'+tip+'</small>'
  form.oninput=update;update()
 }
 for(const [i,title] of labels.entries()){
   const btn=document.createElement('button')
   btn.textContent=title;btn.onclick=()=>select(i);nav.append(btn)
 }
 const observer=new IntersectionObserver(([entry])=>{
   if(entry.isIntersecting){observer.disconnect();if(active<0)select(0)}
 },{rootMargin:'500px'})
 observer.observe(root)
}
