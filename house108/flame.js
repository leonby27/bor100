import * as T from 'three'
// Stationary tongues of flame, with fine coal fragments behind the stove glass.
export function flame(){
 const sheet=document.createElement('canvas'),c=sheet.getContext('2d')
 sheet.width=sheet.height=384
 let seed=68
 const rnd=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)
 c.globalCompositeOperation='lighter'
 for(let i=0;i<30;i++){
  const x=38+rnd()*304,h=38+Math.pow(rnd(),2)*(300-1.08*Math.abs(185-x)),w=12+rnd()*43,y=346-33*rnd(),k=(rnd()-.55)*80
  const g=c.createLinearGradient(0,y,0,y-h)
  g.addColorStop(0,'#ffec92c2');g.addColorStop(.24,'#ff9912a2');g.addColorStop(.66,'#ff48006b');g.addColorStop(1,'#e5550700')
  c.fillStyle=g;c.beginPath();c.moveTo(x-w,y)
  c.bezierCurveTo(x-w*.8,y-h*.39,x+k*1.6,y-h*.56,x+k*.7,y-h)
  c.bezierCurveTo(x+w*.6+k*2,y-h*.63,x,y-h*.45,x+w,y)
  c.fill()
 }
 c.globalCompositeOperation='source-over'
 for(let i=0;i<440;i++){
  c.fillStyle=['#641800','#f36207','#ffab27','#30180e'][i%4]
  c.fillRect(rnd()*382,334+rnd()*50,2+rnd()*12,2+rnd()*5)
 }
 const map=new T.CanvasTexture(sheet)
 map.colorSpace=T.SRGBColorSpace
 const f=new T.Mesh(new T.PlaneGeometry(.31,.31),new T.MeshBasicMaterial({map,transparent:true,opacity:.94,color:new T.Color(4,2.1,1.7),depthWrite:false,blending:T.AdditiveBlending}))
 f.position.set(-.76,.42,-2.249)
 return f
}
