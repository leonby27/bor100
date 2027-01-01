import {fire,lotWidth,lotDepth,edge,carport,drive,greenhouse,beds,buildings,paths,orchard,planPoint,planRect,jetty,footprint as home,porch,frontStep,terrace,pond} from './layout.js'

// The room and site maps share coordinates and heading, with the road below.
export const siteBox=planRect([0,0,lotWidth+2,lotDepth+2]).join(' ')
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
    ${rect([0,0,lotWidth,lotDepth],'#dce7cd',75)}
    ${paths.map(curve=>`<polyline points="${curve.map(p=>planPoint(...p).join(',')).join(' ')}" fill="none" stroke="#fff9ee" stroke-width="106" stroke-linejoin="round"/>`).join('')}
    ${orchard.map(([n,e,h])=>Math.abs(n)<edge?`<circle cx="${planPoint(n,e)[0]}" cy="${planPoint(n,e)[1]}" r="${h*37}" fill="#9eb88c"/>`:'').join('')}
    <ellipse cx="${x}" cy="${z}" rx="${pond[2]*100}" ry="${pond[3]*100}" fill="#82bcc0"/>
    ${rect(jetty,'#a7815d')}
    ${rect([...fire,6.92,6.92],'#c6a584',346)}
    ${rect([...fire,2.36,2.36],'#76553b',118)}
    ${rect(drive,'#d7c6a9')+rect(carport,'#778789')}
    ${rect(greenhouse,'#a8c9bc')+beds.map(r=>rect(r,'#879957')).join('')}
    ${label(carport[0],carport[1],'Авто')}
    ${rect(home,'#465753')+rect(terrace,'#b48e66')+rect(porch,'#b48e66')+rect(frontStep,'#caa882',5)}
    ${label(home[0],home[1],'Дом')}
    ${label(frontStep[0],frontStep[1]+1.6,'Вход','#40573a')}
    ${buildings.map(({rect:r},i)=>rect(r,'#78614b')+label(r[0],r[1],i+1)).join('')}
    ${label(pond[0]+.65,pond[1],'Пруд','#1d4b52')}
  </g>`
}
