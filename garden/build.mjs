// Bundle the same project as one offline HTML file, including the gallery.
import {readFileSync,writeFileSync} from 'node:fs'
const dist=new URL('../dist/',import.meta.url)
const read=(file,encoding='utf8')=>readFileSync(new URL(file,dist),encoding)
const data=(name,type)=>'data:'+type+';base64,'+read(name,'base64')
let page=read('index.html').replace(/\?v=[a-z0-9_-]+/gi,'')
for(const name of ['style','assembly','manual']){
 let css=read(name+'.css')
 for(const font of ['inter-latin-wght-normal.woff2','inter-cyrillic-wght-normal.woff2']){
   css=css.replaceAll(font,data(font,'font/woff2'))
 }
 page=page.replace('<link rel="stylesheet" href="'+name+'.css">',()=>'<style>'+css+'</style>')
}
let app=read('bundle.js')
for(const file of ['01-site.png','02-west.png','03-garden.png','04-reverse.png','interior.jpg']){
 app=app.replaceAll(file,data(file,file.endsWith('.png')?'image/png':'image/jpeg'))
}
page=page.replace('<script src="bundle.js"></script>',()=>'<script>'+app.replaceAll('</script','<\\/script')+'</script>')
const credits=['Inter','Three','Lucide'].map(k=>read(k+'-LICENSE.txt')).join('\n')
writeFileSync(new URL('../../Bor-100.html',import.meta.url),page+'<!--'+credits.replaceAll('--','–')+'-->')
