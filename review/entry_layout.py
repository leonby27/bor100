"""Entrance and kitchen dimensions shared by both stages of variant 1, in cm."""
from decimal import Decimal, ROUND_HALF_UP
depth=165
top=580-depth
wall=top-10

def area(cm2):
    return str((Decimal(cm2)/10000).quantize(Decimal('0.01'),rounding=ROUND_HALF_UP)).replace('.',',')+' м²'

def align_entry(root,meta):
    root[6].set('y',str(top))
    root[6].set('height',str(depth))
    for i in [44,45,46]:root[i].set('y',str(wall))
    root[46].set('height',str(depth+10))
    root[155][0].set('d',f'M620 20H1180V580H950V{wall}H620Z')
    root[156][0].set('d',f'M620 {top}H940V580H620Z')
    for i,value in [(155,560*(wall-20)+230*(580-wall)),(156,320*depth)]:
        for el in root[i].iter():
            if (el.text or '').endswith('м²'):el.text=area(value)
    meta['rooms'][5][4]=wall-20
    meta['rooms'][12][2]=wall
    meta['rooms'][12][4]=580-wall
    meta['rooms'][6][2:5]=[top,320,depth]
    # Single sash centered over the 48 cm kitchen sink, on both stages.
    center=int(root[100].get('x'))+int(root[100].get('width'))//2
    win=root[138]
    win.set('transform',f'translate({center} 590) rotate(0)')
    win[0].text='Кухня · 60 × 129 см'
    for pane in (win[1],win[3]): pane.attrib.update(x='-30',width='60')
    win[2].set('d','M-30 -3h60M-30 3h60')
    meta['applied']['win.sink']=[center-30,60,105,129]
    root[22].set('width',str(center-30-int(root[22].get('x'))))
    root[23].attrib.update(x=str(center-30),width='60')
    root[24].attrib.update(x=str(center+30),width=str(1227-center-30))
