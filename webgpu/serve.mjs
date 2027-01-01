import http from 'node:http'
import {createHash} from 'node:crypto'
import {gzip} from 'node:zlib'
import {promisify} from 'node:util'
import {build} from 'esbuild'
import {fileURLToPath} from 'node:url'
import {readFile} from 'node:fs/promises'
import path from 'node:path'

const compress=promisify(gzip)
const dir=fileURLToPath(new URL('.',import.meta.url))
const port=Number(process.env.PORT||8431)
const mime={html:'text/html; charset=utf-8',js:'text/javascript',css:'text/css',jpg:'image/jpeg',woff2:'font/woff2',png:'image/png',webp:'image/webp',mp4:'video/mp4',pdf:'application/pdf',zip:'application/zip',svg:'image/svg+xml'}
async function bundle(){
  const {outputFiles}=await build({entryPoints:[dir+'main.js'],bundle:true,minify:true,format:'esm',target:'es2022',write:false})
  return outputFiles[0].contents
}
// The offline page contains exactly the same embedded texture and lighting data.
// Generate it on request instead of keeping a second copy in the workspace.
async function offline(){
  const asset=(file,encoding='utf8')=>readFile(path.join(dir,'../dist',file),encoding)
  const js=Buffer.from(await bundle()).toString('utf8').replaceAll('</script','<\\/script')
  let css=await readFile(dir+'style.css','utf8')
  for(const lang of ['latin','cyrillic']){
    const font='inter-'+lang+'-wght-normal.woff2'
    css=css.replace('/original/'+font,'data:font/woff2;base64,'+await asset(font,'base64'))
  }
  const texts=await Promise.all(['Three','Lucide','Inter'].map(n=>asset(n+'-LICENSE.txt')))
  const html=(await readFile(dir+'index.html','utf8'))
    .replace('<link rel="stylesheet" href="style.css">',()=>'<style>'+css+'</style>')
    .replace('<a id="compare"', '<a hidden id="compare"')
    .replace('<script type="module" src="lab.js"></script>',()=>'<script type="module">'+js+'</script>')
  return Buffer.from(html+'<!--'+texts.join('\n').replaceAll('--','–')+'-->')
}
const server=http.createServer(async(req,res)=>{
  try{
    const url=new URL(req.url,'http://localhost')
    const name=url.pathname.slice(1)
    if(name==='vr'||name==='vr/'){
      res.writeHead(302,{Location:'/project.html'+url.search+'#walk/vr'})
      return res.end()
    }
    if(['lab','original','atelier','bor'].includes(name)){
      res.writeHead(302,{Location:'/'+name+'/'})
      return res.end()
    }
    const lab=name.startsWith('lab/')
    const local=name.replace(/^(lab|original)\//,'')
    const relative=local+(url.pathname.endsWith('/')?'index.html':'')
    const base=lab?dir:path.resolve(dir,'../dist')
    if(!/^[a-zA-Z0-9._/-]+$/.test(relative)||relative.includes('..')||relative.startsWith('/'))throw Error()
    const download=name==='Bor-100-WebGPU.html'
    let content=download?await offline():lab&&relative==='lab.js'?await bundle():await readFile(path.join(base,relative))
    const type=mime[relative.split('.').pop()]||'application/octet-stream'
    const etag='W/"'+createHash('sha256').update(content).digest('base64url')+'"'
    res.setHeader('Cache-Control','private, no-cache')
    res.setHeader('ETag',etag)
    res.setHeader('Vary','Accept-Encoding')
    if(req.headers['if-none-match']===etag){
      res.writeHead(304)
      return res.end()
    }
    if(type==='video/mp4'){
      res.setHeader('Accept-Ranges','bytes')
      const range=/^bytes=(\d+)-(\d*)$/.exec(req.headers.range||'')
      if(range){
        const size=content.length,start=Number(range[1])
        const end=range[2]?Math.min(Number(range[2]),size-1):size-1
        if(start>end){
          res.writeHead(416,{'Content-Range':'bytes */'+size})
          return res.end()
        }
        res.writeHead(206,{'Content-Type':type,'Content-Range':'bytes '+start+'-'+end+'/'+size,'Content-Length':end-start+1})
        return res.end(content.subarray(start,end+1))
      }
    }
    if(download)res.setHeader('Content-Disposition','attachment; filename="Bor-100-WebGPU.html"')
    if(type.startsWith('text/')&&/\bgzip\b/.test(req.headers['accept-encoding']||'')){
      content=await compress(content)
      res.setHeader('Content-Encoding','gzip')
    }
    res.writeHead(200,{'Content-Type':type,'Content-Length':content.length})
    res.end(content)
  }catch(e){res.writeHead(404);res.end('Missing resource')}
})
server.listen(port,'127.0.0.1',()=>console.log('Бор 100 · http://127.0.0.1:'+port+'/'))
