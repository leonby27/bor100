"""Generate the first stage of variant 1, in the coordinates of the central module (cm)."""
from pathlib import Path
import xml.etree.ElementTree as ET
import json
folder=Path(__file__).parent/'plans'
ET.register_namespace('','http://www.w3.org/2000/svg')
base=ET.parse(folder/'base.svg').getroot()
meta=json.loads((folder/'base.json').read_text())
from entry_layout import align_entry,area,top,wall,depth
align_entry(base,meta)
def element(i):
    return ET.tostring(base[i],encoding='unicode')
def rect(x,y,w,d,c='#29423d',r=0,b='none'):
    return f'<rect x="{x}" y="{y}" width="{w}" height="{d}" rx="{r}" fill="{c}" stroke="{b}" stroke-width="1.5"/>'
def text(x,y,label,size=23,c='#d5e4de',weight=550):
    return f'<text x="{x}" y="{y}" font-size="{size}" fill="{c}" font-weight="{weight}" text-anchor="middle">{label}</text>'
def path(d,c='#8ca99e',t=1.6):
    return f'<path d="{d}" stroke="{c}" stroke-width="{t}" fill="none"/>'
# Starter module: left entry and the original kitchen on the right.
s='<svg xmlns="http://www.w3.org/2000/svg" viewBox="500 -300 800 1100" aria-label="Центральный модуль с входом слева, санузлом и кухней справа">'
s+=element(0)+'<defs><clipPath id="core"><rect x="600" y="-290" width="600" height="1070"/></clipPath></defs>'
s+='<g clip-path="url(#core)">'
keep=[1,3,8,13,14,15,16,33,34,35,36,65,70,97,98,99,*range(115,123),129,130,131,132,136,143,155]
assert base[155].get('data-room')=='5' and base[130].get('data-piece')=='patio1185'
for i in keep:
    if i==143:base[i].set('x','976')
    if i in (129,130,131):
        base[i].set('transform','translate(-67 0) rotate(0)')
        meta['applied'][base[i].get('data-piece')]=[-67,0,0]
    s+=element(i)
s+=rect(600,224,20,112)+rect(1180,209,20,96)
s+=rect(600,600,170,140,'url(#fp-deck)')+rect(600,740,170,37,'#d7c3a6')
s+=path('M651 -96V0 M651 -96A96 96 0 0 1 747 0 M638 696V600 M638 696A96 96 0 0 0 734 600','#7e938c',2)
s+=text(685,725,'↑  Вход',24)
# Mirror the sanitary fittings, with the shower against the kitchen partition.
mirror='<g transform="translate(1560 0) scale(-1 1)">'
kitchen=''.join(element(i) for i in [*range(73,81),*range(100,104)])
front=rect(600,580,35,20)+rect(735,580,465,20)+element(138)
hall=rect(620,top,125,depth,'#e1e9e9')+rect(620,top,125,depth,'url(#fp-grid)')
hall+=rect(940,wall,10,depth+10)+rect(620,wall,10,10)+rect(740,wall,200,10)
hall+=rect(740,wall+3,110,4,'#dfbd91')+path(f'M630 {wall+5}h110','#9b9686',1)+path(f'M671 {wall+5}h28l-6 -4m6 4l-6 4','#ae512e',1.7)
s+=front+kitchen+hall+mirror
s+=rect(620,top,185,depth,'#304d55')+rect(620,top,185,depth,'url(#fp-grid)')
s+=rect(805,top,10,470-top)+rect(805,550,10,30)
# 900 × 900 mm corner enclosure with sliding doors.
s+='''<g aria-label="Душевая 90 × 90 см">
<path d="M621 579V491H645A64 64 0 0 1 709 555V579Z" fill="#9ebec5" stroke="#455f64" stroke-width="1.5"/>
<path d="M626 574V496H645A59 59 0 0 1 704 555V574Z" fill="#597d88" stroke="#d3e6e9" stroke-width="1.1"/>
<path d="M621 490H645A65 65 0 0 1 710 555V579" stroke="#92e2e8" stroke-width="2.5" fill="none"/>
<path d="M649 493A62 62 0 0 1 707 551" fill="none" stroke="#a9eff1" stroke-width="1.5"/>
<path d="M689 511l10 -10 M683 506l10 -10" stroke="#d6e8e4" stroke-width="2.3"/>
<circle cx="640" cy="559" r="5" fill="#314c52" stroke="#bcd5d7"/>
<path d="M621 525h14" stroke="#d4e4e6" stroke-width="3"/><circle cx="639" cy="525" r="7" stroke="#d4e4e6" stroke-width="2" fill="#70949c"/>
</g>'''
s+='<g transform="translate(218 0)">'+element(86)+'</g>'
# Right wall in the mirrored group. Leave 5 cm to the partition and 10 cm to the shower.
assert top+5+60<=490
s+='<g aria-label="Раковина 60 × 45 см"><title>Раковина 60 × 45 см</title>'+rect(620,top+5,45,60,'#dfbd91',3,'#536960')+rect(624,top+9,37,52,'#fffdf6',8,'#536960')+rect(633,top+12,25,46,'#d7e9e9',7,'#8da5a2')+path(f'M625 {top+35}h13','#375251',3)+f'<circle cx="646" cy="{top+35}" r="2" fill="#456866"/></g>'
s+=path('M815 470A80 80 0 0 1 895 550','#a7bdb5',1.6)+path('M815 550H895','#e0b98b',4)
s+='</g>'
s+='<g class="tag">'+rect(768,437,114,52,'#fffefa',6)+text(825,458,'Санузел',17,'#ebf3ee',650)+text(825,480,area(185*depth),17,'#b4d7cb')+'</g>'
s+=text(669,463,'Холл',19)+text(669,484,area(125*depth),16,'#b6d7ca')+'</g>'
s+=path('M592 0h-55m55 600h-55m10 -610v620','#78847f')+'<g transform="translate(534 300)rotate(-90)">'+text(0,0,'6 000',24)+'</g>'
s+='</svg>'

doc=ET.fromstring(s)
meta['items']=[obj for obj in meta['items'] if obj['id'] in {el.get('data-piece') for el in doc.iter()}]
meta['rooms']=[meta['rooms'][5],['Санузел',755,top,185,depth],['Прихожая',620,top,125,depth],meta['rooms'][12],['Терраса',635,-240,565,240],['Вход',600,600,170,140]]
# Publish complete files only. The editor picks up this update automatically.
for name,content in [('v1start.json',json.dumps(meta,ensure_ascii=False)),('v1start.svg',s)]:
    path=folder/name
    if not path.exists() or path.read_text()!=content:
        temp=path.with_suffix(path.suffix+'.tmp')
        temp.write_text(content)
        temp.replace(path)
