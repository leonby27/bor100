// Optional asset build. Run after building the front end, then rebuild the
// offline HTML to include the new WebP files. Requires Chrome and playwright-core.
import {fileURLToPath,pathToFileURL} from 'node:url'
import {writeFileSync,mkdirSync} from 'node:fs'
import {lastFrame} from './studio/sequence.js'
const {chromium}=await import(process.env.PLAYWRIGHT_MODULE||'playwright-core')
process.chdir(fileURLToPath(new URL('../dist/bor/',import.meta.url)))
mkdirSync('assets/motion',{recursive:true})
const browser=await chromium.launch({channel:'chrome',headless:true,args:['--enable-unsafe-swiftshader','--allow-file-access-from-files']})
try{
 const page=await browser.newPage({viewport:{width:1440,height:940},offline:true})
 await page.goto(pathToFileURL(process.cwd()+'/index.html').href)
 await page.addScriptTag({path:'models.js'})
 await page.evaluate(()=>document.body.append(document.querySelector('.exhibit')))
 await page.evaluate(async()=>{
  window.engine=await window.makeStudio(document.querySelector('.exhibit'),document.querySelector('#map-data'),()=>{})
 })
 for(const [w,h,poster] of [[1280,924,true],[824,596,false]]){
  await page.addStyleTag({content:'.exhibit{width:'+w+'px!important;height:'+h+'px!important}'})
  for(const [i,n] of lastFrame.entries()){
   for(let j=0;j<=(poster?0:n);j++){
    const t=poster?[.421,.679,.956,.945][i]:j/n
    const u=await page.evaluate(([i,t,poster])=>{
     window.engine.draw(i,t,poster?2.4:t*4.25,false)
     return document.querySelector('.exhibit canvas').toDataURL('image/webp',poster?.94:.81)
    },[i,t,poster])
    if(!u.startsWith('data:image/webp'))throw new Error('Empty image')
    writeFileSync('assets/'+(poster?'poster'+i:'motion/'+i+'-'+j)+'.webp',Buffer.from(u.split(',')[1],'base64'))
   }
   console.log(poster?'Poster':'Sequence',i+1)
  }
 }
}finally{await browser.close()}
