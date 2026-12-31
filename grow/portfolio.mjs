// The gallery and reviews are static content. Replace photos and copy in portfolio.json.
import content from './portfolio.json' with {type:'json'}
const escape=value=>String(value).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
const photo=([file,place,area,stage,alt])=>`
 <button type="button" class="job" data-area="${area}" aria-haspopup="dialog">
  <span class="job-photo"><img loading="lazy" decoding="async" width="840" height="560" src="grow/works/${escape(file)}-small.jpg" data-large="grow/works/${escape(file)}.jpg" alt="${escape(alt)}"></span>
  <span class="job-info"><b>${escape(place)}</b><span>${area} м²</span></span>
  <small>${escape(stage)}</small>
 </button>`
const card=([name,place,area,copy],index)=>`
 <article class="review" tabindex="-1"${index>=6?' hidden':''}>
  <div class="review-author">
   <span class="initial" aria-hidden="true">${escape(name[0])}</span>
   <div><b>${escape(name)}</b><small>${escape(place)} · Бор ${area} м²</small></div>
  </div>
  <p>${escape(copy)}</p>
 </article>`
const links=Object.entries(content.links).map(([label,url])=>
 `<a ${url?'href="'+escape(url)+'" target="_blank" rel="noopener"':'role="link" aria-disabled="true"'}>${escape(label)} <i data-lucide="arrow-up-right"></i></a>`).join('')
export const works=`<section class="wrap block" id="works" aria-labelledby="works-title">
 <div class="section-heading">
  <h2 id="works-title">Наши работы</h2>
  <div class="sizes" role="group" aria-label="Площадь дома">
   <button aria-pressed="true" data-size="all">Все</button>
   ${[36,72,108].map(size=>`<button aria-pressed="false" data-size="${size}">${size} м²</button>`).join('')}
  </div>
 </div>
 <div class="jobs">${content.works.map(photo).join('')}</div>
</section>`
export const reviews=`<section id="reviews" aria-labelledby="reviews-title"><div class="wrap block">
 <div class="section-heading">
  <h2 id="reviews-title">Отзывы владельцев</h2>
  <div class="review-links">${links}</div>
 </div>
 <div class="reviews-grid" id="comments">${content.reviews.map(card).join('')}</div>
 <button type="button" id="show-reviews" aria-controls="comments"${content.reviews.length<=6?' hidden':''}>Показать ещё</button>
</div></section>`
