const {chromium}=require(process.env.PLAYWRIGHT_MODULE||'playwright-core')
const assert=require('node:assert/strict')
const fs=require('node:fs')
const url=process.argv[2]||'http://127.0.0.1:8431/'
async function verify(browser,mode){
 const mobile=mode==='mobile',fallback=mode==='fallback'
 const page=await browser.newPage({viewport:mobile?{width:390,height:844}:{width:1440,height:900},
  colorScheme:mobile?'dark':'light',hasTouch:mobile,isMobile:mobile,reducedMotion:mobile?'reduce':'no-preference'})
 const errors=[]
 page.setDefaultTimeout(18000)
 page.on('pageerror',e=>errors.push(e.message.slice(0,200)))
 page.on('response',r=>{if(r.status()>=400)errors.push([r.status(),r.url().slice(0,160)])})
 if(fallback)await page.addInitScript(()=>{
  const original=HTMLCanvasElement.prototype.getContext
  HTMLCanvasElement.prototype.getContext=function(t,...opts){return t==='webgl2'?null:original.call(this,t,...opts)}
 })
 const click=s=>page.locator(s).first().click()
 const show=s=>page.locator(s).first().evaluate(el=>el.scrollIntoView({block:'center',behavior:'instant'}))
 const amount=()=>page.locator('#amount').evaluate(e=>+e.textContent.replace(/\D/g,''))
 await page.goto(url)
 await page.waitForSelector('#plan svg')
 assert.equal(await amount(),67484)
 assert.equal(await page.locator('#model canvas,#cutaway canvas,.t-stage canvas,video[src]').count(),0)
 assert.equal(await page.locator('.hero').getAttribute('data-look'),mobile?'2':'0')
 await click('.modes button:nth-child(2)')
 assert.equal(await page.locator('.hero').getAttribute('data-look'),'1')
 if(mobile){
  await click('#menu')
  await click('.site-links a')
  assert.equal(await page.locator('#menu').getAttribute('aria-expanded'),'false')
 }
 await show('#grow')
 await page.waitForSelector(fallback?'#model .fallback':'#model canvas')
 await click('[data-wing=left]')
 assert.equal(await amount(),114165)
 await show('#plans')
 await click('#plans [data-pick=right]')
 assert.equal(await amount(),115743)
 assert.equal(await page.locator('#rooms a').count(),8)
 await show('#build .t-pin')
 await page.waitForSelector(fallback?'.t-unavailable':'.t-stage canvas')
 await show('#work')
 await click('#passport')
 await page.waitForSelector('dialog .wallMap')
 await click('.close')
 await show('#calendar')
 await click('.switches button:last-child')
 assert.equal(await page.locator('[data-weeks]').innerText(),'20')
 await show('#route')
 await page.locator('#route input').evaluate(el=>{el.value=40;el.dispatchEvent(new Event('input'))})
 await page.waitForFunction(()=>document.querySelector('#route video').readyState>=2)
 assert.equal(await page.locator('#route video').evaluate(e=>e.src.endsWith('scene-2-dark.mp4')),mobile)
 await show('.calculator')
 await page.waitForSelector(fallback?'#cutaway svg':'#cutaway canvas')
 await click('#price [data-pick="108"]')
 assert.equal(await amount(),161598)
 assert.equal(await page.locator('#rooms a').count(),12)
 assert.equal(await page.locator('#price').evaluate(el=>el.getBoundingClientRect().top<innerHeight&&el.getBoundingClientRect().bottom>0),true)
 if(!fallback){
  await click('#roof')
  assert.equal(await page.locator('#roof').getAttribute('aria-pressed'),'true')
  await page.locator('#cutaway').press('ArrowRight')
  await click('#recenter')
 }
 await page.selectOption('#partitions','no')
 assert.equal(await amount(),153102)
 await page.selectOption('#crew','some')
 await page.selectOption('#reserve','0')
 assert.equal(await amount(),126712)
 await click('#estimate')
 const downloaded=page.waitForEvent('download')
 await click('#save')
 const content=fs.readFileSync(await(await downloaded).path(),'utf8').replace(/\s/g,'')
 assert.match(content,/126711,66/)
 await click('.close')
 const links=await page.locator('.invites a').evaluateAll(nodes=>nodes.map(el=>el.href))
 for(const [i,id] of ['36','108'].entries())assert.ok(links[i].endsWith('project.html?stage='+id+'&finish=full#walk/living'))
 for(const width of [320,375,430,700,768,960,1100,1440]){
  await page.setViewportSize({width,height:820})
  assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth),width)
 }
 assert.deepEqual(errors,[])
 await page.close()
 console.log('PASS home',mode)
}
;(async()=>{
 const b=await chromium.launch({channel:'chrome',headless:true,args:['--enable-gpu']})
 try{for(const mode of ['desktop','mobile','fallback'])await verify(b,mode)}finally{await b.close()}
})()
