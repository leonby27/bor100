import {interiorsPage} from '../garden/interiors.mjs'
import {lightPack} from '../house108/lighting/pack.mjs'
import {build} from 'esbuild'
import {readFileSync as read, writeFileSync as write,copyFileSync,readdirSync,unlinkSync,existsSync} from 'node:fs'
import {fileURLToPath} from 'node:url'
process.chdir(fileURLToPath(new URL('.',import.meta.url)))
const web='../dist/atelier/',assets=web+'assets/'
const source=f=>read(f,'utf8')
function page(template,home,project,subnav=''){
 let header=source('../site/header.html').replace('{{subnav}}',subnav)
 if(subnav)header=header.replace('{{home}}#plan','#plan')
 return source(template).replace('{{tour}}',()=>source('tour/stage.html')).replace('{{header}}',header).replaceAll('{{home}}',home).replaceAll('{{project}}',project)
}
const shared=source('../site/header.css')
const style=source('style.css')+'\n'+source('tour/stage.css')+'\n'+shared
write('../dist/interiors.html',interiorsPage())
write('../dist/project.html',page('../site/project.html','index.html','',source('../site/subnav.html')))
write('../dist/site.css',shared+'\n'+source('../site/project.css'))
const modules='../dist/modules/'
const previous=existsSync(modules)?readdirSync(modules).filter(name=>/^(?:chunk|graphics|materials|surfaces|(?:left-|right-|starter-)?(?:indirect|shell))-[A-Z0-9]{8}\.js$/.test(name)):[]
const {metafile}=await build({metafile:true,plugins:[lightPack],absWorkingDir:process.cwd(),entryPoints:{bundle:'../app.js'},format:'esm',splitting:true,chunkNames:'modules/[name]-[hash]',bundle:true,target:'es2021',minify:true,outdir:'../dist'})
// Stage-specific chunks can be referenced by another chunk, not the entry point.
for(const name of previous)if(!metafile.outputs[modules+name])unlinkSync(modules+name)
write(web+'style.css',style)
write(web+'index.html',page('page.html','','../project.html'))
const home=page('page.html','','project.html')
 .replaceAll('src="assets/','src="atelier/assets/')
 .replace('href="style.css"','href="atelier/style.css"')
 .replace('src="main.js"','src="atelier/main.js"')
 .replace('<title>',()=>'<script>'+source('../site/legacy.js')+'</script>\n<title>')
write('../dist/index.html',home)
if(process.argv.includes('--project'))process.exit(0)
copyFileSync('../dist/Lucide-LICENSE.txt',assets+'Lucide-LICENSE.txt')
await build({absWorkingDir:process.cwd(),entryPoints:['main.js'],format:'iife',bundle:true,target:'es2021',minify:true,outfile:web+'main.js'})
await build({absWorkingDir:process.cwd(),loader:{'.wasm':'binary'},entryPoints:['tour/show.js'],format:'iife',bundle:true,target:'es2021',minify:true,outfile:web+'house.js'})
const b64=f=>read(assets+f,'base64')
const frames=Object.fromEntries(readdirSync(assets+'frames').filter(f=>f.endsWith('.webp')).map(f=>[f,b64('frames/'+f)]))
const html=page('page.html','','Bor-100.html').replace('<link rel="stylesheet" href="style.css">',()=>'<style>'+style+'</style>').replace(/assets\/([\w./-]+\.(jpg|webp|woff2))/g,(_,f,ext)=>'data:'+({jpg:'image/jpeg',webp:'image/webp',woff2:'font/woff2'}[ext])+';base64,'+b64(f))
const data='<script type="application/json" id="sequences">'+JSON.stringify(frames)+'</script>'
const js='<script>'+source(web+'house.js').replaceAll('</script','<\\/script')+'</script><script>'+read(web+'main.js','utf8').replaceAll('</script','<\\/script')+'</script>'
const licenses=['Lucide','Inter','Three'].map(s=>read('../dist/'+s+'-LICENSE.txt','utf8')).join('\n')
write('../../Bor-100-Atelier.html',html.replace('<script src="main.js"></script>',()=>data+js)+'<!--'+licenses.replaceAll('--','–')+'-->')
await import('../garden/build.mjs')
