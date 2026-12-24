import {walls,items} from './geometry.js'
export function cad(){
 let out='0\nSECTION\n2\nHEADER\n9\n$ACADVER\n1\nAC1015\n9\n$INSUNITS\n70\n4\n0\nENDSEC\n0\nSECTION\n2\nTABLES\n0\nTABLE\n2\nLAYER\n70\n5\n'
 for(let [i,name] of ['WALL','PARTITION','WINDOW','DOOR','FURNITURE'].entries())out+='0\nLAYER\n2\n'+name+'\n70\n0\n62\n'+[7,8,4,30,9][i]+'\n6\nCONTINUOUS\n'
 out+='0\nENDTAB\n0\nENDSEC\n0\nSECTION\n2\nENTITIES\n'
 function line(layer,x,y,a,b){out+=['0','LINE',8,layer,10,x*10,20,8000-y*10,30,0,11,a*10,21,8000-b*10,31,0,''].join('\n')}
 function rect(layer,x,y,w,h){line(layer,x,y,x+w,y);line(layer,x+w,y,x+w,y+h);line(layer,x+w,y+h,x,y+h);line(layer,x,y+h,x,y)}
 for(let [axis,start,at,end,t,holes] of walls){
 let a=start
 for(let [x,w,s,h,type] of [...holes,[end,0]]){
 if(x>a)rect(t==30?'WALL':'PARTITION',...(axis=='x'?[a,at,x-a,t]:[at,a,t,x-a]))
 if(w){
 if(type&&type!='patio'){
 let b=type[0]=='l'?x:x+w,j=at+(type[1]=='d'?t:0),k=type[1]=='d'?1:-1
 line('DOOR',b,j,b,j+k*w)
 let l=type[0]=='l'?1:-1
 for(let i=0;i<24;i++){
 let p=i*Math.PI/48,q=(i+1)*Math.PI/48
 line('DOOR',b+l*w*Math.cos(p),j+k*w*Math.sin(p),b+l*w*Math.cos(q),j+k*w*Math.sin(q))}
 }else {
 rect(type=='patio'?'DOOR':'WINDOW',...(axis=='x'?[x,at+10,w,10]:[at+10,x,10,w]))
 if(type=='patio'){
 let b=x+w/3,r=w/3;line('DOOR',b,at,b,at-r)
 for(let i=0;i<24;i++){let p=i*Math.PI/48,q=(i+1)*Math.PI/48;line('DOOR',b+r*Math.cos(p),at-r*Math.sin(p),b+r*Math.cos(q),at-r*Math.sin(q))}
 }
 }
 }a=x+w}}
 for(let [name,x,y,w,h] of items)if(!['plant','rug'].includes(name))rect('FURNITURE',x,y,w,h)
 return out+'0\nENDSEC\n0\nEOF\n'}

