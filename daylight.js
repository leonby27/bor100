import {Sunrise,Sun,Sunset,Moon,MoonStar,createElement} from 'lucide'

// The entrance faces east (+Z), the garden faces west (−Z).
export const presets=[
  {id:'morning',title:'Утро',icon:Sunrise,sun:[-8,8,21],power:4.15,tone:0xffdaa4,sky:0xc2dcff,haze:0xffead0,ambient:.91,env:.46,bounce:[.91,.86,.79],lamp:.19,background:1.04,exposure:1.06},
  {id:'day',title:'День',icon:Sun,sun:[-11,18,-16],power:4.7,tone:0xfff0d7,sky:0xe9f3ff,haze:0xd9e4ed,ambient:1.04,env:.54,bounce:[1,1.02,1.04],lamp:.12,background:1.5,exposure:1.04},
  {id:'sunset',title:'Закат',icon:Sunset,sun:[-8,6.8,-20],power:5.7,tone:0xffc184,sky:0xffdbba,haze:0xffdcba,ambient:.74,env:.37,bounce:[1.03,.82,.65],lamp:.43,background:.84,exposure:1.04},
  {id:'dusk',title:'Сумерки',icon:Moon,sun:[4,9,-16],power:.31,tone:0x96baff,sky:0x5577b0,haze:0x50688e,ambient:.32,env:.13,bounce:[.22,.23,.33],classic:[.48,.37,.29],lamp:1,background:.15,exposure:1.27,fog:.007},
  {id:'night',title:'Ночь',icon:MoonStar,sun:[-9,11,18],power:.33,tone:0x99bfff,sky:0x172b51,haze:0x122542,ground:0x435579,ambient:.155,env:.046,bounce:[.049,.082,.147],outside:[.032,.054,.096],lamp:0,background:.028,exposure:1.19,fog:.009}
]
export function initialLight(fallback,search=location.search){
  const id=new URLSearchParams(search).get('light')
  const index=presets.findIndex(p=>p.id===id)
  return index<0?presets.findIndex(p=>p.id===fallback):index
}

export function lightSelector(container,initial,choose){
  const sky=document.createElement('div')
  sky.className='tabs sky-choices'
  sky.setAttribute('role','group')
  sky.setAttribute('aria-label','Освещение')
  function mark(index){
    Array.from(sky.children).forEach((b,i)=>{
      b.classList.toggle('active',index===i)
      b.setAttribute('aria-pressed',index===i)
    })
  }
  for(const [i,{title,icon}] of presets.entries()){
    const b=document.createElement('button')
    b.title=title
    b.setAttribute('aria-label',title)
    const label=document.createElement('span')
    label.textContent=title
    b.append(createElement(icon,{width:18,height:18,'stroke-width':1.8}),label)
    sky.append(b)
    b.onclick=()=>{mark(i);choose(i)}
  }
  mark(initial)
  container.prepend(sky)
}
