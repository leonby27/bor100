import {build} from 'esbuild'
import {readFileSync as read,writeFileSync as write,mkdirSync} from 'node:fs'
import {fileURLToPath} from 'node:url'
const {chromium}=await import(process.env.PLAYWRIGHT_MODULE||'playwright-core')
process.chdir(fileURLToPath(new URL('.',import.meta.url)))
const folder='../dist/atelier/assets/frames'
mkdirSync(folder,{recursive:true})
const bundle=await build({entryPoints:['models.js'],bundle:true,format:'iife',write:false})
const browser=await chromium.launch({channel:'chrome',headless:true,args:['--enable-unsafe-swiftshader']})
try{
 const page=await browser.newPage()
 page.on('pageerror',e=>console.log(e.message.slice(0,200)))
 await page.setContent('<img src="data:image/jpeg;base64,'+read('strand.jpg','base64')+'">')
 await page.addScriptTag({content:bundle.outputFiles[0].text})
 const key=process.argv.includes('key')
 for(const [id,n] of [86,94,115].entries()){
  if(process.argv[2]&&process.argv[2]!=='key'&&+process.argv[2]!==id)continue
  await page.evaluate(id=>window.create(id),id)
  for(let j=0;j<=n;j++){
   if(key&&![0,15,36,65,n].includes(j))continue
   const frame=await page.evaluate(t=>window.render(t),j/n)
   write(folder+'/'+id+'-'+j+'.webp',Buffer.from(frame,'base64'))
  }
  console.log('Rendered',id)
 }
}finally{await browser.close()}
