"""Generate the printable A3 companion to the interactive Bor 100 film."""
from pathlib import Path
import json, math, os
from reportlab.pdfgen.canvas import Canvas
from reportlab.lib.pagesizes import A3,landscape
from reportlab.lib.colors import HexColor
from reportlab.pdfbase import pdfmetrics
from reportlab.pdfbase.ttfonts import TTFont
from reportlab.lib.utils import simpleSplit
folder=Path(__file__).resolve().parents[2]/'Bor-100-E1'
D=json.loads((folder/'B100-E1.json').read_text())
for a,b in [('R','Arial'),('B','Arial Bold')]:
 pdfmetrics.registerFont(TTFont(a,os.environ.get('B100_FONT_'+a,'/System/Library/Fonts/Supplemental/'+b+'.ttf')))
W,H=landscape(A3)
c=Canvas(str(folder/'B100-E1.pdf'),pagesize=(W,H))
c.setTitle('Бор 100 · Э1 · Домокомплект и монтажные узлы')
c.setAuthor('Бор 100')
ink='#212e32';mut='#516165';gray='#d8dfdf';pale='#f0f3f1';rust='#bd491c';orange='#e76531';water='#156184';wood='#e8bd89';core='#f5e6cf';mint='#dcefec';green='#1d746c';sky='#e0eff6';white='#ffffff'
def box(x,y,w,h,fill=None,border=None,lw=.7):
 if fill:c.setFillColor(HexColor(fill))
 if border:c.setStrokeColor(HexColor(border))
 c.setLineWidth(lw);c.rect(x,y,w,h,stroke=bool(border),fill=bool(fill))
def line(x,y,u,v,col=gray,lw=.8):
 c.setLineWidth(lw);c.setStrokeColor(HexColor(col));c.line(x,y,u,v)
def dot(x,y,r=3,col=rust):
 c.setFillColor(HexColor(col));c.circle(x,y,r,stroke=0,fill=1)
def text(x,y,s,size=11,b=False,col=ink,align='left',width=None):
 f='B' if b else 'R'
 s=str(s)
 if width:size=min(size,width*size/max(1,pdfmetrics.stringWidth(s,f,size)))
 c.setFont(f,size);c.setFillColor(HexColor(col))
 {'left':c.drawString,'center':c.drawCentredString,'right':c.drawRightString}[align](x,y,s)
def body(x,y,w,s,size=12,col=mut,lead=17):
 for s1 in simpleSplit(s,'R',size,w):
  text(x,y,s1,size,False,col);y-=lead
 return y
def title(x,y,s):text(x,y,s,15,True)
def num(x):return str(x).replace('.',',')
def dim(x,y,u,s):
 line(x,y,u,y,mut)
 for a in [x,u]:line(a-2,y-3,a+2,y+3,mut)
 text((x+u)/2,y+5,s,10,True,mut,'center')
def link(x,y,k):
 name,url=D['refs'][k]
 text(x,y,name+'  /',10,True,water)
 w=pdfmetrics.stringWidth(name,'B',10)+22
 c.linkURL(url,(x,y-3,x+w,y+12),relative=0)
 return x+w
def sheet(name,tag,sub):
 global n
 if n:c.showPage()
 n+=1
 c.bookmarkPage('sheet'+str(n));c.addOutlineEntry(name,'sheet'+str(n))
 text(43,H-42,'БОР 100    /    Э1      •      '+tag.upper(),11,True,rust)
 text(43,H-82,name,29,True)
 text(43,H-107,sub,12,False,mut)
 text(W-43,H-45,'ЭСКИЗНЫЙ КОМПЛЕКТ',11,True,ink,'right')
 text(W-43,H-66,'Лист '+str(n).zfill(2)+'    /    A3',12,True,mut,'right')
 line(43,H-124,W-43,H-124,ink,1)
 line(43,54,W-43,54)
 text(43,32,'Э1   /   Для согласования. Нужны расчёт и рабочие узлы. Не для заказа, раскроя или монтажа.',11,True,rust)
 text(W-43,32,'БОР 100    /    '+str(n).zfill(2),11,True,mut,'right')
