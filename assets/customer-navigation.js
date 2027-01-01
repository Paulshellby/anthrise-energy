/* The mobile secondary menu keeps desktop links intact and accessible. */
(()=>{
 'use strict';
 const q=(s,r=document)=>r.querySelector(s);
 const locale=()=>window.ANTHRISE_I18N?.language||document.documentElement.dataset.siteLocale||'en';
 const label=(key)=>window.ANTHRISE_CUSTOMER_COPY?.[locale()]?.[key]||window.ANTHRISE_I18N?.t(key)||key;
 function mount(){
  const header=q('.anthrise-unified-header'), nav=header&&q('.anthrise-primary-nav',header), links=nav&&q('.anthrise-nav-links',nav);
  if(!links)return;
  let more=q('.ar-mobile-more',nav);
  if(!more){
   more=document.createElement('details');more.className='ar-mobile-more';more.dataset.noTranslate='';
   const summary=document.createElement('summary');summary.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 6h16M4 12h16M4 18h16"/></svg>';
   const panel=document.createElement('div');panel.className='ar-mobile-more-panel';
   more.append(summary,panel);nav.append(more);
   const close=()=>{more.open=false};
   more.addEventListener('toggle',()=>{if(!more.open)return;populate();const picker=q('.site-language-picker',nav);if(picker)picker.open=false});
   document.addEventListener('pointerdown',e=>{if(!more.contains(e.target))close()});
   document.addEventListener('keydown',e=>{if(e.key==='Escape'&&more.open){close();summary.focus()}});
   document.addEventListener('anthrise:products-menu-open',close);
   document.addEventListener('anthrise:solutions-menu-open',close);
   window.addEventListener('hashchange',close);
   panel.addEventListener('click',e=>{if(e.target.closest('a'))close()});
  }
  function populate(){
   const panel=q('.ar-mobile-more-panel',more);panel.replaceChildren();
   for(const [key,base] of [['home','Home'],['about','About us'],['insights','Insights']]){
    const source=q('[data-primary-page="'+key+'"]',links);
    const a=document.createElement('a');a.textContent=label(base);
    a.href=source?.href||(key==='insights'?'/insights/?lang='+encodeURIComponent(locale()):'/#'+key);
    if(key==='insights'&&!['en','zh','es','ru'].includes(locale()))a.href='/insights/?lang='+encodeURIComponent(locale());
    if(source?.hasAttribute('aria-current'))a.setAttribute('aria-current','page');
    panel.append(a);
   }
  }
  q('summary',more).setAttribute('aria-label',label('Menu'));
  q('summary',more).title=label('Menu');
  header.classList.add('ar-customer-nav');
  if(more.open)populate();
 }
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',mount,{once:true});else mount();
 addEventListener('anthrise:language-ready',mount);addEventListener('hashchange',mount);
})();
