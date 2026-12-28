import {Sun,Sunset,Moon,createElement} from 'lucide'

export const presets=[
  {sun:[-11,18,-16],power:4.7,tone:0xfff0d7,sky:0xe9f3ff,haze:0xd9e4ed,ambient:1.04,env:.54,bounce:[1,1.02,1.04],lamp:.12},
  {sun:[-8,6.8,-20],power:5.7,tone:0xffc184,sky:0xffdbba,haze:0xffdcba,ambient:.74,env:.37,bounce:[1.03,.82,.65],lamp:.43},
  {sun:[4,9,-16],power:.31,tone:0x96baff,sky:0x5577b0,haze:0x50688e,ambient:.32,env:.13,bounce:[.22,.23,.33],lamp:1}
]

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
  for(const [i,[title,shape]] of [['День',Sun],['Закат',Sunset],['Сумерки',Moon]].entries()){
    const b=document.createElement('button')
    b.title=title
    b.setAttribute('aria-label',title)
    const label=document.createElement('span')
    label.textContent=title
    b.append(createElement(shape,{width:18,height:18,'stroke-width':1.8}),label)
    sky.append(b)
    b.onclick=()=>{mark(i);choose(i)}
  }
  mark(initial)
  container.prepend(sky)
}