def tab(x,y,widths,head,rows,h=24,size=11):
 for i,rec in enumerate([head]+rows):
  if i%2==0:box(x,y-h,sum(widths),h,ink if not i else pale)
  a=x
  for j,(value,w) in enumerate(zip(rec,widths)):
   text(a+8,y-h*.66,value,size,not i or not j,white if not i else ink,width=w-14)
   a+=w
  y-=h
 return y
n=0
sheet('Свайное поле и раскладка пола','01   /   план · М 1:50','Размеры в мм. Начало координат в северо-восточном углу фасада. X направлен на юг, Y на запад. Вид сверху.')
k=72/25.4/50
xx=lambda x:82+k*x
yy=lambda y:630-k*y
for p in D['floors']:
 x,y=xx(p['x']),yy(p['y'])
 box(x, y-k*p['h'],k*p['w'],k*p['h'],sky if p.get('port') else core,mut)
 text(x+35,y-55,p['id'],12,True,ink,'center')
for x in D['pileX']:
 line(xx(x),yy(150),xx(x),yy(7850),mut,1.1)
for y in D['pileY']:
 line(xx(150),yy(y),xx(12350),yy(y),mut,1.6)
 for x in D['pileX']:
  dot(xx(x),yy(y),5,ink);dot(xx(x),yy(y),2,white)
for p,col in zip(D['ports'],[water,rust]):
 x,y=xx(p['x']),yy(p['y'])
 dot(x,y,5,col);text(x+9,y-4,p['id'],11,True,col)
for x in D['pileX']:text(xx(x),yy(0)+12,x,10,False,mut,'center')
for y in D['pileY']:text(66,yy(y)-4,y,10,False,mut,'right')
dim(xx(0),676,xx(12500),'12 500 по фасадам')
for j in range(5):dim(xx(D['pileX'][j]),141,xx(D['pileX'][j+1]),'2 440')
text(83,103,'Север слева    /    Восток сверху    /    Точки — оси свай    /    Линии — оси балок и границы зон.',11,True,mut)
x=832
title(x,674,'24 опоры · 6 × 4')
body(x,649,310,'Оси поперечин проходят через сваи. На четырёх продольных балках лежат три ряда панелей. Длины свай, несущая способность и сечения балок не рассчитаны.')
title(x,548,'Панели перекрытия')
tab(x,527,[104,122,87],['Марки','Зона, мм','Кол-во'],[['П01–П10','1240 × 2667','10'],['П11–П20','1240 × 2566','10'],['П21–П30','1240 × 2667','10']],26)
body(x,393,310,'Поле 12 400 × 7 900 мм. Принята СИП 224 мм с двумя обшивками по 12 мм. Направление несущих элементов и монтажные зазоры согласовать с заводом.')
title(x,282,'Проходки · лист 08')
for j,p in enumerate(D['ports']):
 text(x,253-j*23,p['id']+'   /   '+p['floor']+'   /   X '+str(p['x'])+'   Y '+str(p['y']),12,True,[water,rust][j])
