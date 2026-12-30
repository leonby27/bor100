// The same timeline on browsers without WebGL. Web builds request only the
// selected view and nearby frames. The offline file stores them in inert JSON.
export const lastFrame=[36,68,52,40]
export function sequence(view){
 const data=document.getElementById('motion-data')
 const embedded=data?JSON.parse(data.textContent):null
 const still=view.querySelector('.still')
 let prev=''
 const cache=new Map()
 function load(i,j){
  const key=i+'-'+j+'.webp'
  if(cache.has(key))return cache.get(key)
  const image=new Image()
  image.src=embedded?.[key]||'assets/motion/'+key
  cache.set(key,image)
  if(cache.size>15)cache.delete(cache.keys().next().value)
  return image
 }
 return {reset(){},scale(){},draw(i,t){
  const last=lastFrame[i],j=Math.round(t*last)
  const key=i+'-'+j
  if(prev===key)return false
  prev=key
  const image=load(i,j)
  const use=()=>{if(prev===key&&image.naturalWidth)still.src=image.src}
  if(image.complete)use()
  else image.onload=use
  if(j<last)load(i,j+1)
  if(j>0)load(i,j-1)
  return false
 }}
}
