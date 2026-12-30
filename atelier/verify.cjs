const {chromium}=require(process.env.PLAYWRIGHT_MODULE||'playwright-core'),assert=require('node:assert/strict'),fs=require('fs')
process.chdir(__dirname)
;(async()=>{const browser=await chromium.launch({channel:'chrome',headless:true,args:['--enable-unsafe-swiftshader']})
try{for(const mobile of [false,true]){
 const p=await browser.newPage({viewport:mobile?{width:390,height:844}:{width:1400,height:855},offline:true,hasTouch:mobile,isMobile:mobile,reducedMotion:mobile?'reduce':'no-preference'})
 const errors=[]
 p.on('pageerror',e=>errors.push(e.message.slice(0,200)))
 p.on('requestfailed',r=>errors.push(r.url().slice(0,120)))
 p.setDefaultTimeout(7500)
 const base=process.cwd()+(mobile?'/../dist/atelier/index.html':'/../../Bor-100-Atelier.html')
 await p.goto(require('url').pathToFileURL(base).href)
 await p.evaluate(()=>document.fonts.ready)
 const click=s=>p.locator(s).first().click(),show=s=>p.locator(s).first().evaluate(el=>el.scrollIntoView({block:'center',behavior:'instant'}))
 const shot=t=>process.env.SHOTS?p.screenshot({path:process.env.SHOTS+'/'+t+(mobile?'m':'d')+'.jpg',quality:94}):undefined
 const download=async s=>{const wait=p.waitForEvent('download');await click(s);return fs.readFileSync(await(await wait).path(),'utf8')}
 await p.waitForTimeout(740);await shot('start')
 const theme=async dark=>{
  assert.equal(await p.locator('#theme').getAttribute('aria-pressed'),String(dark))
  assert.equal(await p.locator('html').getAttribute('data-theme'),dark?'dark':'light')
 }
 await theme(false)
 await p.emulateMedia({colorScheme:'dark'})
 await p.waitForSelector('.hero[data-look="2"]')
 await theme(true)
 await click('#theme')
 await theme(false)
 assert.equal(await p.locator('.hero').getAttribute('data-look'),'0')
 await click('.modes button:nth-child(2)')
 await click('#theme')
 await theme(true)
 assert.equal(await p.locator('.hero').getAttribute('data-look'),'1')
 await p.emulateMedia({colorScheme:'light'})
 await p.reload()
 await theme(true)
 assert.equal(await p.locator('.hero').getAttribute('data-look'),'2')
 assert.ok(await p.locator('video').evaluateAll(v=>v.every(el=>!el.src)))
 if(mobile)await click('#theme')
 if(mobile){await click('#menu');await click('nav a');assert.equal(await p.locator('#menu').getAttribute('aria-expanded'),'false')}
 await show('#bureau');await p.waitForTimeout(1820);await shot('about')
 await click('#team');await click('#see')
 for(const id of ['work','route']){
  const sel='#'+id
  await show(sel);await p.waitForTimeout(580)
  const slider=p.locator(sel+' input'),val=await slider.inputValue()
  await p.waitForTimeout(455)
  if(!mobile)assert.notEqual(await slider.inputValue(),val)
  else assert.equal(await slider.inputValue(),val)
  const frame=id==='work'?54:30
  await slider.evaluate((el,v)=>{el.value=v;el.dispatchEvent(new Event('input'))},frame)
  await p.waitForFunction(sel=>{
   const v=document.querySelector(sel+' video')
   return v.readyState>=2&&!v.seeking&&v.paused
  },sel)
  const video=p.locator(sel+' video')
  assert.equal(await video.evaluate(el=>el.videoWidth),1152)
  // The standalone data URLs allow canvas sampling even when offline.
  if(!mobile){
   const delta=await video.evaluate(v=>{
    const ctx=document.createElement('canvas').getContext('2d')
    ctx.fillStyle=getComputedStyle(v.closest('.scene')).backgroundColor
    ctx.fillRect(0,0,1,1)
    ctx.drawImage(v,12,12,1,1,1,0,1,1)
    const data=ctx.getImageData(0,0,2,1).data
    return Math.max(...[0,1,2].map(i=>Math.abs(data[i]-data[i+4])))
   })
   assert.ok(delta<=6,id+' video background differs from the section by '+delta)
  }
  await click(sel+' figcaption button');await p.waitForTimeout(500)
  assert.notEqual(await slider.inputValue(),String(frame))
  if(id==='work'){await click('#passport');assert.ok(await p.locator('.wallMap').isVisible());await click('.close')}
 }
 await show('#calendar')
 for(let i=0;i<3;i++){
  await click('.switches button:nth-child('+(i+1)+')')
  assert.equal(await p.locator('[data-weeks]').innerText(),String(12+4*i))
  assert.equal(await p.locator('.phase:not(.off)').count(),5+i)
  assert.ok(await p.locator('input[name=pack]').nth(i).isChecked())
 }
 await show('#price')
 for(const i of [1,2,0])for(const opt of [[],[0],[1],[0,1]]){
  await p.evaluate(([i,opt])=>{
   document.querySelectorAll('input[name=pack]')[i].click()
   document.querySelectorAll('input[name=extra]').forEach((el,j)=>{if(el.checked!==opt.includes(j))el.click()})
  },[i,opt])
  const total=[104800,139500,165800][i]+opt.reduce((a,j)=>a+[6800,9500][j],0)
  assert.equal(await p.locator('output').evaluate(e=>+e.innerText.replace(/\D/g,'')),total)
  assert.equal(await p.locator('.legend span').evaluateAll(nodes=>nodes.reduce((n,el)=>n+Number(el.innerText.replace(/\D/g,'')),0)),total)
 }
 await click('#estimate')
 assert.ok((await download('#save')).replace(/\s/g,'').includes('121100'))
 await click('.close');await click('.brief')
 await p.locator('select').selectOption({index:1})
 await p.locator('textarea').fill('Логойск')
 assert.ok((await download('#save')).includes('Логойск'))
 await click('.close')
 for(const w of [320,375,430,768,930,1024,1180,1440]){
  await p.setViewportSize({width:w,height:w<600?760:890})
  const metrics=await p.evaluate(()=>[innerWidth,document.documentElement.scrollWidth,document.querySelector('#packages').offsetWidth])
  assert.equal(metrics[0],metrics[1])
  assert.ok(metrics[2]>w*(w<740?.86:.385))
 }
 await p.setViewportSize(mobile?{width:390,height:844}:{width:1400,height:855})
 await click('.project-link')
 await p.waitForSelector('#drawing svg')
 assert.ok(p.url().endsWith('#plan'))
 assert.equal(p.context().pages().length,1)
 assert.ok(await p.locator('.site-head').isVisible())
 await click(mobile?'.site-head .logo':'.to-house')
 await p.waitForSelector('#project')
 assert.ok(p.url().endsWith(mobile?'#top':'#project'))
 assert.deepEqual(errors,[]);await p.close();console.log('PASS',mobile)
}}finally{await browser.close()}})()
