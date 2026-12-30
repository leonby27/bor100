// Rebuild the silent, seekable landing clips from the original render sequence.
import {execFileSync} from 'node:child_process'
import {readFileSync} from 'node:fs'
import {fileURLToPath} from 'node:url'

const cwd=fileURLToPath(new URL('../dist/atelier/assets/',import.meta.url))
const css=readFileSync(new URL('./style.css',import.meta.url),'utf8')
for(const [i,rate,section,suffix=""] of [[1,'1900/119','mill'],[2,'145/9','haul'],[2,'145/9','haul','-dark']]){
 if(process.argv.includes('--dark')&&!suffix)continue
 // H.264 drops WebP alpha. Composite in RGB first to retain the soft shadows
 // and antialiased edges, using the same background as the poster on the page.
 const selector=(suffix?'\\[data-theme=dark\\] ':'')+'\\.'+section
 const color=css.match(new RegExp(selector+'\\s*\\{[^}]*?background:\\s*#([0-9a-f]{6})\\b','i'))?.[1]
 if(!color)throw Error('Missing solid background for .'+section)
 execFileSync(process.env.FFMPEG||'ffmpeg',[
  '-hide_banner','-loglevel','error','-y','-framerate',rate,'-i','frames/'+i+'-%d.webp',
  '-filter_complex','color=c=0x'+color+':s=1152x800:r='+rate+',format=rgb24[bg];'+
    '[bg][0:v]overlay=shortest=1:format=rgb,scale=out_color_matrix=bt709,format=yuv420p',
  '-colorspace','bt709','-color_primaries','bt709','-color_trc','iec61966-2-1','-an','-c:v','libx264','-preset','slow','-crf','21',
  '-g','12','-movflags','+faststart','scene-'+i+suffix+'.mp4'
 ],{cwd,stdio:'inherit'})
}
