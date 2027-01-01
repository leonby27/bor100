import {Vector3} from 'three'

// Tree centres use site metres. Keep the nearest trunks outside the north fence.
export function forestEdge({add,rod,trunk,clusters,rand,rock,edge,compact=false}){
 const {sin,cos,PI}=Math
 const between=(a,b)=>a+(b-a)*rand()
 function stand(x,z,h,birch,close){
  const r=h*(birch?.0105:.014),lean=between(-.06,.06)*h,bend=between(-.035,.035)*h
  const at=t=>new Vector3(x+lean*t*t,t*h,z+bend*t)
  const bark=birch?0xe5e1cd:0x99512e
  // Connect tapered sections so the pale bark follows a slight lean.
  const sections=close?6:3
  for(let i=0;i<sections;i++){
   const t=i/sections
   const c=birch?(i===0?0xb7b4a1:bark):(t<.3?0x603e2b:bark)
   rod(c,at(t-.005),at((i+1)/sections+.005),r*(1-.83*t),trunk)
  }
  if(birch&&close&&!compact){
   // Short, broken horizontal lenticels wrap around the silver trunk.
   for(let j=0;j<68;j++){
    const t=between(.01,.71),a=j*2.4,p=at(t)
    const radius=r*(1-.83*Math.floor(t*sections)/sections)*(1-.38*(t*sections%1))
    add(rock,0x353330,p.x+cos(a)*radius*.89,p.y,p.z+sin(a)*radius*.89,
        r*.22,between(.009,.034),r*between(.24,.76),between(-.28,.28),-a,0,'matte')
   }
  }
  const count=close?15:9
  const tone=birch?(rand()<.5?0x80a344:0x96af4f):(rand()<.5?0x30543b:0x425d36)
  for(let j=0;j<count;j++){
   const f=j/count,a=j*2.4+between(-.3,.3),t=(birch?.26:.48)+f*(birch?.65:.44)
   const start=at(t),reach=h*(birch?.186:.148)*(1-.77*f)*between(.68,1.14)
   const tip=at(t+.075).add(new Vector3(cos(a)*reach,0,sin(a)*reach))
   const fork=start.clone().lerp(tip,.57)
   fork.y+=h*(birch?.039:-.015)
   if(close&&!compact){
    rod(birch?0xb7ae97:0x76402b,start,fork,r*.31,trunk)
    rod(birch?0x584937:0x613a24,fork,tip,r*.16,trunk)
   }
   const size=h*(birch?.086:.089)*(1-.56*f)
   const tuft=(p,s,drop)=>clusters.push({X:p.x,y:p.y,Z:p.z,s,k:1,c:tone,a,pine:!birch,birch,drop})
   tuft(tip,size,false)
   if(close&&birch){
    for(const side of [-1,1]){
     const end=tip.clone().add(new Vector3(-sin(a)*side*size*.48,-size*between(.7,1.35),cos(a)*side*size*.48))
     if(!compact)rod(0x514735,tip,end,.012,trunk)
     tuft(end,size*.44,true)
    }
   }else if(close)tuft(fork,size*.83,false)
  }
 }
 for(let row=0;row<3;row++)for(let i=0;i<21;i++){
  const z=26-i*4.05+between(-1.3,1.3),birch=rand()<(row===0?.45:.25)
  stand(edge+3.8+row*4.65+between(-1,1),z,birch?between(9,14):between(14,21),birch,row===0)
 }
 for(let i=0;i<15;i++){
  const z=24-i*3.65+between(-.75,.75)
  stand(edge+between(.95,1.95),z,between(6.6,11.4),true,true)
 }
}
