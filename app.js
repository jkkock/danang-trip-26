const $=s=>document.querySelector(s)
const symbols={
 grid:'<rect x="3" y="3" width="7" height="7" rx="1.3"/><rect x="14" y="3" width="7" height="7" rx="1.3"/><rect x="3" y="14" width="7" height="7" rx="1.3"/><rect x="14" y="14" width="7" height="7" rx="1.3"/>',
 expand:'<path d="M9 4H4v5m11-5h5v5M4 15v5h5m6 0h5v-5"/>',
 shrink:'<path d="M4 9h5V4m6 0v5h5M9 20v-5H4m16 0h-5v5"/>',
 prev:'<path d="m15 5-7 7 7 7"/>',next:'<path d="m9 5 7 7-7 7"/>',
 close:'<path d="m6 6 12 12M6 18 18 6"/>',
 pin:'<path d="M20 10c0 5-8 12-8 12s-8-7-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="2.8"/>',
 calendar:'<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/>',
 people:'<circle cx="9" cy="8" r="3.5"/><path d="M2 20v-1a6 5 0 0 1 6-5h2a6 5 0 0 1 6 5v1M16 5a3.4 3.4 0 0 1 0 6.5M18 14.5q4 1 4 5.5"/>',
 sun:'<circle cx="12" cy="12" r="4.7"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5"/>',
 play:'<path fill="currentColor" d="M5.8 4.8q0-2 1.8-1L20 11q1.6 1 0 2L7.6 20.2q-1.8 1-1.8-1Z" stroke="none"/>'
}
function icon(name){return '<svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">'+symbols[name]+'</svg>'}
document.querySelectorAll('[data-icon]').forEach(e=>e.outerHTML=icon(e.dataset.icon))
const dialog=$('#modal'), stage=$('#stage'), panel=$('#panel')
let current=-1
const two=n=>String(n).padStart(2,'0')
const picture=(id,alt='')=>`<img src="photos/${id}.jpg" alt="${alt}" draggable="false">`
const tag=t=>t?`<small class="tag ${t==='Booked'?'booked':''}">${t}</small>`:''
function stop(r,i){
 const [time,key,name,detail,status]=r
 return `<button class="row" data-stop="${i}"><time>${time}</time>${picture(venues[key][2])}<span class="desc"><strong>${name}</strong><span>${detail} ${tag(status)}</span></span>${icon('next')}</button>`
}
function show(i){
 if(i<0||i>=slides.length)return
 if(dialog.open)dialog.close()
 const s=slides[i]
 current=i
 document.body.classList.toggle('cover',!i)
 const place=`<a class="place" href="${credits[s.photo]}" target="_blank" rel="noopener noreferrer" title="Photo source · ${s.where}">${icon('pin')}${s.where}</a>`
 const content=i?`<section class="schedule"><div class="paper"><div class="eyebrow">Day ${s.day} <b>·</b> ${s.date}</div><h1>${s.name}</h1>
 <div class="hint">${s.flex?'Optional stops · Check opening hours before going.':(s.part?s.part+' · ':'')+'Vietnam time · Tap a stop for details'}</div>
 <div class="list ${s.flex?'flex':''}">${s.rows.map(stop).join('')}</div></div></section>`:
 `<section class="intro"><div class="eyebrow">Family trip</div><h1>Da Nang<br><em><span>&amp;</span> Hoi An</em></h1>
 <div class="meta"><span>${icon('calendar')}26–29 Dec 2026</span><span>${icon('sun')}4 days</span><span>${icon('people')}5 travellers</span></div>
 <button class="gold" data-go="1">${icon('play')}Start slideshow</button></section>`
 stage.innerHTML=`<div class="slide"><div class="scene">${picture(s.photo,s.where)}${place}</div>${content}</div>`
 $('#counter').innerHTML=two(i+1)+'<span>/</span><span>'+two(slides.length)+'</span>'
 $('#bars').innerHTML=slides.map((x,k)=>`<button data-go="${k}" class="${k<i?'done':''}" aria-current="${k===i?'step':'false'}" aria-label="Slide ${k+1} · ${x.name}" title="${x.name}"></button>`).join('')
 $('#back').disabled=!i;$('#next').disabled=i===slides.length-1
 if(i===slides.length-1) $('#next').title='End of trip'
 else $('#next').title=slides[i+1].name
 const hash=i?'#slide-'+(i+1):''
 if(location.hash!==hash)history.replaceState(null,'',location.pathname+location.search+hash)
 if(i+1<slides.length){const p=new Image();p.src='photos/'+slides[i+1].photo+'.jpg'}
}
function popup(html,type){
 dialog.className=type;panel.innerHTML=html;dialog.showModal();panel.scrollTop=0
}
function overview(){
 popup(`<h2 id="heading">All slides</h2><div class="overview">${slides.map((s,i)=>`<button data-go="${i}" aria-current="${i===current?'step':'false'}">${picture(s.photo)}<span><small>${s.day?'Day '+s.day+' · '+s.date:s.label}</small><strong>${s.name}</strong></span>${icon('next')}</button>`).join('')}</div>`,'directory')
}
function mapLink(key,label){
 const [name,loc]=venues[key]
 if(!loc)return ''
 const url=/^\d+$/.test(loc)?'https://maps.google.com/maps?cid='+loc:'https://www.google.com/maps/search/?api=1&query='+encodeURIComponent(loc)
 return `<a href="${url}" target="_blank" rel="noopener noreferrer" class="gold">${icon('pin')}${label||name}</a>`
}
function details(n){
 const s=slides[current],[time,key,name,detail,status,note,other]=s.rows[n]
 const [title,location,photo,dishes]=venues[key]
 const credit=credits[key==="walk"?"river":photo];const domain=new URL(credit).hostname.replace(/^www\./,'')
 popup(`<div class="photo">${picture(key==="walk"?"river":photo)}<a href="${credit}" target="_blank" rel="noopener noreferrer">Photo · ${domain}</a></div>
 <div class="copy"><div class="eyebrow">${s.date} · ${time}</div>
 <h2 id="heading">${name}</h2><p>${detail} ${tag(status)}</p>${note?'<p>'+note+'</p>':''}
 ${dishes?'<h3>What to order</h3><ul>'+dishes.map(d=>'<li>'+d+'</li>').join('')+'</ul>':''}
 ${s.flex?'<p>Check today’s hours before going.</p>':''}
 ${location?'<div class="maps">'+(other?mapLink(key)+mapLink(other):mapLink(key,'Open in Google Maps'))+'</div>':''}</div>`,'stop')
}
document.addEventListener('click',e=>{
 const target=e.target.closest('button')
 if(!target)return
 if('go' in target.dataset)show(+target.dataset.go)
 if('stop' in target.dataset)details(+target.dataset.stop)
})
$('#index').onclick=overview
$('#back').onclick=()=>show(current-1)
$('#next').onclick=()=>show(current+1)
$('.close').onclick=()=>dialog.close()
dialog.addEventListener('click',e=>{if(e.target===dialog)dialog.close()})
document.addEventListener('keydown',e=>{
 if(dialog.open||e.altKey||e.metaKey||e.ctrlKey)return
 let dir={ArrowLeft:-1,ArrowRight:1,PageDown:1,PageUp:-1}[e.key]
 if(dir||e.key==='Home'||e.key==='End'){
  e.preventDefault();show(dir?current+dir:e.key==='Home'?0:slides.length-1)
 }
})
let touch
stage.addEventListener('touchstart',e=>{touch=e.touches.length===1?e.touches[0]:null},{passive:true})
stage.addEventListener('touchend',e=>{
 if(!touch||dialog.open)return
 let dx=e.changedTouches[0].clientX-touch.clientX,dy=e.changedTouches[0].clientY-touch.clientY
 if(Math.abs(dx)>55&&Math.abs(dx)>Math.abs(dy)*1.6)show(current+(dx<0?1:-1))
 touch=null
},{passive:true})
const full=$('#fullscreen')
if(!document.fullscreenEnabled)full.hidden=true
full.onclick=async()=>{try{if(document.fullscreenElement)await document.exitFullscreen();else await document.documentElement.requestFullscreen()}catch{full.hidden=true}}
document.addEventListener('fullscreenchange',()=>{
 full.innerHTML=icon(document.fullscreenElement?'shrink':'expand')
 full.title=document.fullscreenElement?'Exit full screen':'Enter full screen'
 full.setAttribute('aria-label',full.title)
})
function route(){show(Math.max(0,Math.min(slides.length-1,Number(location.hash.match(/^#slide-(\d+)$/)?.[1]||1)-1)))}
window.addEventListener('hashchange',route)
route()
