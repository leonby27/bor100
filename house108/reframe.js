import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js'

// Preserve the original light sample index on every untouched vertex. On a
// rebuilt wall, sample the nearest patch of the original material with a
// compatible normal. Window width can change the number of frames and boards.
export function reframe(original,additional,changed){
 const kept=original.filter(g=>!changed.has(g.userData.facade))
 if(kept.length===original.length&&!additional.length)return mergeGeometries(original)
 if(!kept.length&&!additional.length)return null
 const merged=mergeGeometries([...kept,...additional])
 const source=new Uint32Array(merged.attributes.position.count)
 const samples=new Map()
 let i=0,n=0
 function key(g,j){
  const {position:p,normal:a}=g.attributes
  const side=Math.abs(a.getY(j))>.6?(a.getY(j)>0?1:2):Math.abs(a.getX(j))>.6?(a.getX(j)>0?3:4):(a.getZ(j)>0?5:6)
  return [side+g.userData.facade*10,Math.round((g.userData.facade>=2?p.getZ(j):p.getX(j))/24),Math.round(p.getY(j)/24)]
 }
 for(const g of original){
  const count=g.attributes.position.count
  if(changed.has(g.userData.facade)){
   for(let j=0;j<count;j++){
    const [a,b,c]=key(g,j)
    samples.set(a*100000+b*100+c,i+j)
    if(!samples.has(a))samples.set(a,i+j)
   }
  }else for(let j=0;j<count;j++)source[n++]=i+j
  i+=count
 }
 merged.userData.newStart=n
 for(const g of additional)for(let j=0;j<g.attributes.position.count;j++){
   const [a,b,c]=key(g,j),k=a*100000+b*100+c
   let v=samples.get(k)
   for(let d=1;d<=8&&v===undefined;d++)v=samples.get(k-100*d)??samples.get(k+100*d)??samples.get(k-d)??samples.get(k+d)
   source[n++]=v??samples.get(a)??0
 }
 merged.userData.lightMapIndex=source
 merged.userData.originalCount=i
 return merged
}

// Interpolate light over each new plaster patch, never across a reveal.
export function smoothWall(g,values){
 const start=g.userData.newStart,links=g.index.array
 const acc=new Float32Array(values.length),count=new Uint16Array(values.length/3)
 for(let pass=0;pass<5;pass++){
  acc.fill(0);count.fill(0)
  for(let i=0;i<links.length;i+=3){
   if(links[i]<start)continue
   for(let c=0;c<3;c++){
    const a=links[i+c],b=links[i+(c+1)%3]
    count[a]++;count[b]++
    for(let j=0;j<3;j++){
     acc[3*a+j]+=values[3*b+j];acc[3*b+j]+=values[3*a+j]
    }
   }
  }
  for(let i=start;i<count.length;i++)if(count[i]){
   for(let j=i*3;j<i*3+3;j++)values[j]=Math.round(.32*values[j]+.68*acc[j]/count[i])
  }
 }
}
