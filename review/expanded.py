"""Variant 1, expanded house. Keep the starter entrance and restore the full hallway."""
from pathlib import Path
import json
from xml.etree import ElementTree as ET
plans=Path(__file__).parent/'plans'
ET.register_namespace('','http://www.w3.org/2000/svg')
root=ET.parse(plans/'base.svg').getroot()
meta=json.loads((plans/'base.json').read_text())
starter=ET.parse(plans/'v1start.svg').getroot()
assert root[156].get('data-room')=='6'
from entry_layout import align_entry,wall
align_entry(root,meta)
def update(i,**attrs):
    root[i].attrib.update({k:str(v) for k,v in attrs.items()})
for i in [2,66]: update(i,x=600,width=170)
update(21,width=635-253)
update(22,x=735,width=int(root[23].get('x'))-735)
update(44,width=10)
update(45,x=740,width=200)
update(62,x=740,y=wall+3)
update(63,d=f'M630 {wall+5}h110')
update(64,d=f'M671 {wall+5}h28l-6 -4m6 4l-6 4')
update(67,d=next(e.get('d') for e in starter.iter() if e.get('d','').startswith('M651 -96')))
update(144,x=685,y=725)
root[156][1].set('transform','translate(-35 0)')
for name,dx in [('entryCloset',260),('bench',65)]:
    piece=next(e for e in root if e.get('data-piece')==name)
    piece.set('transform',f'translate({dx} 0) rotate(0)')
    meta['applied'][name]=[dx,0,0]
meta['rooms'][6][5:]=[685,500,820,504]
meta['rooms'][14]=['Вход',600,600,170,140,685,706,685,378]
# Study / hall / bathroom. Preserve the 112 cm corridor and a 94 cm opening.
from entry_layout import area
from copy import deepcopy
bath_depth=170
bath_y=580-bath_depth
hall_y=bath_y-122
study_end=hall_y-10
bath_right=1500
closet_x=bath_right+10
closet_w=1780-closet_x
update(7,x=1200,y=bath_y,width=bath_right-1200,height=bath_depth)
update(35,height=hall_y+6-20)
update(36,y=hall_y+100,height=580-hall_y-100)
update(47,y=study_end,width=175)
# Two independent openings to the hall, with the bath on the far right.
wc_w,divider=85,10
part_x=1200+wc_w
bath_x=part_x+divider
bath_w=bath_right-bath_x
update(48,y=bath_y-10,width=7.5)
update(49,y=bath_y-10,x=1370,width=70)
def addwall(x,y,width,height):
    block=deepcopy(root[48])
    block.attrib.update(x=str(x),y=str(y),width=str(width),height=str(height))
    root.append(block)
