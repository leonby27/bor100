import * as T from 'three'

// One print per material shared by all rooms. Shapes are in print space,
// independent of the screen resolution and the daylight preset.
export function edition(name){
 const sheet=document.createElement('canvas'),g=sheet.getContext('2d')
 const W=sheet.width=1024,H=sheet.height=640
 let seed=36512
 const next=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)
 function rect(x,y,w,h,k){g.fillStyle=k;g.fillRect(x,y,w,h)}
 function line(x,y,X,Y,w,k){g.beginPath();g.moveTo(x,y);g.lineTo(X,Y);g.lineWidth=w;g.strokeStyle=k;g.stroke()}
 if(name==='groveArt'){
  // Cut-paper study in ochre, rust and olive.
  rect(0,0,W,H,'#f3e7d2')
  function oval(x,y,w,h,t,k){
   g.beginPath();g.ellipse(x,y,w,h,t,0,2*PI);g.fillStyle=k;g.fill()
  }
  const PI=Math.PI
  oval(383,288,235,229,0,'#cc764d')
  rect(226,310,337,330,'#ae5236')
  oval(771,206,117,129,0,'#d7ad60')
  oval(641,484,273,204,.11,'#627567')
  for(let i=0;i<18;i++){
   g.strokeStyle='#ffedd2';g.lineWidth=4
   g.beginPath();g.arc(271,571,48+i*14,PI,2*PI);g.stroke()
  }
  for(const a of [-.32,.19,.61]){
   g.save();g.translate(572,645);g.rotate(a)
   line(0,0,0,-472,5,'#1c3732')
   for(let j=0;j<12;j++){
    const sign=j%2?1:-1
    oval(sign*44,-86-32*j,66-j*2,16,.68*-sign,'#203c36')
   }
   g.restore()
  }
 }else if(name==='forestArt'){
  const sky=g.createLinearGradient(0,0,0,H)
  sky.addColorStop(0,'#b8c5c6');sky.addColorStop(.58,'#ffefcc');sky.addColorStop(1,'#788981')
  rect(0,0,W,H,sky)
  g.fillStyle='#ffdd98';g.beginPath();g.arc(412,211,85,0,Math.PI*2);g.fill()
  function fir(x,y,h,k){
   line(x,y,x,y-h,h*.016,k)
   for(let j=0;j<32;j++){
    const f=j/32
    const l=h*(.035+f*.23)*(.35+next()*.65)*(j%2?1:-1)
    const b=y-h*(1-.83*f)
    line(x,b,x+l,b+Math.abs(l)*.43,h*.028,k)
    line(x+l*.58,b+Math.abs(l)*.23,x+l*.82,b+Math.abs(l)*.66,h*.011,k)
   }
  }
  for(let j=0;j<5;j++){
   const k=['#a0a997','#7e9285','#576f63','#3c5a51','#163d36'][j]
   for(let x=0;x<W;x+=3){
    const y=242+83*j+64*Math.sin(x*.006+2*j)+Math.cos(x*.015)*8
    rect(x,y,3,H-y,k)
    if(next()<.45)fir(x,y+3,(23+next()**2*57)*(j*.34+.53),k)
   }
   if(j===4)break
   const mist=g.createLinearGradient(0,160+83*j,0,367+83*j)
   mist.addColorStop(0,'#f1e8da00');mist.addColorStop(1,'#efe7dcbb')
   rect(0,160+83*j,W,290,mist)
  }
  for(let j=0;j<8;j++)fir(824+j*29,670,187+next()*197,'#183633')
 }else if(name==='lake'){
  const sky=g.createLinearGradient(0,0,0,640)
  sky.addColorStop(0,'#a9b5b2');sky.addColorStop(.58,'#ffdeaf');sky.addColorStop(1,'#789189')
  rect(0,0,W,H,sky)
  g.fillStyle='#ffefc1';g.beginPath();g.arc(672,213,74,0,2*Math.PI);g.fill()
  for(let i=0;i<5;i++){
   const k=['#cda177','#b4825e','#6d7f72','#405a54','#1e3936'][i]
   let wobble=0
   for(let x=0;x<W;x++){
    wobble=wobble*.966+(next()-.5)*3
    const base=391+15*i
    const y=206+i*44+Math.sin(x*.006+i*2.7)*50+Math.cos(x*.015+i*.4)*11+wobble
    const a=1-Math.exp(-(((x-680+110*Math.sin(i))/268)**2))
    const b=Math.min(base-1,i<3?y:y*a+base*(1-a))
    rect(x,b,1,base-b,k)
    if(i>1&&next()>.52){
     const h=(8+next()*next()*12*i)*a
     line(x,b,x,b-h,1,k)
     for(let j=0;j<10;j++){
      const d=(j+.6)/11
      line(x,b-h+h*d,x+(j%2?1:-1)*d*h*.17,b-h+h*d+h*.18,1.4,k)
     }
    }
   }
  }
  for(let j=0;j<1800;j++){
   const y=450+next()*190,x=next()*W
   rect(x,y,2+next()*38,next()*3,Math.abs(x-670)<next()*133?'#ffe5ac9e':next()>.52?'#3750484d':'#fff4d133')
  }
  for(let i=0;i<10;i++){
   const x=next()*380+155,y=next()*60+90,w=5+next()*11
   line(x-w,y-5,x,y,2,'#34413b');line(x+w,y-4,x,y,2,'#34413b')
  }
 }else{
  const k=name==='plaid'?'#9b5039':name==='grove'?'#53685b':'#b67e42'
  rect(0,0,W,H,k)
  if(name==='grove'){
   for(let y=0;y<H;y+=15)for(let x=0;x<W;x+=25){
    line(x,y,x+12,y+7,2,'#efeacd63');line(x+12,y+7,x+25,y,2,'#efeacd63')
   }
   for(const x of [70,92,115,918,943,965])rect(x,0,x%2?4:9,H,'#eddbbaaa')
  }else if(name==='ochreThrow'){
   for(let y=0;y<H;y+=17)rect(0,y,W,3,'#54271138')
   for(const x of [84,105,125,880,900,930])rect(x,0,9,H,'#ffe6c3b0')
   for(let x=34;x<W;x+=21)rect(x,0,2,H,'#ffebc383')
  }else{
  for(let i=0;i<5;i++){
   const x=i*222+54
   rect(x,0,45,H,'#31180c5c');rect(x+46,0,11,H,'#ffedcd97')
   for(let q=0;q<4;q++)rect(x+72+q*7,0,2,H,'#fcebd4b0')
  }
  for(let y=0;y<H;y+=64){
   rect(0,y,W,14,'#29170c4d');rect(0,y+19,W,2,'#ffeedecf');rect(0,y+23,W,1,'#ffeedecf')
  }
  }
  for(let x=0;x<W;x+=3)rect(x,0,1,H,'#ffffff2c')
  for(let y=0;y<H;y+=2)rect(0,y,W,1,'#240f0b2a')
  for(const x of [6,14,W-6,W-14])rect(x,0,3,H,'#edd3a4')
 }
 const pixels=g.getImageData(0,0,W,H)
 for(let i=0;i<pixels.data.length;i+=4){
  const n=(next()-.5)*36
  for(let j=0;j<3;j++)pixels.data[i+j]+=n
 }
 g.putImageData(pixels,0,0)
 const map=new T.CanvasTexture(sheet)
 map.colorSpace=T.SRGBColorSpace;map.anisotropy=4
 return map
}
