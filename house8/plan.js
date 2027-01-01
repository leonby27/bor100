import {layout,kids,dining,diningCabinet,deckStart} from './layout.js'
const ids={'Детская 1':0,'Детская 2':1,'Детский холл':7,'Детская':0,'Туалет':2,'Кладовая':3,'Холл':4,'Кухня-гостиная':5,'Свободная планировка':5,'Прихожая':6,'Спальня':8,'Кабинет':9,'Санузел с душем':10,'Ванная':10}
const ink='#213e37',stroke='#63796d',tan='#dcc19d',mint='#a4c4ae',cream='#fffdf6',blue='#dceae8',pine='#345d4c',cloth='#e5e6d8';
const fmt=new Intl.NumberFormat('ru-RU',{minimumFractionDigits:2,maximumFractionDigits:2}).format
function rect(x,y,w,h,f,r=0,s='none',t=1){return '<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+r+'" fill="'+f+'" stroke="'+s+'" stroke-width="'+t+'"/>'}
const circle=(x,y,r,f,s='none',w=1)=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+f+'" stroke="'+s+'" stroke-width="'+w+'"/>',path=(d,s=stroke,t=1.6,f='none',atr='')=>'<path d="'+d+'" stroke="'+s+'" stroke-width="'+t+'" fill="'+f+'" '+atr+'/>',txt=(x,y,v,sz=18,c=ink,at='')=>'<text x="'+x+'" y="'+y+'" font-size="'+sz+'" text-anchor="middle" fill="'+c+'" '+at+'>'+v+'</text>',group=(c,x=0,y=0,a=0)=>'<g transform="translate('+x+' '+y+') rotate('+a+')">'+c+'</g>',box=(x,y,w,h,c=tan,r=3)=>rect(x,y,w,h,c,r,stroke,1.4);
function plant(x,y,r=26){let p=circle(0,0,r*.63,'#b9956c',stroke);for(let n=0;n<9;n++)p+=group('<ellipse cx="0" cy="'+(-r*.45)+'" rx="'+r*.24+'" ry="'+r*.56+'" fill="'+['#789a71','#91ad83','#547f65'][n%3]+'" stroke="#456b51" stroke-width=".7"/>',0,0,n*137);return group(p,x,y)}
function closet(x,y,w,h,n=2){let z=box(0,0,w,h,'#f5ebdd',0);for(let k=0;k<n;k++){let a=w>h?w/n:w,b=w>h?h:h/n;z+=group(box(0,0,a,b,'none',0)+path('M4 4L'+(a-4)+' '+(b-4)+'M4 '+(b-4)+'L'+(a-4)+' 4','#ad9b7f',1.25),w>h?a*k:0,w>h?0:b*k)}return group(z,x,y)}
function bed(x,y,d=160,right=false,withTables=true){let s=box(0,0,202,d,cream,6)+box(0,0,9,d,'#9b7955',2);
for(let n=0;n<(d>120?2:1);n++)s+=box(13,7+n*d/2,40,d/(d>120?2:1)-14,'#f8f7ed',8);
s+=box(56,1,145,d-2,'#cedecc',5)+box(60,1,28,d-2,'#90b49f',3)+path('M165 2v'+(d-4),'#afc9b3');
if(withTables)for(let h of [-43,d+3])s+=box(1,h,39,39,tan,5)+circle(20,h+19,12,cream,stroke)
return group(s,right?x+202:x,right?y+d:y,right?180:0)}
function sofa(x,y,h=206){let v=box(0,0,85,h,'#8baa9b',12);for(let k=0;k<3;k++)v+=box(15,9+k*(h-18)/3,68,(h-18)/3,'#b4cebd',7);
return group(v+box(4,8,16,h-16,'#a4bfaf',6)+group(box(-15,-15,30,30,cream,5),38,34,17)+group(box(-14,-14,28,28,'#d9b685',4),38,h-34,-12),x,y)}
function seat(x,y,a){return group(box(-20,-20,40,40,mint,8)+box(-22,-21,44,7,pine,3),x,y,a)}
function desk(x,y,a=0){return group(seat(65,73,180)+box(0,0,130,57)+box(33,8,62,7,ink)+box(46,27,42,15,cream,2)+plant(112,17,12),x,y,a)}
function wc(cx){
 return box(cx-49,765,98,15,'#96b3a5',1)+box(cx-18,715,36,50,cream,14)+box(cx-15,719,30,39,cream,12)+box(cx-10,767,20,7,tan,1)
}
function sink(x,y,a=0){return group(box(0,0,66,46,tan,1)+box(5,5,56,36,cream,9)+circle(33,19,3,stroke)+box(31,0,4,13,stroke),x,y,a)}
function washer(x,y){return box(x,y,60,60,cream,2)+circle(x+30,y+28,21,blue,stroke)+circle(x+30,y+28,16,cream,stroke)+rect(x+5,y+52,15,4,stroke)}
export function plan(i,level,options={}){
 const L=i?0:600,full=i===2,R=full?1800:1200,W=R-L,small=i===0,sz=i?20:16,p='b'+i,fill=name=>'url(#'+p+name+')';
 let rooms=[],floor='',walls='',labels='',marks='',objects='',hits='',ext='',dims='',uid=0;
 const paint=(x,y,w,h,mat)=>rect(x,y,w,h,fill(mat));
 function piece(id,art){
  const [x,z,r]=options.transforms?.[id]||[0,0,0]
  return '<g data-piece="'+id+'" transform="translate('+x+' '+z+') rotate('+90*r+')"><rect fill="transparent" width="0" height="0"/>'+art+'</g>'
 }
 function room(mod,name,boxes,at,title=name,mat='wood'){
 const id=p+'r'+uid++,area=boxes.reduce((s,[x,y,w,h])=>s+w*h,0)/10000;
 const index=ids[name],size=boxes.map(([,,w,h])=>fmt(w/100)+' × '+fmt(h/100)+' м')
 rooms.push({i:index,mod,name,id,area,boxes,size:size[0],extra:size.slice(1).join(' + ')})
 let d=''
 for(const [x,y,w,h] of boxes){floor+=paint(x,y,w,h,mat);d+='M'+x+' '+y+'h'+w+'v'+h+'h-'+w+'Z'}
 const font=index===2?16:[3,5,6,10].includes(index)?18:21
 const w=Math.max(index===2?91:106,title.length*font*.59+17)
 const tag=group('<g transform="scale(1 -1)">'+rect(-w/2,-30,w,60,'#fffefa',9)+txt(0,-4,title,font,ink,'font-weight="600"')+txt(0,20,fmt(area)+' м²',font-2,'#51665f')+'</g>',...at)
 hits+='<g class="room'+(options.sel===index?' chosen':'')+'" data-room="'+index+'"><path fill="transparent" d="'+d+'"/>'+(options.names===false?'':'<g class="tag">'+tag+'</g>')+'</g>'
 }
 function wall(x,y,len,v=false,gaps=[],t=10){
 if(!level.divided&&!(x===L&&y===0||x===L&&y===780||y===20&&v&&(x===L||x===R-20)))return;let a=0,local='';for(let [pos,w,k] of [...gaps,[len,0]]){if(a<pos)local+=rect(a,0,pos-a,t,ink);
 if(options.editor&&!v&&k==='win')local+=rect(pos,0,w,t,ink);else if(k==='win'&&level.glazed){
  local+=rect(pos,0,w,t,'#c7e4e0',0,ink,1.3)+rect(pos+1,4,w-2,t-8,'#effcfa',0,'#2d7f78',1.8)+rect(pos+w/2-2,0,4,t,ink)
 }else if(k==='patio'&&level.glazed){
  const leaf=w-10
  local+=rect(pos,0,5,t,ink)+rect(pos+w-5,0,5,t,ink)
  local+=group(rect(-2,-leaf,5,leaf,'#bde3e5',0,ink,1.5)+path('M0 -'+leaf+'A'+leaf+' '+leaf+' 0 0 1 '+leaf+' 0','#718880',1.7),pos+5,-1)
 }
 else if(Array.isArray(k)){
  const [s,b,spec]=k,leaf=spec.leaf,mid=pos+w/2,hinge=mid+(b?1:-1)*leaf/2
  const face=s===1?t+(spec.entry?5.5:1):-1,trim=(spec.trim-leaf)/2
  const title=spec.entry?'Входная дверь':'Межкомнатная дверь'
  local+=rect(pos,0,w,t,'#ede2ce')
  if(spec.entry?level.glazed:level.finished){
   for(const u of [mid-spec.trim/2,mid+leaf/2])local+=rect(u,-1,trim,t+2,spec.entry?ink:tan,0,stroke,1)
   local+='<g data-wide-door="'+[leaf,spec.frame,w,spec.trim].join(' ')+'" data-plan-label="'+title+'" transform="translate('+hinge+' '+face+') scale('+(b?-1:1)+' '+s+')">'+
    rect(-2,0,4,leaf,spec.entry?ink:tan,0,stroke,1.3)+path('M0 '+leaf+'A'+leaf+' '+leaf+' 0 0 0 '+leaf+' 0','#7e938c',1.7)+'</g>'
  }
 }
 else if(k)local+=paint(pos,0,w,t,'wood');
 a=pos+w}walls+=group(local,x+(v?t:0),y,v?90:0)}
 for(const {x,z,l,t,v,holes} of layout([48,96,144][i],level.divided,options.poses)){
  const gaps=holes.map(([a,b,,,k,q,rev,,spec])=>[a,b,k==='door'?[v?-q:q,rev,spec]:k==='gap'?k:k==='patio'?'patio':'win'])
  wall(x,z,l,v,gaps,t)
 }
 const dim=(x,y,len,str,rot=0,col='#546e64')=>group(path('M0 0H'+len+'M-5 6L5 -6M'+(len-5)+' 6l10 -12',col,1.6)+rect(len/2-53,-15,106,30,'#fffefa')+txt(len/2,6,str,sz+1,col,'font-weight="600"'),x,y,rot);

 objects+=closet(840,640,56,140,3)
 if(full){
  room(0,'Кухня-гостиная',[[620,20,270,610],[620,630,210,150],[900,20,280,485],[890,350,10,155]],[759,383])
  room(0,'Прихожая',[[840,640,340,140],[900,515,100,125],[1000,515,180,115]],[1002,688],'Прихожая','tile')
  objects+=closet(1120,640,60,140,3)+closet(1008,721,112,59)
 }else{
 room(0,'Кухня-гостиная',[[620,20,270,610],[620,630,210,150]],[779,566])
 room(0,'Прихожая',[[840,640,160,140],[900,515,100,125]],[941,708],'Прихожая','tile')
 room(0,small?'Санузел с душем':'Кладовая',[[1010,515,170,265]],[1086,644],small?'Санузел':'Кладовая',small?'wet':'tile')
 room(0,small?'Спальня':'Детская',[[900,20,280,485]],small?[1040,360]:[1025,386])
 objects+=closet(1008,445,172,60,3)+plant(934,62,20)
 }
 if(small){
  objects+=piece('guest',bed(978,126,160,true))+washer(1118,718)+wc(1058)+sink(1180,615,90)
  objects+=box(1090,515,90,90,blue,4)+circle(1135,560,5,stroke)+path('M1094 601l82-82m-82 0 82 82','#92b6b5')
 }else{
  if(full){
   room(2,'Кладовая',[[1200,640,190,140]],[1295,700],'Кладовая','tile')
   room(2,'Детский холл',[[1200,330,190,300]],[1295,454])
   objects+=closet(1200,740,190,40,4)+closet(1200,640,35,100)+closet(1355,640,35,100)+box(1250,363,90,132,'#e1e6db',7)
   for(const k of kids){
    const [x,z]=k.head,[a,b,side]=k.work
    room(2,k.name,[k.room],k.label)
    objects+=closet(...k.closet,4)+plant(...k.pot,20)+box(...k.rug,'#e1e6db',9)
    objects+=piece(k.bed,bed(x-202,z-140,140,true,false)+box(x-42,z-182,36,38)+circle(x-24,z-163,10,cream,stroke))
    objects+=piece(k.desk,side===1?desk(a,b):desk(a+130,b,180))
   }
  }else{
  objects+=closet(1010,515,170,44,3)+closet(1144,559,36,180,4)+closet(1010,739,170,41,3)
  objects+=box(950,161,200,198,'#e1e6db',9)+piece('guest',bed(978,190,140,true,false)+box(1138,148,36,38)+circle(1156,167,10,cream,stroke))+piece('childDesk',desk(977,35))
  }
  room(1,'Спальня',[[20,20,580,350]],[398,226])
  room(1,'Кабинет',[[20,380,280,400]],[162,704])
  room(1,'Холл',[[310,380,290,125]],[455,445],'Холл','wood')
  room(1,'Ванная',[[310,515,180,265]],[382,633],'Ванная','wet')
  room(1,'Туалет',[[500,515,100,265]],[550,615],'Туалет','wet')
  objects+=box(62,115,248,213,'#dfe5da',10)+piece('master',group(bed(0,0,180),95,370,-90))+closet(540,145,60,225,4)+plant(60,63)
  objects+=seat(532,80,-90)+box(551,20,49,120)+circle(575,80,15,cream,stroke)+plant(575,121,11)
  objects+=box(58,474,182,180,'#dfe5da',9)+piece('office',desk(20,658,-90))+piece('study',group(sofa(0,0,166),300,677,180))+closet(20,380,182,60,3)+plant(51,740,22)
  objects+=box(339,630,94,58,'#ecdcc7',5)+box(518,629,50,66,'#ecdcc7',5)+box(320,710,170,70,cream,5)+box(326,715,158,60,blue,25)+circle(468,745,4,stroke)+path('M311 710H383','#488389',3)+circle(356,744,12,blue,stroke)+sink(490,619,90)+washer(428,515)+wc(550)+box(574,663,26,38,cream,4)+circle(588,681,3,stroke)
 }
 // Kitchen and living area. Furniture follows the same footprint as the tour.
 objects+=box(620,597,61,183,'#ecdfca',0)+box(681,719,149,61,'#ecdfca',0)+closet(620,536,61,61,1)+box(625,640,51,52,ink)
 for(const x of [638,663])for(const y of [653,679])objects+=circle(x,y,9,'none',cream,1.3)
 objects+=box(724,732,54,39,blue,5)+path('M751 777v-19',ink,3)+plant(653,748,16)
 if(full)objects+=closet(...diningCabinet,5)
 objects+=box(650,34,201,small?187:211,'#e1e6db',8)+piece('sofa',sofa(620,small?36:39,small?191:218))+box(862,60,28,148)+box(878,71,7,126,ink)
 objects+=box(841,268,49,54,ink,9)+circle(870,295,10,'#182321',stroke)+path('M850 274Q837 295 850 316','#ff9449',4)
 const {x:tx,z:tz,length:tw,width:td,offset:dist,turn,seats}=dining((i+1)*48)
 let place=''
 for(const x of seats)place+=seat(x,-dist,0)+seat(x,td+dist,180)
 place+=box(0,0,tw,td,tan,6)
 for(const x of seats)for(const y of [20,td-20])place+=circle(x,y,13,cream,'#b38865')+circle(x,y,9,'none',tan)
 objects+=piece('table',group(place+plant(tw/2,td/2,11),tx,tz,turn*90))
 const segs=[...(i?[[0,600,'6 м','#ab6f3a']]:[]),[600,600,'6 м','#227668'],...full?[[1200,600,'6 м','#ab6f3a']]:[]]
 dims+=dim(L,1184,W,W*10)+dim(R+37,0,800,'8000',90);
 for(let [x,d,n,c] of segs){dims+=dim(x,-232,d,d*10,0,c)}
 const edge=1160,start=deckStart(small?48:96);
 ext+=paint(start,-300,edge-start,300,'deck')+paint(845,800,208,156,'deck')+paint(889,956,120,33,'deck')+paint(894,-334,170,34,'deck')
 if(options.names!==false)labels+=txt(small?853:600,970,'Терраса',25,ink)+txt(949,-134,'↓ Вход',22,ink)+(i?txt(129,926,'САД  /  ЗАПАД',23,'#657970'):'')
 objects+=small?plant(1124,-248,23):plant(298,-248,23)+plant(682,-248,27)+plant(1118,-248,23)
 let defs='<defs>';
 for(let [name,a,b,c,d,wood] of [['wood',166,18,'#f7f1e4','#ede6d7',1],['tile',40,40,'#e4e9e2','#d3ded5'],['wet',36,36,'#deebea','#cbdedb'],['deck',14,118,'#e9d8bd','#d3bd9e']]){
 defs+='<pattern id="'+p+name+'" width="'+a+'" height="'+b+'" patternUnits="userSpaceOnUse">'+rect(0,0,a,b,c)+(wood?path('M0 0H166M0 9H166M44 0V9M128 9V18',d,.75):path('M0 0H'+a+'V'+b+'H0Z',d,1))+'</pattern>'}
 defs+='</defs>';
 if(!level.divided){rooms=[];floor=hits=labels='';room(0,'Свободная планировка',[[L+20,20,W-40,760]],[(L+R)/2,400])}
 const seatX=small?648:1038
 objects+=piece('patio960',box(seatX,-240,70,70,mint)+box(seatX,-105,70,70,mint))+(small?circle(699,-137,27,tan):circle(1005,-141,35,tan))
 if(options.editor)hits=''
 if(!level.furnished||options.furn===false)objects=''
 if(options.dims===false)dims=''
 const svg='<svg xmlns="http://www.w3.org/2000/svg" role="img" aria-label="План дома '+W/100+' на 8 м" viewBox="'+(L-24)+' -283 '+(W+100)+' 1510" font-family="Helvetica Neue,Arial,sans-serif">'+defs+'<g transform="translate(0 800) scale(1 -1)"><g class="art">'+ext+floor+'<g class="furn">'+objects+'</g>'+walls+'</g>'+hits+'</g>'+dims+'<g class="tag">'+labels+'</g></svg>';
 return {rooms,svg,content:svg.slice(svg.indexOf('>')+1,-6)};
}
