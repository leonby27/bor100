import {points} from './points.js'
import {writeFileSync,mkdirSync,copyFileSync} from 'node:fs'
import * as kit from './layout.js'
import {refs} from '../manualData.js'
import {clips,csv,csvRows,panelRows} from './guide.js'
import {story,duration} from '../film/story.js'
const out=new URL('../../Bor-100-E1/',import.meta.url)
mkdirSync(out,{recursive:true})
copyFileSync(new URL('./Readme.txt',import.meta.url),new URL('Readme.txt',out))
const save=(name,data)=>writeFileSync(new URL(name,out),data)
save('Panels.csv',csv(panelRows()))
save('Screws.csv',csv(csvRows()))
save('B100-E1.json',JSON.stringify({...kit,clips,refs,duration,story},null,2))
const {panels,joints,openings,names,runs,floors,pileX,pileY,ports}=kit
const stock=[['Э1 · геометрия без расчёта','Поз.','Расположение','Кол-во','Ед.','Описание','Статус']]
const item=(name,id,location,count,unit,desc,status='Эскиз · проверить сечение и крепёж')=>stock.push([name,id,location,count,unit,desc,status])
item('Сваи','СВ','Поле опор',24,'шт.','6 × 4','Геология, расчёт, испытания')
item('Оголовки','ОГ','Поле опор',24,'шт.','Пластина','Исполнение по паспорту')
item('Отсечка','ГИ','Оголовки',48,'шт.','Два слоя на опору','Материал по узлу')
item('Балки','Б1','Продольные',4,'оси','12410 мм по модели','Разбить на элементы по опорам')
for(let j=1;j<4;j++)item('Поперечины','Б2.'+j,'Ряд '+j,6,'шт.',(pileY[j]-pileY[j-1]-216)+' мм')
for(const p of floors)item('СИП пола',p.id,'Пол',1,'шт.',p.w+' × '+p.h+' × 224','Габарит зоны, нужен заводской раскрой')
for(const p of panels)item('СИП стены',p.id,names[p.side],1,'шт.',p.w+' × '+p.h+' × 174','Габарит зоны, нужен заводской раскрой')
for(const j of joints)item('Соединительная вставка',j.first+' / '+j.last,names[j.side],1,'шт.',(j.h===2800?2650:j.h-70)+' мм по высоте')
for(const [k,r] of runs.entries())item('Направляющая','Н'+(k+1),names[r.side],r.w/1000,'м','От '+r.x+' мм')
for(let side=0;side<4;side++)item('Верхняя обвязка','А'+(side+1),names[side],side<2?12.374:7.526,'м','Стыки по схеме опор')
for(const o of openings){
 item('Опорные стойки',o.id,names[o.side],2,'шт.',o.post+' мм','Расчёт нагрузок и опирания')
 item('Перемычка',o.id,names[o.side],1,'шт.',o.head+' × '+o.depth+' мм · зона','Не сечение балки, требуется расчёт')
 if(o.y)item('Подоконная доска',o.id,names[o.side],1,'шт.',o.w+' мм')
 item('Заполнение проёма',o.id,names[o.side],1,'шт.',o.w+' × '+o.h+' мм · проём','Не размер заказа, контрольный обмер')
}
for(const p of ports)item('Проходка',p.id,p.floor,1,'узел','Труба Ø'+p.d+', гильза Ø'+p.sleeve+', манжета '+p.type,'Пример · согласовать план ВК, тепло- и огнезащиту')
item('Ферма','Ф1','Крыша',16,'шт.','Между осями 7700 мм','Паспорт, снег, ветер, связи и опоры')
item('Скаты','КРВ','Кровля',+(13.3*8.8/Math.cos(26*Math.PI/180)).toFixed(2),'м²','Два ската без запаса','Раскладка профиля, нахлёсты, доборы')
for(const s of kit.screws)item('Шурупы',s.code,s.part,s.total,'шт.',s.size+' мм','Только точки в модели, см. Screws.csv')
save('Kit.csv',csv(stock))
const heads=points()
save('Points.csv',csv([['Э1 · группа','Участок','X мм','Y мм','H мм','Нормаль X','Нормаль Y','Нормаль H'],...heads.map(p=>[p.code,p.id,p.x,p.y,p.h,...p.dir])]))
const dxf=[]
const add=(...args)=>dxf.push(...args)
const ln=(layer,x,y,u,v)=>add(0,'LINE',8,layer,10,x,20,y,11,u,21,v)
const rect=(l,x,y,w,h)=>{ln(l,x,y,x+w,y);ln(l,x+w,y,x+w,y+h);ln(l,x+w,y+h,x,y+h);ln(l,x,y+h,x,y)}
const label=(s,x,y,h=100)=>add(0,'TEXT',8,'MARKS',10,x,20,y,40,h,1,s)
const circle=(l,x,y,r)=>add(0,'CIRCLE',8,l,10,x,20,y,40,r)
add(0,'SECTION',2,'HEADER',9,'$ACADVER',1,'AC1009',9,'$INSUNITS',70,4,0,'ENDSEC',0,'SECTION',2,'ENTITIES')
label('B100 E1 / CONCEPT ONLY / mm / NOT FOR FABRICATION',0,600,220)
rect('ENVELOPE',0,-8000,12500,8000)
for(const x of pileX){
 ln('BEAMS',x,-150,x,-7850)
 for(const y of pileY)circle('PILES',x,-y,100)
}
for(const y of pileY)ln('BEAMS',150,-y,12350,-y)
for(const f of floors){
 rect('FLOOR',f.x,-f.y-f.h,f.w,f.h)
 label('P'+f.id.slice(1),f.x+430,-f.y-520,120)
}
for(const p of heads.filter(p=>p.code==='КР1'&&p.h===0))circle('FIX1',p.x,-p.y,9)
for(const p of ports){
 circle('SLEEVES',p.x,-p.y,p.sleeve/2)
 circle('PIPES',p.x,-p.y,p.d/2)
 label(p.id==='В1'?'V1':'K1',p.x+95,-p.y,80)
}
for(let j=0;j<4;j++){
 const y=-12500-j*3950
 const prefix=['E','W','N','S'][j]
 label(['EAST','WEST','NORTH','SOUTH'][j]+' / '+prefix,0,y+3030,160)
 for(const p of panels.filter(p=>p.side===j)){
  rect('SIP174',p.x,y+p.y,p.w,p.h);label(prefix+p.id.slice(1),p.x+p.w/2-110,y+p.h/2,80)
 }
 for(const p of openings.filter(p=>p.side===j)){
  rect('OPENINGS',p.x,y+p.y,p.w,p.h)
  rect('HEADERS',p.x-70,y+p.y+p.h,p.head,p.depth)
  for(const x of [p.x-70,p.x+p.w])rect('JAMBS',x,y+70,70,p.post)
  if(p.y)rect('SILLS',p.x,y+p.y-55,p.w,55)
  label('O'+p.id.slice(1),p.x+115,y+p.y+p.h/2)
 }
 for(const s of kit.screws.slice(1))for(const l of s.schedule){
  const p=panels.find(p=>p.id===l.id&&p.side===j)
  if(p)for(const d of l.positions)circle(s.code==='КР2'?'FIX2':'FIX5',p.x+d,y+(s.code==='КР2'?35:2760),9)
  const joint=joints.find(a=>a.side===j&&a.first+' / '+a.last===l.id)
  if(joint)for(const d of l.positions)for(const dx of [-24,24])circle('FIX4',joint.x+dx,y+70+d,9)
 }
 if(j<2)for(const x of [150,12350])for(const dy of kit.hero[2].positions)circle('FIX3',x,y+dy,17)
}
add(0,'ENDSEC',0,'EOF')
save('B100-E1.dxf',dxf.join('\r\n')+'\r\n')