body(x,192,310,'Смежные зоны и отверстия показаны по осям. Диаметры гильз не являются диаметрами сверления. До выпуска панелей нужен совмещённый план сетей.')
for side,wall in enumerate(D['names']):
 ps=[p for p in D['panels'] if p['side']==side]
 ops=[p for p in D['openings'] if p['side']==side]
 span=12500 if side<2 else 8000
 sheet(wall+' · раскладка стены','02   /   фасад · М 1:35','Проекция по возрастанию '+('X с севера на юг' if side<2 else 'Y с востока на запад')+'. Отметки от верха чернового пола. Габариты зон в мм, включая будущие монтажные швы.')
 k=72/25.4/35
 X=lambda a:W/2+(a-span/2)*k
 Y=lambda a:416+a*k
 dim(X(0),680,X(span),str(span)+' по фасаду')
 for p in ps:
  a,w,h=p['x'],p['w'],p['h'];mid=X(a+w/2)
  box(X(a),Y(0),w*k,h*k,core,ink)
  text(mid,Y(h/2)+4,p['id'],12,True,ink,'center')
  text(mid,Y(h/2)-11,w,10,False,mut,'center')
  if h==2800:box(X(a),Y(2720),w*k,80*k,wood,ink)
  box(X(a),Y(0),w*k,70*k,wood,ink)
 for o in ops:
  a,w,s,h=o['x'],o['w'],o['y'],o['h']
  for pos in [a-70,a+w]:box(X(pos),Y(0),70*k,(s+h)*k,wood,ink)
  if s:box(X(a),Y(s-55),w*k,55*k,wood,ink)
  box(X(a-70),Y(s+h),o['head']*k,o['depth']*k,wood,ink)
  box(X(a-70),Y(2720),o['head']*k,80*k,wood,ink)
  box(X(a),Y(s),w*k,h*k,sky,water)
  text(X(a+w/2),Y(s+h/2)+4,o['id'],12,True,water,'center')
  text(X(a+w/2),Y(s+h/2)-12,str(w)+' × '+str(h),10,True,water,'center',w*k-4)
 for j in [0,2800]:text(X(0)-7,Y(j)-3,'+'+str(j),10,True,mut,'right')
 for p in ps:
  if p['h']==2800:text(X(p['x']),393,p['x'],9,False,mut,'center')
 line(43,370,W-43,370)
 title(43,341,'СИП 174 мм · '+str(len(ps))+' шт.')
 tab(43,320,[66,78,82,82,100,88],['Марка','Начало','Конец','Ширина','Высота','КР2, шт.'],[[p['id'],p['x'],p['x']+p['w'],p['w'],p['h'],next(a['count'] for a in D['screws'][1]['schedule'] if a['id']==p['id'])] for p in ps],18,10)
 title(592,341,'Проёмы и зоны перемычек' if ops else 'Последовательность северной стены')
 if ops:
  tab(592,320,[68,80,85,80,85,145],['Марка','Начало','Ширина','Низ','Высота','Перемычка, зона'],[[o['id'],o['x'],o['w'],o['y'],o['h'],str(o['head'])+' × '+str(o['depth'])] for o in ops],22,10)
 else:
  body(592,303,526,'В фильме первой встаёт С07. К её свободному торцу подходит С06. После проверки стыка панели С05–С01 ставят по направлению к восточной стене. Узел С06 / С07 подробно показан на листе 07.')
 body(592,181,530,'Коричневым выделены обвязки и обрамление. Для стоек оставлены зоны по 70 мм, для верхней обвязки — 80 мм. Все опорные длины, состав и соединения требуют расчёта. Номера соответствуют Panels.csv и Screws.csv.')
 text(592,91,'Марки DXF     E = В     W = З     N = С     S = Ю     O = О     P = П',11,True,mut)
sheet('Ведомость крепежа','03   /   расходы · пять групп','Посчитаны отдельные линии крепления в модели. Координаты всех рядов см. в Screws.csv. Запас, потери и упаковки не включены.')
tab(43,683,[75,179,161,88,102,92,111,290],['Код','Назначение','Шуруп, мм','Шаг','Участков','Рядов','Итого, шт.','Основание шага'],[[s['code'],s['part'],s['size'],s['pitch'],len(s['schedule']),s['rows'],s['total'],['SIPwall, рис. 12–13','Э1 в диапазоне 150–180','SIPwall, рис. 22','Принят в Э1','Принят в Э1'][j]] for j,s in enumerate(D['screws'])],32,12)
text(43,454,'Сумма по пяти группам',16,True)
text(850,454,str(D['total'])+' шт.',20,True,rust,'right')
text(43,421,'Контрольные участки в фильме',16,True)
tab(43,403,[75,174,128,169,150,166,235],['Код','Участок','Длина, мм','Первая точка','Последняя','Расчёт','Откуда измерено'],[[s['code'],p['id'],p['length'],num(p['positions'][0]),num(p['positions'][-1]),str(len(p['positions']))+' × '+str(s['rows'])+' = '+str(p['count']),['От края зоны','От края зоны','От пола','От низа вставки','От края зоны'][j]] for j,(p,s) in enumerate(zip(D['hero'],D['screws']))],25,12)
body(43,221,512,'Для каждого ряда я задал шаг и минимальный резерв у торца. На оставшейся длине разместил целое число интервалов и разделил остаток поровну. Резервы Э1 для КР1–КР5 соответственно 40, 40, 120, 45 и 40 мм. Это модель размещения, без расчёта несущей способности.')
body(605,221,523,'Не учтены крепления свай, ростверка, пола к балкам, стоек, перемычек, ферм, металлических соединителей, окон, фасада и кровли. Марки КР1, КР2 и КР5 совпадают по размеру. Материал, покрытие и пригодность проверяют отдельно.')
a=43
for k0 in ['floor','wall','top']:a=link(a,92,k0)
sheet('Стык С06 / С07 и первый угол','04   /   узлы · схемы без масштаба','Показаны номинальные размеры Э1. Назначение герметика и карта крепежа зависят от выбранной системы панелей.')
title(43,677,'КР4   /   Вид сверху')
x0,y0=54,464
for j in range(2):
 x=x0+j*250
 box(x,y0,245,164,core,ink)
 box(x,y0,245,12,wood,ink);box(x,y0+152,245,12,wood,ink)
 text(x+122,y0+78,'С07' if j else 'С06',15,True,ink,'center')
