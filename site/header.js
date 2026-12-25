export function initHeader(){
 const header=document.querySelector('.site-head')
 const menu=header.querySelector('#menu')
 for(const svg of document.querySelectorAll('.logo svg')){
  for(let j=0;j<9;j++){
   const h=40-3.45*Math.abs(4-j)
   svg.insertAdjacentHTML('beforeend','<rect fill="currentColor" style="--j:'+j+'" x="'+(j*5+.5)+'" y="'+(41-h)+'" width="3.7" height="'+h+'"/>')
  }
 }
 if(header.querySelector('.project-row'))header.querySelector('.to-project').setAttribute('aria-current','page')
 function toggle(on){
  header.classList.toggle('open',on)
  menu.setAttribute('aria-expanded',on)
 }
 menu.onclick=()=>toggle(!header.classList.contains('open'))
 document.addEventListener('click',e=>{if(!menu.contains(e.target))toggle(false)})
 document.addEventListener('keydown',e=>{
  if(e.key==='Escape'&&header.classList.contains('open')){
   e.stopImmediatePropagation();toggle(false);menu.focus()
  }
 })
 header.addEventListener('focusout',e=>{if(e.relatedTarget&&!header.contains(e.relatedTarget))toggle(false)})
 window.addEventListener('pageshow',()=>toggle(false))
}
