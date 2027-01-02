/* ANTHRISE catalogue and scene interaction. Uses the existing model list, routes and photography. */
(() => {
 'use strict';
 const $=(s,r=document)=>r.querySelector(s), $$=(s,r=document)=>[...r.querySelectorAll(s)];
 const modelTable=window.ANTHRISE_MODEL_NAMES||{};
 const catalogueSource=$('#data');
 const nativeShell=!!(catalogueSource&&$('#products .hero')&&$('#solution-scenes'));
 const canonicalDetail=!!$('[data-canonical-product]');
 const ids=['storage','inverters','batteries','portable','mobility'];
 const letters=['en','zh','es','ru'];
 const locale=()=>window.ANTHRISE_I18N?.language||new URLSearchParams(location.search).get('lang')||document.documentElement.dataset.siteLocale||'en';
 const language=()=>{const l=(window.ANTHRISE_I18N?.language||new URLSearchParams(location.search).get('lang')||document.documentElement.lang||'en').split('-')[0];return letters.includes(l)?l:'en';};
 const tx=(a)=>window.ANTHRISE_CUSTOMER_COPY?.[locale()]?.[a[0]]||(letters.includes(locale())?(a[letters.indexOf(language())]||a[0]):(window.ANTHRISE_I18N?.t(a[0])||a[0]));
 const copy=(en,zh,es,ru)=>[en,zh,es,ru];
 const title=[
  copy('Energy Storage','储能系统','Almacenamiento de energía','Системы накопления'),
  copy('Hybrid Inverters','混合逆变器','Inversores híbridos','Гибридные инверторы'),
  copy('12V / 24V Batteries','12V / 24V 电池','Baterías de 12 V / 24 V','Аккумуляторы 12 / 24 В'),
  copy('Portable Power','便携电源','Energía portátil','Портативное питание'),
  copy('Mobility Batteries','动力电池','Baterías de movilidad','Тяговые аккумуляторы')
 ];
 const menuTitle=[
  title[0],
  copy('Hybrid Systems','混合系统','Sistemas híbridos','Гибридные системы'),
  copy('Solar Photovoltaic Batteries','光伏电池','Baterías solares fotovoltaicas','Аккумуляторы для солнечных систем'),
  title[3],title[4]
 ];
 const drawings=[
 '<rect x="7" y="3.5" width="17" height="26" rx="2.5"/><rect x="12" y="8.5" width="7" height="3.5" rx=".6"/><path d="M12 26.5H20m4-13h3v6h-3M11 29.5v2m9-2v2"/>',
 '<rect x="6" y="5" width="20" height="20" rx="3"/><path d="M11 25v4m10-4v4M9 14h4l2-4 3 8 2-4h3m-13 6h12"/>',
 '<rect x="3" y="10" width="26" height="16" rx="2.5"/><path d="M7 10V6h4v4m10 0V6h4v4M9 18h6m-3-3v6m6-3h5"/>',
 '<rect x="4" y="10" width="24" height="16" rx="3"/><path d="M10 10V7q0-2 2-2h8q2 0 2 2v3M8 26v2m16-2v2"/><rect x="8" y="15" width="6" height="5" rx="1"/><path d="M20 16v4m4-4v4"/>',
 '<rect x="4" y="11" width="24" height="14" rx="2"/><path d="M9 11V7h4v4m7 0V7h4v4M9 18h7m-3.5-3.5v7m7-3.5h4"/>'
 ];
 const icon=(i)=>'<svg viewBox="0 0 32 32" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round">'+drawings[i]+'</svg>';
 const homePath=()=>window.ANTHRISE_I18N?.home(locale())||({en:'/',zh:'/home-zh.html',es:'/home-es.html',ru:'/home-ru.html'}[language()]);
 const manualPreview=document.documentElement.hasAttribute('data-anthrise-html-preview');
 const publicURL='https://anthrise-tech.com';
 const asset=(src)=>manualPreview&&!src.startsWith('data:')?publicURL+src:src;
 const prettyModel=(p)=>{
  const name=p.names?.[language()]||p.name;
  if(letters.includes(locale()))return name;
  const localized=window.ANTHRISE_I18N?.t(name);
  if(localized&&localized!==name)return localized;
  const group=family(p.id),kind=sub(p.id);
  if(group==='mobility'){
   const names=window.ANTHRISE_SOLUTIONS?.copy[locale()]?.productNames?.[4];
   if(names)return names[kind==='golf-cart'?1:0];
  }
  const model=modelTable[p.id]?.model||p.code||p.id;
  const label=tx(filters[group]?.[kind]||title[ids.indexOf(group)]);
  const fallback=model+' · '+label;
  const exact=window.ANTHRISE_I18N?.t(fallback);
  return exact||fallback;
 };
 const family=(id)=>id.startsWith('trailforce-')?'mobility':id.startsWith('solvia-')?'inverters':/^ar-\d{5}$/.test(id)?'batteries':id.startsWith('volt-')?'portable':'storage';
 const sub=(id)=>id.startsWith('trailforce-golf-')?'golf-cart':id==='trailforce-traction'?'tricycle':id.startsWith('anthrise-')?'commercial':id==='ar-bs5120'?'balcony':id.startsWith('ar-24')?'24v':id.startsWith('ar-12')?'12v':'residential';
 const filters={
  mobility:{'golf-cart':copy('TRAILFORCE · Golf Cart','TRAILFORCE · 高尔夫球车','TRAILFORCE · Carros de golf','TRAILFORCE · Гольф-кары'),'tricycle':copy('TRAILFORCE · Tricycle','TRAILFORCE · 三轮车','TRAILFORCE · Triciclos','TRAILFORCE · Трициклы')},
  storage:{residential:copy('Residential','家用储能','Residencial','Для дома'),commercial:copy('Commercial & industrial','工商业储能','Comercial e industrial','Коммерческие и промышленные'),balcony:copy('Balcony','阳台储能','Balcón','Для балкона')},
  batteries:{'12v':copy('12 V class','12V 系列','Serie de 12 V','Серия 12 В'),'24v':copy('24 V class','24V 系列','Serie de 24 V','Серия 24 В')}
 };
 const selected=()=>{const q=new URLSearchParams(location.search), local=manualPreview?history.state?.ac:null, f=local?.f||q.get('family')||'', s=local?.s||q.get('sub')||'';return {f:ids.includes(f)?f:'',s:filters[f]?.[s]?s:''};};
 const href=(f='',s='')=>{
  if(manualPreview) return '#products';
  const params=nativeShell?new URLSearchParams(location.search):new URLSearchParams();
  params.delete('scene');params.delete('estimate');params.delete('focus');params.delete('back');
  params.set('lang',locale()); if(f)params.set('family',f);else params.delete('family');if(s)params.set('sub',s);else params.delete('sub');
  return (nativeShell?'':homePath().split('?')[0])+'?'+params.toString()+'#products';
 };
 const modelHref=(_page,p)=>manualPreview?'#product/'+encodeURIComponent(p.id):'/products/'+encodeURIComponent(p.id)+'-'+language()+'.html'+(locale()===language()?'':'?lang='+encodeURIComponent(locale()));
 const usecaseNav=$('#ac-catalogue > .ac-usecases');
 const allItems=nativeShell?JSON.parse(catalogueSource.textContent).items:[];
 const facts={'trailforce-traction':'64 V / 72 V · 4.608–9.60 kWh','trailforce-golf-51100':'5.12 kWh · 51.2 V · 100 Ah · IP67','harbor-16-pro':'16.08 kWh · 51.2 V · 314 Ah',ess16:'16.08 kWh · 51.2 V · 150 A / 200 A',ess10:'5.12 kWh · 51.2 V · 100 Ah',preassembled16:'16.08 kWh · 51.2 V · 314 Ah',home32:'32.15 kWh',series_root:'5.12 kWh','ar-12100':'12.8 V · 100 Ah · 1,280 Wh','ar-12200':'12.8 V · 200 Ah · 2,560 Wh','ar-12314':'12.8 V · 314 Ah · 4,019.2 Wh','ar-24100':'25.6 V · 100 Ah · 2,560 Wh','ar-24200':'25.6 V · 200 Ah · 5,120 Wh'};
 const scrollKey=({f='',s=''}={})=>'anthrise-catalogue-scroll:'+language()+':'+f+':'+s;
 const fact=p=>facts[p.id]||(p.id.startsWith('solvia-')?p.id.slice(7)+' kW':p.id.startsWith('anthrise-')?(p.id.match(/(\d+)kw-(\d+)kwh/)?.slice(1).map((a,i)=>a+(i?' kWh':' kW')).join(' · ')||''):'');
 const plainClick=e=>e.button===0&&!e.ctrlKey&&!e.metaKey&&!e.shiftKey&&!e.altKey;
 function putText(el,value){if(el&&el.textContent!==value){el.dataset.noTranslate='';el.textContent=value;}}
 function putLink(el,target){if(el&&el.getAttribute('href')!==target)el.setAttribute('href',target);}
 function button(s,v,active,cb){const b=document.createElement('button');b.type='button';b.className='ac-filter';b.textContent=v;b.setAttribute('aria-pressed',String(active));b.addEventListener('click',()=>cb(s));return b;}

 let mounted=false,lastPage='',pendingFocus=false;
 function useCategory(f='',s='',focus=true){
  const path=href(f,s);
  // An inline detail is a separate view; native navigation lets all route
  // listeners close it instead of silently changing history underneath it.
  if(!manualPreview && location.hash.startsWith('#product/')){
   location.assign(path);
   return;
  }
  if(location.hash==='#products' && selected().f===f && selected().s===s){if(focus)$('#ac-catalogue')?.scrollIntoView({block:'start'});return;}
  history.pushState(manualPreview?{ac:{f,s}}:{},'',path);
  if(typeof route==='function')route();
  renderCatalogue(true);
  if(focus){const q=f?(s?'.ac-sub[aria-pressed=true]':'.ac-category[aria-pressed=true]'):'#ac-heading';
   const target=$(q);target?.focus({preventScroll:true});$('#ac-catalogue')?.scrollIntoView({block:'start'});}
  updateNav();
 }
 function getProductLink(e){
  const a=e.target.closest('a[data-ac-family],a[data-primary-page="products"], a[href="#products"]');
  if(!a)return null;
  if(a.matches('[data-ac-family]'))return [a.dataset.acFamily||'',a.dataset.acSub||''];
  if(a.matches('.sceneProducts')){const scene=$('.sceneNav button[aria-pressed=true]');return ['storage',scene=== $('.sceneNav button:nth-child(2)')?'commercial':scene=== $('.sceneNav button:first-child')?'residential':''];}
  return ['',''];
 }
 function updateNav(){
  const current=location.hash==='#products';
  $('button[data-ac-toggle]')?.classList.toggle('ac-current',current);
 }
 function installMenu(){
  const nav=$('.anthrise-nav-links')||$('body>header>nav:not(.anthrise-nav-retired)');
  if(!nav)return;
  let host=$('.ac-menu-host',nav);
  const showcase=(nativeShell||canonicalDetail||nav.matches('.anthrise-nav-links')) && !manualPreview;
  if(!host){
   const existing=$('a[data-primary-page="products"], a[href$="#products"]',nav);
   if(!existing)return;
   host=document.createElement('div');host.className='ac-menu-host';host.dataset.noTranslate='';
   const toggle=document.createElement('button');toggle.type='button';toggle.dataset.acToggle='';toggle.setAttribute('aria-expanded','false');toggle.setAttribute('aria-controls','ac-products-mega');
   toggle.innerHTML='<span></span><svg width="10" height="8" viewBox="0 0 10 8" aria-hidden="true"><path d="m1 2 4 4 4-4" fill="none" stroke="currentColor" stroke-width="1.4"/></svg>';
   const panel=document.createElement('div');panel.id='ac-products-mega';panel.className='ac-mega';panel.hidden=true;
   existing.before(host);host.append(existing,toggle,panel);
   existing.classList.add('ac-nav-fallback'); existing.tabIndex=-1;existing.setAttribute('aria-hidden','true');
   let pinned=false, exitTimer;
   const fine=()=>matchMedia('(hover:hover) and (pointer:fine) and (min-width:781px)').matches;
   function align(){
    const header=host.closest('header')||nav;
    const edge=Math.max(toggle.getBoundingClientRect().bottom,header.getBoundingClientRect().bottom);
    panel.style.setProperty('--ac-menu-top',Math.max(0,Math.round(edge))+'px');
   }
   function open(){
    document.dispatchEvent(new CustomEvent('anthrise:products-menu-open'));
    if(showcase){align();populateShowcase(panel);}
    panel.hidden=false;toggle.setAttribute('aria-expanded','true');
   }
   function close(restore=false){clearTimeout(exitTimer);pinned=false;if(panel.hidden)return;panel.hidden=true;toggle.setAttribute('aria-expanded','false');if(restore)toggle.focus();}
   document.addEventListener('anthrise:solutions-menu-open',()=>close());
   toggle.addEventListener('click',()=>{
    if(!showcase){if(panel.hidden)open();else close();return;}
    if(!panel.hidden&&pinned){close();return;}
    pinned=true;open();
   });
   if(showcase){
    host.addEventListener('pointerenter',e=>{clearTimeout(exitTimer);if(e.pointerType==='mouse'&&fine()&&panel.hidden)open();});
    host.addEventListener('pointerleave',e=>{if(e.pointerType==='mouse'&&fine()&&!pinned&&!panel.contains(document.activeElement))exitTimer=setTimeout(()=>close(),160);});
    window.addEventListener('resize',()=>{if(!panel.hidden)align();},{passive:true});
   }
   (showcase?document:host).addEventListener('keydown',e=>{if(e.key==='Escape'&&!panel.hidden){e.stopPropagation();close(true);}});
   host.addEventListener('focusout',e=>{if(e.relatedTarget&&!host.contains(e.relatedTarget))close();});
   document.addEventListener('pointerdown',e=>{if(!host.contains(e.target))close();});
   panel.addEventListener('click',e=>{
    const link=e.target.closest('a[href]');
    if(!link)return;
    // Keep normal browser behavior for modified clicks. On detail pages use
    // the actual catalogue URL; do not rely on a hidden menu link's default.
    if(!nativeShell&&plainClick(e)&&!e.defaultPrevented){
     e.preventDefault();
     location.assign(link.href);
    }
    close();
   });
   window.addEventListener('hashchange',()=>close());
  }
  const panel=$('.ac-mega',host); if(panel.dataset.locale===locale()){updateNav();return;}
  panel.dataset.locale=locale();
  putText($('button span',host),tx(copy('Products','产品','Productos','Продукция')));
  panel.replaceChildren();
  if(showcase){
   panel.classList.add('ac-showcase');
   if(!panel.hidden)populateShowcase(panel);
   updateNav();return;
  }
  const over=document.createElement('a');over.className='ac-all-link';over.href=href();over.dataset.acFamily='';over.textContent=tx(copy('View all products','查看全部产品','Ver todos los productos','Все продукты'))+' ↗';panel.append(over);
  ids.forEach((f,i)=>{
   const a=document.createElement('a');a.className='ac-menu-card';a.href=href(f);a.dataset.acFamily=f;
   a.innerHTML=icon(i)+'<strong></strong>';putText($('strong',a),tx(menuTitle[i]));panel.append(a);
  });
  updateNav();
 }
 function animate(el){if(!matchMedia('(prefers-reduced-motion: reduce)').matches&&el.animate)el.animate([{opacity:.72,transform:'translateY(5px)'},{opacity:1,transform:'none'}],{duration:200,easing:'ease-out'});}
 const catalogueMatte={"anthrise-125kw-261kwh":["#f8f7fc","#f8f7fc"],"ar-bs5120":["#fefefe","#fefefe"],"series_ascend":["#ced1de","#ced1de"],"solvia-6":["#fefefe","#fefefe"],"ess10":["#d7d8dc","#d7d9dd"],"series_root":["#fefefe","#f3f3f3"],"series_union":["#d5dcec","#d0d7e9"],"volt-500":["#fefefe","#fefefe"],"anthrise-50kw-112kwh":["#fefefe","#fefefe"],"ess16":["#d9d7e1","#d5d4dc"],"ar-12100":["#e0e0e0","#cacfde"],"ar-12200":["#e5e7ee","#dbdee6"],"ar-12314":["#e3dfdd","#c7b29f"],"ar-24200":["#c1c7c2","#c5c8d3"],"volt-1000":["#fefefe","#fefefe"],"volt-2500":["#ffffff","#ffffff"],"volt-b2000":["#fefefe","#fefefe"],"ar-24100":["#c1c2c2","#dde0e5"],"solvia-8":["#fefefe","#fefefe"],"solvia-10":["#fefefe","#fefefe"],"solvia-12":["#fefefe","#fefefe"]};
 const studioCards={
  'harbor-16-pro':'/images/detail-current/harbor-16-pro-front.webp',
  'anthrise-125kw-261kwh':'/images/catalogue-studio/vault-261.webp',
  series_ascend:'/images/catalogue-studio/ascend.webp',
  ess10:'/images/catalogue-studio/harbor-05100-w.webp',
  series_root:'/images/detail-current/series_root-1.webp',
  series_union:'/images/catalogue-studio/nexus-5.webp',
  preassembled16:'/images/detail-current/preassembled16-1.webp',
  home32:'/images/detail-current/home32-1.webp',
  ...Object.fromEntries(['500','1000','2500','b2000'].map(n=>['volt-'+n,'/images/detail-current/volt-'+n+'-1.webp'])),
  ...Object.fromEntries(['12100','12200','12314','24100','24200'].map(n=>['ar-'+n,'/images/catalogue-studio/waypoint-'+n+'.webp']))
 };
 function positionCatalogueProduct(figure,image,id,fallback){
  const studio=studioCards[id];
  if(studio){
   figure.dataset.catalogueStudio=id;
   image.src=asset(studio);
   if(id==='series_root'||id==='volt-b2000'){
    const frame=document.createElement('span');frame.className='ac-studio-cutout';
    frame.append(image);figure.append(frame);
   }else figure.append(image);
   return;
  }
  const matte=catalogueMatte[id];
  if(matte){figure.style.setProperty('--photo-left',matte[0]);figure.style.setProperty('--photo-right',matte[1]);}
  image.src=asset(fallback);figure.append(image);
 }
 let detailMenuItems, detailMenuRequest;
 function detailShowcaseItems(){
  if(!detailMenuRequest){
   // Read the exact same current product list as Home without importing or executing its page.
   detailMenuRequest=fetch('/',{credentials:'same-origin'}).then(r=>{
    if(!r.ok)throw Error('Catalogue not available');
    return r.text();
   }).then(html=>{
    const payload=html.match(/<script\b[^>]*\bid=["']data["'][^>]*>([\s\S]*?)<\/script>/i);
    const items=JSON.parse(payload?.[1]||'{}').items;
    if(!Array.isArray(items)||!items.length)throw Error('Invalid catalogue');
    return items;
   }).catch(()=>{
    // The canonical detail page already carries the last local product dossier.
    const local=Object.values(window.ANTHRISE_DETAIL_DOSSIERS||{}).filter(x=>x?.id&&x.name?.[0]&&x.gallery?.[0]);
    return local.map(x=>({id:x.id,code:x.model,name:x.name[0],names:{zh:x.name[1],es:x.name[2],ru:x.name[3]},img:'/'+x.gallery[0].replace(/^\/+/, '')}));
   }).then(items=>detailMenuItems=items);
  }
  return detailMenuRequest;
 }
 function populateShowcase(panel){
  if(panel.firstElementChild)return;
  if(!nativeShell&&!detailMenuItems){
   const wait=document.createElement('p');
   wait.setAttribute('role','status');
   wait.className='ac-showcase-top';
   wait.style.paddingInline='20px';
   wait.textContent=tx(copy('Loading products…','正在载入产品…','Cargando productos…','Загрузка продукции…'));
   panel.append(wait);
   detailShowcaseItems().then(items=>{
    if(wait.parentElement!==panel)return;
    wait.remove();
    if(!items.length){
     const fallback=document.createElement('a');
     fallback.className='ac-all-link';fallback.href=href();
     fallback.textContent=tx(copy('View all products','查看全部产品','Ver todos los productos','Все продукты'));
     panel.append(fallback);return;
    }
    populateShowcase(panel);
   });
   return;
  }
  const menuItems=nativeShell?allItems:detailMenuItems;
  const entries=[
   ['', '', copy('All products','全部产品','Todos los productos','Все продукты')],
   ['storage','residential',filters.storage.residential],
   ['storage','balcony',filters.storage.balcony],
   ['storage','commercial',filters.storage.commercial],
   ['inverters','',title[1]],
   ['batteries','',title[2]],
   ['portable','',title[3]],
   ['mobility','',copy('TRAILFORCE · Mobility','TRAILFORCE · 动力电池','TRAILFORCE · Movilidad','TRAILFORCE · Тяговые АКБ')]
  ];
  const priority=['harbor-16-pro','ess10','ar-bs5120','anthrise-125kw-261kwh','solvia-8','ar-12100','volt-1000','trailforce-golf-51100'];
  const first=priority.map(id=>menuItems.find(item=>item.id===id)).filter(Boolean);
  const layout=document.createElement('div');layout.className='ac-showcase-layout';
  const groups=document.createElement('div');groups.className='ac-showcase-groups';groups.setAttribute('role','group');groups.setAttribute('aria-label',tx(copy('Product categories','产品分类','Categorías','Категории')));
  const main=document.createElement('div');main.className='ac-showcase-main';
  const top=document.createElement('div');top.className='ac-showcase-top';
  const heading=document.createElement('h2');
  const more=document.createElement('a');more.className='ac-showcase-more';
  more.textContent=tx(copy('View all','查看全部','Ver todos','Смотреть все'))+' →';
  const grid=document.createElement('div');grid.className='ac-showcase-grid';grid.setAttribute('aria-live','polite');
  top.append(heading,more);main.append(top,grid);layout.append(groups,main);panel.append(layout);
  const cache=new Map();
  let active=-1;
  function activate(index){
   if(index===active)return;
   active=index;
   const [f,subtype,label]=entries[index];
   groups.querySelectorAll('button').forEach((b,n)=>b.setAttribute('aria-pressed',String(n===index)));
   heading.textContent=tx(label);
   more.href=href(f,subtype);
   more.dataset.acFamily=f;more.dataset.acSub=subtype;
   const models=f?menuItems.filter(x=>family(x.id)===f&&(!subtype||sub(x.id)===subtype)).slice(0,8):first;
   const cards=models.map(x=>{
    if(cache.has(x.id))return cache.get(x.id);
    const a=document.createElement('a');a.className='ac-showcase-card';a.href=modelHref(null,x);
    const photo=document.createElement('span');photo.className='ac-showcase-photo';
    const img=new Image();img.alt='';img.decoding='async';img.width=260;img.height=146;img.draggable=false;
    img.addEventListener('error',()=>{const fallback=asset(x.previewImg||x.img);if(img.getAttribute('src')!==fallback)img.src=fallback;},{once:true});
    img.src=asset(studioCards[x.id]||x.previewImg||x.img);
    photo.append(img);
    const name=document.createElement('strong');name.textContent=prettyModel(x);
    const model=document.createElement('small');model.textContent=fact(x)||modelTable[x.id]?.model||x.code||'';
    a.append(photo,name,model);cache.set(x.id,a);return a;
   });
   grid.replaceChildren(...cards);
  }
  // Miniature object illustrations, with different color families for quick category recognition.
  const glyphs=[
   '<rect x="3" y="3" width="10" height="10" rx="2.5" fill="#6e95b7"/><rect x="15" y="3" width="10" height="10" rx="2.5" fill="#d9a266"/><rect x="3" y="15" width="10" height="10" rx="2.5" fill="#94b6ad"/><rect x="15" y="15" width="10" height="10" rx="2.5" fill="#8694a8"/><path d="M5 6h5M17 6h5M5 18h5M17 18h5" stroke="#fff" stroke-opacity=".56" stroke-width="1.2" stroke-linecap="round"/>',
   '<path d="M5 13 14 5l9 8v12H5z" fill="#e8c8a2" stroke="#b98759" stroke-width=".6"/><path d="M2 13 14 2l12 11-2.6 2.5L14 7 4.6 15.5z" fill="#597b9b"/><rect x="11" y="16" width="6" height="9" rx="1" fill="#92b8d4"/><rect x="6.5" y="15" width="4" height="4" rx=".7" fill="#fcf5d8"/><rect x="17.8" y="15" width="4" height="4" rx=".7" fill="#fcf5d8"/><path d="M5 25h18" stroke="#a8b5a4" stroke-width="1.5" stroke-linecap="round"/>',
   '<path d="M3 5h22v4H3zM4 10h2v14H4zm18 0h2v14h-2zM3 23h22v2H3z" fill="#9da8b2"/><path d="M8 10h15l-1.5 10H6.5z" fill="#437caa" stroke="#2d4c6a" stroke-width=".8"/><path d="M10.5 10 9 20m5.7-10-1.4 10m5.4-10-1.4 10M7.6 13.3h15M7.2 16.6H22" stroke="#c1daef" stroke-width=".75"/><path d="M4 22h20" stroke="#e1b077" stroke-width="1.8"/>',
   '<rect x="3" y="6" width="11" height="20" rx="1.3" fill="#c1c9d1" stroke="#7a828a" stroke-width=".8"/><rect x="15" y="2" width="10" height="24" rx="1.4" fill="#e6e9e8" stroke="#8c999f" stroke-width=".8"/><path d="M5 9h7v5H5zm12 3h6v7h-6z" fill="#8399aa"/><path d="M6 22h5m6 1h6M18 5h4m-4 2h4m-4 2h4" stroke="#788793" stroke-width=".8" stroke-linecap="round"/><circle cx="11.5" cy="16.5" r="1" fill="#d7a85c"/><rect x="17" y="12" width="6" height="3" fill="#304a61"/>',
   '<path d="M8 3h12a2.7 2.7 0 0 1 2.7 2.7v16.6A2.7 2.7 0 0 1 20 25H8a2.7 2.7 0 0 1-2.7-2.7V5.7A2.7 2.7 0 0 1 8 3z" fill="#e8ecef" stroke="#8797a3" stroke-width=".8"/><rect x="8" y="8" width="12" height="7" rx="1.4" fill="#355775"/><path d="m10 12 2-1 2 2 2-3 2 1" stroke="#7dd0d7" stroke-width=".8" fill="none"/><path d="M9 25v2m5-2v2m5-2v2" stroke="#6a747c" stroke-width="1.5"/><circle cx="14" cy="19" r="1" fill="#dca361"/>',
   '<rect x="4" y="7" width="20" height="17" rx="2.3" fill="#556778" stroke="#364c60" stroke-width=".8"/><rect x="5.5" y="9" width="17" height="5" rx="1" fill="#647b90"/><rect x="7" y="4" width="4" height="4" rx="1" fill="#df7869"/><rect x="17" y="4" width="4" height="4" rx="1" fill="#2e3a43"/><path d="m15 10-5 7h4l-1 5 5-7h-4z" fill="#eac17b"/><path d="M6 22h16" stroke="#aab6be" stroke-opacity=".5" stroke-width=".6"/>',
   '<rect x="8" y="3" width="12" height="6" rx="2" fill="#657984"/><rect x="11" y="5" width="6" height="3" rx="1" fill="#e6e8e8"/><rect x="3.5" y="8" width="21" height="17" rx="3" fill="#b4c6d2" stroke="#718a9c" stroke-width=".8"/><rect x="7" y="12" width="8" height="5" rx="1.3" fill="#355575"/><path d="M8.5 14.5h4" stroke="#a5ddbd" stroke-width="1.1"/><circle cx="19" cy="14.5" r="2" fill="#45627c"/><circle cx="19" cy="20" r="2" fill="#45627c"/><rect x="8" y="20" width="6" height="1.5" rx=".6" fill="#e6bc75"/>',
   '<path d="M5 8h11l5 8h4v5H3v-7z" fill="#d5a45c" stroke="#99733a" stroke-width=".8"/><path d="M6 8V4h11v4M7 4h1m8 0h1" stroke="#758393" stroke-width="1.6" stroke-linecap="round"/><path d="M9 10h5l3 5H9z" fill="#94bed6" stroke="#618399" stroke-width=".7"/><rect x="17" y="16" width="6" height="2.5" rx=".8" fill="#f5d59b"/><circle cx="7.5" cy="22" r="3" fill="#47515b"/><circle cx="20.5" cy="22" r="3" fill="#47515b"/><circle cx="7.5" cy="22" r="1.2" fill="#c7d0d4"/><circle cx="20.5" cy="22" r="1.2" fill="#c7d0d4"/>'
  ];
  entries.forEach(([, , label],i)=>{
   const b=document.createElement('button');b.type='button';
   const icon=document.createElement('span');icon.className='ac-showcase-glyph';icon.setAttribute('aria-hidden','true');
   icon.innerHTML='<svg viewBox="0 0 28 28" fill="none" focusable="false">'+glyphs[i]+'</svg>';
   const name=document.createElement('span');name.className='ac-showcase-label';name.textContent=tx(label);
   b.append(icon,name);
   groups.append(b);b.addEventListener('click',()=>activate(i));
   b.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse'&&matchMedia('(hover:hover) and (pointer:fine) and (min-width:781px)').matches)activate(i);});
  });
  activate(0);
 }
 function renderCatalogue(force=false){
  if(!nativeShell)return;
  const p=selected();
  const key=locale()+'|'+p.f+'|'+p.s;
  if(key===lastPage&&!force)return;lastPage=key;
  const root=$('#ac-catalogue')||document.createElement('section');
  if(!root.id){root.id='ac-catalogue';root.dataset.noTranslate='';root.setAttribute('aria-labelledby','ac-heading');$('.shelf',$('#products')).after(root);}
  const mobility=p.f==='mobility';
  const cards=p.f?allItems.filter(x=>family(x.id)===p.f&&(!p.s||sub(x.id)===p.s)):allItems;
  const aside=document.createElement('aside');aside.className='ac-catalog-search';
  const label=document.createElement('label');label.htmlFor='ac-full-search';
  label.textContent=tx(copy('Find a product','搜索产品','Buscar un producto','Найти продукт'));
  const search=document.createElement('input');search.id='ac-full-search';search.type='search';search.className='ac-model-search';
  search.placeholder=tx(copy('Keyword, model or use','输入关键词、型号或用途','Palabra, modelo o uso','Слово, модель или назначение'));
  search.autocomplete='off';search.setAttribute('aria-controls','ac-search-results');
  const hint=document.createElement('p');hint.className='ac-search-hint';
  hint.textContent=letters.includes(locale())?tx(copy('Try: HARBOR, 12 V, or home backup.','例如：HARBOR、12V、家庭备电。','Ej.: HARBOR, 12 V o respaldo doméstico.','Например: HARBOR, 12 В или резерв для дома.')):'HARBOR · 12 V · '+tx(filters.storage.residential);
  aside.append(label,search,hint);
  if(p.f){const clear=document.createElement('a');clear.className='ac-mobility-all';clear.href=href();clear.dataset.acFamily='';clear.textContent='← '+tx(copy('All products','全部产品','Todos los productos','Вся продукция'));aside.append(clear);}
  const main=document.createElement('div');main.className='ac-catalog-results';
  const heading=document.createElement('h2');heading.id='ac-heading';heading.tabIndex=-1;
  const groupTitle=p.f?(filters[p.f]?.[p.s]||(mobility?copy('TRAILFORCE · Mobility','TRAILFORCE · 动力电池','TRAILFORCE · Movilidad','TRAILFORCE · Тяговые АКБ'):title[ids.indexOf(p.f)])):copy('All products','全部产品','Todos los productos','Вся продукция');
  heading.textContent=tx(groupTitle);
  const summary=document.createElement('p');summary.className='ac-search-count';summary.setAttribute('role','status');
  const bar=document.createElement('div');bar.className='ac-search-top';bar.append(heading,summary);
  root.replaceChildren(aside,main);main.append(bar);
  const grid=document.createElement('div');grid.className='ac-grid';
  cards.forEach((x,n)=>{
   const a=document.createElement('a');a.className='ac-card';a.dataset.model=x.id;a.href=modelHref(p,x);
   const img=new Image();img.alt='';img.width=340;img.height=230;img.loading=n<8?'eager':'lazy';img.decoding='async';
   const figure=document.createElement('span');figure.className='ac-card-image';positionCatalogueProduct(figure,img,x.id,x.previewImg||x.img);
   const info=document.createElement('span');info.className='ac-card-text';
   const model=document.createElement('small');model.textContent=modelTable[x.id]?.model||x.code;const name=document.createElement('strong');name.textContent=prettyModel(x);
   const tail=document.createElement('span');tail.className='ac-spec';tail.textContent=tx(copy('View specifications','查看规格','Ver especificaciones','Характеристики'))+' ↗';
   info.append(model,name);if(fact(x)){const f=document.createElement('small');f.className='ac-facts';f.textContent=fact(x);info.append(f);}info.append(tail);a.append(figure,info);grid.append(a);

  });
  grid.id='ac-search-results';main.append(grid);
  const empty=document.createElement('p');empty.className='ac-search-empty';
  empty.textContent=letters.includes(locale())?tx(copy('No products match. Try a shorter keyword or a model number.','没找到匹配产品。试试更短的关键词，或者直接搜型号。','No hay coincidencias. Prueba una palabra más corta o el modelo.','Совпадений нет. Попробуйте более короткий запрос или модель.')):tx(copy('Search results','搜索结果','Resultados','Результаты поиска'))+': 0';
  empty.hidden=true;main.append(empty);
  const compact=(s)=>String(s??'').normalize('NFKD').toLowerCase().replace(/\p{M}/gu,'').replace(/[^\p{L}\p{N}]+/gu,'');
  const uses={
   mobility:'golf cart golfcar traction fleet mobility golf buggy 高尔夫球车 动力电池 球车电池 观光车 carro de golf coche de golf tracción movilidad гольф кар тяговый аккумулятор',
   residential:'家庭 家用 住宅 家庭备电 家用备电 停电备用 停电备电 光伏自用 家储 home backup home battery residential solar self consumption respaldo doméstico respaldo residencial batería hogar резерв для дома домашний резерв',
   commercial:'工商业 工商储 工商业储能 削峰填谷 削峰 需量管理 工厂园区 商业备电 commercial industrial c&i peak shaving demand management empresa industrial gestión de picos коммерческое промышленное сглаживание пиков',
   balcony:'阳台 阳台储能 微逆 光伏阳台 公寓 balcony solar plug in apartment solar balcón apartamento solar балкон квартира',
   portable:'户外露营 露营 户外用电 便携电源 便携储能 停电应急 portable camping power station outdoor emergency energía portátil camping estación de energía кемпинг переносная портативный портативная электростанция',
   batteries:'房车 房车电池 船用 船舶 深循环 12V 24V 低压 rv camper caravan motorhome marine boat deep cycle autocaravana barco ciclo profundo автодом лодка глубокого цикла',
   inverters:'逆变器 混合逆变器 光储混合 光伏并离网 逆变 inverter hybrid solar híbrido inversor fotovoltaico гибридный инвертор солнечный'
  };
  const extra={
   'trailforce-traction':'TRAILFORCE 64V 72V 76.8V 60Ah 122Ah 150Ah 4.608kWh 9.3696kWh 9.60kWh LiFePO4 tricycle cargo three-wheeler 三轮车 载货 动力电池 triciclo трицикл',
   'trailforce-golf-51100':'TRAILFORCE 48V 51.2V 100Ah 5.12kWh 100A 200A IP67 LiFePO4',
   series_root:'机架 机柜 rack mount server gabinete rack стойка',
   series_ascend:'高压 堆叠 stack modular high voltage alta tensión apilable высоковольтный модульный',
   series_union:'一体机 逆储一体 5+5 all in one aio todo en uno всё в одном',
   preassembled16:'预装 DIY 16度 16度电 kit preassembled premontado комплект',
   home32:'预装 DIY 32度 32度电 double capacidad premontado комплект',
   ess10:'5度 5度电 壁挂 wall mount mural настенный',
   ess16:'16度 16度电 落地 floor standing de pie напольный',
   'harbor-16-pro':'16度 16度电 落地 低温预热 加热 IP65 floor standing preheat heating calefacción подогрев'
  };
  const searchKeys=cards.map(x=>{
   const f=family(x.id),s=f==='storage'?sub(x.id):f;
   return [x.id,x.code,x.name,prettyModel(x),...Object.values(x.names||{}),fact(x),modelTable[x.id]?.model,...(modelTable[x.id]?.aliases||[]),uses[s],tx(filters[f]?.[s]||title[ids.indexOf(f)]),extra[x.id]].map(compact).filter(Boolean);
  });
  const modelKeys=cards.map(x=>[x.id,x.code,modelTable[x.id]?.model,...(modelTable[x.id]?.aliases||[])]
   .map(compact).flatMap(k=>[k,k.replace(/^ae/,'')]).filter(Boolean));
  function applySearch(){
   const raw=search.value.trim(), query=compact(raw);
   const terms=raw.split(/[\s,，]+/u).map(compact).filter(Boolean);
   const active=!!query;
   const exact=active&&modelKeys.some(keys=>keys.includes(query));
   let visible=0;
   [...grid.children].forEach((node,i)=>{const keys=searchKeys[i];
    const match=!active||(exact?modelKeys[i].includes(query):keys.some(k=>k.includes(query))||(terms.length>1&&terms.every(term=>keys.some(k=>k.includes(term)))));
    node.hidden=!match;if(match)visible++;
   });
   heading.textContent=active?tx(copy('Search results','搜索结果','Resultados','Результаты поиска')):tx(groupTitle);
   summary.textContent=visible+' '+(letters.includes(locale())?tx(copy('products','款产品','productos','позиций')):tx(copy('Products','产品','Productos','Продукция')));
   empty.hidden=visible!==0;
  }
  search.addEventListener('input',applySearch);applySearch();if(force)animate(grid);
 }
 const homeLine=copy('Battery storage from home to industry.','从家庭到工商业的储能系统。','Almacenamiento en baterías, del hogar a la industria.','Аккумуляторные системы для дома и бизнеса.');
 const productHeadline={"en":"Energy for every application.","zh":"为不同应用而设计的能源产品。","zh-Hant":"為不同應用而設計的能源產品。","es":"Energía para cada aplicación.","pt-BR":"Energia para cada aplicação.","fr":"De l’énergie pour chaque usage.","de":"Energie für jede Anwendung.","it":"Energia per ogni applicazione.","nl":"Energie voor elke toepassing.","ru":"Энергия для каждой задачи.","pl":"Energia do każdego zastosowania.","tr":"Her uygulama için enerji.","ar":"طاقة لكل استخدام.","fa":"انرژی برای هر کاربرد.","he":"אנרגיה לכל יישום.","hi":"हर उपयोग के लिए ऊर्जा।","bn":"প্রতিটি ব্যবহারের জন্য শক্তি।","ur":"ہر استعمال کے لیے توانائی۔","id":"Energi untuk setiap kebutuhan.","ms":"Tenaga untuk setiap aplikasi.","vi":"Năng lượng cho mọi ứng dụng.","th":"พลังงานเพื่อทุกการใช้งาน","ja":"あらゆる用途に、エネルギーを。","ko":"모든 용도를 위한 에너지.","sw":"Nishati kwa kila matumizi.","ha":"Makamashi don kowane amfani.","zu":"Amandla azo zonke izidingo.","af":"Energie vir elke toepassing.","mi":"He pūngao mō ia whakamahinga.","fil":"Enerhiya para sa bawat gamit."};
 const productLine=copy('Battery storage, hybrid inverters, mobility and portable power.','储能电池、混合逆变器、动力电池与便携电源。','Baterías, inversores híbridos, movilidad y energía portátil.','Аккумуляторы, гибридные инверторы, тяговые батареи и портативное питание.');
 const productDesc=copy('Find the right system by application, voltage and model.','按应用、供电电压和型号选型。','Encuentre el equipo por aplicación, tensión y modelo.','Выберите оборудование по назначению, напряжению и модели.');
 const browserTitle=copy('Energy Storage, Hybrid Inverters & Portable Power | ANTHRISE','储能系统、混合逆变器与便携电源 | 昂旭 ANTHRISE','Almacenamiento, inversores híbridos y energía portátil | ANTHRISE','Накопители, гибридные инверторы и портативное питание | ANTHRISE');
 const meta=copy('Explore ANTHRISE residential and commercial energy storage, hybrid inverters, 12 V and 24 V LiFePO₄ batteries, and portable power stations.','浏览昂旭的家用与工商业储能、混合逆变器、12 V 和 24 V 磷酸铁锂电池及便携电源。','Explore el almacenamiento residencial y comercial de ANTHRISE, los inversores híbridos, las baterías LiFePO₄ de 12 V y 24 V y la energía portátil.','Системы ANTHRISE для дома и бизнеса: накопители, гибридные инверторы, LiFePO₄ 12 и 24 В и портативные электростанции.');
 const useCases=[
  copy('Store daytime solar generation for evening use and backup.','把白天产生的光伏电留到晚上或停电时使用。','Almacene la generación solar del día para usarla por la noche o como respaldo.','Сохраняйте дневную солнечную энергию для вечера и резервного питания.'),
  copy('Size storage around your site’s loads and operating hours.','按现场负载和运营时段配置储能。','Dimensione el almacenamiento según las cargas y horarios de su instalación.','Подбирайте накопитель по нагрузке и режиму работы объекта.'),
  copy('Plan battery capacity around daily demand and reserve time.','按日用电量与备用时长配置电池。','Calcule la capacidad según el consumo diario y la autonomía requerida.','Рассчитайте ёмкость по суточному потреблению и времени автономии.'),
  copy('Light paths, courtyards and entrances. Choose solar, wired or backup lighting to suit the site.','为步道、庭院与出入口选配照明，按现场条件选择太阳能、布线或备用照明。','Ilumine senderos, patios y accesos con sistemas solares, cableados o de respaldo según el lugar.','Освещение дорожек, дворов и входов: солнечное, проводное или резервное, по условиям объекта.')
 ];
 const homePoints=[
  {at:'pv',label:copy('Rooftop solar','屋顶光伏','Solar en el tejado','Солнечные панели'),note:copy('Generates electricity during daylight.','白天发电，为负载供电或给电池充电。','Genera electricidad durante el día.','Вырабатывают электроэнергию днём.')},
  {at:'inv',label:copy('Hybrid inverter','混合逆变器','Inversor híbrido','Гибридный инвертор'),note:copy('Manages the flow of power between solar, the battery and household loads.','协调光伏、电池和家庭负载之间的供电。','Gestiona el flujo de energía entre la solar, la batería y las cargas domésticas.','Управляет потоком энергии между панелями, батареей и нагрузками.')},
  {at:'bat',label:copy('16.08 kWh home battery','16.08 kWh 家储电池','Batería residencial de 16,08 kWh','Домашняя батарея 16,08 кВт·ч'),note:copy('Stores energy for evenings and backup. AE-HARBOR-16314-F is a model to explore.','储存电能，供夜间及备电使用。相关型号 AE-HARBOR-16314-F。','Almacena energía para la noche y el respaldo. Consulte el modelo AE-HARBOR-16314-F.','Запас энергии для вечера и резервного питания. Модель AE-HARBOR-16314-F.')}
 ];
 const sceneWords={
  recommended:copy('Recommended solutions','推荐解决方案','Soluciones recomendadas','Рекомендуемые решения'),
  discuss:copy('Discuss your solution','讨论你的解决方案','Hablemos de su solución','Обсудить ваше решение'),
  display:copy('Illustrative scene','应用场景示意','Escena ilustrativa','Иллюстрация применения'),
  close:copy('Close','关闭','Cerrar','Закрыть'),
  model:copy('View a related model','查看相关型号','Ver un modelo relacionado','Посмотреть связанную модель'),
  concept:copy('Select a starting point, then size it to your site.','先选一个方向，再按现场需求配置。','Elija un punto de partida y adáptelo a su proyecto.','Выберите исходный вариант и адаптируйте его к объекту.'),
  use:copy('Discuss this option','咨询这个方案','Consultar esta opción','Обсудить этот вариант')
 };
 const hotspot=(x,y,align,label,note,model)=>({x,y,align,label,note,model});
 const scenesPoints=[
  homePoints.map(({label,note},i)=>hotspot([.40,.72,.72][i],[.36,.29,.58][i],'left',label,note,['','solvia-6','ess16'][i])),
  [
   hotspot(.40,.23,'left',copy('Rooftop PV','仓库屋顶光伏','FV en cubierta','Панели на крыше'),copy('On-site generation can cover daytime demand; confirm usable roof area and the load curve.','为白天负载供电；先核对可用屋顶面积与负载曲线。','Cubre demanda diurna; revise la superficie disponible y el perfil de carga.','Покрывает дневную нагрузку; уточните площадь крыши и график потребления.')),
   hotspot(.63,.52,'left',copy('C&I storage cabinet','工商业储能柜','Armario de almacenamiento','Шкаф накопления'),copy('Size power and capacity around peak loads, reserve time and site constraints.','按峰值负载、备用时长、场地限制确定功率与容量。','Dimensione potencia y capacidad según picos, autonomía y espacio.','Подберите мощность и ёмкость по пикам, автономности и месту.'),'anthrise-125kw-261kwh'),
   hotspot(.86,.48,'right',copy('Site distribution','配电与关键负载','Distribución y cargas','Распределение и нагрузки'),copy('Identify essential circuits and grid connection constraints before choosing the operating mode.','先划定关键回路与并网条件，再决定运行方式。','Identifique circuitos críticos y requisitos de conexión antes de elegir el modo.','Сначала определите критические цепи и условия подключения к сети.'))
  ],
  [
   hotspot(.50,.508,'left',copy('Solar input','离网光伏输入','Entrada solar','Солнечный ввод'),copy('Use the site’s sunlight and seasonal demand when estimating generation.','按当地日照与季节负载估算发电量。','Estime la generación según el sol y la demanda estacional.','Оцените выработку по инсоляции и сезонной нагрузке.')),
   hotspot(.80,.65,'right',copy('Battery and conversion','储能与逆变','Baterías y conversión','Батареи и преобразование'),copy('Size the battery for daily energy and days of autonomy, then check surge loads and inverter compatibility.','按日耗电及备用天数配置电池，再核对启动峰值与逆变器兼容性。','Calcule batería según consumo y días de autonomía; revise picos y compatibilidad.','Рассчитайте батарею по расходу и дням автономности; проверьте пуски и совместимость.')),
   hotspot(.41,.595,'left',copy('Remote loads','现场用电负载','Cargas del sitio','Потребители объекта'),copy('Separate essentials from flexible loads such as pumps and tools.','区分必须持续供电的设备与可错峰使用的水泵、工具。','Separe las cargas críticas de las flexibles, como bombas y herramientas.','Отделите критические нагрузки от гибких, например насосов и инструментов.'))
  ],
  [
   hotspot(.20,.69,'left',copy('Garden and path','庭院与步道','Jardín y sendero','Сад и дорожки'),copy('Use stake lights or low bollards for comfortable wayfinding. Choose solar for sunny areas or wired power for shade and dependable timing.','用地插灯或低位庭院灯引导动线；日照好可选太阳能，遮阴或需定时长亮时考虑布线。','Use estacas o balizas bajas; solar con sol directo o cableado en sombra.','Подойдут грунтовые светильники или болларды; в тени лучше проводное питание.')),
   hotspot(.51,.320,'left',copy('Area and perimeter','区域与外围','Áreas y perímetro','Площадки и периметр'),copy('Integrated fixtures suit simple mounting. Split fixtures place the separate panel where it receives sun.','一体式便于安装；分体式可把独立光伏板装到更有日照的位置。','La luminaria integrada simplifica el montaje; el panel separado aprovecha mejor el sol.','Моноблок проще в монтаже; отдельную панель можно разместить на солнце.')),
   hotspot(.73,.282,'right',copy('Entrance and backup','出入口与备用照明','Acceso y respaldo','Вход и резерв'),copy('Plan battery-backed entrance lighting around the required runtime. Any regulated egress installation needs local compliance review.','按所需备用时长选配出入口照明；涉及法定疏散照明的项目按当地规范另行选型。','Planifique autonomía; revise la normativa local si se trata de evacuación.','Подберите время резерва; эвакуационное освещение требует проверки местных норм.'))
  ]
 ];
 const plans=[
  [
   [copy('Essential-load backup','关键回路备电','Respaldo esencial','Резерв важных цепей'),copy('Prioritize essential circuits; a 5.12 kWh module is a starting point, not a runtime promise.','先划定关键回路；5.12 kWh 可作为选型起点，实际时长按负载计算。','Priorice circuitos esenciales; 5,12 kWh es un punto de partida, no una autonomía garantizada.','Начните с важных цепей; 5,12 кВт·ч — ориентир, не гарантия автономности.'),'ess10'],
   [copy('Solar self-consumption','光伏自发自用','Autoconsumo solar','Самопотребление'),copy('Use a hybrid inverter and storage to shift daytime solar to evening use.','用混合逆变器搭配电池，把白天的光伏电留到晚上。','Combine inversor híbrido y batería para aprovechar por la noche la energía del día.','Гибридный инвертор и батарея переносят дневную выработку на вечер.'),'ess16'],
   [copy('Longer backup','更长备电','Respaldo prolongado','Длительный резерв'),copy('Plan capacity and power for the actual load and permitted system expansion.','按实际负载和系统可扩容范围配置功率与容量。','Defina potencia y capacidad según cargas y ampliación permitida.','Рассчитайте мощность и ёмкость с учётом нагрузки и расширения.'),'home32']
  ],[
   [copy('Peak-demand management','削峰与需量管理','Gestión de picos','Снижение пиков'),copy('Compare the site’s load curve and tariff before sizing the cabinet.','先对照负载曲线和电价机制，再定柜体容量。','Revise el perfil de carga y la tarifa antes de dimensionar.','До подбора шкафа изучите график нагрузки и тариф.'),'anthrise-125kw-261kwh'],
   [copy('PV self-consumption','提高光伏自用率','Autoconsumo FV','Самопотребление ФЭМ'),copy('Store daytime surplus for later shifts instead of assuming all generation is consumed on-site.','把光伏余电留给后续班次，按实际用电曲线匹配。','Guarde excedentes para turnos posteriores.','Сохраняйте избыток выработки для следующих смен.'),'anthrise-50kw-112kwh'],
   [copy('Priority loads and backup','关键负载与备用供电','Cargas prioritarias y respaldo','Приоритетные нагрузки'),copy('Confirm essential loads and transfer requirements before specifying backup.','先明确必须保电的设备和切换要求，再做配置。','Confirme cargas esenciales y requisitos de transferencia.','Уточните важные нагрузки и требования к переключению.')]
  ],[
   [copy('Independent site power','独立站点供电','Energía autónoma','Независимое питание'),copy('Size PV, storage and conversion for a remote building with limited or no grid access.','为无电网或接入受限的建筑配置光伏、储能与逆变。','Dimensione FV, batería y conversión para sitios sin red fiable.','Подберите панели, батарею и инвертор для объекта без надёжной сети.')],
   [copy('Hybrid backup','离网混合备电','Respaldo híbrido','Гибридный резерв'),copy('Consider solar and battery with an additional supply where long outages or low sunlight are expected.','在长期停电或日照不足的地方，可评估储能加额外电源。','Evalúe una fuente adicional si hay cortes largos o poca insolación.','При долгих отключениях или малом солнце оцените дополнительный источник.')],
   [copy('Portable and mobile power','便携与移动供电','Energía portátil y móvil','Портативное питание'),copy('For temporary loads, RVs and field tools, compare power, energy and available charging sources.','临时作业、房车和工具供电，按输出功率、容量和充电方式选型。','Para trabajo temporal y vehículos recreativos, compare potencia, capacidad y recarga.','Для временных работ и автодомов сравните мощность, ёмкость и зарядку.'),'volt-2500']
  ],[
   [copy('Courtyard and landscape','庭院与景观照明','Patios y paisajismo','Дворы и ландшафт'),copy('Stake lights or bollards for paths, planters and hospitality courtyards. Solar or low-voltage wiring depends on shade and operating hours.','用地插灯或庭院灯照亮步道、花坛及酒店庭院。看遮阴和亮灯时长选太阳能或低压布线。','Estacas o balizas para senderos y patios; solar o cableado de baja tensión según sombra y horario.','Грунтовые светильники или болларды; солнечное или низковольтное питание по тени и графику.')],
   [copy('Integrated solar lighting','一体式太阳能照明','Iluminación solar integrada','Моноблочное солнечное освещение'),copy('A compact choice for sunny courtyards, entrances and short private paths.','适合日照充足、希望少布线的小庭院、入口和短步道。','Opción compacta para patios soleados, accesos y senderos cortos.','Компактный вариант для солнечных дворов, входов и коротких дорожек.')],
   [copy('Split solar area lighting','分体式太阳能区域照明','Iluminación solar con panel separado','Раздельное солнечное освещение'),copy('Place the panel and lamp independently for yards, access routes and site perimeters.','灯头与光伏板分开安装，适合场院、通道及场地外围。','Instale panel y luminaria por separado en patios, accesos y perímetros.','Разместите панель и светильник отдельно на территории, въезде и периметре.')],
   [copy('Entrance and standby lighting','出入口与备用照明','Acceso e iluminación de respaldo','Входы и резервное освещение'),copy('Consider wired fixtures or battery-backed options. Define required runtime and check local rules for regulated emergency use.','可选布线或电池备用方式；先定亮灯时长，应急疏散用途另按当地规则选型。','Considere sistema cableado o batería; confirme autonomía y normativa de emergencia.','Рассмотрите проводной вариант или резервную батарею; уточните автономность и требования норм.')]
  ],
  [
   [copy('Electric tricycles','电动三轮车','Triciclos eléctricos','Электротрициклы'),copy('Select 64 V or 72 V class and capacity according to the vehicle, controller current and battery compartment.','按车辆电压、控制器电流与安装空间选择64V或72V级电池及容量。','Seleccione clase 64 V o 72 V según vehículo, controlador y alojamiento.','Выберите класс 64 или 72 В, учитывая машину, контроллер и отсек.'),'trailforce-traction'],
   [copy('Golf carts','高尔夫球车','Carros de golf','Гольф-кары'),copy('Evaluate 51.2 V 100 Ah LiFePO₄ for compatible golf carts; confirm charger and controller requirements.','按球车充电器与控制器需求评估51.2V100Ah磷酸铁锂电池。','Evalúe 51,2 V 100 Ah LiFePO₄ y confirme cargador y controlador.','Оцените LiFePO₄ 51,2 В 100 А·ч и требования зарядного устройства и контроллера.'),'trailforce-golf-51100']
  ]
 ];
 // Lighting remains a consultation category; these are family selectors, not product pages.
 const lightingFamilies={
  G01:copy('Three-head PIR wall light','三头感应壁灯','Luz de pared PIR de tres cabezales','Трёхсекционный светильник с PIR'),
  G11:copy('Four-head wall light','四头壁灯','Luz de pared de cuatro cabezales','Четырёхсекционный настенный светильник'),
  G04:copy('Up/down wall light','上下出光壁灯','Aplique de doble haz','Фасадный светильник вверх/вниз'),
  G09:copy('Split-panel floodlight','分体投光灯','Proyector de panel separado','Прожектор с выносной панелью'),
  G05:copy('Integrated pole light','一体式杆装灯','Luminaria solar de poste','Солнечный моноблок на опоре'),
  B03:copy('Garden stake spotlight','庭院地插射灯','Foco de jardín con estaca','Садовый прожектор на колышке'),
  B05:copy('Path bollard','步道柱灯','Baliza para senderos','Садовый столбик'),
  A02:copy('Warm patio string light','暖光庭院串灯','Guirnalda cálida para patios','Тёплая гирлянда для террас'),
  R03:copy('Two-light off-grid kit','离网一板两灯套装','Kit autónomo de dos luces','Автономный комплект с двумя лампами'),
  E02:copy('Mains-powered UFO high bay','市电 UFO 工矿灯','Campana industrial UFO de red','Сетевой промышленный светильник UFO'),
  W08:copy('Solar step wall light','台阶感应壁灯','Aplique solar para escaleras','Солнечный светильник для ступеней'),
  E01:copy('Mains-powered outdoor floodlight','市电户外投光灯','Proyector exterior de red','Сетевой уличный прожектор'),
  B01:copy('Solar post-top lantern','太阳能柱头灯','Farol solar para poste','Солнечный фонарь на столб'),
  W09:copy('Shielded solar wall light','下遮光太阳能壁灯','Aplique solar apantallado','Экранированный солнечный настенный светильник'),
  B06:copy('Solar ground marker','太阳能地面导向标灯','Baliza solar de suelo','Солнечный наземный маркер'),
  R04:copy('Split solar linear light','分体太阳能线性灯','Luz lineal solar con panel separado','Линейный светильник с выносной панелью'),
  R06:copy('Rechargeable work light','便携充电工作灯','Luz de trabajo recargable','Аккумуляторный рабочий светильник'),
  B08:copy('24 V facade wall washer','24 V户外线性洗墙灯','Bañador de pared de 24 V','Фасадный светильник 24 В')
 };
 const lightingHotFamilies=[['B03','B05','A02','B01','B06','B08'],['G05','G09','E01','E02','R04'],['G01','G11','G04','R03','W08','W09','R06']];
 const lightingPlanFamilies=[['B03','B05','B01'],['G01','G11','G05'],['G09','R04'],['G04','R03','R06'],['E02'],['B08','A02'],['R04','G09'],['W08','B06','E01'],['W09','G04']];
 plans[3].push([copy('Warehouse and facility lighting','仓库与设施照明','Iluminación de naves e instalaciones','Освещение склада и цеха'),copy('Compare mains-powered high bays by mounting height and work area.','按安装高度和作业区选配市电工矿灯。','Compare campanas de red según la altura y la zona de trabajo.','Подбор сетевых светильников по высоте монтажа и рабочей зоне.')]);
 plans[3].push([copy('Facade and terrace','建筑立面与露台','Fachadas y terrazas','Фасады и террасы'),copy('Choose controlled warm light and a mounting method for the facade.','按立面要求选择暖光、控光与安装方式。','Elija luz cálida controlada y el montaje para la fachada.','Выберите управляемый тёплый свет и монтаж по фасаду.')]);
 plans[3].push([copy('Remote sites','远端场地','Instalaciones remotas','Удалённые площадки'),copy('Specify winter sunlight, light levels and service access.','按冬季日照、亮度及检修条件选型。','Indique sol invernal, nivel de luz y acceso de mantenimiento.','Укажите зимнюю инсоляцию, освещённость и доступ для обслуживания.')]);
 plans[3].push([copy('Paths and parking','步道与停车场','Senderos y estacionamientos','Дорожки и парковки'),copy('Choose low-level guidance or area floodlighting based on the layout.','按布局选择低位导向或区域泛光。','Según el trazado, elija balizas o iluminación de área.','По планировке выберите низкие маркеры или заливающий свет.')]);
 plans[3].push([copy('Architectural entrances','高端入口照明','Entradas arquitectónicas','Архитектурное освещение входов'),copy('Match optics, finish and occupancy control to the entrance.','按入口设计选配光型、外观与感应控制。','Adapte óptica, acabado y control al acceso.','Подберите оптику, отделку и датчики под входную зону.')]);
 function lightingInquiry(code, label){
  const a=document.createElement('a'),url=new URL('/contact.html',location.origin);
  url.searchParams.set('lang',locale());url.searchParams.set('topic','lighting');
  url.searchParams.set('lighting',code);a.href=url.pathname+url.search;
  a.textContent=(lightingFamilies[code]?tx(lightingFamilies[code]):label)+' · AE-L-'+code+' ↗';
  return a;
 }
 function lightingLinks(container,codes){
  const box=document.createElement('div');box.className='ac-lighting-options';
  for(const code of codes??[])box.append(lightingInquiry(code,''));
  container.append(box);
 }
 let currentPoint=-1;
 function modelLink(id){
  const item=allItems.find(p=>p.id===id);if(!item)return null;
  const a=document.createElement('a');a.href=modelHref({},item);a.textContent=tx(sceneWords.model)+' ↗';
  return a;
 }
 function inquiryLink(option, title){
  const a=document.createElement('a');a.href='#contact';a.textContent=tx(sceneWords.use)+' ↗';
  a.onclick=()=>{
   const d=$('#ac-plan-dialog');if(d?.open)d.close();
   const area=$('#contact textarea');
   if(area&&!area.value.trim()){
    area.value=title+' · '+option+'\n';area.dispatchEvent(new Event('input',{bubbles:true}));
   }
   const select=$('#contact select'),active=$$('.sceneNav button').findIndex(b=>b.getAttribute('aria-pressed')==='true');
   if(select&&active>=0&&active<select.options.length)select.selectedIndex=active;
  };
  return a;
 }
 function renderPoints(){
  if($('#solution-scenes.ar-solution-editorial'))return;
  const layout=$('.solutionLayout');if(!layout)return;
  const active=$$('.sceneNav button').findIndex(b=>b.getAttribute('aria-pressed')==='true');
  if(active<0)return;
  const key=locale()+':'+active;
  const box=$('#ac-scene-points',layout)||document.createElement('div');
  if(!box.id){box.id='ac-scene-points';box.dataset.noTranslate='';layout.append(box);}
  if(box.dataset.key===key)return;
  box.dataset.key=key;currentPoint=-1;box.replaceChildren();
  const details=document.createElement('div');details.className='ac-hot-detail';details.id='ac-hot-detail';details.setAttribute('role','region');details.hidden=true;
  const local=window.ANTHRISE_SOLUTIONS?.copy[window.ANTHRISE_I18N?.language];const pts=local&&!local.values?[]:(scenesPoints[active]||[]);
  const controls=pts.map((p,i)=>{
   const b=document.createElement('button');b.className='ac-hot'+(p.at?' ac-hot-'+p.at:' ac-hot-anchored');b.type='button';b.setAttribute('aria-expanded','false');b.setAttribute('aria-controls','ac-hot-detail');
   if(p.x){b.dataset.x=p.x;b.dataset.y=p.y;b.dataset.align=p.align;}
   b.innerHTML='<span class="ac-plus" aria-hidden="true">+</span><span class="ac-hot-label"></span>';putText($('.ac-hot-label',b),tx(p.label));
   b.addEventListener('click',()=>pick(currentPoint===i?-1:i));box.append(b);return b;
  });
  function pick(i,refocus=false){
   const previous=currentPoint;currentPoint=i;controls.forEach((b,n)=>b.setAttribute('aria-expanded',String(i===n)));details.hidden=i<0;
   if(i<0){if(refocus)controls[previous]?.focus();return;}
   const p=pts[i], h=document.createElement('strong'), para=document.createElement('p'), close=document.createElement('button');
   h.textContent=tx(p.label);para.textContent=tx(p.note);close.type='button';close.className='ac-hot-close';close.textContent='×';close.setAttribute('aria-label',tx(sceneWords.close));close.onclick=()=>pick(-1,true);
   details.replaceChildren(close,h,para);details.setAttribute('aria-label',tx(p.label));
   const a=p.model&&modelLink(p.model);if(a)details.append(a);if(active===3)lightingLinks(details,lightingHotFamilies[i]);animate(details);
  }
  box.onkeydown=e=>{if(e.key==='Escape'&&currentPoint>=0){e.stopPropagation();pick(-1,true);}};
  box.append(details);positionPoints();
  renderRecommendations(active);
 }
 function positionPoints(){
  const layout=$('.solutionLayout');if(!layout?.clientWidth)return;
  const nav=$('.sceneNav',layout);
  const stage=layout.closest('.solutionStage');
  if(nav&&stage)stage.style.setProperty('--ac-mobile-photo-top',nav.offsetTop+nav.offsetHeight+8+'px');
  const w=layout.clientWidth,h=layout.clientHeight,scale=Math.max(w/16,h/9),rw=16*scale,rh=9*scale;
  $$('.ac-hot-anchored',layout).forEach(b=>{
    const x=(w-rw)*.5+Number(b.dataset.x)*rw,y=(h-rh)*.5+Number(b.dataset.y)*rh;
    b.style.setProperty('--point-x',Math.max(35,Math.min(w-35,x))+'px');
    b.style.setProperty('--point-y',Math.max(150,Math.min(h-95,y))+'px');
  });
 }
 function renderRecommendations(active){
  const actions=$('.sceneActions');if(!actions)return;
  let button=$('#ac-plan-open');
  if(!button){button=document.createElement('button');button.id='ac-plan-open';button.type='button';button.setAttribute('aria-haspopup','dialog');actions.prepend(button);}
  button.textContent=window.ANTHRISE_SOLUTIONS?.copy[window.ANTHRISE_I18N?.language]?.recommended||tx(sceneWords.recommended);
  button.onclick=()=>openPlans(active);
  let label=$('#ac-scene-label');
  if(!label){label=document.createElement('span');label.id='ac-scene-label';label.dataset.noTranslate='';$('.solutionLayout').append(label);}
  label.hidden=active===2;
  label.hidden=true;
 }
 function openPlans(active){
  const code=window.ANTHRISE_I18N?.language||language(), local=window.ANTHRISE_SOLUTIONS?.copy[code];
  if(local&&!local.values){
   const d=$('#ac-plan-dialog')||document.createElement('dialog');
   if(!d.id){d.id='ac-plan-dialog';d.dataset.noTranslate='';d.setAttribute('aria-labelledby','ac-plan-title');document.body.append(d);}
   const main=document.createElement('div');main.className='ac-plan-content';
   const title=document.createElement('h2');title.id='ac-plan-title';title.textContent=local.names[active];
   const intro=document.createElement('p');intro.textContent=local.descriptions[active];
   const grid=document.createElement('div');grid.className='ac-plan-grid';
   const links=[...$$('.sceneProductLinks a')];
   links.forEach((link,i)=>{const article=document.createElement('article'),h=document.createElement('h3'),a=document.createElement('a');h.textContent=local.productNames[active][i];a.href=link.href;a.textContent=local.recommended;article.append(h,a);grid.append(article)});
   const cta=document.createElement('a');cta.href=$('.sceneInquiry').href;cta.textContent=local.inquiry;cta.style.cssText='display:inline-block;margin-top:15px;color:#ebebeb';
   const close=document.createElement('button');close.type='button';close.className='ac-plan-close';close.textContent='×';close.setAttribute('aria-label',tx(sceneWords.close));close.onclick=()=>d.close();main.append(title,intro,grid,cta);d.replaceChildren(close,main);d.showModal();return;
  }
  const d=$('#ac-plan-dialog')||document.createElement('dialog');
  if(!d.id){d.id='ac-plan-dialog';d.dataset.noTranslate='';d.setAttribute('aria-labelledby','ac-plan-title');document.body.append(d);}
  const main=document.createElement('div'),body=document.createElement('div'),title=document.createElement('h2'),intro=document.createElement('p'),close=document.createElement('button');
  const section=$('.sceneNav button[aria-pressed=true]').textContent;
  title.textContent=section+' · '+tx(sceneWords.recommended);title.id='ac-plan-title';intro.textContent=tx(sceneWords.concept);
  close.type='button';close.className='ac-plan-close';close.autofocus=true;close.textContent='×';close.setAttribute('aria-label',tx(sceneWords.close));close.onclick=()=>d.close();
  for(const [j,[name,copyText,model]] of plans[active].entries()){
   const article=document.createElement('article'),h=document.createElement('h3'),p=document.createElement('p'),links=document.createElement('div');
   h.textContent=tx(name);p.textContent=tx(copyText);
   const related=model&&modelLink(model);if(related)links.append(related);
   if(active===3){lightingLinks(links,lightingPlanFamilies[j]);const a=document.createElement('a'),url=new URL('/contact.html',location.origin);url.searchParams.set('lang',locale());url.searchParams.set('topic','lighting');url.searchParams.set('lighting','P'+(j+1));a.href=url.pathname+url.search;a.textContent=tx(sceneWords.use)+' ↗';links.append(a);}else if(active===4){const a=document.createElement('a');a.href='/contact.html?lang='+language()+'&topic=mobility#inquiry';a.textContent=tx(sceneWords.use)+' ↗';links.append(a);}else links.append(inquiryLink(tx(name),section));article.append(h,p,links);body.append(article);
  }
  main.className='ac-plan-content';body.className='ac-plan-grid';main.append(title,intro,body);d.replaceChildren(close,main);d.showModal();
 }
 function updateCopy(){
  if(!nativeShell)return;
  const l=language();const d=tx(meta),t=tx(browserTitle);
  if(document.title!==t)document.title=t;
  for(const key of ['meta[name=description]','meta[property="og:description"]']){const m=$(key);if(m&&m.content!==d)m.content=d;}
  if($('meta[property="og:title"]'))$('meta[property="og:title"]').content=t;
  putText($('#products .hero h1'),productHeadline[locale()]||productHeadline.en);putText($('#products .hero p'),tx(productLine)+' '+tx(productDesc));putText($('#home h1'),tx(homeLine));
  const cta=$('#home .homeScene a[data-ac-family]');if(cta){cta.dataset.acFamily='';putText(cta,tx(copy('Explore Products','查看产品','Ver productos','Смотреть продукцию'))+' ↗');putLink(cta,href());}
  const landing=[
   ['.homeProductStatus--ci',copy('Commercial & industrial storage','工商业储能','Almacenamiento comercial e industrial','Коммерческие накопители')],
   ['.homeProductStatus--balcony',copy('Balcony battery storage','阳台储能','Almacenamiento para balcón','Балконные накопители')],
   ['.homeProductStatus--stack',copy('Modular high-voltage battery storage','模块化高压储能','Almacenamiento modular de alta tensión','Модульные высоковольтные накопители')],
   ['.homeScene--storage .homeCaption h2',copy('Solar energy, ready when you need it.','让光伏发电用在需要的时候。','Energía solar disponible cuando la necesitas.','Солнечная энергия тогда, когда она нужна.')],
   ['#contact-heading',copy('Plan your project','为你的项目选型','Planifica tu proyecto','Спланируйте ваш проект')]
  ];
  for(const [selector,words] of landing)putText($(selector,$('#home')),tx(words));
  if(!window.ANTHRISE_SOLUTIONS){
  const text=$('.sceneText p'), active=$$('.sceneNav button').findIndex(b=>b.getAttribute('aria-pressed')==='true');if(active>=0)putText(text,tx(useCases[active]));
  const light=tx(copy('Lighting solutions','照明解决方案','Soluciones de iluminación','Световые решения'));
  putText($('.sceneNav button:last-child span'),light);
  if(active>=0){
   const h=$('.sceneText h1');h.dataset.noTranslate='';
   const en=['Home energy','Commercial storage','Off-grid power','Lighting solutions'][active];
   const core=[copy('Home energy','家庭能源','Energía residencial','Домашняя энергетика'),
    copy('Commercial storage','工商业储能','Almacenamiento comercial','Коммерческие накопители'),
    copy('Off-grid power','离网供电','Energía aislada','Автономное питание'),
    copy('Lighting solutions','照明解决方案','Soluciones de iluminación','Световые решения')];
   const current=window.ANTHRISE_I18N?.language?.split('-')[0];
   putText(h,current&&!letters.includes(current)?(window.ANTHRISE_I18N?.t(en)||en):tx(core[active]));
  }
  if(active===3){
   const rows=$$('.sceneText dd');
   putText(rows[0],tx(copy('Courtyards · Paths · Entrances','庭院 · 步道 · 出入口','Patios · Senderos · Accesos','Дворы · Дорожки · Входы')));
   putText(rows[1],tx(copy('Solar · Wired · Battery backup','太阳能 · 布线 · 电池备用','Solar · Cableada · Con respaldo','Солнечное · Проводное · Резервное')));
   putText(rows[2],tx(copy('Plan mounting, coverage and runtime','按安装条件、照度范围和时长选型','Planifique el montaje, la cobertura y la autonomía','Учитывайте установку, зону освещения и автономность')));
  }
  putText($('.sceneInquiry'),tx(sceneWords.discuss)+' ↗');
  putText($('#contact select[name=topic] option:nth-child(4)'),light);
  const related=$('.sceneProducts');
  if(related){related.dataset.acFamily='storage';related.dataset.acSub=active===0?'residential':active===1?'commercial':'';putLink(related,href('storage',related.dataset.acSub));}
  }
  putText($('#contact form button'),tx(copy('Open email draft','打开邮件草稿','Abrir borrador de correo','Открыть черновик письма'))+' ↗');
  putText($('#contact .contactIntro p'),tx(copy('Tell our sales team what you need to power, or ask about a specific model.','告诉我们需要供电的设备，或咨询你关注的型号。','Cuéntenos qué necesita alimentar o consulte un modelo con nuestro equipo comercial.','Расскажите нашей команде в о нагрузках или уточните конкретную модель.')));
  const resource=$('.siteResources a[data-ac-family]');if(resource){resource.dataset.acFamily='';putLink(resource,href());putText(resource,tx(copy('Product catalogue','产品目录','Catálogo de productos','Каталог продукции')));}
 }
 function stableScenes(){
  if($('#solution-scenes.ar-solution-editorial'))return;
  const root=$('#solution-scenes'),stage=$('.solutionStage'),layers=$$('.solutionBacks .photo');
  if(!root||!stage||layers.length<4||typeof window.showSolution!=='function')return;
  const place=['residential','commercial','offgrid','lighting','mobility']; const last=layers.length-1;
  const names=()=>$$('.sceneNav button span',stage).map(x=>x.textContent);
  const reduced=matchMedia('(prefers-reduced-motion:reduce)');
  const range=document.createElement('div');range.className='ac-walk-runway';range.setAttribute('aria-hidden','true');
  stage.after(range);root.classList.add('ac-walk');stage.classList.add('ac-explicit-scenes');
  const controls=document.createElement('div');controls.className='ac-walk-controls';controls.dataset.noTranslate='';
  const next=document.createElement('button');next.type='button';next.className='ac-walk-next';
  const meter=document.createElement('span');meter.className='ac-walk-meter';meter.ariaHidden='true';
  const prev=document.createElement('button');prev.type='button';prev.className='ac-walk-prev';
  controls.append(meter,prev,next);$('.solutionLayout',stage).append(controls);
  let active=-1,target=-1,frame=0,position=0,step=1,overflow=0,lastStep=0;
  const clamp=(v,min,max)=>Math.min(max,Math.max(min,v));
  const ease=v=>{const t=clamp(v,0,1);return t*t*(3-2*t)};
  function label(){
   if(active<0)return;
   putText(meter,String(active+1).padStart(2,'0')+' / '+String(layers.length).padStart(2,'0'));
   const set=names();
   const w=window.ANTHRISE_SOLUTIONS?.copy[window.ANTHRISE_I18N?.language];const prefix=w?.next||tx(copy('Walk into','走进','Entrar en','Перейти к'));
   putText(next,active===last?(w&&!w.values?prefix+' · '+set[0]:tx(copy('Back to first scene','返回第一个场景','Volver a la primera escena','В начало маршрута'))):prefix+' '+(set[active+1]||''));
   putText(prev,tx(copy('Previous','上一站','Anterior','Назад')));prev.hidden=active===0;
  }
  function setActive(i){
   if(i===active){label();return;}
   active=i;stage.dataset.acScene=place[i];window.showSolution(i);
   if(!root.hidden&&location.hash==='#solutions'&&window.ANTHRISE_SOLUTIONS){const u=new URL(location.href);u.searchParams.set('scene',window.ANTHRISE_SOLUTIONS.keys[i]);if(u.href!==location.href)history.replaceState(history.state,'',u.href);}
   refresh();label();
  }
  function metrics(){
   if(root.hidden)return;
   const w=stage.clientWidth;
   step=Math.max(w<=780?490:380,innerHeight*(w<=780?.75:.71));
   const difference=Math.max(0,stage.offsetHeight-innerHeight);
   overflow=w<=780?difference:0;
   root.style.setProperty('--walk-tail',Math.ceil(last*step)+'px');
   stage.style.setProperty('--walk-top',-overflow+'px');
  }
  function render(){
   frame=0;if(root.hidden)return;
   const travel=-root.getBoundingClientRect().top;
   const p=clamp((travel-overflow)/step,0,last);
   const from=Math.floor(p),to=Math.min(last,from+1);
   const mix=ease((p-from-.20)/.62);
   const scene=Math.min(last,Math.floor(p+.49));
   setActive(scene);
   const moving=target>=0?false:mix>.45&&mix<.54&&from!==to;
   if(moving&&!stage.contains(document.activeElement))stage.classList.add('ac-walk-crossing');else stage.classList.remove('ac-walk-crossing');
   if(p===position&&lastStep===step&&target<0)return;
   position=p;lastStep=step;
   for(let j=0;j<layers.length;j++){
    const l=layers[j];l.dataset.layer='';
    const incoming=j===to&&to!==from;
    let opacity=j===from?1:incoming?mix:0, z=incoming?2:j===from?1:0;
    if(reduced.matches){opacity=j===scene?1:0;z=j===scene?1:0;}
    const push=reduced.matches?0:j===from&&from!==to?mix*.085:incoming?(1-mix)*.055:0;
    const offset=reduced.matches?0:incoming?(1-mix)*3:j===from&&from!==to?-mix*2.5:0;
    l.style.setProperty('--walk-alpha',String(opacity));l.style.setProperty('--walk-layer',String(z));
    l.style.setProperty('--walk-scale',String(1+push));l.style.setProperty('--walk-shift',offset+'%');
   }
   if(target>=0&&Math.abs(p-target)<.025){target=-1;}
  }
  const ask=()=>{if(!frame&&!root.hidden)frame=requestAnimationFrame(render)};
  const choose=(value,immediate=false)=>{
   if(root.hidden)return;
   metrics();const j=clamp(Number(value)||0,0,last);target=j;
   const top=root.getBoundingClientRect().top+scrollY;
   const y=immediate&&j===0?0:top+j*step+(j>0?overflow:0);
   if(immediate||reduced.matches)setActive(j);window.scrollTo({top:y,behavior:immediate||reduced.matches?'instant':'smooth'});ask();
  };
  // Native tab handlers call seekSolution. Both scrolling and buttons drive the same persistent stage.
  next.addEventListener('click',()=>choose((active+1)%layers.length));
  prev.addEventListener('click',()=>choose(Math.max(0,active-1)));
  for(const type of ['wheel','touchstart','keydown'])addEventListener(type,e=>{
   if(type==='keydown'&&!['ArrowDown','ArrowUp','PageDown','PageUp','Home','End',' '].includes(e.key))return;
   if(target>=0&&!root.hidden){target=-1;ask();}
  },{passive:true});
  window.renderSolution=ask;window.seekSolution=choose;
  const reset=()=>{if(root.hidden)return;metrics();ask()};
  addEventListener('resize',reset);addEventListener('anthrise:language-ready',()=>requestAnimationFrame(()=>{label();reset()}));
  new MutationObserver(reset).observe(root,{attributes:true,attributeFilter:['hidden']});
  if(window.ResizeObserver)new ResizeObserver(reset).observe(stage);
  const initial=Math.max(0,$$('.sceneNav button').findIndex(b=>b.getAttribute('aria-pressed')==='true'));setActive(initial);
  if(!root.hidden)choose(initial,true);reset();
 }
 let queued=false;
 function installHeaderWordmark(){
  if(!nativeShell)return;
  const mark=$('body>header img#logo')||$('.anthrise-nav-brand img');
  const src=window.ANTHRISE_HEADER_WORDMARK||'/assets/experience/anthrise-header-wordmark.svg';
  if(mark&&mark.getAttribute('src')!==src){mark.removeAttribute('srcset');mark.src=src;mark.dataset.brandVector='';}
 }
 function refresh(forceLocale=false){installHeaderWordmark();if(forceLocale){const panel=$('.ac-mega');if(panel)delete panel.dataset.locale;lastPage='';}installMenu();renderCatalogue(forceLocale);renderPoints();updateCopy();updateNav();}
 function queue(){if(queued)return;queued=true;requestAnimationFrame(()=>{queued=false;refresh();});}
 function routeChanged(){
  refresh();
  if(nativeShell&&location.hash==='#products'&&new URLSearchParams(location.search).get('back')==='1'){
   const q=new URLSearchParams(location.search);q.delete('back');
   history.replaceState({},'',location.pathname+(q.size?'?'+q.toString():'')+'#products');
   let pos;try{pos=sessionStorage.getItem(scrollKey(selected()));}catch{}
   if(pos!==null&&pos!==undefined) requestAnimationFrame(()=>window.scrollTo({top:Number(pos),behavior:'instant'}));
  }
 }
 function detailBack(){
  const p=window.ANTHRISE_PAGE?.id;if(!p)return;
  const sel=selected();const f=sel.f||family(p);
  if(p.startsWith('anthrise-ae-l-')||p.endsWith('Lighting'))return;
  $$('#backCatalog,#categoryCrumb,[data-ui="back"]').forEach(back=>putLink(back,href(f,sel.s).replace('#products','&back=1#products')));
  if(f==='batteries'){
   const specs=$('#specs');if(specs&&specs.childElementCount>0) {
    const labels={'Nominal voltage':copy('Nominal voltage','标称电压','Tensión nominal','Номинальное напряжение'),'Capacity':copy('Capacity','容量','Capacidad','Ёмкость'),'Energy':copy('Energy','能量','Energía','Энергия'),'Nominal capacity':copy('Nominal capacity','标称容量','Capacidad nominal','Номинальная ёмкость'),'Nominal energy':copy('Nominal energy','标称能量','Energía nominal','Номинальная энергия'),'Cell configuration':copy('Cell configuration','电芯配置','Configuración de celdas','Схема ячеек'),'Dimensions':copy('Dimensions','尺寸','Dimensiones','Размеры')};
    $$('.spec-row span',specs).forEach(e=>{if(labels[e.textContent])putText(e,tx(labels[e.textContent]));});
   }
   const tags=$('#tags');if(tags)$$('span',tags).filter(e=>/5.?10\s*kWh|RS\W*232|RS\W*485|CAN/i.test(e.textContent)).forEach(e=>e.remove());
   const highlights=$('#features');if(highlights)$$('li',highlights).filter(e=>/5.?10\s*kWh|RS\W*232|RS\W*485|CAN|Cell-level protection|电芯级保护|Protecci[oó]n y salud|на уровне ячеек/i.test(e.textContent)).forEach(e=>e.remove());
  }
 }
 function start(){
  if(mounted)return;mounted=true;
  document.documentElement.classList.add('ac-ready');
  if(nativeShell)stableScenes();
  routeChanged();detailBack();
  if(nativeShell){
   document.addEventListener('click',e=>{
    if(e.button!==0||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return;
    const info=getProductLink(e);if(!info)return;
    e.preventDefault();useCategory(...info);
   },true);
   const observer=new MutationObserver(queue);
   if(window.ResizeObserver)new ResizeObserver(positionPoints).observe($('.solutionLayout'));
   for(const target of [$('.sceneNav'),$('.sceneText'),$('.hero',$('#products')),$('#about .aboutHero')])if(target)observer.observe(target,{attributes:target===$('.sceneNav'),attributeFilter:target===$('.sceneNav')?['aria-pressed']:undefined,subtree:true,childList:true,characterData:true});
  }
  addEventListener('hashchange',routeChanged);addEventListener('popstate',routeChanged);
  addEventListener('anthrise:language-ready',()=>{refresh(true);detailBack();});
 }
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start,{once:true});else start();
})();
