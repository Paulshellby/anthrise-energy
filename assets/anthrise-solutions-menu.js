/* Localized Solutions header disclosure; each card opens the matching official scene. */
(() => {
 'use strict';
 const base='/assets/experience/';
 const items=[
  ['home','/assets/experience/solution-home-installed.webp','Residential Energy','家庭能源','Energía residencial','Энергия для дома'],
  ['commercial','/assets/experience/solution-warehouse-preview.webp','Commercial & Industrial Energy','工商业能源','Energía comercial e industrial','Коммерческая и промышленная энергия'],
  ['offgrid','/assets/experience/home-art/case2-59b21278.webp','Off-grid & Mobile Power','离网与移动电源','Energía autónoma y móvil','Автономное и мобильное питание'],
  ['outdoor','/assets/experience/solution-courtyard-preview.webp','Solar Lighting','太阳能照明','Iluminación solar','Солнечное освещение'],
  ['mobility','/assets/experience/solution-mobility-scene.webp','Electric Mobility','电动出行','Movilidad eléctrica','Электромобильность']
 ];
 const locales=['en','zh','es','ru'], labels=['Solutions','解决方案','Soluciones','Решения'];
 const locale=()=>window.ANTHRISE_I18N?.language||new URLSearchParams(location.search).get('lang')||document.documentElement.lang||'en';
 const fine=()=>matchMedia('(hover:hover) and (pointer:fine) and (min-width:781px)').matches;
 const css=document.createElement('link');css.rel='stylesheet';css.href='/assets/anthrise-solutions-menu.css?v=20270101-neutral';document.head.append(css);
 const make=(tag,cls)=>{const e=document.createElement(tag);if(cls)e.className=cls;return e;};
 function install(){
  const nav=document.querySelector('.anthrise-nav-links');
  const fallback=nav?.querySelector('a[data-primary-page="solutions"]');
  if(!fallback)return;
  let host=nav.querySelector('.as-menu-host');
  if(!host){
   host=make('div','as-menu-host');host.dataset.noTranslate='';
   const button=make('button','as-toggle');button.type='button';button.setAttribute('aria-expanded','false');button.setAttribute('aria-controls','as-solutions-mega');
   button.innerHTML='<span></span><svg width="10" height="8" viewBox="0 0 10 8" aria-hidden="true"><path d="m1 2 4 4 4-4" fill="none" stroke="currentColor" stroke-width="1.4"/></svg>';
   const panel=make('div','as-mega');panel.hidden=true;panel.id='as-solutions-mega';
   const grid=make('div','as-grid');panel.append(grid);
   fallback.before(host);host.append(fallback,button,panel);fallback.classList.add('as-fallback');fallback.tabIndex=-1;fallback.setAttribute('aria-hidden','true');
   let pinned=false, timer;
   const align=()=>{
    const header=host.closest('header')||nav;
    panel.style.setProperty('--as-top',Math.max(0,Math.round(Math.max(button.getBoundingClientRect().bottom,header.getBoundingClientRect().bottom)))+'px');
   };
   const close=(restore=false)=>{clearTimeout(timer);pinned=false;if(panel.hidden)return;panel.hidden=true;button.setAttribute('aria-expanded','false');if(restore)button.focus();};
   const open=()=>{clearTimeout(timer);align();document.dispatchEvent(new CustomEvent('anthrise:solutions-menu-open'));panel.hidden=false;button.setAttribute('aria-expanded','true');};
   button.addEventListener('click',()=>{if(!panel.hidden&&pinned)close();else{pinned=true;open();}});
   host.addEventListener('pointerenter',e=>{clearTimeout(timer);if(panel.hidden&&e.pointerType==='mouse'&&fine())open();});
   host.addEventListener('pointerleave',e=>{if(e.pointerType==='mouse'&&fine()&&!pinned&&!panel.contains(document.activeElement))timer=setTimeout(close,150);});
   document.addEventListener('pointerdown',e=>{if(!host.contains(e.target))close();});
   host.addEventListener('focusout',e=>{if(e.relatedTarget&&!host.contains(e.relatedTarget))close();});
   document.addEventListener('keydown',e=>{
    if(panel.hidden)return;
    if(e.key==='Escape'){e.preventDefault();e.stopPropagation();close(true);}
    if(e.key==='ArrowDown'&&e.target===button){e.preventDefault();grid.querySelector('a')?.focus();}
   });
   button.addEventListener('keydown',e=>{if(e.key==='ArrowDown'&&panel.hidden){e.preventDefault();pinned=true;open();grid.querySelector('a')?.focus();}});
   grid.addEventListener('click',e=>{if(e.target.closest('a[href]'))close();});
   document.addEventListener('anthrise:products-menu-open',()=>close());
   window.addEventListener('resize',()=>{if(!panel.hidden)align();},{passive:true});
   window.addEventListener('hashchange',()=>{close();install();});
  }
  const chosen=locale(), i=Math.max(0,locales.indexOf(chosen)), lang=locales[i];
  const words=window.ANTHRISE_SOLUTIONS?.copy[chosen];
  const button=host.querySelector('.as-toggle'), panel=host.querySelector('.as-mega');
  const current=location.hash==='#solutions'||location.pathname==='/solutions.html';
  button.toggleAttribute('data-current',current);
  if(current)button.setAttribute('aria-current','page');else button.removeAttribute('aria-current');
  if(panel.dataset.locale===chosen)return;
  panel.dataset.locale=chosen;button.querySelector('span').textContent=locales.includes(chosen)?labels[i]:(window.ANTHRISE_I18N?.t('Solutions')||'Solutions');
  panel.querySelector('.as-grid').replaceChildren(...items.map(([key,photo,...name],n)=>{
   const card=make('a','as-card'), image=make('img'), label=make('strong');
   const path=lang==='en'?'/':'/home-'+lang+'.html';
   card.href=path+'?lang='+encodeURIComponent(chosen)+'&scene='+key+'#solutions';
   image.src=photo;image.alt='';image.width=640;image.height=360;
   image.loading='lazy';image.decoding='async';label.textContent=words?.names[n]||name[i];
   card.append(image,label);return card;
  }));
 }
 window.addEventListener('anthrise:language-ready',install);
 install();
})();
