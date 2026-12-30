import './main.js'
const get=s=>document.querySelector(s)
const header=get('header'),menu=get('#menu')
function toggle(on){
 header.classList.toggle('open',on)
 menu.setAttribute('aria-expanded',on)
 menu.setAttribute('aria-label',on?'Закрыть меню':'Меню')
 menu.querySelector('path').setAttribute('d',on?'M5 5l14 14M5 19 19 5':'M3 8h18M3 16h18')
}
document.addEventListener('click',e=>toggle(menu.contains(e.target)&&!header.classList.contains('open')))
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&header.classList.contains('open')){toggle(false);menu.focus()}})
header.addEventListener('focusout',e=>{if(e.relatedTarget&&!header.contains(e.relatedTarget))toggle(false)})
