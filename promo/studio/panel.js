import * as T from 'three'
import {box,group,deg,shadow,floor,ease,UV} from './parts.js'
export function panel(parent,m){
 const root=group(parent),parts=[]
 const dims=[.012,.15,.012]
 for(let i=0;i<3;i++){
  const core=i===1
  const slab=box(root,core?m.foam:m.osb,0,0,0,1.25,1.68,dims[i],core?.003:.0015)
  UV(slab.geometry,core?.24:1.23,.33*i)
  const contact=shadow(root,0,-.839,0,2.16,core?.62:.35,.25)
  parts.push({slab,contact})
 }
 floor(root,-.842,.06)
 const strips=new T.BufferGeometry().setFromPoints([new T.Vector3(-.57,.79,-1),new T.Vector3(-.57,.79,1),new T.Vector3(.57,-.79,-1),new T.Vector3(.57,-.79,1)])
 const line=new T.LineSegments(strips,new T.LineDashedMaterial({color:0x654422,transparent:true,opacity:.52,gapSize:.017,dashSize:.015}))
 line.computeLineDistances();root.add(line)
 return {root,frame(t){
  const spread=ease(t,.01,.38)-ease(t,.58,.94)
  const gap=.081+spread*.71
  line.scale.z=gap;line.visible=spread>.45
  parts.forEach(({slab,contact},i)=>{
   contact.position.z=slab.position.z=(i-1)*gap
   contact.material.opacity=.13+.12*spread
  })
  const pin=t<.21?null:t<.48?['Пенополистирол · 150 мм',.41,.63,.075]:t<.68?['ОСП · 12 мм',.27,.39,gap+.006]:['Панель · 174 мм',.625,.5,0]
  return {yaw:(-42-10*ease(t,0,.53)-19*ease(t,.65,.95))*deg,pitch:(16+7*Math.sin(t*Math.PI))*deg,
    height:2.48+.38*spread-.45*ease(t,.7,.98),width:2.56+.42*spread-.64*ease(t,.7,.98),target:[0,.015,0],pin}
 }}
}