box(x0+200,y0+12,96,140,wood,ink)
for x in [x0+200,x0+296]:
 for z in [y0+35,y0+129]:dot(x,z,5,orange)
for x in [x0+224,x0+272]:
 for d in [0,1]:
  y=y0+164*d;sign=1-2*d
  line(x,y,x,y+sign*41,ink,2)
  line(x-4,y,x+4,y,ink,4)
dim(x0+200,434,x0+296,'96')
text(54,402,'Вставка   /   96 × 148 мм в эскизе',13,True)
body(54,379,500,'Показаны два ряда на каждой стороне стыка. Центры на 24 мм от оси. Паз заполняют перед соединением. Оранжевым отмечена пена, контур на рисунке условный. Зазор 5 мм принят только для визуализации.')
title(607,677,'КР3   /   Угол СЗ в плане')
box(640,494,476,136,core,ink)
for y in [494,620]:box(640,y,476,10,wood,ink)
box(640,340,136,154,core,ink)
box(650,436,116,58,wood,ink)
for x in [640,766]:box(x,340,10,154,wood,ink)
line(708,630,708,442,ink,3);line(699,630,717,630,ink,6)
line(650,494,766,494,orange,3)
text(938,555,'З01',17,True,ink,'center');text(708,380,'С07',14,True,ink,'center')
text(806,452,'JD plus 8 × 240 мм',14,True)
body(806,429,310,'Ось проходит через первую панель в торцевую древесину второй. Глубину заделки и отступы проверяет конструктор.')
line(43,292,W-43,292)
title(43,260,'Высотные отметки по одной линии, мм')
for j,(key,y,base,L) in enumerate([(2,202,0,2800),(3,130,70,2650)]):
 p=D['hero'][key]
 X=lambda v:160+v*.328
 text(46,y-4,'КР'+str(key+1),14,True)
 line(X(base),y,X(base+L),y,ink,2)
 for a in p['positions']:
  dot(X(base+a),y,4,orange);text(X(base+a),y+11,a+base,10,True,ink,'center')
 text(160,y-22,'От пола. 7 точек, шаг 400.' if not j else 'От пола. Первый центр 70 + 50 = 120. В ведомости КР4 координаты даны от нижнего конца вставки.',11,False,mut)
link(43,75,'wall');link(262,75,'sip')
sheet('Ввод В1 и выпуск К1','05   /   ВК · принципиальные разрезы','Трубы и гильзы показаны для компоновки. Наружные диаметры, отметки, утепление, компенсацию перемещений и противопожарные решения уточняет проект ВК.')
for j,p in enumerate(D['ports']):
 a=45+j*565;cx=a+251;col=water if not j else rust
 title(a,678,p['id']+'   /   '+p['name']+'   ·   '+p['floor'])
 text(a,652,'Труба Ø'+str(p['d'])+'     Гильза Ø'+str(p['sleeve'])+'     X '+str(p['x'])+'     Y '+str(p['y']),12,True,col)
 R=p['sleeve']*.39;r=p['d']*.39
 for l,q in [(a,cx-R),(cx+R,a+508)]:
  box(l,376,q-l,174,core,ink)
  for y in [376,540]:box(l,y,q-l,10,wood,ink)
 for d in [-1,1]:
  box(cx+d*(R-2)-2,370,4,180,ink)
  line(cx+d*r,553,cx+d*r,573,green,5)
  line(cx+d*r,553,cx+d*(R+58),553,green,5)
  line(cx+d*(R+44),557,cx+d*(R+82),557,water,4)
 box(cx-r,308,2*r,310,sky if not j else pale,col,2)
 for h in [330,413,490,575]:
  sign=1 if not j else -1
  line(cx,h-15*sign,cx,h+12*sign,col,1.6)
  for d in [-1,1]:line(cx,h+12*sign,cx+6*d,h+5*sign,col,1.6)
 text(a,588,p['type'],12,True,green)
 line(a+75,585,cx-R-40,558,green)
 text(a+11,459,'СИП 224',12,True)
 text(a+500,574,'Лента',11,True,water,'right')
 line(a+455,573,cx+R+62,558,water)
 text(a,284,'В техпомещении' if j==0 else 'В санузле',14,True)
 body(a,257,505,'Вода идёт снизу к коллектору и отсечному крану. До зашивки проверить доступ к арматуре, опоры и опрессовку. Теплоизоляцию и защиту от промерзания под домом рассчитывают для участка.' if j==0 else 'Стоки уходят вниз. Координату выпуска увязать с наружной сетью. Проверить направление раструбов по системе, уклон, ревизию, вентиляцию и пробный слив.')
