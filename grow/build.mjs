import {execFileSync} from 'node:child_process'
import {cpSync,readFileSync,writeFileSync,mkdirSync} from 'node:fs'
import {fileURLToPath} from 'node:url'
import {createHash} from 'node:crypto'
import {build} from 'esbuild'
import {works,reviews} from './portfolio.mjs'
import {themeCSS,themed} from '../site/theme.mjs'

const dir=fileURLToPath(new URL('.',import.meta.url))
const dest=dir+'../dist/grow/'
mkdirSync(dest,{recursive:true})
cpSync(dir+'works',dest+'works',{recursive:true})
const data=['36','left','right','108'].map(id=>JSON.parse(execFileSync(process.execPath,['data.mjs','--stage='+id],{cwd:dir})))
const plans=data.map(({stage,span,left,svg})=>
 '<template id="floor-'+stage+'"><svg xmlns="http://www.w3.org/2000/svg" viewBox="'+[left-32,-370,span+64,1210].join(' ')+'" aria-label="План помещений">'+svg+'</svg></template>').join('')
const stages=Object.fromEntries(data.map(({stage,svg,walls,...spec})=>[stage,spec]))
const compile=async file=>{
 const result=await build({absWorkingDir:dir,entryPoints:[file+'.js'],define:{
  BOR_STAGES:JSON.stringify(stages),
  BOR_WALLS:JSON.stringify(Object.fromEntries(data.map(({stage,walls})=>[stage,walls]))),
  ...(file==='home-model'?{'location.search':"''"}:{})
 },format:'iife',bundle:true,target:'es2021',minify:true,write:false})
 return result.outputFiles[0].text
}
const save=(name,text)=>{
 writeFileSync(dest+name,text)
 return name+'?v='+createHash('sha256').update(text).digest('hex').slice(0,10)
}
const source=name=>readFileSync(dir+name,'utf8')
const style=save('style.css',themeCSS+'\n'+source('style.css').replace('{{blocks}}',source('blocks.css')))
const model=save('model.js',await compile('model'))
const app=save('main.js',await compile('archive'))
const logo=readFileSync(dir+'../site/header.html','utf8').match(/<a [^>]+class="logo".*?<\/a>/)[0]
 .replace('{{home}}#top','../').replace('</svg>',Array.from({length:9},(_,j)=>{
  const h=40-3.45*Math.abs(4-j)
  return `<rect fill="currentColor" x="${5*j+.5}" y="${41-h}" width="3.7" height="${h}"/>`
 }).join('')+'</svg>')
const html=themed(readFileSync(dir+'page.html','utf8'))
 .replaceAll('{{logo}}',logo).replace('{{style}}',style).replace('{{app}}',app).replace('{{model}}',model)
 .replace('{{plans}}',()=>plans)
writeFileSync(dest+'index.html',html)

// Assemble the main site from the same sections as the two standalone editions.
const workshop=source('../atelier/page.html'),growth=source('page.html')
function section(template,id){
 const result=template.match(new RegExp('<section [^>]*id="'+id+'"[^>]*>[\\s\\S]*?</section>'))
 if(!result)throw new Error('Missing section '+id)
 return result[0]
}
const homeModel=save('home-model.js',(await compile('home-model')).replace(/[ \t]+$/gm,''))
const homeJS=save('home.js',await compile('home'))
const homeCSS=save('home.css',source('home.css').replace('{{blocks}}',source('blocks.css'))+'\n'+source('portfolio.css'))
const header=source('../site/header.html').replace('{{subnav}}','').replaceAll('{{home}}','')
 .replace('href="#bureau">Мастерская','href="#compare">Варианты')
 .replace('href="#plan">План','href="#plans">Планировки')
 .replace('href="{{project}}#3d"','data-link="3d" href="project.html?stage=36#3d"')
 .replace('href="#work">Производство','href="#works">Работы')
 .replace('href="#calendar">Сроки','href="#reviews">Отзывы')
 .replace('href="#price">Цена','href="#faq">Вопросы')
const parts={
 works,reviews,header,homeJS,homeCSS,legacy:source('../site/legacy.js'),floors:plans,
 atelierCSS:createHash('sha256').update(source('../dist/atelier/style.css')).digest('hex').slice(0,10),
 icons:growth.slice(growth.indexOf('<svg width="0"'),growth.indexOf('<header')),
 hero:workshop.match(/<figure class="hero">[\s\S]*?<\/figure>/)[0],
 grow:section(growth,'grow').replace('{{model}}','grow/'+homeModel),
 plans:section(growth,'plans').replaceAll('../project.html','project.html')
  .replace('Что внутри?', 'План дома')
  .replace('<div class="layout">','<div class="plan-cost"><span></span><a href="#price">Открыть смету <i data-lucide="arrow-down-right"></i></a></div><div class="layout">')
  .replace('Войти в дом ', 'Пройти по комнатам '),
 site:section(growth,'site'),faq:section(growth,'faq'),
 tour:source('../atelier/tour/stage.html'),
 bureau:section(workshop,'bureau')
  .replace(/<p>.*?<\/p>/,'<p>Где хочется завтракать на солнце? Из какого окна будет видно сад? Сначала мы размещаем на участке весь дом, даже если в этом году вы строите только центральный модуль. Так мы оставляем место для будущих комнат и подъезда машины с панелями.</p>')
  .replace('href="#meeting">Что обсудим до договора','href="#work">Как готовят панели'),
 work:section(workshop,'work'),route:section(workshop,'route').replace('детали наружных стен','детали наружных стен «Бор 108»'),
 calendar:section(workshop,'calendar').replace('К расчёту','Цена контура')
  .replace('Когда можно<br>забрать ключи?', 'Сроки по этапам')
  .replace('<div class="timeline">','<p id="calendar-note" role="status"></p><div class="timeline">'),
 footer:workshop.slice(workshop.indexOf('<footer'),workshop.indexOf('<script src="main.js"'))
}
const home=source('home.html').replace(/{{(\w+)}}/g,(_,name)=>{
 if(!parts[name])throw new Error('Missing home fragment '+name)
 return parts[name].replaceAll('="assets/','="atelier/assets/')
})
writeFileSync(dest+'../index.html',themed(home))
