import {openJoint,jointTitle} from './connections.js'
import {steps,chapters,sources} from './assemblySteps.js'
import {sceneView} from './assemblyView.js'
const ico=s=>'<i data-lucide="'+s+'"></i>'
const control=(cmd,icon,name,caption='',extra='')=>'<button type="button" class="'+extra+'" data-build="'+cmd+'" title="'+name+'" aria-label="'+name+'">'+ico(icon)+(caption?'<span>'+caption+'</span>':'')+'</button>'
const pad=n=>String(n).padStart(2,'0')
const options=['Показать общий вид','Разнести слои по высоте']
const first=()=>Math.min(steps.length-1,Math.max(0,Number(location.hash.match(/^#assembly\/layers\/(\d+)/)?.[1]||1)-1))
function markup(){
 return '<section class="canvas build-canvas">'+
 '<div class="build-top"><div class="tabs">'+control('whole','box',options[0],'Общий вид','active')+control('explode','layers',options[1],'По слоям')+'</div><div class="b-actions">'+control('tags','tags','Скрыть подписи','Подписи','pill')+control('wide','maximize-2','Развернуть модель','','pill')+'</div></div>'+
 '<div class="build-stage"><svg class="leaders"></svg>'+[0,1].map(n=>'<button class="pin" data-build="focus'+n+'"></button>').join('')+'</div>'+
 '<div class="build-tools"><div class="zoom">'+control('out','minus','Уменьшить')+'<button data-build="home" class="b-zoom" title="Сбросить вид">100%</button>'+control('in','plus','Увеличить')+'<i></i>'+control('home','scan','Сбросить вид')+'</div><div class="b-hint">Потяните для вращения · Нажмите метку для приближения</div></div>'+
 '<div class="transport"><div class="rail">'+steps.map((s,i)=>'<button data-build="go'+i+'" title="'+(i+1)+'. '+s[1]+'" aria-label="Шаг '+(i+1)+'. '+s[1]+'"><i></i></button>').join('')+'</div><div class="transport-row">'+
 control('prev','skip-back','Предыдущий шаг')+control('toggle','play','Смотреть сборку','','start')+control('next','skip-forward','Следующий шаг')+
 '<div class="b-stage-title"></div><div class="t-right">'+control('replay','rotate-ccw','Повторить шаг','Повторить')+'<button data-build="speed" title="Скорость воспроизведения" aria-label="Изменить скорость">1×</button>'+control('list','list','Все шаги','Все шаги')+'</div></div><div class="scrub"><input type="range" min="0" max="1000" value="1000" aria-label="Ход текущего шага"></div></div></section>'+
 '<aside class="guide"></aside><div class="print-guide"><h2>Сборка на винтовых сваях</h2><p>Учебная последовательность для обсуждения с бригадой. Конструктив, раскладка и соединения требуют рабочего проекта и расчёта для участка.</p>'+steps.map((s,i)=>'<section><h3>'+pad(i+1)+' · '+s[1]+'</h3><p>'+s[2]+' '+s[3]+' '+s[4]+'</p><p><b>Проверка.</b> '+s[5]+' '+s[8]+'</p></section>').join('')+'</div>'
}
export function assembly(main,{paint,modal,dialog}){
 main.className='assembly';main.innerHTML=markup()
 const one=sel=>main.querySelector(sel),cmd=k=>one('[data-build="'+k+'"]'),pins=[cmd('focus0'),cmd('focus1')],rail=[...main.querySelectorAll('.rail button')],slider=one('.scrub input')
 let current=first(),time=1,playing=false,repeat=false,spread=false,tags=true,rate=1,frame=0,last=0,hold=0,view,disposed=false,err=false
 const ctl=new AbortController(),on=(el,ev,fn)=>el.addEventListener(ev,fn,{signal:ctl.signal})
 function renderStep(){
  let [c,title,p,a,b,check,t,u,note]=steps[current]
  let panel=one('.guide')
  panel.innerHTML='<div class="b-status"><span>Шаг '+pad(current+1)+' из '+steps.length+'</span><span>'+chapters[c]+'</span></div><h2>'+title+'</h2><p class="lead">'+p+'</p><a href="#assembly/'+(current+1)+'" class="guide-book">'+ico('play')+'Сборка в 3D</a><a href="#manual/'+(current+1)+'" class="guide-book">'+ico('book-open')+'Инструкция и материалы</a><button class="joint-launch" data-build="joint">'+ico('box')+'<span><small>Узел крупно</small>'+jointTitle(current)+'</span>'+ico('chevron-right')+'</button><div class="to-do"><div><b>1</b><span>'+a+'</span></div><div><b>2</b><span>'+b+'</span></div></div>'+
  '<div class="accept"><strong>'+ico('circle-check')+'Что проверить</strong>'+check+'</div><p class="b-note">'+note+'</p>'+
  '<button class="b-help" data-build="info">'+ico('info')+'О модели и безопасности</button>'
  panel.scrollTop=0
  one('.b-stage-title').innerHTML='<b>'+pad(current+1)+' / '+steps.length+'</b><span>'+title+'</span>'
  rail.forEach((el,i)=>{el.className=i<current?'past':i===current?'now':'';el.setAttribute('aria-current',i===current?'step':'false')})
  cmd('prev').disabled=current===0;cmd('next').disabled=current===steps.length-1
  pins.forEach((el,i)=>{el.textContent=i?u:t;el.title='Приблизить · '+el.textContent})
  paint()
  let target='#assembly/layers/'+(current+1)
  try{if(location.hash!==target)history.replaceState(null,'',target)}catch{}
 }
 function repaint(reset=false){
  view?.update(current,time,spread,reset)
  slider.value=Math.round(time*1000)
  slider.style.setProperty('--pos',(time*100)+'%')
  rail[current].style.setProperty('--progress',time*100+'%')
 }
 function playbackIcon(){
  let btn=cmd('toggle')
  btn.innerHTML=ico(playing?'pause':'play');btn.title=playing?'Пауза':current===steps.length-1&&time>=1?'Смотреть сначала':'Смотреть сборку';btn.ariaLabel=btn.title
  paint()
 }
 function pause(){
  cancelAnimationFrame(frame);frame=0
  if(playing){playing=false;playbackIcon()}
 }
 function jump(i,t=1){
  current=Math.max(0,Math.min(steps.length-1,i));time=t
  renderStep();repaint(true)
 }
 function tick(stamp){
  if(!playing||disposed)return
  let dt=last?Math.min((stamp-last)/1000,.18)*rate:0;last=stamp
  if(time<1){
   time=Math.min(1,time+dt/(current===0?4.1:3.1));repaint()
   if(time===1&&(repeat||current===steps.length-1)){pause();return}
  }else{
   hold+=dt
   if(hold>=3.9){hold=0;if(current>=steps.length-1){pause();return}jump(current+1,0)}
  }
  frame=requestAnimationFrame(tick)
 }
 function play(single=false){
  if(err)return
  if(playing)pause()
  if(!single&&current===steps.length-1&&time===1)jump(0,0)
  else if(single||time===1){time=0;repaint(!!single)}
  repeat=single;hold=last=0;playing=true;playbackIcon();frame=requestAnimationFrame(tick)
 }
 function go(i){
  pause();jump(i);playbackIcon()
  if(!matchMedia('(prefers-reduced-motion: reduce)').matches&&!err)play(true)
 }
 function list(){
  pause()
  modal('<h2>Все шаги сборки</h2><p>Вариант на винтовых сваях</p>'+chapters.map((name,j)=>'<div class="chapter"><h3>'+name+'</h3>'+steps.map(([c,t],i)=>c===j?'<button data-build="go'+i+'" class="'+(current===i?'here':'')+'"><span>'+pad(i+1)+'</span>'+t+ico('chevron-right')+'</button>':'').join('')+'</div>').join(''),'step-modal')
  dialog.scrollTop=0
  let focus=dialog.querySelector('.here');if(focus.offsetTop>dialog.clientHeight*.8)dialog.scrollTop=focus.offsetTop-dialog.clientHeight*.4
 }
 function info(){
  pause();modal('<h2>Перед началом работ</h2><p>В «Сборке» показан вариант на винтовых сваях. Основной разрез и исходная смета описывают плиту. Сравнить затраты можно в разделе «Смета».</p><h3>Что задаёт проект</h3><p>Для Беларуси уточните местные требования, геологию и условия подключения. Проектировщик проверяет сваи, грунт, защиту от коррозии, балки, узлы СИП, фермы и нагрузки от снега и ветра.</p><p>Сцена объясняет порядок и назначение деталей. Число опор, сечения, шаг, крепёж, стыки, временные связи и места подъёма условны. Не снимайте размеры с анимации для закупки или монтажа.</p><h3>Кто выполняет работы</h3><p>Подъём, монтаж фундамента, стен и работы на высоте выполняют подготовленные специалисты по проекту и плану безопасности. Дети и посторонние остаются вне площадки.</p><h3>Материалы для сверки</h3><p>Справочные рекомендации по технологии. Для конкретного дома применяют действующие нормы Беларуси и документы выбранных производителей.</p>'+sources.map(([n,url])=>'<p><a href="'+url+'" target="_blank" rel="noopener">'+n+'</a></p>').join(''),'step-modal')
 }
 function action(k){
  if(k.startsWith('go')){dialog.close();go(+k.slice(2));return}
  switch(k){
   case 'toggle':playing?pause():play();break
   case 'prev':go(current-1);break
   case 'next':go(current+1);break
   case 'list':list();break
   case 'info':info();break
   case 'joint':pause();openJoint(current,modal,dialog);break
   case 'home':view?.home();break
   case 'in':view?.zoom(1.25);break
   case 'out':view?.zoom(.8);break
   case 'focus0':case 'focus1':pause();view?.focus(+k.at(-1));break
   case 'replay':play(true);break
   case 'speed':rate=rate===1?1.5:rate===1.5?2:rate===2?.5:1;cmd(k).textContent=String(rate).replace('.',',')+'×';break
   case 'wide':{
    let wide=main.classList.toggle('expanded'),el=cmd('wide')
    el.innerHTML=ico(wide?'minimize-2':'maximize-2');el.ariaLabel=el.title=wide?'Свернуть':'Развернуть модель';paint();break}
   case 'tags':tags=!tags;view?.labels(tags);cmd('tags').classList.toggle('off',!tags);cmd('tags').ariaLabel=cmd('tags').title=tags?'Скрыть подписи':'Показать подписи';break
   case 'whole':case 'explode':spread=k==='explode';cmd('whole').classList.toggle('active',!spread);cmd('explode').classList.toggle('active',spread);repaint(true);break
  }
 }
 on(document,'click',e=>{let cmd=e.target.closest('[data-build]')?.dataset.build;if(cmd)action(cmd);if(e.target.closest('#export'))pause()})
 on(document,'keydown',e=>{
  if(dialog.open||e.target.tagName==='INPUT'||e.ctrlKey||e.metaKey||e.altKey)return
  if(e.code==='Escape'&&main.classList.contains('expanded'))action('wide')
  if(e.code==='Space'&&e.target.tagName!=='BUTTON'){e.preventDefault();action('toggle')}
  if(e.code==='ArrowRight'&&current<steps.length-1)action('next')
  if(e.code==='ArrowLeft'&&current>0)action('prev')
 })
 on(slider,'input',()=>{pause();time=+slider.value/1000;repaint();playbackIcon()})
 on(document,'visibilitychange',()=>{if(document.hidden)pause()})
 on(one('.build-stage'),'pointerdown',()=>{if(playing&&!repeat)pause()})
 try{view=sceneView(one('.build-stage'),pins,one('.b-zoom'))}catch(e){err=true;console.error(e);one('.build-stage').insertAdjacentHTML('beforeend','<div class="view-error">Для анимации нужен браузер с WebGL 2. Текст всех шагов доступен через список внизу.</div>');for(let k of ['toggle','replay','in','out','home','whole','explode','tags','speed'])cmd(k).disabled=true;slider.disabled=true;pins.forEach(p=>p.hidden=true)}
 jump(current);playbackIcon()
 return {dispose(){disposed=true;ctl.abort();cancelAnimationFrame(frame);view?.dispose()},home(){view?.home()},pause,exportGLB:view?.exportGLB,step:()=>current+1}
}