box(44,100,W-88,72,pale)
body(59,146,1065,'Манжета охватывает трубу и соединяется лентой с воздушным барьером. Зазор внутри гильзы требует отдельного узла. В мокрой зоне под плиткой нужен ещё один контур по подходящему основанию. В примере CL 51 лента и манжета вклеены между слоями гидроизоляции.',12,ink)
link(44,74,'grommet');link(350,74,'wet');link(619,74,'sizes')
sheet('Обрамление проёмов и опоры','06   /   нагрузка · без масштаба','Ширина выделенной зоны под стойку 70 мм. Для каждой стороны требуется проверка смятия, передачи усилий через пол и изгиба балки между сваями.')
for j,o in enumerate(D['openings'][-2:]):
 a=48+565*j;k=72/25.4/19
 x=a+10;y=238
 X=lambda v:x+(v-o['x']+70)*k
 w=o['head']*k
 title(a,679,o['id']+'   /   '+D['names'][o['side']]+'   ·   '+str(o['w'])+' × '+str(o['h']))
 box(x,y,w,40,wood,ink);box(x,y+40,w,22,core,ink)
 y+=62
 # Schematic height is compressed so the source dimensions remain legible.
 q=.112
 box(x,y+2350*q,w,370*q,wood,ink)
 for d in [0,w-70*k]:
  box(x+d,y,70*k,2350*q,wood,ink)
  line(x+d+35*k,y+2350*q,x+d+35*k,y-45,rust,2)
  dot(x+d+35*k,y-45,4,rust)
 text(x+w/2,y+2350*q+16,'Зона перемычки '+str(o['head'])+' × 370',12,True,ink,'center')
 dim(x+70*k,y+120,x+w-70*k,str(o['w']))
 dim(x,641,x+w,str(o['head']))
 centers=[o['x']-35,o['x']+o['w']+35]
 axis=D['pileX'] if not j else D['pileY']
 rows=[]
 for pos in centers:
  l=max(v for v in axis if v<pos);r=min(v for v in axis if v>pos)
  rows.append([pos,str(l)+'–'+str(r),pos-l,r-pos])
 tab(a,217,[106,148,125,133],['Ось стойки','Между осями','До первой','До второй'],rows,24,11)
body(47,113,1070,'Оси всех четырёх стоек находятся между осями свай. Из этого не следует, что опоры нужно переставить. До заказа проверить реакции ферм и перемычек, прогибы, узлы передачи усилий через СИП и расчёт ростверка. Крепёж проёмов в КР1–КР5 не включён.',12,rust)
sheet('Фермы и холодный чердак','07   /   схема крыши · М 1:50','Положение 16 ферм показано для подсчёта и координации с проёмами. Требуется расчёт снеговой и ветровой нагрузки, шага ферм, опор и связей.')
k=72/25.4/50
X=lambda a:80+(a+400)*k
Y=lambda a:645-(a+400)*k
box(X(-400),Y(8400),13300*k,8800*k,pale,mut)
box(X(150),Y(7850),12200*k,7700*k,white,ink)
for d in [150,7850]:box(X(150),Y(d+75),12200*k,150*k,wood,ink)
for i in range(16):
 a=150+i*12200/15
 line(X(a),Y(-400),X(a),Y(8400),mut,1.8)
 text(X(a),Y(-400)+9,'Ф'+str(i+1).zfill(2),9,True,ink,'center')
 for d in [150,7850]:dot(X(a),Y(d),3.7,green)
