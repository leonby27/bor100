// Bundle the same project as one offline HTML file, including the gallery.
import {build} from 'esbuild'
import {fileURLToPath} from 'node:url'
import {readFileSync,writeFileSync} from 'node:fs'
const dist=new URL('../dist/',import.meta.url)
const read=(file,encoding='utf8')=>readFileSync(new URL(file,dist),encoding)
const data=(name,type)=>'data:'+type+';base64,'+read(name,'base64')
let page=read('project.html').replaceAll('index.html#','Bor-100-Atelier.html#').replace(/\?v=[a-z0-9_-]+/gi,'')
for(const name of ['style','assembly','manual','site']){
 let css=read(name+'.css')
 for(const font of ['inter-latin-wght-normal.woff2','inter-cyrillic-wght-normal.woff2']){
   css=css.replaceAll(font,data(font,'font/woff2'))
 }
 page=page.replace('<link rel="stylesheet" href="'+name+'.css">',()=>'<style>'+css+'</style>')
}
// file:// cannot fetch module chunks. Inline both renderers in the offline edition.
const result=await build({entryPoints:[fileURLToPath(new URL('../app.js',import.meta.url))],
  format:'iife',bundle:true,target:'es2021',minify:true,write:false})
let app=result.outputFiles[0].text
for(const [file,type] of [['B100-E1.pdf','application/pdf'],['B100-E1.zip','application/zip']]){
 app=app.replaceAll(file,data(file,type))
}
for(const file of ['01-site.png','02-west.png','03-garden.png','04-reverse.png','interior.jpg']){
 app=app.replaceAll(file,data(file,file.endsWith('.png')?'image/png':'image/jpeg'))
}
page=page.replace(/<script type="module" id="project-entry">[\s\S]*?<\/script>/,()=>'<script>'+app.replaceAll('</script','<\\/script')+'</script>')
const credits=['Inter','Three','Lucide'].map(k=>read(k+'-LICENSE.txt')).join('\n')
writeFileSync(new URL('../../Bor-100.html',import.meta.url),page+'<!--'+credits.replaceAll('--','–')+'-->')
if(process.argv.includes('--assembly')){
 const entry=page.replace('<body>',`<body><script>if(!location.hash)history.replaceState(null,'','#assembly/1')</script>`)
  .replace('<title>Бор 100 · Проект СИП-дома</title>','<title>Бор 100 · Сборка в 3D</title>')
 writeFileSync(new URL('../../Bor-100-Assembly.html',import.meta.url),entry+'<!--'+credits.replaceAll('--','–')+'-->')
}

if(process.argv.includes('--walk')){
 const entry=page.replace('<body>',`<body><script>if(!location.hash)history.replaceState(null,'','#walk/living')</script>`)
 writeFileSync(new URL('../../Bor-100-Walk.html',import.meta.url),entry+'<!--'+credits.replaceAll('--','–')+'-->')
}

if(process.argv.includes('--editor')){
 const entry=page.replace('<body>',`<body><script>if(!location.hash)history.replaceState(null,'','#walk/edit')</script>`)
 writeFileSync(new URL('../../Bor-108-Editor.html',import.meta.url),entry+'<!--'+credits.replaceAll('--','–')+'-->')
}
