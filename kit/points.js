import {screws,floors,panels,joints} from './layout.js'
// Each head in X (south), Y (west), H (up). dir is the outward normal.
export function points(){
 const result=[]
 for(const s of screws)for(const l of s.schedule){
  function put(x,y,h,dir){result.push({code:s.code,id:l.id,x,y,h,dir})}
  if(s.code==='КР1'){
   const p=floors.find(p=>l.id.startsWith(p.id)),side=l.id.endsWith('бок')
   for(const a of l.positions)for(const d of [1,-1]){
    const x=side?p.x+(p.i===0?27.5:p.w-27.5):p.x+a
    const y=side?p.y+55+a:p.y+(p.j===0?27.5:p.h-27.5)
    put(x,y,d===1?0:-224,[0,0,d])
   }
  }else if(s.code==='КР3'){
   const west=l.id.endsWith('З')
   for(const h of l.positions)put(l.id.startsWith('С')?150:12350,west?7937:63,h,[0,west?1:-1,0])
  }else{
   const joint=s.code==='КР4'
   const p=joint?joints.find(j=>j.first+' / '+j.last===l.id):panels.find(p=>p.id===l.id)
   const z=[150,7850,150,12350][p.side]
   for(const a of l.positions)for(const d of [-1,1])for(const offset of joint?[-24,24]:[a]){
    const h=joint?70+a:s.code==='КР2'?35:2760
    if(p.side<2)put(p.x+offset,z+d*87,h,[0,d,0])
    else put(z+d*87,p.x+offset,h,[d,0,0])
   }
  }
 }
 return result
}
