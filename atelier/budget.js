import {costs} from '../data.js'
import {grossWall,panelRate} from '../geometry.js'

const base=[0,1,2,3,4,5,6,10]
const networks=[...base,7,9]
export const choices=[
 ['Закрытый контур','Проект, плита, стены и перегородки, крыша, окна, входная дверь, фасад и крыльцо.',base],
 ['С инженерией','Весь закрытый контур, наружные сети, электрика, вода, отопление и вентиляция.',networks],
 ['С отделкой','Дом с инженерией, отделкой стен и пола, межкомнатными дверями и сантехникой.',[...networks,8]]
]
export const extras=[
 ['Терраса 12,7 м²','Деревянный настил у гостиной, как на визуализации.',6800],
 ['Встроенная кухня','Шкафы и столешница по плану кухни, без техники.',9500]
]
export function estimate(pack,opts=[]){
 const rows=choices[pack][2].map(i=>[costs[i][0],i===2?Math.ceil(grossWall/3.5)*panelRate:costs[i][2]])
 const raw=rows.reduce((sum,[,n])=>sum+n,0)
 const total=Math.round(raw*1.12/100)*100
 rows.push(['Резерв 12% с округлением итога',total-raw])
 let sum=total
 for(const i of opts){sum+=extras[i][2];rows.push([extras[i][0],extras[i][2]])}
 return {rows,sum}
}
