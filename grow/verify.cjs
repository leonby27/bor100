const {chromium}=require(process.env.PLAYWRIGHT_MODULE||'playwright-core')
const assert=require('node:assert/strict')
const url=process.argv[2]||'http://127.0.0.1:8431/grow/'

async function verify(b,mode){
 const mobile=mode==='mobile'
 const p=await b.newPage({viewport:mobile?{width:390,height:844}:{width:1440,height:900},hasTouch:mobile,isMobile:mobile,
  colorScheme:mobile?'dark':'light',reducedMotion:mode==='desktop'?'no-preference':'reduce'})
 const errors=[],images=[]
 p.on('pageerror',e=>errors.push(e.message.slice(0,200)))
 p.on('response',r=>{if(r.status()>=400)errors.push([r.status(),r.url().slice(0,180)])})
 p.on('request',r=>{if(r.resourceType()==='image')images.push(r.url().split('/').pop())})
 if(mode==='fallback')await p.addInitScript(()=>{
  const original=HTMLCanvasElement.prototype.getContext
  HTMLCanvasElement.prototype.getContext=function(t,...opts){return t==='webgl2'?null:original.call(this,t,...opts)}
 })
 p.setDefaultTimeout(14000)
 await p.goto(url)
 const click=s=>mobile?p.locator(s).first().tap():p.locator(s).first().click()
 const check=async(id,count)=>{
  const area={left:72,right:72,108:108,36:36}[id]
  await p.waitForSelector('.drawing[data-id="'+id+'"]')
  assert.equal(await p.locator('#rooms a').count(),count)
  assert.equal(await p.locator('#plan [data-room]').count(),count)
  assert.equal(await p.locator('.total output').innerText(),area+' м²')
  assert.equal(new URL(p.url()).searchParams.get('stage')||'36',id)
  const links=await p.locator('[data-link],#rooms a').evaluateAll(nodes=>nodes.map(el=>el.href))
  assert.ok(links.every(link=>link.includes('project.html?stage='+id+'&finish=full#')))
 }
 await check('36',3)
 await click('#theme')
 assert.equal(await p.locator('html').getAttribute('data-theme'),mobile?'light':'dark')
 if(mobile){
  await click('#menu')
  await click('#nav a')
  assert.equal(await p.locator('#menu').getAttribute('aria-expanded'),'false')
 }
 await click('.stages [data-pick=left]')
 await check('left',7)
 await p.waitForSelector(mode==='fallback'?'.fallback':'#model canvas')
 if(mode!=='fallback'){
  await click('.marker:not([hidden])')
  await check('108',12)
  await click('#turn')
  await p.waitForFunction(()=>document.querySelector('#turn').textContent.includes('улицы'))
  await click('#reset')
  await click('[data-wing=left]')
  await check('right',8)
  await click('[data-wing=right]')
  await check('36',3)
  if(mode==='desktop'){
   await click('#play')
   await check('right',8)
   await check('108',12)
   await p.waitForSelector('#play[aria-pressed=false]')
  }
 }
 for(const [id,n] of [['36',3],['right',8],['left',7],['108',12]]){
  await click('.options [data-pick="'+id+'"]')
  await check(id,n)
 }
 for(let i=1;i<=3;i++){
  await click('.notes button:nth-of-type('+i+')')
  assert.equal(await p.locator('.notes p:visible').count(),1)
  await p.waitForSelector('#diagram svg')
 }
 await click('details summary')
 assert.equal(await p.locator('details[open]').count(),1)
 await p.locator('footer').scrollIntoViewIfNeeded()
 await p.waitForFunction(()=>[...document.images].every(i=>i.naturalWidth))
 assert.deepEqual([...new Set(images)].sort(),['bor108-evening.webp','starter.webp'])
 for(const width of [320,375,430,700,768,960,1100,1440]){
  await p.setViewportSize({width,height:820})
  assert.equal(await p.evaluate(()=>document.documentElement.scrollWidth),width)
 }
 await p.reload()
 await check('108',12)
 await click('.options [data-pick=right]')
 if(mode==='fallback'){
  await click('.more')
  await p.waitForSelector('#drawing svg')
 }else{
  await click('#plan [data-room="9"] circle')
  await p.waitForURL(/project.html\?stage=right&finish=full#walk\/9$/)
  await p.waitForSelector('#drawing canvas')
 }
 assert.deepEqual(errors,[])
 await p.close()
 console.log('PASS',mode)
}
;(async()=>{
 const b=await chromium.launch({channel:'chrome',headless:true,args:['--enable-gpu']})
 try{for(const mode of ['desktop','mobile','fallback'])await verify(b,mode)}finally{await b.close()}
})()
