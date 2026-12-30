import {build} from 'esbuild'
import {readFileSync as read, writeFileSync as write,copyFileSync,readdirSync} from 'node:fs'
import {fileURLToPath} from 'node:url'
process.chdir(fileURLToPath(new URL('.',import.meta.url)))
const web='../dist/bor/'
for(const file of ['style.css'])copyFileSync(file,web+file)
for(const name of ['main','models']){
 await build({entryPoints:[name==='models'?'studio/render.js':'main.js'],format:'iife',bundle:true,target:'es2021',minify:true,outfile:web+name+'.js'})
}
const source=read('page.html','utf8')
write(web+'index.html',source)
let body=source.replace('<link rel="stylesheet" href="style.css">',()=>'<style>'+read('style.css','utf8')+'</style>')
for(const file of readdirSync(web+'assets')){
 const ext=file.split('.').pop()
 if(!['woff2','jpg','webp'].includes(ext))continue
 const url='data:'+(ext==='woff2'?'font/woff2':ext==='webp'?'image/webp':'image/jpeg')+';base64,'+read(web+'assets/'+file,'base64')
 body=body.replaceAll('assets/'+file,url)
}
const files=readdirSync(web+'assets/motion').filter(f=>f.endsWith('.webp'))
const motion=Object.fromEntries(files.map(f=>[f,'data:image/webp;base64,'+read(web+'assets/motion/'+f,'base64')]))
const frames='<script type="application/json" id="motion-data">'+JSON.stringify(motion)+'</script>'
const script=n=>'<script>'+read(web+n+'.js','utf8').replaceAll('</script','<\\/script')+'</script>'
const credits=['../dist/Lucide-LICENSE.txt','../dist/Three-LICENSE.txt',web+'assets/Manrope-LICENSE.txt'].map(f=>read(f,'utf8')).join('\n')
write('../../Bor-100-Showcase.html',body.replace('<script src="main.js"></script>',()=>frames+script('models')+script('main'))+'<!--'+credits.replaceAll('--','–')+'-->')
