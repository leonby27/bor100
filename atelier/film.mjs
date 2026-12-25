import {build} from 'esbuild'
import {readFileSync as read} from 'node:fs'
import {fileURLToPath} from 'node:url'
import {spawn} from 'node:child_process'
import {once} from 'node:events'
const {chromium}=await import(process.env.PLAYWRIGHT_MODULE||'playwright-core')
process.chdir(fileURLToPath(new URL('.',import.meta.url)))
const bundle=await build({entryPoints:['models.js'],bundle:true,format:'iife',write:false})
const browser=await chromium.launch({channel:'chrome',headless:true,args:['--enable-unsafe-swiftshader']})
const ff=spawn(process.env.FFMPEG||'ffmpeg',['-hide_banner','-loglevel','error','-y','-f','image2pipe','-r','25','-vcodec','mjpeg','-i','-','-an','-vcodec','libx264','-preset','veryfast','-crf','16','-pix_fmt','yuv420p','-movflags','+faststart','../../Bor-100-Atelier.mp4'],{stdio:['pipe','ignore','inherit']})
const done=once(ff,'exit')
try{
 const page=await browser.newPage()
 const pic=f=>'<img src="data:image/jpeg;base64,'+read('../dist/'+f+'.jpg','base64')+'">'
 await page.setContent(pic('../atelier/strand')+pic('atelier/assets/morning')+pic('atelier/assets/night')+pic('atelier/assets/detail'))
 await page.addScriptTag({content:bundle.outputFiles[0].text})
 await page.evaluate(async fonts=>{
  for(const [i,url] of fonts.entries()){
   const f=new FontFace('Inter','url(data:font/woff2;base64,'+url+')',{weight:'100 900',unicodeRange:i?'U+0400-052f,U+2116':'U+0000-00ff,U+2000-206f'})
   document.fonts.add(await f.load())
  }
  const screen=document.createElement('canvas'),prior=document.createElement('canvas')
  screen.width=prior.width=1920;screen.height=prior.height=1080
  const g=screen.getContext('2d',{alpha:false})
  const draw=(s,x,y,sz,fg,weight=475)=>{
   g.font=weight+' '+sz+'px Inter';g.fillStyle=fg;g.letterSpacing=-sz*(sz>=70?.065:.023)+'px'
   s.split('|').forEach((w,i)=>g.fillText(w,x,y+i*sz*(sz>=70?1.03:1.28)))
  }
  const off='#f7f6f0',ink='#242521',fire='#ce461d',photos=document.images
  const copy=[
   ['01   /   Участок','Свет на|террасе','Как меняется тень, от утра|до вечера?'.replace('тень,','тень'),'Условная траектория солнца'],
   ['02   /   Производство','У каждой|детали|свой адрес.','Панель В01 — первая деталь|восточной стены.','Раскрой показан схематично'],
   ['03   /   Доставка','Из цеха|на участок.','Панели едут к бригаде|в порядке сборки.','Пример погрузки']
  ]
  const ease=x=>x<=0?0:x>=1?1:x*x*(3-2*x)
  window.movie=([i,k,n])=>{
   const t=k/(n-1),sec=k/25
   if(!k)prior.getContext('2d').drawImage(screen,0,0)
   const bg=i===1?ink:i===0?'#eae9df':i===2?'#e3e7e1':off
   const c=i===1?off:ink
   g.fillStyle=bg;g.fillRect(0,0,1920,1080)
   if(i===-1){
    g.drawImage(photos[1],0,-60,1920,1080)
    g.fillStyle=off;g.fillRect(0,0,1920,218)
    draw('Бор 100',78,163,158,c)
    draw('Мастерская одного дома',1230,104,46,c)
    draw('Беларусь   /   СИП',1232,160,29,fire)
    g.fillStyle=off;g.fillRect(0,966,1920,114)
    draw('Проект дома   /   100 м²',82,1038,34,c)
    draw('Визуализация',1586,1038,32,c)
   }else if(i===3){
    g.drawImage(photos[2],0,0,1920,1080)
    const veil=g.createLinearGradient(0,0,1250,0)
    veil.addColorStop(0,'#0b192cbe');veil.addColorStop(1,'#0b192c00')
    g.fillStyle=veil;g.fillRect(0,0,1920,1080)
    draw('Бор 100',76,533,164,off)
    draw('Закрытый контур от 104 800 BYN',88,637,42,off)
    draw('Концепция мастерской   /   Цена для примера',89,992,28,off)
   }else if(i===4){
    g.drawImage(photos[3],974,0,946,1182)
    draw('График мастерской',79,128,60,ink)
    draw('Пример сроков в неделях',82,192,34,fire)
    for(const [j,label] of ['Закрытый контур','С инженерией','С отделкой'].entries()){
     let y=380+j*211
     draw(label,82,y,45,ink)
     const f=ease((sec-.25-.34*j)/1.25)
     g.fillStyle='#deded7';g.fillRect(82,y+43,780,19)
     g.fillStyle=j===1?fire:ink;g.fillRect(82,y+43,780*(.6+j*.2)*f,19)
     draw(String(Math.round(f*(12+j*4))),788,y,55,ink)
    }
    draw('График зависит от участка, поставок и погоды.',84,1000,30,ink)
   }else{
    const [tag,title,sub,foot]=copy[i]
    const u=Math.min(1,Math.max(0,(k-8)/(n-19)))
    g.drawImage(window.paintScene(u),727,103,1160,806)
    draw('Бор 100',82,100,45,c)
    draw(tag,85,269,32,i===1?'#ff8b56':fire,550)
    draw(title,78,411,100,c)
    draw(sub,84,737,39,c)
    draw(foot,86,987,27,c)
    const number=[String(Math.floor(7+u*12)).padStart(2,'0')+':'+String(Math.floor(u*12*60)%60).padStart(2,'0'),'967 × 2 800 мм','33 детали'][i]
    draw(number,756,988,30,c)
    g.fillStyle=c;g.fillRect(1042,975,776,2)
    g.fillStyle=i===1?'#ff8b56':fire;g.beginPath();g.arc(1042+776*u,976,11,0,Math.PI*2);g.fill()
   }
   if(k<11&&i!==-1){g.globalAlpha=1-ease(k/11);g.drawImage(prior,0,0);g.globalAlpha=1}
   return screen.toDataURL('image/jpeg',.962).split(',')[1]
  }
 },['latin','cyrillic'].map(f=>read('../dist/inter-'+f+'-wght-normal.woff2','base64')))
 for(const [id,n] of [[-1,62],[0,132],[1,123],[4,89],[2,134],[3,72]]){
  if(id>=0&&id<3)await page.evaluate(i=>window.create(i),id)
  for(let k=0;k<n;k++){
   const url=await page.evaluate(a=>window.movie(a),[id,k,n])
   if(!ff.stdin.write(Buffer.from(url,'base64')))await once(ff.stdin,'drain')
  }
  console.log('Shot',id)
 }
}finally{ff.stdin.end();await browser.close()}
if((await done)[0])throw Error('FFmpeg')
