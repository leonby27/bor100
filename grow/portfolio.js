import {createElement,ChevronDown,ChevronLeft,ChevronRight,Maximize2,X,Plus} from 'lucide'
const icon=node=>createElement(node,{'aria-hidden':'true',width:18,height:18,'stroke-width':1.7})
const q=selector=>document.querySelector(selector)
const all=selector=>Array.from(document.querySelectorAll(selector))

// Keep native pickers, including the operating system's mobile and keyboard controls.
for(const field of all('.settings select,#request select')){
 const wrap=document.createElement('span')
 wrap.className='select-wrap'
 field.replaceWith(wrap)
 wrap.append(field,icon(ChevronDown))
}

const jobs=all('.job')
const sizes=all('.sizes button')
for(const button of sizes)button.onclick=()=>{
 for(const item of sizes)item.setAttribute('aria-pressed',item===button)
 for(const job of jobs)job.hidden=button.dataset.size!=='all'&&job.dataset.area!==button.dataset.size
}
const lightbox=q('#photo-view')
const dismiss=lightbox.querySelector('.dismiss')
const next=lightbox.querySelector('.next-photo')
const prev=lightbox.querySelector('.prev-photo')
dismiss.append(icon(X))
prev.append(icon(ChevronLeft))
next.append(icon(ChevronRight))
let current
function showPhoto(job){
 current=job
 const image=job.querySelector('img')
 const large=lightbox.querySelector('img')
 large.src=image.dataset.large
 large.alt=image.alt
 q('#photo-title').textContent=[...job.querySelectorAll('.job-info b,.job-info span,small')].map(el=>el.textContent).join(' · ')
 const single=jobs.filter(item=>!item.hidden).length<2
 prev.hidden=next.hidden=single
 if(!lightbox.open)lightbox.showModal()
}
function move(step){
 const visible=jobs.filter(job=>!job.hidden)
 showPhoto(visible[(visible.indexOf(current)+step+visible.length)%visible.length])
}
for(const job of jobs){
 job.querySelector('.job-photo').append(icon(Maximize2))
 job.onclick=()=>showPhoto(job)
}
prev.onclick=()=>move(-1)
next.onclick=()=>move(1)
dismiss.onclick=()=>lightbox.close()
lightbox.onclick=e=>{if(e.target===lightbox)lightbox.close()}
lightbox.onkeydown=e=>{
 if(e.key==='ArrowRight')move(1)
 if(e.key==='ArrowLeft')move(-1)
}

// Short grid rows keep the order stable when a new batch is appended.
const grid=q('#comments')
const cards=all('.review')
const more=q('#show-reviews')
const spanCard=el=>{el.style.gridRowEnd='span '+Math.ceil((el.getBoundingClientRect().height+18)/4)}
const observer=new ResizeObserver(entries=>{
 for(const {target} of entries)if(!target.hidden)spanCard(target)
})
for(const el of cards)observer.observe(el)
grid.classList.add('masonry')
cards.filter(el=>!el.hidden).forEach(spanCard)
more.append(icon(Plus))
more.onclick=()=>{
 const remaining=cards.filter(el=>el.hidden)
 const batch=remaining.slice(0,3)
 for(const el of batch)el.hidden=false
 batch.forEach(spanCard)
 more.hidden=remaining.length<=batch.length
 if(more.hidden||more.matches(':focus-visible'))batch[0]?.focus({preventScroll:true})
}
