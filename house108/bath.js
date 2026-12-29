import * as T from 'three'

// Rim, sloped back and inner bowl are one continuous ceramic surface.
// The origin is at the centre of the 70 × 170 cm niche.
export function bathtub({add,box,rod,tube,cyl,block}){
 const x=1465,z=495
 block(1430,410,70,170)
 box(1431,411,.4,68,168,5,'shade',1)
 box(1430.7,410.5,5,3.2,169,48.5,'ivory',.65)
 box(1496.1,410.5,5,3.2,169,48.5,'ivory',.65)
 for(const edge of [410.5,576.3])box(1433.9,edge,5,62.2,3.2,48.5,'ivory',.6)
 box(1443,410,97,46,12,2.4,'stone',.7)
 for(let i=0;i<3;i++){
  const u=1450+11*i,h=[14,18,11][i]
  cyl(u,416,99.4,3.5,h,['amber','sageGlaze','ivory'][i])
  cyl(u,416,99.4+h,1.8,2.7,'metal')
  cyl(u,416,103,3.55,5,'cream')
 }
 const profiles=[
  [34,74,2,52,0],[34.9,74.9,2,53,0],[34.9,74.9,2,55,0],[34.6,74.6,2,55.7,0],
  [34,74,2,56,0],[28,65,13,56,0],[27,64,13,55.6,0],[26,63,13,54.2,0],
  [25.6,61,13,50,1],[25,57,14,39,4],[24,52,15,24,7],[23,50,15,19,8],
  [21,48,14,15,8],[18,45,13,13,8],[15,42,12,12,8],[10,31,9,11.8,9],[3,12,2,11.7,10]
 ]
 const verts=[],indices=[],uv=[],N=48
 for(const [row,[w,depth,r,y,offset]] of profiles.entries()){
  const d=depth+10
  for(let i=0;i<N;i++){
   const k=Math.floor(i/12),a=(k+(i%12)/11)*Math.PI/2
   const u=(k===0||k===3?1:-1)*(w-r)+r*Math.cos(a)
   const v=(k<2?1:-1)*(d-r)+r*Math.sin(a)+offset
   verts.push(u,y,v);uv.push(u/70+.5,v/170+.5)
   const j=row*N+i,l=row*N+(i+1)%N
   if(row)indices.push(j-N,j,l,l,l-N,j-N)
  }
 }
 const end=verts.length/3
 verts.push(0,11.7,10);uv.push(.5,.5)
 for(let i=0;i<N;i++)indices.push(end,end-N+(i+1)%N,end-N+i)
 const g=new T.BufferGeometry()
 g.setAttribute('position',new T.Float32BufferAttribute(verts,3))
 g.setAttribute('uv',new T.Float32BufferAttribute(uv,2))
 g.setIndex(indices);g.computeVertexNormals();add(g,'ceramic',x,z,0)
 cyl(x,548,11.95,3.8,.7,'steel')
 rod([x,562,44],[x,566,44],2.7,'steel')
 for(const u of [-8,8])rod([x+u,579,72],[x+u,573,72],3.2,'steel')
 rod([x-13,573,72],[x+13,573,72],2.6,'steel')
 tube([[x,573,72],[x,565,72],[x,557,72],[x,556,69]],1.65,'steel')
 box(x+5,565,74,2,9,1.3,'steel',.4)
}
