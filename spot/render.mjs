import {build} from 'esbuild'
import {readFileSync as read, writeFileSync as write, readdirSync, mkdirSync} from 'node:fs'
import {createRequire} from 'node:module'
import {fileURLToPath} from 'node:url'
import {spawn} from 'node:child_process'
import {once} from 'node:events'
process.chdir(fileURLToPath(new URL('.',import.meta.url)))
const {chromium}=createRequire(import.meta.url)(process.env.PLAYWRIGHT_MODULE||'playwright-core')
const browser=await chromium.launch({channel:'chrome',headless:true,args:['--enable-gpu','--disable-background-timer-throttling']})
const tmp=process.env.TMP_SPOT||'/tmp/bor20'
mkdirSync(tmp,{recursive:true})
const root='../.openai/bor20/'
const frames=process.argv.slice(2).map(Number)
const fps=60
let ff,done
try {
 const page=await browser.newPage({viewport:{width:1920,height:1080}})
 page.on('console',m=>{if(!m.text().includes('ReadPixels'))console.log(m.text().slice(0,800))})
 page.on('pageerror',m=>console.log(m))
 const script=await build({entryPoints:['spot.js'],bundle:true,format:'iife',write:false})
 const sources=['dist/bor/assets/summer','dist/atelier/assets/night','../Bor-100-Living','dist/atelier/assets/terrace','atelier/strand','dist/bor/assets/oak','dist/atelier/assets/detail','dist/atelier/assets/morning','dist/bor/assets/grass']
 await page.setContent(sources.map(p=>'<img src="data:image/jpeg;base64,'+read('../'+p+'.jpg','base64')+'">').join(''))
 await page.evaluate(async fonts=>{
   for(const [i,data] of fonts.entries()){
    const f=new FontFace('Inter','url(data:font/woff2;base64,'+data+')',{weight:'100 900',unicodeRange:i?'U+0400-052f,U+2116':'U+0000-00ff,U+2000-206f,U+2190-21FF'})
    document.fonts.add(await f.load())
   }
   await Promise.all([...document.images].map(im=>im.decode()))
 },['latin','cyrillic'].map(f=>read('../dist/inter-'+f+'-wght-normal.woff2','base64')))
 await page.addScriptTag({content:script.outputFiles[0].text})
 const audio=root+readdirSync(root).find(f=>f.endsWith('.wav'))
 if(!frames.length){
  ff=spawn(process.env.FFMPEG||'ffmpeg',['-hide_banner','-loglevel','error','-y','-f','image2pipe','-r',String(fps),'-vcodec','mjpeg','-i','-','-i',audio,'-map','0:v','-map','1:a','-vf','scale=out_color_matrix=bt709:out_range=tv,format=yuv420p','-colorspace','bt709','-color_primaries','bt709','-color_trc','bt709','-vcodec','libx264','-preset','slow','-crf','18','-af','afade=t=out:st=19.7:d=0.3','-c:a','aac','-b:a','256k','-movflags','+faststart','-t','20',tmp+'/spot.mp4'],{stdio:['pipe','ignore','inherit']})
  done=once(ff,'exit')
 }
 const start=Date.now()
 for(const f of frames.length?frames:Array.from({length:fps*20},(_,i)=>i)){
  const data=await page.evaluate(t=>window.frame(t),f/fps)
  const buf=Buffer.from(data,'base64')
  if(!ff)write(tmp+'/p'+f+'.jpg',buf)
  else if(!ff.stdin.write(buf))await once(ff.stdin,'drain')
  if(f%30===0)console.log(f,((Date.now()-start)/1000).toFixed(2))
 }
}finally{ff?.stdin.end();await browser.close()}
if(done&&(await done)[0])throw Error('FFmpeg')
