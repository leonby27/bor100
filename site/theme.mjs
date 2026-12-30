import {readFileSync} from 'node:fs'

const source=file=>readFileSync(new URL(file,import.meta.url),'utf8')
export const themeCSS=source('theme.css')
const toggle=`<button id="theme" type="button" aria-label="Тёмная тема" aria-pressed="false">
 <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
  <path d="M20.8 13.4a9 9 0 0 1-10.2-10.2 9 9 0 1 0 10.2 10.2Z"/>
  <g><circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M4.93 4.93l1.42 1.42m11.3 11.3 1.42 1.42M4.93 19.07l1.42-1.42m11.3-11.3 1.42-1.42"/></g>
 </svg>
</button>`

// Resolve the palette before loading styles, including in the standalone HTML.
export function themed(html){
 return html.replace('{{theme}}',toggle).replace('<title>',()=>`<meta name="theme-color" content="#f8f8f4">
<script>${source('theme.js')}</script>
<title>`)
}