addwall(1277.5,400,20,10)
addwall(part_x,bath_y,divider,bath_depth)
assert 1277.5-1207.5==70 and 1370-1297.5>=70
update(50,height=hall_y+6-20)
update(52,y=hall_y+100,height=bath_y-hall_y-100)
addwall(bath_right,bath_y,10,bath_depth)
update(53,width=closet_x+10-1450)
update(54,x=closet_x+92,width=1780-closet_x-92)
# Widen the study and its hall. Move the terrace opening clear of the divider.
shift=45
for i in [50,52]:update(i,x=1440+shift)
update(51,x=1460,y=study_end,width=1440+shift-1460,height=10)
update(49,width=70+shift)
update(53,x=1450+shift,width=closet_x+10-1450-shift)
update(16,width=337+shift)
update(17,transform=f'translate({shift} 0)')
update(18,x=1573.5+shift,width=226.5-shift)
assert 1575-(1450+shift)==80
# Keep the corridor clear and leave a work surface by the hob.
for i in [76,77]:update(i,transform=f'translate(0 {hall_y+100-310})')
update(80,y=448,height=72)
for i in (101,102,103):update(i,transform='translate(0 20)')
# A full run of wardrobes opposite the bedroom door.
update(68,x=1511,y=519,width=133,height=60)
update(69,x=1646,y=519,width=133,height=60)
# Front wall, left to right: washer, vanity, tub. Nominal sizes in cm.
washer_w,vanity_w,tub_w=60,60,70
gap=(bath_w-washer_w-vanity_w-tub_w)/3
assert gap>=0
washer_x=bath_x+gap
vanity_x=washer_x+washer_w+gap
assert vanity_x+vanity_w+gap==bath_right-tub_w
update(81,x=vanity_x,y=535,width=vanity_w,height=45)
update(82,x=vanity_x+7,y=540,width=46,height=32)
root.append(ET.fromstring(f'''<g xmlns="http://www.w3.org/2000/svg" transform="translate({washer_x} 520)" aria-label="Стиральная машина 60 × 60 см">
<title>Стиральная машина 60 × 60 см</title>
<rect width="60" height="60" rx="4" fill="#9cbab5" stroke="#405751" stroke-width="2"/>
<rect x="4" y="4" width="52" height="9" rx="2" fill="#384f50"/>
<circle cx="49" cy="8.5" r="3" fill="#cee1d6"/>
<rect x="11" y="2" width="33" height="3" rx="1" fill="#d0e2db"/>
<text x="30" y="43" font-size="22" font-weight="700" fill="#142628" text-anchor="middle">СМ</text>
</g>'''))
for i in [87,88]: update(i,transform='translate(-362.5 0)')
for i in range(91,97): update(i,transform=f'translate({bath_right-1780} 0)')
# Study furniture positions in centimetres, with independent drag handles.
def furniture(key,name,x,y,width,depth,art):
    item=next((it for it in meta['items'] if it['id']==key),None)
    if item is None:
        item={'id':key}
        meta['items'].append(item)
    item.update(name=name,cx=x+width/2,cz=y+depth/2,boxes=[[x,y,width,depth]])
    meta['applied'].pop(key,None)
    node=next((g for g in root if g.get('data-piece')==key),None)
    if node is None:
        node=ET.SubElement(root,'{http://www.w3.org/2000/svg}g')
    node.clear()
    node.attrib.update({'data-piece':key,'aria-label':name,'data-plan-label':name,'transform':'translate(0 0)'})
    node.append(ET.fromstring(f'<g xmlns="http://www.w3.org/2000/svg" transform="translate({x} {y})" stroke="#536960" stroke-width="1.6">{art}</g>'))
furniture('desk','Рабочий стол · 140 × 60 см',1265,22,140,60,'''
<rect width="140" height="60" rx="5" fill="#dfbd91"/>
<rect x="39" y="12" width="62" height="6" rx="2" fill="#29423d"/>
<rect x="49" y="35" width="42" height="13" rx="3" fill="#fffdf6"/>
<rect x="107" y="19" width="22" height="27" rx="3" fill="#acc6b7"/>
<circle cx="18" cy="19" r="8" fill="#fffdf6"/>''')
furniture('seat','Рабочий стул',1315,86,40,40,'''
<rect width="40" height="40" rx="8" fill="#acc6b7"/>
<rect y="34" width="40" height="6" rx="3" fill="#dfbd91"/>''')
furniture('shelves','Низкая тумба · 120 × 35 см',1448,27,35,120,'''
<rect width="35" height="120" rx="3" fill="#dfbd91"/>
<path d="M0 60H35 M4 18v24 M4 78v24" fill="none"/>
<rect x="10" y="75" width="17" height="25" rx="2" fill="#acc6b7"/>
<circle cx="18" cy="21" r="10" fill="#749979"/>''')
furniture('studySofa','Диван · 160 × 80 см',1205,196,160,80,'''
<rect width="160" height="80" rx="10" fill="#acc6b7"/>
<rect x="11" y="3" width="68" height="57" rx="7" fill="#c7dccf"/>
<rect x="81" y="3" width="68" height="57" rx="7" fill="#c7dccf"/>
<rect x="4" y="61" width="152" height="15" rx="6" fill="#acc6b7"/>
<rect x="2" y="2" width="10" height="59" rx="4" fill="#acc6b7"/>
<rect x="148" y="2" width="10" height="59" rx="4" fill="#acc6b7"/>
<rect x="116" y="29" width="24" height="24" rx="5" fill="#dfbd91" transform="rotate(10 128 41)"/>''')
for i,name,x,y,w,h,cx,cy in [
    (157,'Холл',1200,hall_y,240+shift,112,1342,hall_y+56),
    (158,'Мастер-спальня',1450+shift,20,330-shift,380,1638,343),
    (159,'Кабинет',1200,20,240+shift,study_end-20,1373,156),
    (160,'Ванная',bath_x,bath_y,bath_w,bath_depth,1362,470),
    (161,'Гардероб',closet_x,410,closet_w,170,1645,465)]:
    tag=root[i][1]
    root[i][0].set('d',f'M{x} {y}h{w}v{h}h-{w}Z')
    tag[1].text=name
    tag[2].text=area(w*h)
    tag[0].attrib.update(x=str(cx-76),y=str(cy-35),width='152')
    for el,dy in [(tag[1],-5),(tag[2],24)]:el.attrib.update(x=str(cx),y=str(cy+dy))
    meta['rooms'][i-150]=[name,x,y,w,h,cx,cy,cx,cy]
