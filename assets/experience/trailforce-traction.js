(() => {
'use strict';
const data=document.querySelector('#tr-models');if(!data)return;
const models=JSON.parse(data.textContent),buttons=[...document.querySelectorAll('.tr-choice')];
const language=()=>window.ANTHRISE_I18N?.language||new URLSearchParams(location.search).get('lang')||document.documentElement.lang||'en';
function setModel(sku,replace=true){const m=models.find(x=>x.sku===sku)||models[0];
buttons.forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.model===m.sku)));
document.querySelector('#tr-active-model').textContent=m.sku;
document.querySelectorAll('[data-tr-spec]').forEach(el=>el.textContent=m[el.dataset.trSpec]||'—');
document.querySelectorAll('[data-model-column]').forEach(el=>el.toggleAttribute('data-selected',el.dataset.modelColumn===m.sku));
document.querySelectorAll('.tr-quote').forEach(a=>a.href='mailto:inquiry@anthrise-tech.com?subject='+encodeURIComponent('ANTHRISE '+m.sku));
document.querySelectorAll('.tr-datasheet').forEach(a=>a.href='/contact.html?lang='+encodeURIComponent(language())+'&spec='+encodeURIComponent(m.sku)+'#inquiry');
if(replace){const u=new URL(location.href);u.searchParams.set('model',m.sku);history.replaceState(history.state,'',u.pathname+u.search+u.hash);}
}
buttons.forEach(b=>b.addEventListener('click',()=>setModel(b.dataset.model)));
setModel(new URLSearchParams(location.search).get('model'),false);
window.addEventListener('anthrise:language-ready',()=>setModel(document.querySelector('#tr-active-model').textContent,false));
const photo=document.querySelector('#tr-gallery-image'),caption=document.querySelector('#tr-gallery-caption'), views=[...document.querySelectorAll('[data-gallery-index]')];
views.forEach(b=>b.addEventListener('click',()=>{photo.src=b.dataset.gallerySrc;const label=window.ANTHRISE_I18N?.text(b.dataset.galleryLabel)||b.dataset.galleryLabel;photo.alt=label;caption.textContent=label;views.forEach(x=>x.setAttribute('aria-pressed',String(x===b)));}));
})();