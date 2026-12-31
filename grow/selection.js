export const settings={partitions:['yes','no'],crew:['all','some','none'],reserve:['10','0','5','15']}
export function readSettings(params){
 return Object.fromEntries(Object.entries(settings).map(([key,allowed])=>{
  const value=params.get(key)
  return [key,allowed.includes(value)?value:allowed[0]]
 }))
}
export function quoteURL(href,stage,values){
 const url=new URL(href)
 url.search=''
 url.searchParams.set('stage',stage)
 for(const key in settings)url.searchParams.set(key,values[key])
 url.hash='price'
 return url.href
}
