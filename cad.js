import {applied,obstacles} from './house108/placement.js'
import {level,visibleWalls,walkBounds} from './house108/readiness.js'
import {openLeaves} from './house108/layout.js'
import {ensureCatalogue} from './house108/interior.js'
export function cad(wide){
 let out='0\nSECTION\n2\nHEADER\n9\n$ACADVER\n1\nAC1015\n9\n$INSUNITS\n70\n4\n0\nENDSEC\n0\nSECTION\n2\nTABLES\n0\nTABLE\n2\nLAYER\n70\n5\n'
 for(let [i,name] of ['WALL','PARTITION','WINDOW','DOOR','FURNITURE'].entries())out+='0\nLAYER\n2\n'+name+'\n70\n0\n62\n'+[7,8,4,30,9][i]+'\n6\nCONTINUOUS\n'
 out+='0\nENDTAB\n0\nENDSEC\n0\nSECTION\n2\nENTITIES\n'
 function line(layer,x,y,a,b){out+=['0','LINE',8,layer,10,x*10,20,wide?y*10:6000-y*10,30,0,11,a*10,21,wide?b*10:6000-b*10,31,0,''].join('\n')}
 function rect(layer,x,y,w,h){line(layer,x,y,x+w,y);line(layer,x+w,y,x+w,y+h);line(layer,x+w,y+h,x,y+h);line(layer,x,y+h,x,y)}
 if(wide){
  for(const {x,z,l,t,v,exterior,holes} of wide.walls()){
   const span=(layer,a,w)=>v?rect(layer,x,z+a,t,w):rect(layer,x+a,z,w,t)
   let a=0
   for(const [u,w,,,kind,side,rev,,spec] of [...holes,[l,0]]){
    if(u>a)span(exterior?'WALL':'PARTITION',a,u-a)
    if(w&&kind!=='gap'&&(exterior?level.glazed:level.finished)){
     if(spec){
      const offset=(w-spec.leaf)/2,trim=(spec.trim-spec.leaf)/2,hinge=u+offset+(rev?spec.leaf:0)
      for(const edge of [u+offset-trim,u+offset+spec.leaf])span('DOOR',edge,trim)
      const face=side===1?t+(exterior?5.5:1):-1,base=face+Math.min(0,side*spec.leaf)
      if(v)rect('DOOR',x+base,z+hinge-2,spec.leaf,4)
      else rect('DOOR',x+hinge-2,z+base,4,spec.leaf)
     }else if(kind==='patio'){
      span('DOOR',u,5);span('DOOR',u+w-5,5)
      rect('DOOR',x+u+5,z-(w-10),5,w-10)
     }else span('WINDOW',u,w)
    }
    a=u+w
   }
  }
  return out+'0\nENDSEC\n0\nEOF\n'
 }
 ensureCatalogue()
 for(const [i,[axis,x,z,len,t,holes]] of visibleWalls().entries()){
  const vertical=axis==='z',start=vertical?z:x
  const span=(layer,p,w)=>vertical?rect(layer,x,p,t,w):rect(layer,p,z,w,t)
  let a=start
  for(const [p,w,,,kind] of [...holes,[start+len,0]]){
   if(p>a)span(i<4?'WALL':'PARTITION',a,p-a)
   if(level.glazed&&w&&kind!=='pass')span(kind?'DOOR':'WINDOW',p,w)
   a=p+w
  }
 }
 for(const box of level.furnished?obstacles(applied):walkBounds()[1]){
  if(openLeaves.includes(box))rect('DOOR',...box)
  else if(level.furnished)rect('FURNITURE',...box)
 }
 return out+'0\nENDSEC\n0\nEOF\n'}

