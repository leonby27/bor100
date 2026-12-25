// Self-contained so the exact same functions can run in a Blob worker offline.
export function calculations(){
 let module
 function sun({walls,wasm,day,azimuth,aperture}){
  const boxes=[]
  for(const [axis,start,at,end,t,holes] of walls){
   const add=(a,b,y,h)=>{
    if(a>=b||y>=h)return
    if(axis==='x')boxes.push(a,b,at,at+t,y,h)
    else boxes.push(at,at+t,a,b,y,h)
   }
   let p=start
   for(let [x,w,s,h,type] of holes){
    if(type==='patio'){x+=(w-aperture)/2;w=aperture}
    add(p,x,0,280)
    add(x,x+w,0,type==='ld'&&at===0?280:s)
    add(x,x+w,s+h,280)
    p=x+w
   }
   add(p,end,0,280)
  }
  if(!module&&wasm){
   try{module=new WebAssembly.Instance(new WebAssembly.Module(wasm)).exports}catch{}
  }
  if(module)new Float64Array(module.memory.buffer).set(boxes)
  function js(x,z,ix,iz){
    for(let i=0;i<boxes.length;i+=6){
     const a=(boxes[i]-x)*ix,b=(boxes[i+1]-x)*ix,c=(boxes[i+2]-z)*iz,d=(boxes[i+3]-z)*iz
     if(Math.max(boxes[i+4],Math.min(a,b),Math.min(c,d))<=Math.min(boxes[i+5],Math.max(a,b),Math.max(c,d)))return 0
    }
    return 1
  }
  const lit=module?.lit||js
  const rad=Math.PI/180,lat=54*rad,dec=23.44*rad*Math.sin(2*Math.PI*(day-81)/365)
  const cos=Math.cos,sin=Math.sin
  const grid=new Uint8Array(125*80)
  for(let m=7.5;m<1440;m+=15){
    const ha=(m/4-180)*rad
    const up=sin(lat)*sin(dec)+cos(lat)*cos(dec)*cos(ha)
    if(up<.001)continue
    const south=sin(lat)*cos(dec)*cos(ha)-cos(lat)*sin(dec)
    const west=cos(dec)*sin(ha)
    const dx=(south*cos(azimuth*rad)+west*sin(azimuth*rad))/up
    const dz=(west*cos(azimuth*rad)-south*sin(azimuth*rad))/up
    const ix=1/(dx||1e-10),iz=1/(dz||1e-10)
    for(let i=0;i<grid.length;i++){
     const x=i%125*10+5,z=Math.floor(i/125)*10+5
     if(x+dx*280>0&&x+dx*280<1250&&z+dz*280>0&&z+dz*280<800)continue
     grid[i]+=lit(x,z,ix,iz,boxes.length*Float64Array.BYTES_PER_ELEMENT)
    }
  }
  return {grid,accelerated:!!module}
 }
 function pack({panels,length,kerf}){
  // Every part is wider than half a sheet. Without rotation the problem
  // reduces to finding the fewest stacks along the length of the sheet.
  const tall=panels.filter(p=>p.h===2800)
  const rest=panels.filter(p=>p.h!==2800).sort((a,b)=>b.h-a.h)
  const stacks=[]
  let best=rest.map(p=>[p])
  function solve(i){
    if(stacks.length>=best.length)return
    if(i===rest.length){best=stacks.map(s=>s.slice());return}
    const seen=new Set(),p=rest[i]
    for(const stack of stacks){
      const size=stack.reduce((sum,o)=>sum+o.h+kerf,0)
      if(size+p.h>length||seen.has(size))continue
      seen.add(size)
      stack.push(p);solve(i+1);stack.pop()
    }
    stacks.push([p]);solve(i+1);stacks.pop()
  }
  solve(0)
  return [...tall.map(p=>[p]),...best]
 }
 return ({task,...arg})=>task==='sun'?sun(arg):pack(arg)
}
