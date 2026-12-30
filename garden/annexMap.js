import {annexes,bath,shed} from './annexPlan.js'

export function annexDrawing(b){
 const {w,d}=b
 const rect=(x,z,a,l,c,r=0)=>`<rect x="${x}" y="${z}" width="${a}" height="${l}" rx="${r}" fill="${c}"/>`
 let svg=rect(0,0,w,d,'#fcf7ed')+rect(0,d,w,44,'#e1d3c1')
 if(b===bath)svg+=rect(20,20,188,420,'#eed4ac')+rect(218,20,207,230,'#d7e5df')+rect(594,315,186,125,'#d7e5df')
 for(const [x,z,a,l,k] of b.objects){
  svg+=rect(x,z,a,l,({stove:'#54524c',sofa:'#839884',table:'#bb845c',step:'#c68f57',toilet:'#fff',basin:'#fff',mower:'#b96240',drain:'#a6c5c6',bike:'#ced5cb'})[k]||'#cea878',5)
  if(k==='bike')svg+=rect(x+22,z+3,6,175,'#405852',3)+rect(x+3,z+121,44,5,'#405852',2)+rect(x+15,z+51,20,16,'#405852',5)
  if(k==='bench'||k==='rack')for(let i=1;i<4;i++)svg+=a>l?rect(x,z+l*i/4,a,1.8,'#faf0df'):rect(x+a*i/4,z,1.8,l,'#faf0df')
  if(k==='stove')svg+='<circle cx="125" cy="298" r="15" fill="#c78354"/>'
 }
 for(const r of b.walls)svg+=rect(...r,'#384a45')
 if(b===bath)for(const [x,z,a] of [[480,0,240],[66,440,128],[406,440,182],[606,440,128]])svg+=rect(x,z+3,a,14,'#86b7ba')
 for(const [x,z,a,k] of b.doors){
  const u=k==='steam',r=Math.abs(a),dx=u?r:0,dz=u?0:k==='wc'?-r:r
  svg+=`<path d="M${x} ${z}l${dx} ${dz}" stroke="#865b38" stroke-width="4"/><path d="M${x+dx} ${z+dz}Q${x+dx+(u?0:a)} ${z+dz+(u?a:0)} ${x+(u?0:a)} ${z+(u?a:0)}" fill="none" stroke="#ad9377" stroke-width="2.2" stroke-dasharray="6 4"/>`
 }
 return svg
}
export const annexMaps=()=>annexes.map(b=>`<g class="annex-map" id="map-${b.id}" transform="translate(${b.x} ${b.z})">${annexDrawing(b)}</g>`).join('')
export const annexButtons=()=>annexes.map(b=>`<div class="annex-links"><b>${b===shed?'Хозблок':'Баня'}</b>${b.rooms.map(r=>`<button data-visit="${r.id}">${r.key==='storage'?'От ворот':r.name}</button>`).join('')}</div>`).join('')
