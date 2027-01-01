// Both the Pages build and the portable project use the same series routing.
const q=new URLSearchParams(location.search)
if(q.get('stage')==='120'){
 q.set('stage','96')
 history.replaceState(null,'','?'+q+location.hash)
}
const stage=q.get('stage'),wide=['48','96','144'].includes(stage)
const row=document.querySelector('.project-row'),stages=row.querySelector('.stage-switch')
const finish=row.querySelector('.finish-picker'),width=finish.cloneNode(true)
width.classList.add('width-picker')
width.querySelector('summary span').textContent='Ширина'
width.querySelector('strong').textContent=wide?'8 м':'6 м'
width.querySelector('div').setAttribute('aria-label','Ширина дома')
width.querySelector('div').innerHTML=['6','8'].map((n,i)=>'<button type="button" value="'+n+'" aria-pressed="'+(i===Number(wide))+'"><b>'+n+'</b><span>Ширина '+n+' м<small>'+(i?'48, 96 и 144 м²':'36, 72 и 108 м²')+'</small></span></button>').join('')
stages.before(width)
const detail=width.firstElementChild
function close(){width.open=false}
width.onclick=e=>{
 const b=e.target.closest('button')
 if(!b)return
 close();detail.focus()
 if((b.value==='8')===wide)return
 const url=new URL(location.href)
 const next=wide?({48:'36',144:'108',96:q.get('wing')==='right'?'right':'left'}[stage]):({36:'48',left:'96',right:'96',108:'144'}[stage]||'96')
 if(stage==='right')url.searchParams.set('wing','right')
 if(wide)url.searchParams.delete('wing')
 url.searchParams.set('stage',next)
 url.hash=url.hash.split('/')[0]||'plan'
 location.assign(url)
}
document.addEventListener('pointerdown',e=>{if(!width.contains(e.target))close()})
width.onfocusout=e=>{if(e.relatedTarget&&!width.contains(e.relatedTarget))close()}
width.ontoggle=()=>{if(width.open)finish.open=false}
window.addEventListener('keydown',e=>{if(e.key==='Escape'&&width.open){e.stopImmediatePropagation();close();detail.focus()}},true)
if(wide){
 stages.innerHTML=[48,96,144].map(a=>'<button type="button" value="'+a+'">'+a+' м²<span> · '+a/8+' × 8 м</span></button>').join('')
}
Promise.all([import('../app.js'),wide?import('../house8/view.js'):null]).then(([app,series])=>app.mount(series))
