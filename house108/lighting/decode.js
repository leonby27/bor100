import {inflateSync} from 'three/addons/libs/fflate.module.js'

export function decode(data){
 const packed=data[0]==='!'
 const src=packed?data.slice(1):data
 let bytes
 if(Uint8Array.fromBase64)bytes=Uint8Array.fromBase64(src)
 else{
  const s=atob(src)
  bytes=new Uint8Array(s.length)
  for(let i=0;i<s.length;i++)bytes[i]=s.charCodeAt(i)
 }
 if(!packed)return bytes
 const raw=inflateSync(bytes)
 for(let i=3;i<raw.length;i++)raw[i]+=raw[i-3]
 return raw
}
