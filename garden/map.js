import {buildings,paths,orchard,planPoint,planRect,jetty} from './layout.js'

// Match the overview from the road. West is up and the pond is on the right.
export function gardenMap(){
  const rect=(bounds,fill,rx=25)=>{
    const [x,z,w,d]=planRect(bounds)
    return `<rect x="${x}" y="${z}" width="${w}" height="${d}" rx="${rx}" fill="${fill}"/>`
  }
  const label=(x,z,title,fill='#fff')=>`<text transform="rotate(180 ${x} ${z})" x="${x}" y="${z}" text-anchor="middle" dominant-baseline="central" fill="${fill}" font-weight="600" font-size="192">${title}</text>`
  return `<g class="site-map" transform="rotate(180 -25 1800)">
    ${rect([0,0,40,50],'#dce7cd',75)}
    ${paths.map(curve=>`<polyline points="${curve.map(p=>planPoint(...p).join(',')).join(' ')}" fill="none" stroke="#fff9ee" stroke-width="106" stroke-linejoin="round"/>`).join('')}
    ${orchard.map(([n,e,h])=>Math.abs(n)<20?`<circle cx="${planPoint(n,e)[0]}" cy="${planPoint(n,e)[1]}" r="${h*37}" fill="#9eb88c"/>`:'').join('')}
    <ellipse cx="-1015" cy="1530" rx="612" ry="531" fill="#82bcc0"/>
    ${rect(jetty,'#a7815d')}
    <circle cx="-785" cy="2560" r="346" fill="#c6a584"/>
    <circle cx="-785" cy="2560" r="118" fill="#76553b"/>
    ${rect([5,17.4,7.6,5.8],'#9caaa2')}
    ${rect([-6.5,14,12.5,8],'#465753')}
    ${rect([-10,8.7,4.9,2.6],'#b48e66')}
    ${label(625,400,'Дом')}
    ${label(458,-456,'Вход','#40573a')}
    ${buildings.map(({rect:r},i)=>rect(r,'#78614b')+label(...planPoint(...r),i+1)).join('')}
    ${label(-1080,1520,'Пруд','#1d4b52')}
  </g>`
}
