// The lighting bake and window editor address vertices by their original
// offsets. Only resample the triangle index, after UVs and before merging.
export function compactGrid(g){
  const box=g.type==='BoxGeometry'
  if(!box&&g.type!=='PlaneGeometry')return
  const {widthSegments:w,heightSegments:h,depthSegments:d}=g.parameters
  const rounded=g.userData.rounded
  const indices=[]
  let start=0
  function samples(n,stride){
    const edge=rounded?2:0
    const values=rounded?[0,2]:[0]
    for(let i=edge+stride;i<n-edge;i+=stride)values.push(i)
    if(rounded)values.push(n-2)
    values.push(n)
    return values
  }
  function face(width,height,sx,sy){
    const x=samples(width,sx),y=samples(height,sy),row=width+1
    for(let j=1;j<y.length;j++)for(let i=1;i<x.length;i++){
      const a=start+y[j-1]*row+x[i-1],b=start+y[j]*row+x[i-1],span=x[i]-x[i-1]
      indices.push(a,b,a+span,b,b+span,a+span)
    }
    start+=row*(height+1)
  }
  if(box){
    for(const [u,v] of [[d,h],[w,d],[w,h]])for(let i=0;i<2;i++)face(u,v,4,4)
  }else face(w,h,2,w>60?5:2)
  if(start===g.attributes.position.count&&indices.length<g.index.count)g.setIndex(indices)
}
