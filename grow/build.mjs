import {execFileSync} from 'node:child_process'
import {readFileSync,writeFileSync,mkdirSync} from 'node:fs'
import {fileURLToPath} from 'node:url'
import {createHash} from 'node:crypto'
import {build} from 'esbuild'
import {themeCSS,themed} from '../site/theme.mjs'

const dir=fileURLToPath(new URL('.',import.meta.url))
const dest=dir+'../dist/grow/'
mkdirSync(dest,{recursive:true})
const data=['36','left','right','108'].map(id=>JSON.parse(execFileSync(process.execPath,['data.mjs','--stage='+id],{cwd:dir})))
const plans=data.map(({stage,span,left,svg})=>
 '<template id="floor-'+stage+'"><svg xmlns="http://www.w3.org/2000/svg" viewBox="'+[left-32,-370,span+64,1185].join(' ')+'" aria-label="План помещений">'+svg+'</svg></template>').join('')
const stages=Object.fromEntries(data.map(({stage,svg,...spec})=>[stage,spec]))
const compile=async file=>{
 const result=await build({absWorkingDir:dir,entryPoints:[file+'.js'],define:{BOR_STAGES:JSON.stringify(stages)},format:'iife',bundle:true,target:'es2021',minify:true,write:false})
 return result.outputFiles[0].text
}
const save=(name,text)=>{
 writeFileSync(dest+name,text)
 return name+'?v='+createHash('sha256').update(text).digest('hex').slice(0,10)
}
const style=save('style.css',themeCSS+'\n'+readFileSync(dir+'style.css','utf8'))
const model=save('model.js',await compile('model'))
const app=save('main.js',await compile('main'))
const logo=readFileSync(dir+'../site/header.html','utf8').match(/<a [^>]+class="logo".*?<\/a>/)[0]
 .replace('{{home}}#top','../').replace('</svg>',Array.from({length:9},(_,j)=>{
  const h=40-3.45*Math.abs(4-j)
  return `<rect fill="currentColor" x="${5*j+.5}" y="${41-h}" width="3.7" height="${h}"/>`
 }).join('')+'</svg>')
const html=themed(readFileSync(dir+'page.html','utf8'))
 .replaceAll('{{logo}}',logo).replace('{{style}}',style).replace('{{app}}',app).replace('{{model}}',model)
 .replace('{{plans}}',()=>plans)
writeFileSync(dest+'index.html',html)
