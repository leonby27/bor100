const {chromium}=require(process.env.PLAYWRIGHT_MODULE||'playwright-core')
const {pathToFileURL}=require('node:url')
const {resolve}=require('node:path')
const assert=require('node:assert/strict')

async function test(browser,mode){
 const mobile=mode==='mobile'
 const page=await browser.newPage({
  viewport:mobile?{width:390,height:844}:{width:1400,height:855},
  hasTouch:mobile,isMobile:mobile,offline:true,
  reducedMotion:mode==='standalone'?'reduce':'no-preference'
 })
 const errors=[]
 page.setDefaultTimeout(12000)
 page.on('pageerror',e=>errors.push(e.message))
 if(mode==='fallback'){
  await page.addInitScript(()=>{
   const get=HTMLCanvasElement.prototype.getContext
   HTMLCanvasElement.prototype.getContext=function(t,...opts){
    return t==='webgl2'?null:get.call(this,t,...opts)
   }
  })
 }
 const click=s=>mobile?page.tap(s):page.click(s)
 const file=mode==='standalone'?'../../Bor-100-Atelier.html':'../dist/index.html'
 await page.goto(pathToFileURL(resolve(__dirname,file)).href)
 await click('.down')
 if(mode==='fallback'){
  await page.waitForSelector('.t-unavailable')
  assert((await page.locator('#build').boundingBox()).height<400)
 }else{
  await page.waitForSelector('.t-stage canvas')
  await click('.t-play')
  await page.waitForFunction(()=>+document.querySelector('.t-transport input').value>0)
  await click('.t-play')
  await page.waitForSelector('.t-play[aria-label="Смотреть сборку"]')
  await click('.t-nav button:nth-child(2)')
  await page.waitForSelector('.t-dots button:nth-child(6)')
  await click('.t-dots button:nth-child(3)')
  await page.waitForFunction(()=>document.querySelector('#build h2').textContent==='Пол')
  await click('.t-nav button:nth-child(3)')
  await page.waitForSelector('.t-dots button:disabled')
  await click('.t-nav button:nth-child(4)')
  await click('.t-mode button:nth-child(2)')
  await click('.t-sub button:nth-child(2)')
  await page.locator('.t-tools input').press('ArrowRight')
  await click('.t-mode button:nth-child(3)')
  await click('.t-sub button:nth-child(6)')
  await page.waitForSelector('.t-sub button:nth-child(6)[aria-pressed=true]')
 }
 await click('.t-top a')
 await page.waitForSelector('.t-result div:not(:empty)')
 assert.equal(page.workers().length,1)
 const result=()=>document.querySelector('.t-form .t-stat').textContent+document.querySelector('.t-result div').textContent
 for(let i=1;i<=5;i++){
  if(i>1)await click('.t-studies button:nth-child('+i+')')
  await page.waitForFunction(()=>/\d/.test(document.querySelector('.t-form .t-stat').textContent))
  const before=await page.evaluate(result)
  await page.locator('.t-form input').first().press(i===1?'Home':'End')
  await page.waitForFunction(previous=>document.querySelector('.t-form .t-stat').textContent+document.querySelector('.t-result div').textContent!==previous,before)
 }
 if(mode!=='fallback'){
  await page.locator('#build').evaluate(el=>el.scrollIntoView({behavior:'instant'}))
  await click('.t-nav button:nth-child(5)')
  await click('.t-tools a')
  await page.waitForSelector('.walk canvas')
  assert(page.url().endsWith('#walk/living'))
 }
 assert.deepEqual(errors,[])
 await page.close()
 console.log('PASS',mode)
}
;(async()=>{
 const b=await chromium.launch({channel:'chrome',headless:true,args:['--enable-gpu']})
 try{for(const mode of ['desktop','mobile','standalone','fallback'])await test(b,mode)}
 finally{await b.close()}
})()
