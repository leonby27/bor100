import prices from './prices.json' with {type:'json'}

// Project 01В, Minsk, 29.12.2026. Each row is a complete build in a single phase.
// Keep the original quantities and labour totals for each wing, not a rate per m².
const items=['Материалы контура','Фасад','Перегородки','Раскрой СИП и пазы','Чертежи и упаковка','Доставка и прокат','Работа бригады']
export function estimate(stage,divided,crew,reserve){
 const spec=prices[stage][Number(divided)]
 const costs=[...spec.base,spec[crew]]
 const rows=costs.map((v,i)=>[items[i],v])
 const cents=costs.reduce((sum,n)=>sum+Math.round(n*100),0)
 const extra=Math.round(cents*reserve/100)
 rows.push(['Резерв '+reserve+' %',extra/100])
 return {rows,parts:spec.parts,total:(cents+extra)/100}
}