line(X(-400),Y(4000),X(12900),Y(4000),water,2.4)
for o in D['openings']:
 if o['side']>=2:continue
 y=Y(150 if not o['side'] else 7850)
 line(X(o['x']),y,X(o['x']+o['w']),y,rust,3.8)
 text(X(o['x']+o['w']/2),y+(12 if not o['side'] else -18),o['id'],10,True,rust,'center')
dim(X(-400),684,X(12900),'13 300 по свесам')
dim(X(150),115,X(12350),'12 200 оси крайних ферм')
text(80,84,'Зелёный — опора фермы     /     Рыжий — проём под обвязкой     /     Синий — конёк',11,True,mut)
a=862
title(a,675,'Схема опирания')
body(a,651,283,'Две линии опор с расстоянием 7 700 мм. В модели 16 ферм и 32 опорные зоны. Равномерная разбивка 12 200 / 15 — допущение для размещения, без подбора сечений.')
title(a,534,'Над выходом О07')
body(a,511,283,'Оси Ф12, Ф13 и Ф14 попадают в проекцию светового проёма. Передать конструктору их реакции для проверки перемычки, стоек и ростверка. Размеры на листе 09.')
title(a,398,'Скаты 26°')
body(a,375,283,'Утепление по потолку. Выше — холодный чердак. В примере Изоспан D полотно с разметкой вверх, нахлёст от 150 мм. У карниза кромку соединяют с капельником.')
title(a,263,'До подъёма')
body(a,240,283,'Утвердить схему подъёма, узлы крепления к стенам и раскрепление. Расстановку связей на этом плане не показываем. Проверить вход и выход воздуха и проходки сетей.')
link(a,120,'cold');link(a,96,'truss')
sheet('До выпуска рабочего комплекта','08   /   проверка решений','Все размеры и количества Э1 относятся к авторской компоновке. При изменении панелей или узлов пересчитать ведомости.')
sections=[
 ('01   Основание','Получить геологию и привязать дом на участке. Подтвердить расчётом сваи, антикоррозионную защиту, оголовки, балки и связи. Два слоя отсечки приняты как пример SIPwall.',['seat','pile']),
 ('02   Оболочка СИП','Проверить несущую способность, влажностный режим, огнестойкость, класс древесины, вставки и раскрой. Толщина стен принята 12 + 150 + 12 мм, пола 12 + 200 + 12 мм. Уточнить допуски и крепёж.',['floor','wall','top']),
 ('03   Стыки','Зафиксировать с производителем материал герметизации, число линий, объём пены и время открытой выдержки. Не применять один состав во всех узлах без проверки. Для каждой партии нужна инструкция и паспорт безопасности.',['sip','pu']),
 ('04   Фермы и кровля','В эскизе 16 ферм и скаты 26°. Необходимы расчёт снега и ветра, узлы опирания, временные и постоянные связи, план подъёма, работа на высоте. Для соединителей сверяют модель и карту заполнения отверстий.',['truss','csa','cold']),
 ('05   Сети и мокрые зоны','Согласовать все отверстия до изготовления панелей. Проверить наружные отметки, уклоны, тепловую защиту, протоколы испытаний и непрерывность гидроизоляции до отделки.',['grommet','wet']),
 ('06   Проёмы и отделка','Рассчитать проёмы О01–О08. Согласовать подставочный профиль, порог, крепления, отливы, выход воды, непрерывную ветрозащиту и вентиляцию фасада.',['pan','wind'])]
for j,(label,s,keys) in enumerate(sections):
 x=45+j%2*562;y=674-(j//2)*193
 title(x,y,label);body(x,y-25,515,s,12,mut,18)
 end=x;h=y-126
 for key in keys:
  if end+pdfmetrics.stringWidth(D['refs'][key][0],'B',10)+22>x+520:end=x;h-=18
  end=link(end,h,key)
 line(x,y-157,x+518,y-157)
text(45,93,'Синие ссылки открывают инструкции. Для производства нужны подписанные рабочие чертежи и спецификация конкретного изготовителя.',12,True,water)
c.save()
import shutil
shutil.copyfile(folder/'B100-E1.pdf',Path(__file__).resolve().parents[1]/'dist'/'B100-E1.pdf')
