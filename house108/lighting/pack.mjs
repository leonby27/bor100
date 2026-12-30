import {deflateRawSync} from 'node:zlib'
import {pathToFileURL} from 'node:url'

// Consecutive vertices have similar bounce colours. Delta-code each RGB
// channel independently. The source bakes and editing indices stay intact.
export function pack(data){
 const bytes=Buffer.from(data,'base64')
 for(let i=bytes.length-1;i>=3;i--)bytes[i]-=bytes[i-3]
 return '!'+deflateRawSync(bytes,{level:7}).toString('base64')
}
export const lightPack={
 name:'pack-bounce',
 setup(build){
  build.onLoad({filter:/house108\/lighting\/([a-z]+-)?(shell|indirect)\.js$/},async({path})=>{
   const {default:bake}=await import(pathToFileURL(path))
   const packed=typeof bake==='string'?pack(bake):
    Object.fromEntries(Object.entries(bake).map(([k,v])=>[k,pack(v)]))
   return {contents:'export default '+JSON.stringify(packed),loader:'js'}
  })
 }
}
