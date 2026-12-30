import {panels} from '../kit/layout.js'
const rect=(x,y,w,h,fill)=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" fill="'+fill+'"/>'
const text=(x,y,s)=>'<text x="'+x+'" y="'+y+'" text-anchor="middle" stroke="none">'+s+'</text>'

// Trace the garden elevation in the same 1774 × 887 viewport as the photographs.
export function elevation(){
 const strokes=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('')
 const line=(x,y,a,b)=>'M'+Math.round(x)+' '+Math.round(y)+'L'+Math.round(a)+' '+Math.round(b)
 const roof=strokes(39,i=>{
  const x=294+i*36-i*i*.21
  return line(x,246+.019*(x-260),x+78+i*1.6,x<1180?370:375)
 })
 const cladding=strokes(137,i=>{
  const x=369+9.65*i-.009*i*i
  return line(x,378,x,604-(x-369)*.047)
 })+strokes(25,i=>line(232+i*5.4,371,232+i*5.4,569+i*1.4))
 const posts=strokes(5,i=>{
  const x=[501,727,931,1122,1297][i],y=[627,614,603,593,585][i]
  return 'M'+(x-6)+' '+(424-i*5)+'V'+y+'h12V'+(424-i*5)
 })
 const glass='M277 400L289 401V582L277 579Z M510 423H589V593L510 597Z M660 422H785V515L660 518Z M865 419H1007V576L865 582Z M1109 416H1167V566L1109 569Z M1203 414H1274V498L1203 501Z M1397 395H1477V496L1397 499Z'
 return `<defs><mask id="siding"><rect width="1774" height="887" fill="white"/><path fill="black" d="${glass} M404 370L488 425L1327 403V370Z ${posts}"/></mask></defs>
 <g fill="none" stroke="#28332d" stroke-linejoin="round">
 <path class="outline" stroke-width="3" d="M195 381L260 245L1406 267L1560 373V378H1266M260 245L345 388H406M230 381V570L367 604L402 602M367 388V604M1520 378V550L1315 560M196 381H231L280 277M231 369L332 372M230 570V595L367 630L402 628M367 604V630M367 604L1315 560M1520 550V571L1315 582 M404 370H1185L1327 391V400L488 409L404 379Z M404 379V390L488 425L1310 405V400 M488 409V425 M402 606L493 632L1315 591V585L1290 581M402 606V626L493 650L1193 612M493 632V650M1193 603V613L1216 620L1334 611V600L1315 597M1193 603L1315 597M1037 340V226H1050V340Z"/>
 <path class="outline" stroke-width="2.8" d="${glass} ${posts} M1435 395V497M1227 414V500M515 423V596M578 423V594M1000 419V576"/>
 <g class="detail-lines" stroke-width="1.25">
 <path d="${roof} ${strokes(23,i=>line(417+i*34,370,501+i*36,399-i*.32))}"/>
 <path opacity=".6" mask="url(#siding)" d="${cladding}"/>
 <path stroke-dasharray="7 7" opacity=".6" d="M143 245H1580M146 381H1630M165 650H1556M230 326V695M367 185V710M1520 204V715"/>
 <path stroke="#b84220" stroke-width="2" d="M218 622L379 689M219 637l19 -22M357 697l20 -24M355 201L1533 222M356 213l21 -24M1510 233l20 -22"/>
 </g></g><g font-size="32" fill="#a83415">${text(276,631,'6 м')}${text(940,198,'18 м')}</g>`
}
export function wallMap(){
 const parts=panels.filter(p=>p.side===0)
 return '<svg class="wallMap" viewBox="-80 -320 12660 3440" role="img" aria-label="Восточная стена с выделенной панелью В01"><g stroke="#f7f5ef" stroke-width="42">'+parts.map(({id,x,w,y,h})=>rect(x,2800-y-h,w,h,id==='В01'?'#d34821':'#d4d0c6')+'<g font-size="240" fill="'+(id==='В01'?'#fff':'#21241f')+'">'+text(x+w/2,2800-y-h/2+88,id)+'</g>').join('')+'</g></svg>'
}
