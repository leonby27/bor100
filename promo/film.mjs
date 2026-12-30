import {fileURLToPath,pathToFileURL} from 'node:url'
import {spawn} from 'node:child_process'
import {once} from 'node:events'
const {chromium}=await import(process.env.PLAYWRIGHT_MODULE||'playwright-core')
process.chdir(fileURLToPath(new URL('../dist/bor/',import.meta.url)))
const browser=await chromium.launch({channel:'chrome',headless:true,args:['--enable-unsafe-swiftshader','--allow-file-access-from-files']})
const fps=25
const encode=spawn(process.env.FFMPEG||'ffmpeg',['-hide_banner','-loglevel','error','-y','-f','image2pipe','-r',String(fps),'-vcodec','mjpeg','-i','-','-an','-vcodec','libx264','-preset','veryfast','-crf','16','-pix_fmt','yuv420p','-movflags','+faststart','../../../Bor-100-Technology.mp4'],{stdio:['pipe','ignore','inherit']})
const exit=once(encode,'exit')
try{
 const page=await browser.newPage({viewport:{width:1440,height:940},offline:true})
 await page.goto(pathToFileURL(process.cwd()+'/index.html').href)
 await page.addScriptTag({path:'models.js'})
 await page.evaluate(()=>document.body.append(document.querySelector('.exhibit')))
 await page.addStyleTag({content:'.exhibit{width:1280px!important;height:960px!important}'})
 await page.evaluate(async()=>{
  const el=document.querySelector('.exhibit')
  const engine=await window.makeStudio(el,document.querySelector('#map-data'),()=>{})
  const picture=new Image();picture.src='assets/summer.jpg';await picture.decode()
  const film=document.createElement('canvas');film.width=1920;film.height=1080
  const g=film.getContext('2d',{alpha:false})
  for(const w of [500,620,740])await document.fonts.load(w+' 80px Manrope','Бор 100')
  const shots=[
   ['СИП-ПАНЕЛЬ','Три слоя|одной стены','Две плиты ОСП по 12 мм.|Между ними — 150 мм|пенополистирола.','174 мм','толщина панели','#fffdf7','#e7dfd1'],
   ['СБОРКА','Дом из готовых|панелей','На участок привозят детали|с маркировкой. Стены растут|сразу целыми секциями.','33 детали','в наружных стенах','#fffdf5','#dde4d6'],
   ['ФАЛЬЦЕВАЯ КРОВЛЯ','Шов над|скатом','Кромки соседних листов|загибают в замок. Вода стекает|вдоль приподнятого шва.','26°','уклон кровли','#698298','#121e2c'],
   ['ЗИМНИЙ РАЗРЕЗ','Мороз снаружи,|тепло внутри','Пол, стены и потолок образуют|утеплённый контур. Чердак|остаётся за его пределами.','150 мм','утеплителя в стене','#476689','#08172a']
  ]
  function words(s,x,y,size,weight,color,space=1.13){
   g.font=weight+' '+size+'px Manrope';g.letterSpacing=-size*(size>55?.048:.014)+'px'
   g.fillStyle=color
   s.split('|').forEach((line,i)=>g.fillText(line,x,y+i*size*space))
  }
  const ease=t=>t<=0?0:t>=1?1:t*t*(3-2*t)
  let prev
  const old=document.createElement('canvas');old.width=1920;old.height=1080
  window.shot=([i,k,n,fps])=>{
   const u=k/(n-1),s=k/fps
   if(prev!==i){old.getContext('2d').drawImage(film,0,0);prev=i}
   if(i<0||i===4){
    g.drawImage(picture,0,0,1920,1080)
    const shade=g.createLinearGradient(0,0,1550,0)
    shade.addColorStop(0,'#091810e8');shade.addColorStop(1,'#0c170f08')
    g.fillStyle=shade;g.fillRect(0,0,1920,1080)
    words('СИП-ДОМ В БЕЛАРУСИ',100,365,31,740,'#ffda8b')
    words('Бор 100',88,563,178,620,'#fffdf7')
    words(i<0?'Как устроен дом':'100 м²   /   один этаж   /   две спальни',100,668,43,500,'#fffdf7')
   }else{
    const [label,title,copy,num,unit,light,dark]=shots[i]
    const bg=g.createRadialGradient(1310,500,50,1310,500,1360)
    bg.addColorStop(0,light);bg.addColorStop(1,dark);g.fillStyle=bg;g.fillRect(0,0,1920,1080)
    const color=i<2?'#1e2c22':'#f8f8f5',gold=i<2?'#915029':'#ffda8b'
    const t=Math.min(1,Math.max(0,(s-.25)/(n/fps-1.05)))
    engine.draw(i,t,s, false)
    g.save()
    if(i===2){g.beginPath();g.roundRect(665,60,1220,960,38);g.clip()}
    g.drawImage(el.querySelector('canvas'),635,60);g.restore()
    words('БОР   /   100',94,104,34,740,color)
    g.save()
    g.translate(0,20*(1-ease(s/.85)))
    words('0'+(i+1)+'   /   '+label,93,266,25,740,gold)
    words(title,89,387,76,620,color,1.08)
    words(copy,93,563,33,500,color,1.39)
    words(num,91,801,57,620,color)
    words(unit,94,848,28,500,color)
    g.restore()
    const foot=['Фрагмент панели','Ускоренная визуализация сборки','Толщина металла условная','Иллюстрация без расчёта теплопотерь'][i]
    words(foot,94,1001,22,500,color)
    g.fillStyle=gold;g.fillRect(0,1073,1920*(i+u)/4,7)
   }
   if(s<.46&&i!==-1){g.globalAlpha=1-ease(s/.46);g.drawImage(old,0,0);g.globalAlpha=1}
   return film.toDataURL('image/jpeg',.965).split(',')[1]
  }
 })
 for(const [j,n] of [55,143,184,164,149,67].entries()){
  for(let k=0;k<n;k++){
   const data=await page.evaluate(a=>window.shot(a),[j-1,k,n,fps])
   if(!encode.stdin.write(Buffer.from(data,'base64')))await once(encode.stdin,'drain')
  }
  console.log('Shot',j)
 }
}finally{encode.stdin.end();await browser.close()}
if((await exit)[0])throw new Error('Film export failed')
