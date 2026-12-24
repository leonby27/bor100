import {fmt,rooms,items,walls,openings} from './geometry.js'
export const R=(x,y,w,h,c='#fff',r=0,s='none',sw=1.5)=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+r+'" fill="'+c+'" stroke="'+s+'" stroke-width="'+sw+'"/>'
export const P=(d,s='#565952',w=1.5,c='none',attr='')=>'<path d="'+d+'" stroke="'+s+'" stroke-width="'+w+'" fill="'+c+'" '+attr+'/>'
export const C=(x,y,r,c='white',s='none',sw=1.5)=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+c+'" stroke="'+s+'" stroke-width="'+sw+'"/>'
export const T=(x,y,t,sz=20,c='#383c3b',weight=500,a='middle',attrs='')=>'<text x="'+x+'" y="'+y+'" font-size="'+sz+'" fill="'+c+'" font-weight="'+weight+'" text-anchor="'+a+'" '+attrs+'>'+t+'</text>'
export const group=(str,transform='',attrs='')=>'<g transform="'+transform+'" '+attrs+'>'+str+'</g>'
const repeat=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('')
const wood='#d2af87',edge='#8f8273',ink='#292e30',light='#fbf9f4',cloth='#c4cbb9',soft='#ebe6dd'
function furniture([k,x,y,w,h,a=0]){
let s='',u=w/2,v=h/2
const b=(x,y,w,h,c=light,r=3,t=edge)=>R(x,y,w,h,c,r,t)
const base=(c,r=3)=>b(0,0,w,h,c,r)
const f=(x,y,r,c='white')=>C(x,y,r,c,edge)
const leaf=()=>repeat(11,i=>'<ellipse transform="rotate('+i*137+')" cx="0" cy="-10" rx="'+(4+i%4)+'" ry="'+(11+i%6)+'" fill="'+['#71835c','#435f3f','#839768','#596e46'][i%4]+'" stroke="#526747" stroke-width=".8"/>')
if(k=='plant')s=f(u,v,u*.65,'#d7c1ad')+group(leaf(),'translate('+u+' '+v+') scale('+w/52+')')
if(k=='rug')s=R(0,0,w,h,'url(#rug)',6,'#bdb4a6')+R(6,6,w-12,h-12,'none',3,'#f9f2e7',2)
if(k=='cab')s=base('#e2d4c0',1)+repeat(Math.round(h/60),i=>{let l=h/Math.round(h/60);return R(1,i*l,w-2,l,'none',0,edge,1)+P('M1 '+i*l+'l'+(w-2)+' '+l+'m0 -'+l+'l-'+(w-2)+' '+l,'#ae9c87',1)})
if(k=='bed')s=base(soft,6)+b(0,0,9,h,wood)+[9,85].map(j=>b(16,j,42,66,'#fff',8)).join('')+b(58,1,w-59,h-2,'#faf9f5',5)+b(101,1,w-102,h-2,'#a6b29d',4,'#85937f')+b(90,1,24,h-2,'#d0d5c6',4)+P('M182 3v154m5 0V3','#7c8e78')
if(k=='child')s=base(soft,5)+b(0,0,w,8,wood)+b(12,13,w-24,38,'#fff',6)+b(1,54,w-2,h-55,'#c7a386',5)+b(1,55,w-2,24,'#f6ebe1',4)+P('M5 177h80m0 7H5','#ab8869')
if(k=='night')s=base(wood)+f(u,v,13)+f(u,v,4,'#e1c789')
if(k=='sofa'){
s=base('#d4c9b9',9)+repeat(3,i=>b(3,14+i*(h-28)/3,w-6,(h-28)/3,'#efeae2',8))
s+=b(a==90?2:w-22,5,20,h-10,'#ded9cd',5)+b(1,2,w-2,15,soft,5)+b(1,h-17,w-2,15,soft,5)
s+=group(b(-17,-17,34,34,cloth,6),'translate('+u+' 41) rotate(23)')+group(b(-16,-16,32,32,'#d2ad8c',5),'translate('+u+' '+(h-39)+') rotate(-24)')}
if(k=='desk'||k=='bench')s=base('#dcbf99')+(k=='desk'?b(u-31,9,62,7,ink)+b(u-23,27,46,16,'#f9f7f0')+b(u+31,28,8,13)+b(12,18,24,31,'#ebe2d4'):'')
if(k=='chair')s=group(b(-u,-v,w,h,'#e3cfb6',13)+b(-u,v-9,w,10,'#b39472',5),'translate('+u+' '+v+') rotate('+a+')')
if(k=='table')s=f(u,v,u,'#dcc09a')+f(u,v,u-5,'#e2c6a0')+group(leaf(),'translate('+u+' '+v+') scale(.64)')
if(k=='coffee')s=base('#cea982',44)+group(b(-17,-12,34,24,'#f8f6ee',1),'translate(45 74) rotate(12)')+f(44,34,13,cloth)
if(k=='tv')s=base(wood)+b(8,19,7,h-38,ink,1)
if(k=='tank')s=f(u,v,u)+f(u,v,u*.78,soft)
if(k=='washer')s=base()+f(u,v,u*.68,'#c9d2d2')+f(u,v,u*.5,'#e0e9e9')+R(6,4,16,5,edge)
if(k=='shower')s=base('#ecf2f1')+P('M0 0L100 100M100 0L0 100','#bccbc9',1)+f(u,v,6)+P('M1 99h98V1','#83a8af',4)
if(k=='sink')s=base()+b(5,11,w-16,h-22,'#eef2ee',13)+f(u,v,3)+b(w-21,v-3,19,6,edge)
if(k=='toilet')s=base(light,18)+b(w-16,0,16,h,light)+b(7,6,w-30,h-12,'#f5f7f7',14)
if(k=='kitchen')s=base()+b(16,6,74,47,'#d6ddd9',5)+b(20,10,46,39,'#edf0ef',4)+f(42,28,4)+P('M103 1V59M166 1V59',edge,1)
if(k=='counter')s=base()+b(6,36,47,63,'#494c49')+repeat(4,i=>C(18+i%2*22,52+Math.floor(i/2)*29,9,'none','#ddd',1.5))+P('M1 123h57',edge,1)
if(k=='fridge')s=base('#dbdfdc')+P('M2 57h59',edge)
return group(s,'translate('+x+' '+y+')',k=='rug'?'':'filter="url(#shadow)"')}
export const defs='<defs><pattern id="oak" width="216" height="66" patternUnits="userSpaceOnUse">'+R(0,0,216,66,'#f1e4d1')+R(0,0,216,22,'#ebdcc6')+R(0,22,216,22,'#efe0cc')+P('M0 0h216M0 22h216M0 44h216M30 0v22M98 22v22M170 44v22','#d9c6ac',.85)+'</pattern><pattern id="tiles" width="42" height="42" patternUnits="userSpaceOnUse">'+R(0,0,42,42,'#e2e4df',0,'#c7ccc7',1.4)+'</pattern><pattern id="rug" width="7" height="7" patternUnits="userSpaceOnUse">'+R(0,0,7,7,'#e0d9ca')+P('M0 0h7M0 0v7','#cfc5b2',1.5)+'</pattern><pattern id="hatch" width="10" height="10" patternUnits="userSpaceOnUse">'+P('M0 10L10 0','#9c9b93',2)+'</pattern><filter id="shadow" x="-35%" y="-35%" width="180%" height="180%"><feDropShadow dx="2" dy="4" stdDeviation="3" flood-opacity=".16"/></filter></defs>'
export function dim(a,b,y,vert=false,txt){
let d=P('M'+(a-10)+' '+y+'H'+(b+10)+'M'+a+' '+(y-14)+'v28M'+b+' '+(y-14)+'v28','#6f7878',1.35)+[a,b].map(x=>P('M'+(x-6)+' '+(y+6)+'l12 -12','#505858',2.4)).join('')+T((a+b)/2,y-10,txt||fmt((b-a)*10,0),21,'#495051',510)
return vert?group(d,'translate(0 800) rotate(-90)'):d}
export function dimension(){
return dim(0,1250,-87)+dim(0,800,-87,true)+P('M0 -108V-4M1250 -108V-4M-108 0H-4M-108 800H-4','#818582',1)+[[30,350],[360,555],[565,785],[795,975],[985,1220]].map(([a,b])=>dim(a,b,-24)).join('')+[[30,390],[400,720],[730,1220]].map(([a,b])=>dim(a,b,852)).join('')+[[30,370],[380,495],[505,770]].map(([a,b])=>dim(a,b,-24,true)).join('')}
export function wallSvg([axis,start,at,end,t,holes]){
let s='',a=start
for(let [x,w,sill,h,type] of [...holes,[end,0]]){
s+=R(a,0,x-a,t,ink);a=x+w;if(!w)break
if(type&&type!='patio'){
let dir=type[0]=='l'?1:-1,z=dir==1?x:x+w,j=type[1]=='d'?t:0,k=j?t+w:-w
s+=P('M'+z+' '+j+'V'+k,ink,4)+P('M'+z+' '+k+'A'+w+' '+w+' 0 0 '+(dir*(j?-1:1)>0?1:0)+' '+(z+w*dir)+' '+j,'#74736b',1.6)
}else{s+=R(x,0,w,t,'#fafbfa',0,ink,2)+R(x,10,w,10,'#dbe9e9',0,'#39454a',1.7)
let n=w>220?3:w>100?2:1
s+=repeat(n-1,i=>R(x+(i+1)*w/n-2,5,5,20,ink));if(type=='patio')s+=P('M938 0v-100A100 100 0 0 1 1038 0','#797670',1.8)+P('M938 0v-100',ink,4)
}}
return group(s,axis=='x'?'translate(0 '+at+')':'matrix(0 1 1 0 '+at+' 0)')}
export function plan({furn=true,dims=true,names=true,net='',sel=-1}={}){
let s=defs+R(0,0,1250,800,'url(#oak)')+R(355,30,625,270,'url(#tiles)')+R(985,30,235,165,'url(#tiles)')
if(furn)s+=group(items.map(furniture).join(''),'','opacity="'+(net?.38:1)+'"')
s+=walls.map(wallSvg).join('')+P('M480 -17L488 -3L496 -17Z',ink,2,ink)
if(dims)s+=dimension()
if(net)return s+net
return s+rooms.map(({i,p,x,y,name,area})=>{
let tag=names?group(R(-Math.max(58,name.length*6.2+15),-34,2*Math.max(58,name.length*6.2+15),65,'#ffffffed',9)+T(0,-7,name,21,ink,630)+T(0,19,fmt(area)+' м²',19,'#555b56',500),'translate('+x+' '+y+')','class="tag"'):''
return '<g class="room '+(sel==i?'chosen':'')+'" data-room="'+i+'"><polygon points="'+p.join(' ')+'" fill="transparent"/>'+tag+'</g>'}).join('')}

