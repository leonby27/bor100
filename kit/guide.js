import {screws,hero,panels,openings,ports,floors,names,total} from './layout.js'
import {refs,pages} from '../manualData.js'
import {story} from '../film/story.js'
export const notes=[
 'Для свай нужны данные геологии, расчёт поля и журнал погружения.',
 'Задать отметку, защиту металла и соединение площадки со стволом.',
 'Два слоя — пример SIPwall. Число и длина глухарей М10 зависят от узла.',
 'КР1 · Включены только наружные торцы. Связь пола с ростверком считают отдельно.',
 'Размеры В1 и К1 приняты для компоновки. До сверления нужен план проходок.',
 'Крепление в балку проходит через весь пакет. Длина и шаг требуют расчёта.',
 'Шаг КР2 выбран внутри диапазона SIPwall. Высотные отметки КР3 эскизные.',
 'КР4 · Диаметр и длина по SIPwall. Шаг, ряды и зазор выбраны для Э1.',
 'Опорные зоны и сечение перемычки требуют расчёта конструктора.',
 'КР5 · Размер шурупа по SIPwall. Шаг и отступы выбраны для Э1.',
 'Нужны паспорт фермы, схема крепления и план временных связей.',
 'Постоянные связи принимают до снятия временных.',
 'Проверить капельник, крепления желоба и приток воздуха до закрытия.',
 'Нахлёст дан для Изоспан D на неутеплённом скате.',
 'Сечение реек и шаг обрешётки уточняют для выбранного покрытия.',
 'Уточнить крепление замка и температурные зазоры у производителя.',
 'Проверить выпуск водостока и отвод воды от основания.',
 'Размер рамы, опорные колодки и примыкание порога назначают отдельно.',
 'Санузел показан отдельно после испытаний сетей, до плитки.',
 'Проверить пароизоляцию, примыкания и проходы до укладки утеплителя.',
 'Проверить защиту ОСП, отливы и сквозной вентзазор за досками.'
]
export const sourceLink=key=>'<a target="_blank" rel="noopener" href="'+refs[key][1]+'">'+refs[key][0]+' ↗</a>'
export const clips=story.flatMap(s=>s.inserts)
export const csvRows=()=>[
 ['Эскиз Э1. Не для заказа','Марка','Участок','Размер мм','Шаг мм','Рядов','На ряд','Итого шт.','Центры от начала участка, мм','Примечание'],
 ...screws.flatMap(s=>s.schedule.map(l=>[s.part,s.code,l.id,s.size,s.pitch,s.rows,l.positions.length,l.count,l.positions.join(' / '),'Эскиз, без запаса. '+(s.code==='КР4'?'От начала вставки':'От начала участка')])),
 ['Всего только КР1–КР5','','','','','','',total,'','Без анкеров и крепежа несущих узлов']
]
export const panelRows=()=>[
 ['Э1. Эскиз, не для раскроя','Марка','Стена или ряд','Начало по длине, мм','Низ или Y, мм','Ширина зоны, мм','Высота или длина зоны, мм','Толщина, мм','Проходка'],
 ...floors.map(p=>['Пол',p.id,p.j+1,p.x,p.y,p.w,p.h,p.t,p.port?.id||'']),
 ...panels.map(p=>['Стена',p.id,names[p.side],p.x,p.y,p.w,p.h,p.t,'']),
 ...openings.map(p=>['Проём',p.id,names[p.side],p.x,p.y,p.w,p.h,'','']),
 ...ports.map(p=>['Проходка',p.id,p.floor,p.x,p.y,'','','','Труба Ø'+p.d+' / гильза Ø'+p.sleeve])
]
export const csv=rows=>'\ufeff'+rows.map(a=>a.map(x=>'"'+String(x).replaceAll('"','""')+'"').join(';')).join('\r\n')
export function guide(i,detail){
 const p=pages[i]
 const action=(k,s)=>'<button data-film="'+k+'">'+s+'</button>'
 const shots=clips.map((d,k)=>action('clip'+k,'<small>'+('0'+(story.findIndex(s=>s.inserts.includes(d))+1)).slice(-2)+'</small><b>'+d.title+'</b><span>'+ (d.summary||d.spec)+'</span>')).join('')
 const lines=screws.map((s,k)=>'<tr><td>'+action('clip'+clips.findIndex(d=>d.n===k),s.code+' · '+s.part)+'</td><td>'+s.size+'</td><td>'+s.pitch+'</td><td>'+s.total+'</td></tr>').join('')
 const calc=detail?.n!=null?screws[detail.n]:null
 return '<h2>Домокомплект Э1</h2><p>Бор 100 · '+floors.length+' панелей пола, '+panels.length+' стеновых деталей, '+openings.length+' проёмов. Эскиз для проверки с конструктором и изготовителем.</p>'+
 '<div class="kit-files"><a href="B100-E1.pdf" download="Бор-100-Э1.pdf" class="kit-pdf">Чертежи · 11 листов PDF ↓</a><a href="B100-E1.zip" download="Бор-100-Э1.zip" class="kit-zip">Модель, DXF и ведомости · ZIP ↓</a></div>'+
 '<h3>'+ (detail?.title||story[i].title)+'</h3><div class="kit-note">'+notes[i]+
 (calc?'<p><b>'+detail.part+'</b> · '+detail.spec+'<br>'+detail.summary+'</p>Центры в ряду от начала '+(calc.code==='КР4'?'вставки':'участка')+', мм<br>'+hero[detail.n].positions.join(' · '):'')+
 '</div><div class="kit-links">'+Array.from(new Set([...(detail?[detail.source]:[]),...p.links])).map(sourceLink).join('')+'</div>'+
 '<h3>Узлы в 3D</h3><div class="kit-shots">'+shots+'</div>'+
 '<h3>Крепёж в модели</h3><table><thead><tr><th>Узел</th><th>мм</th><th>Шаг</th><th>шт.</th></tr></thead><tbody>'+lines+'</tbody></table>'+
 '<p><b>'+total+' шт.</b> по пяти группам. Это подсчёт точек Э1 без запаса. Сквозные крепления, опоры, проёмы, кровля и фасад считаются отдельно.</p>'+
 '<div class="kit-dl">'+action('saveFix','Крепёж · CSV')+action('saveParts','Детали · CSV')+'</div>'+
 '<h3>До монтажа</h3><p>'+p.fix+'</p><p>'+p.stop+'</p><p>'+p.checks.join('. ')+'.</p>'+
 '<p>Зоны раскладки включают допуски на будущие стыки. Не резать и не заказывать по этим размерам. Нужны расчёт, заводские карты сборки и проект сетей.</p>'
}