root[158][1][0].attrib.update(x='1513',width='250')
root[159][1][0].attrib.update(x='1308',width='130',y='127',height='62')
root[159][1][1].set('font-size','24')
wc=deepcopy(root[160])
wc.set('data-room',str(len(meta['rooms'])))
wc[0].set('d',f'M1200 {bath_y}h{wc_w}v{bath_depth}h-{wc_w}Z')
wc[1][1].text='Туалет'
wc[1][2].text=area(wc_w*bath_depth)
meta['rooms'].append(['Туалет',1200,bath_y,wc_w,bath_depth,1242.5,465,1242.5,465])
root.append(wc)
for group,cx,width,size in [(root[160],1362,117,23),(wc,1242.5,80,19)]:
    tag=group[1]
    tag[0].attrib.update(x=str(cx-width/2),y='440',width=str(width),height='55')
    for el,y,sz in [(tag[1],462,size),(tag[2],484,17)]:
        el.attrib.update(x=str(cx),y=str(y))
        el.set('font-size',str(sz))
# Widen the bedroom window towards the nightstand, keeping the wardrobe-side jamb.
update(28,height=306)
update(29,y=326,height=70)
update(140,transform='translate(1790 361) rotate(90)')
root[140][0].text='Мастер-спальня · лес · 70 × 234 см'
for pane in [root[140][1],root[140][3]]:pane.attrib.update(x='-35',width='70')
root[140][2].set('d','M-35 -3h70M-35 3h70')
meta['applied']['win.suite']=[326,70,0,234]
office=deepcopy(root[139])
office.set('transform','translate(1335 10) rotate(0)')
office[0].text='Кабинет · 179 × 141 см'



