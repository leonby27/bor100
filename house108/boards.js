import {CanvasTexture,SRGBColorSpace,RepeatWrapping} from 'three'

// A repeating 2.4 m patch. Mapping is in world units so sheets line up
// across lintels, sills, cut surfaces and adjacent lengths of wall.
export function boardMap(osb){
 const sheet=document.createElement('canvas'),n=1024
 sheet.width=sheet.height=n
 const c=sheet.getContext('2d')
 let seed=1273
 const rand=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)
 c.fillStyle=osb?'#ba9166':'#c6c5ba'
 c.fillRect(0,0,n,n)
 if(osb){
  const chips=['#ddb37e','#e7c194','#c89c68','#d8b27f','#e6bf88','#b78758','#a87845','#f2d4a3']
  for(let i=0;i<16500;i++){
   const x=rand()*n,y=rand()*n,len=7+rand()*36,h=1+rand()*7,a=rand()*Math.PI
   const color=chips[Math.floor(rand()*chips.length)]
   const xs=x<50?[x,x+n]:x>n-50?[x,x-n]:[x]
   const ys=y<50?[y,y+n]:y>n-50?[y,y-n]:[y]
   for(const u of xs)for(const v of ys){
    c.setTransform(1,0,0,1,u,v)
    c.rotate(a)
    c.beginPath()
    c.moveTo(-len*.48,-h*.5);c.lineTo(len*.35,-h*.44);c.lineTo(len*.5,h*.14)
    c.lineTo(len*.31,h*.46);c.lineTo(-len*.55,h*.29);c.closePath()
    c.fillStyle=color;c.fill()
    c.strokeStyle='#5e351b50';c.lineWidth=.85;c.stroke()
    c.fillStyle='#77462050';c.fillRect(-len*.4,0,len*.76,.7)
    c.fillStyle='#fff5cb85';c.fillRect(-len*.43,-h*.29,len*.63,.65)
   }
  }
  c.resetTransform()
 }
 for(let x=0;x<=n;x+=n/2){
  if(!osb){
   const joint=c.createLinearGradient(x-32,0,x+32,0)
   for(const t of [0,.28,.72,1])joint.addColorStop(t,t===0||t===1?'#e7e5df00':'#e7e5dfef')
   c.fillStyle=joint;c.fillRect(x-32,0,64,n)
  }
  c.fillStyle=osb?'#755637':'#a2a094'
  c.fillRect(x-1,0,2,n)
  for(const side of [-1,1])for(let y=24;y<n;y+=n/10){
   c.fillStyle=osb?'#654e37':'#7a7772'
   c.beginPath();c.arc(x+side*9,y,1.6,0,Math.PI*2);c.fill()
  }
 }
 c.fillStyle=osb?'#896546':'#dfddd6'
 c.fillRect(0,0,n,osb?2:12)
 const data=c.getImageData(0,0,n,n)
 for(let i=0;i<data.data.length;i+=4){
  const v=(rand()-.5)*(osb?34:10)
  for(let j=0;j<3;j++)data.data[i+j]+=v
 }
 c.putImageData(data,0,0)
 const map=new CanvasTexture(sheet)
 map.wrapS=map.wrapT=RepeatWrapping
 map.colorSpace=SRGBColorSpace
 map.anisotropy=8
 return map
}
