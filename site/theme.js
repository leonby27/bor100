;(()=>{
 const key='bor-theme',root=document.documentElement
 const system=matchMedia('(prefers-color-scheme: dark)')
 const meta=document.querySelector('meta[name=theme-color]')
 let preference,button
 function apply(){
  const dark=preference==='dark'||(preference!=='light'&&system.matches)
  const theme=dark?'dark':'light'
  if(button){
   button.setAttribute('aria-pressed',String(dark))
   button.title=dark?'Включить светлую тему':'Включить тёмную тему'
  }
  if(root.dataset.theme===theme)return
  root.dataset.theme=theme
  meta.content=dark?'#151916':'#f8f8f4'
  window.dispatchEvent(new Event('bor-theme'))
 }
 function restore(){
  try{preference=localStorage.getItem(key)}catch{}
  apply()
 }
 restore()
 system.addEventListener('change',apply)
 addEventListener('storage',e=>{if(e.key===key||e.key===null)restore()})
 addEventListener('pageshow',e=>{if(e.persisted)restore()})
 document.addEventListener('DOMContentLoaded',()=>{
  button=document.getElementById('theme')
  apply()
  button.onclick=()=>{
   preference=root.dataset.theme==='dark'?'light':'dark'
   try{localStorage.setItem(key,preference)}catch{}
   apply()
  }
 })
})()
