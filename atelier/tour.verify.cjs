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
 for(const i of [2,1,0]){
  await click('.modes button:nth-child('+(i+1)+')')
  assert.equal(await page.locator('.hero').getAttribute('data-look'),String(i))
 }
 assert.ok(await page.locator('.hero>img').evaluateAll(imgs=>imgs.every(x=>x.naturalWidth===1774&&x.naturalHeight===887)))
 await page.locator('#build').evaluate(el=>el.scrollIntoView({behavior:'instant'}))
 if(mode==='fallback'){
  await page.waitForSelector('.t-unavailable')
  assert((await page.locator('#build').boundingBox()).height<400)
 }else{
  await page.waitForSelector('.t-stage canvas')
  await click('.t-play')
  await page.waitForFunction(()=>+document.querySelector('.t-transport input').value>0)
  await click('.t-play')
  await page.waitForSelector('.t-play[aria-label="Воспроизвести"]')
  const progress=page.locator('.t-transport input')
  for(const [value,title] of [[0,'Всё начинается с линий'],[190,'Сваи уходят в грунт'],[350,'Пол над землёй'],[620,'Стены встают на место'],[810,'Дом под крышей'],[1000,'Дом в саду'],[0,'Всё начинается с линий']]){
   await progress.evaluate((el,v)=>{el.value=v;el.dispatchEvent(new Event('input'))},value)
   await page.waitForFunction(t=>document.querySelector('#build h2').textContent===t,title)
  }
  assert.equal(await page.locator('.t-stage canvas').count(),1)
  assert.equal(page.workers().length,0)
 }
 assert.equal(await page.locator('#build + section').getAttribute('id'),'bureau')
 assert.equal(await page.locator('#study,#sun,.t-nav,#build .down').count(),0)
 assert.deepEqual(errors,[])
 await page.close()
 console.log('PASS',mode)
}
;(async()=>{
 const b=await chromium.launch({channel:'chrome',headless:true,args:['--enable-gpu']})
 try{for(const mode of ['desktop','mobile','standalone','fallback'])await test(b,mode)}
 finally{await b.close()}
})()
