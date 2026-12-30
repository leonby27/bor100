import {themeCSS,themed} from '../site/theme.mjs'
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
 header=header.replace('{{home}}#plan',subnav?'#plan':'{{project}}#plan')
 return themed(source(template).replace('{{tour}}',()=>source('tour/stage.html')).replace('{{header}}',header).replaceAll('{{home}}',home).replaceAll('{{project}}',project))
}
const shared=themeCSS+'\n'+source('../site/header.css')
const style=source('style.css')+'\n'+source('tour/stage.css')+'\n'+shared
const landing=process.argv.includes('--landing')
if(!landing){
 write('../dist/interiors.html',interiorsPage())
 write('../dist/project.html',page('../site/project.html','index.html','',source('../site/subnav.html')))
 write('../dist/site.css',shared+'\n'+source('../site/project.css'))
 const modules='../dist/modules/'
 const previous=existsSync(modules)?readdirSync(modules).filter(name=>/^(?:chunk|graphics|materials|surfaces|(?:left-|right-|starter-)?(?:indirect|shell))-[A-Z0-9]{8}\.js$/.test(name)):[]
 const {metafile}=await build({metafile:true,plugins:[lightPack],absWorkingDir:process.cwd(),entryPoints:{bundle:'../app.js'},format:'esm',splitting:true,chunkNames:'modules/[name]-[hash]',bundle:true,target:'es2021',minify:true,outdir:'../dist'})
 // Stage-specific chunks can be referenced by another chunk, not the entry point.
 for(const name of previous)if(!metafile.outputs[modules+name])unlinkSync(modules+name)
}
write(web+'style.css',style)
const versioned=html=>html.replace('style.css"','style.css?v=108-site20"').replace('main.js"','main.js?v=108-site20"')
write(web+'index.html',versioned(page('page.html','','../project.html')))
const home=page('page.html','','project.html')
 .replaceAll('src="assets/','src="atelier/assets/')
 .replaceAll('data-poster="assets/','data-poster="atelier/assets/')
 .replace('href="style.css"','href="atelier/style.css"')
 .replace('src="main.js"','src="atelier/main.js"')
 .replace('<title>',()=>'<script>'+source('../site/legacy.js')+'</script>\n<title>')
write('../dist/index.html',versioned(home))
if(process.argv.includes('--project'))process.exit(0)
copyFileSync('../dist/Lucide-LICENSE.txt',assets+'Lucide-LICENSE.txt')
await build({absWorkingDir:process.cwd(),entryPoints:['main.js'],format:'iife',bundle:true,target:'es2021',minify:true,outfile:web+'main.js'})
await build({absWorkingDir:process.cwd(),define:{'location.search':"''"},entryPoints:['tour/show.js'],format:'iife',bundle:true,target:'es2021',minify:true,outfile:web+'house.js'})
const b64=f=>read(assets+f,'base64')
const html=page('page.html','','Bor-100.html').replace('<link rel="stylesheet" href="style.css">',()=>'<style>'+style+'</style>').replace(/assets\/([\w./-]+\.(jpg|webp|woff2|mp4))/g,(_,f,ext)=>'data:'+({mp4:'video/mp4',jpg:'image/jpeg',webp:'image/webp',woff2:'font/woff2'}[ext])+';base64,'+b64(f))
const js='<script>'+source(web+'house.js').replaceAll('</script','<\\/script')+'</script><script>'+read(web+'main.js','utf8').replaceAll('</script','<\\/script')+'</script>'
const licenses=['Lucide','Inter','Three'].map(s=>read('../dist/'+s+'-LICENSE.txt','utf8')).join('\n')
write('../../Bor-100-Atelier.html',html.replace('<script src="main.js"></script>',()=>js)+'<!--'+licenses.replaceAll('--','–')+'-->')
if(!landing)await import('../garden/build.mjs')
await import('../grow/build.mjs')