meta['applied']['win.office']=[1245.5,179,93,141]
root.append(office)
# Left storage room shares the entrance partition line. Reuse the sliding door.
from entry_layout import top,depth
update(4,y=top,height=depth,fill='#fffcf4')
# Garden double bed, head against the shared wall, foot facing the glazing.
garden_depth=260
garden_end=20+garden_depth
hall_top=garden_end+10
update(37,y=garden_end,height=15)
update(38,y=hall_top+90,height=580-hall_top-90)
update(55,transform=f'translate(0 {hall_top-250})')
for i in [39,40,41]:update(i,y=garden_end)
update(56,y=garden_end+3)
for i in [57,58]:update(i,transform=f'translate(0 {garden_end-175})')
root[151][0].set('d',f'M20 20h580v{garden_depth}H20Z')
root[151][1][2].text=area(580*garden_depth)
root[151][1].set('transform','translate(188 85)')
meta['rooms'][0]=['Комната у сада',20,20,580,garden_depth,359,161,160,180]
meta['rooms'][1]=['Рабочее место у сада',360,20,240,garden_depth,405,132,536,48]
root[135][0].text='Комната у сада · 122 × 141 см'
desk_center=next(it['cx'] for it in meta['items'] if it['id']=='study')
update(135,transform=f'translate({desk_center} 10) rotate(0)')
meta['applied']['win.study']=[desk_center-61,122,93,141]
update(11,width=desk_center-61-int(root[11].get('x')))
update(12,x=desk_center-61,width=122)
update(13,x=desk_center+61,width=651-desk_center-61)
root[152][0].set('d',f'M20 {hall_top}h340V580H20Z')
root[152][1][2].text=area(340*(580-hall_top))
meta['rooms'][2][2:5]=[hall_top,340,580-hall_top]
update(5,y=hall_top,height=wall-hall_top)
update(33,height=hall_top-18)
update(34,y=hall_top+112,height=580-hall_top-112)
update(134,transform='translate(160 10) rotate(0)')
meta['applied']['win.garden']=[81,158,83,151]
furniture('child','Двуспальная кровать · 160 × 200 см',80,80,160,200,'''
<rect width="160" height="200" rx="5" fill="#fffdf6"/>
<rect width="160" height="142" rx="5" fill="#d7e2d5"/>
<rect y="27" width="160" height="34" rx="3" fill="#acc6b7"/>
<rect x="7" y="150" width="70" height="41" rx="6" fill="#fffdf6"/>
<rect x="83" y="150" width="70" height="41" rx="6" fill="#fffdf6"/>''')
for key,x in [('childA',32),('childB',248)]:
    furniture(key,'Прикроватная тумба',x,236,40,40,'<rect width="40" height="40" rx="4" fill="#dfbd91"/><circle cx="20" cy="20" r="11" fill="#fffdf6"/>')
    next(o for o in meta['items'] if o['id']==key)['parent']='child'
for key,dx,dy in [('closet',240,40),('guest',0,20),('guestA',0,20),('guestB',0,20)]:
    next(g for g in root if g.get('data-piece')==key).set('transform',f'translate({dx} {dy})')
    meta['applied'][key]=[dx,dy,0]
assert wall-hall_top>=112 and garden_depth-200==60
for i in [42,43]:update(i,y=wall)
update(59,y=wall+3)
for i in [60,61]:update(i,transform=f'translate(0 {wall-340})')
for i,name,room_y,h,cy in [(153,'Кладовая',top,depth,top+62),(154,'Холл',hall_top,wall-hall_top,(hall_top+wall)//2)]:
    root[i][0].set('d',f'M370 {room_y}h230v{h}h-230Z')
    tag=root[i][1]
    tag[0].attrib.update(x='416',y=str(cy-35))
    tag[1].text=name
    tag[2].text=area(230*h)
    for t,dy in [(tag[1],-5),(tag[2],24)]:t.attrib.update(x='485',y=str(cy+dy))
    meta['rooms'][i-150]=[name if i==153 else 'Левый холл',370,room_y,230,h,485,cy,485,cy]
root.append(ET.fromstring(f'''<g xmlns="http://www.w3.org/2000/svg" aria-label="Полки кладовой" fill="#dfbd91" stroke="#536960" stroke-width="1.6">
<rect x="371" y="{top+1}" width="38" height="{538-top}" rx="3"/>
<rect x="561" y="{top+1}" width="38" height="{538-top}" rx="3"/>
<rect x="371" y="540" width="228" height="39" rx="3"/>
<path d="M371 477h38M561 477h38M428 540v39M485 540v39M542 540v39" fill="none"/>
</g>'''))
assert int(root[4].get('height'))==int(root[6].get('height'))==depth
# Remove superseded fixtures and window symbols in reverse base drawing order.
for i in (141,139,90,89,86,85,84,83,79,78,72,71):
    root.remove(root[i])
assert int(root[21].get('x'))+int(root[21].get('width'))==635 and root[22].get('x')=='735'
for ext,body in [('svg',ET.tostring(root,encoding='unicode')),('json',json.dumps(meta,ensure_ascii=False))]:
    file=plans/('v1full.'+ext)
    temp=file.with_suffix('.tmp')
    temp.write_text(body)
    temp.replace(file)
