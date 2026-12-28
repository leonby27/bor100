import {buildings,paths,orchard,planPoint,planRect,jetty,home,porch,terrace,pond} from './layout.js'

// The room and site maps share coordinates and heading, with the road below.
export const siteBox=planRect([0,0,42,52]).join(' ')
export function gardenMap(){
  const rect=(bounds,fill,rx=25)=>{
    const [x,z,w,d]=planRect(bounds)
    return `<rect x="${x}" y="${z}" width="${w}" height="${d}" rx="${rx}" fill="${fill}"/>`
  }
  const label=(n,e,title,fill='#fff')=>{
    const [x,z]=planPoint(n,e)
    return `<text x="${x}" y="${z}" text-anchor="middle" dominant-baseline="central" fill="${fill}" font-weight="600" font-size="192">${title}</text>`
  }
  const [x,z]=planPoint(...pond)
  return `<g class="site-map">
    ${rect([0,0,40,50],'#dce7cd',75)}
    ${paths.map(curve=>`<polyline points="${curve.map(p=>planPoint(...p).join(',')).join(' ')}" fill="none" stroke="#fff9ee" stroke-width="106" stroke-linejoin="round"/>`).join('')}
    ${orchard.map(([n,e,h])=>Math.abs(n)<20?`<circle cx="${planPoint(n,e)[0]}" cy="${planPoint(n,e)[1]}" r="${h*37}" fill="#9eb88c"/>`:'').join('')}
    <ellipse cx="${x}" cy="${z}" rx="${pond[2]*100}" ry="${pond[3]*100}" fill="#82bcc0"/>
    ${rect(jetty,'#a7815d')}
    ${rect([7.6,-7.6,6.92,6.92],'#c6a584',346)}
    ${rect([7.6,-7.6,2.36,2.36],'#76553b',118)}
    ${rect([5,17.4,7.6,5.8],'#9caaa2')}
    ${rect(home,'#465753')+rect(terrace,'#b48e66')+rect(porch,'#b48e66')}
    ${label(home[0],home[1],'Дом')}
    ${label(porch[0],20.8,'Вход','#40573a')}
    ${buildings.map(({rect:r},i)=>rect(r,'#78614b')+label(r[0],r[1],i+1)).join('')}
    ${label(10.55,2.8,'Пруд','#1d4b52')}
  </g>`
}
