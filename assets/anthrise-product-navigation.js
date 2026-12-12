/* ANTHRISE catalogue and scene interaction. Uses the existing model list, routes and photography. */
(() => {
 'use strict';
 const $=(s,r=document)=>r.querySelector(s), $$=(s,r=document)=>[...r.querySelectorAll(s)];
 const catalogueSource=$('#data');
 const nativeShell=!!(catalogueSource&&$('#products .hero')&&$('#solution-scenes'));
 const ids=['storage','inverters','batteries','portable'];
 const letters=['en','zh','es','ru'];
 const language=()=>{const l=(window.ANTHRISE_I18N?.language||new URLSearchParams(location.search).get('lang')||document.documentElement.lang||'en').split('-')[0];return letters.includes(l)?l:'en';};
 const tx=(a)=>a[letters.indexOf(language())]||a[0];
 const copy=(en,zh,es,ru)=>[en,zh,es,ru];
 const title=[
  copy('Energy Storage','储能系统','Almacenamiento de energía','Системы накопления'),
  copy('Hybrid Inverters','混合逆变器','Inversores híbridos','Гибридные инверторы'),
  copy('12V / 24V Batteries','12V / 24V 电池','Baterías de 12 V / 24 V','Аккумуляторы 12 / 24 В'),
  copy('Portable Power','便携电源','Energía portátil','Портативное питание')
 ];
 const blurbs=[
  copy('Residential batteries and commercial systems','家用电池与工商业系统','Baterías residenciales y sistemas comerciales','Батареи для дома и коммерческие системы'),
  copy('Hybrid models from 6 to 12 kW','6–12 kW 混合逆变器','Modelos híbridos de 6 a 12 kW','Гибридные модели от 6 до 12 кВт'),
  copy('LiFePO₄ deep-cycle batteries','磷酸铁锂深循环电池','Baterías LiFePO₄ de ciclo profundo','Тяговые аккумуляторы LiFePO₄'),
  copy('Power stations and expansion batteries','移动电源与扩容电池','Estaciones portátiles y baterías de expansión','Портативные станции и батареи расширения')
 ];
 const drawings=[
 '<rect x="7" y="3.5" width="17" height="26" rx="2.5"/><rect x="12" y="8.5" width="7" height="3.5" rx=".6"/><path d="M12 26.5H20m4-13h3v6h-3M11 29.5v2m9-2v2"/>',
 '<rect x="6" y="5" width="20" height="20" rx="3"/><path d="M11 25v4m10-4v4M9 14h4l2-4 3 8 2-4h3m-13 6h12"/>',
 '<rect x="3" y="10" width="26" height="16" rx="2.5"/><path d="M7 10V6h4v4m10 0V6h4v4M9 18h6m-3-3v6m6-3h5"/>',
 '<rect x="4" y="10" width="24" height="16" rx="3"/><path d="M10 10V7q0-2 2-2h8q2 0 2 2v3M8 26v2m16-2v2"/><rect x="8" y="15" width="6" height="5" rx="1"/><path d="M20 16v4m4-4v4"/>'
 ];
 const icon=(i)=>'<svg viewBox="0 0 32 32" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round">'+drawings[i]+'</svg>';
 const homePath=()=>window.ANTHRISE_I18N?.home(language())||({en:'/',zh:'/home-zh.html',es:'/home-es.html',ru:'/home-ru.html'}[language()]);
 const manualPreview=document.documentElement.hasAttribute('data-anthrise-html-preview');
 const publicURL='https://anthrise-tech.com';
 const asset=(src)=>manualPreview&&!src.startsWith('data:')?publicURL+src:src;
 const prettyModel=(p)=>p.names?.[language()]||p.name;
 const family=(id)=>id.startsWith('solvia-')?'inverters':/^ar-\d{5}$/.test(id)?'batteries':id.startsWith('volt-')?'portable':'storage';
 const sub=(id)=>id.startsWith('anthrise-')?'commercial':id.startsWith('ar-bs')||id.startsWith('ar-bp')?'balcony':id.startsWith('ar-24')?'24v':id.startsWith('ar-12')?'12v':'residential';
 const filters={
  storage:{residential:copy('Residential','家用储能','Residencial','Для дома'),commercial:copy('Commercial & industrial','工商业储能','Comercial e industrial','Коммерческие и промышленные'),balcony:copy('Balcony','阳台储能','Balcón','Для балкона')},
  batteries:{'12v':copy('12 V class','12V 系列','Serie de 12 V','Серия 12 В'),'24v':copy('24 V class','24V 系列','Serie de 24 V','Серия 24 В')}
 };
 const selected=()=>{const q=new URLSearchParams(location.search), local=manualPreview?history.state?.ac:null, f=local?.f||q.get('family')||'', s=local?.s||q.get('sub')||'';return {f:ids.includes(f)?f:'',s:filters[f]?.[s]?s:''};};
 const href=(f='',s='')=>{
  if(manualPreview) return '#products';
  const params=nativeShell?new URLSearchParams(location.search):new URLSearchParams();
  params.delete('scene');params.delete('estimate');params.delete('focus');params.delete('back');
  params.set('lang',language()); if(f)params.set('family',f);else params.delete('family');if(s)params.set('sub',s);else params.delete('sub');
  return (nativeShell?'':homePath())+'?'+params.toString()+'#products';
 };
 const modelHref=(page,p)=>{let x=(manualPreview?publicURL:'')+'/products/'+p.id+'-'+language()+'.html?lang='+language();if(!manualPreview&&page.f){x+='&family='+page.f+(page.s?'&sub='+page.s:'');}return x;};
 const allItems=nativeShell?JSON.parse(catalogueSource.textContent).items:[];
 const facts={ess16:'16.08 kWh · 51.2 V · 150 A / 200 A',ess10:'5.12 kWh · 51.2 V · 100 Ah',preassembled16:'16.08 kWh · 51.2 V · 314 Ah','anthrise-30kw-60kwh':'60 kWh',home32:'32.15 kWh',series_root:'5.12 kWh','ar-12100':'12.8 V · 100 Ah · 1,280 Wh','ar-12200':'12.8 V · 200 Ah · 2,560 Wh','ar-12314':'12.8 V · 314 Ah · 4,019.2 Wh','ar-24100':'25.6 V · 100 Ah · 2,560 Wh','ar-24200':'25.6 V · 200 Ah · 5,120 Wh'};
 const scrollKey=({f='',s=''}={})=>'anthrise-catalogue-scroll:'+language()+':'+f+':'+s;
 const fact=p=>facts[p.id]||(p.id.startsWith('solvia-')?p.id.slice(7)+' kW':p.id.startsWith('anthrise-')?(p.id.match(/(\d+)kw-(\d+)kwh/)?.slice(1).map((a,i)=>a+(i?' kWh':' kW')).join(' · ')||''):'');
 const PILOT_MODEL='anthrise-125kw-261kwh';
 const PORTAL_NAME='anthrise-product-image';
 const motionOkay=()=>!matchMedia('(prefers-reduced-motion: reduce)').matches;
 const plainClick=e=>e.button===0&&!e.ctrlKey&&!e.metaKey&&!e.shiftKey&&!e.altKey;
 const readyImage=img=>img?.complete&&img.naturalWidth>0;
 function openLocalDetail(p,source){
  const d=$('#ac-preview-detail')||document.createElement('dialog');
  if(!d.id){d.id='ac-preview-detail';d.dataset.noTranslate='';document.body.append(d);}
  const pilot=p.id===PILOT_MODEL;
  d.classList.toggle('ac-pilot-detail',pilot);
  const close=document.createElement('button');close.type='button';close.textContent='×';close.setAttribute('aria-label',tx(copy('Close','关闭','Cerrar','Закрыть')));close.onclick=()=>d.close();
  const img=new Image();img.src=asset(p.previewImg||p.img);img.alt=prettyModel(p);
  const head=document.createElement('h2');head.id='ac-local-detail-heading';head.textContent=prettyModel(p);
  d.setAttribute('aria-labelledby',head.id);
  const specs=document.createElement('dl');specs.className='ac-detail-specs';
  const add=(label,value)=>{const dt=document.createElement('dt');const dd=document.createElement('dd');dt.textContent=label;dd.textContent=value; specs.append(dt,dd);};
  add(tx(copy('Model','型号','Modelo','Модель')),p.code);
  if(pilot){add(tx(copy('Power','功率','Potencia','Мощность')),'125 kW');add(tx(copy('Energy','能量','Energía','Энергия')),'261 kWh');}
  else if(fact(p)){add(tx(copy('Key specifications','主要规格','Datos principales','Основные данные')),fact(p));}
  const link=document.createElement('a');link.href=modelHref({},p);link.target='_blank';link.rel='noopener';link.textContent=tx(copy('Open current product page','打开现有产品详情','Abrir la ficha actual','Открыть страницу изделия'))+' ↗';
  const help=document.createElement('small');help.textContent=tx(copy('This preview is not published. The link opens the current public page.','此预览未上线。链接打开目前的官网产品页。','Vista previa no publicada. El enlace abre la página pública actual.','Просмотр не опубликован. Ссылка ведёт на действующую страницу.'));
  const info=document.createElement('div');info.className='ac-local-detail-info';info.append(head,specs,link,help);
  d.replaceChildren(close,img,info);
  const startImage=$('img',source);
  const clear=()=>{startImage?.style.removeProperty('view-transition-name');img.style.removeProperty('view-transition-name');};
  let activeTransition=null;
  d.oncancel=()=>{activeTransition?.skipTransition();};
  d.onclose=()=>{activeTransition?.skipTransition();clear();source.focus({preventScroll:true});};
  function show(){if(!d.open)d.showModal();}
  if(!pilot||!motionOkay()||typeof document.startViewTransition!=='function'||!readyImage(startImage)){show();return;}
  startImage.style.viewTransitionName=PORTAL_NAME;
  try{
   const transition=document.startViewTransition(()=>{
    startImage.style.removeProperty('view-transition-name');
    img.style.viewTransitionName=PORTAL_NAME;
    show();
   });
   activeTransition=transition;
   transition.updateCallbackDone.catch(show);
   transition.finished.catch(()=>{}).finally(clear);
  }catch{clear();show();}
 }
 function putText(el,value){if(el&&el.textContent!==value){el.dataset.noTranslate='';el.textContent=value;}}
 function putLink(el,target){if(el&&el.getAttribute('href')!==target)el.setAttribute('href',target);}
 function button(s,v,active,cb){const b=document.createElement('button');b.type='button';b.className='ac-filter';b.textContent=v;b.setAttribute('aria-pressed',String(active));b.addEventListener('click',()=>cb(s));return b;}

 let mounted=false,lastPage='',pendingFocus=false;
 function useCategory(f='',s='',focus=true){
  const path=href(f,s);
  if(location.hash==='#products' && selected().f===f && selected().s===s){if(focus)$('#ac-catalogue')?.scrollIntoView({block:'start'});return;}
  history.pushState(manualPreview?{ac:{f,s}}:{},'',path);
  if(typeof route==='function')route();
  renderCatalogue(true);
  if(focus){const q=f?(s?'.ac-sub[aria-pressed=true]':'.ac-category[aria-pressed=true]'):'#ac-heading';
   const target=$(q);target?.focus({preventScroll:true});$('#ac-catalogue')?.scrollIntoView({block:'start'});}
  updateNav();
 }
 function getProductLink(e){
  const a=e.target.closest('a[data-ac-family],a[data-primary-page="products"], a[href="#solar"],a[href="#products"]');
  if(!a)return null;
  if(a.matches('[data-ac-family]'))return [a.dataset.acFamily||'',a.dataset.acSub||''];
  if(a.matches('.sceneProducts')){const scene=$('.sceneNav button[aria-pressed=true]');return ['storage',scene=== $('.sceneNav button:nth-child(2)')?'commercial':scene=== $('.sceneNav button:first-child')?'residential':''];}
  return ['',''];
 }
 function updateNav(){
  const current=['#products','#solar'].includes(location.hash);
  $('button[data-ac-toggle]')?.classList.toggle('ac-current',current);
 }
 function installMenu(){
  const nav=$('.anthrise-nav-links')||$('body>header>nav:not(.anthrise-nav-retired)');
  if(!nav)return;
  let host=$('.ac-menu-host',nav);
  if(!host){
   const existing=$('a[data-primary-page="products"], a[href$="#products"]',nav);
   if(!existing)return;
   host=document.createElement('div');host.className='ac-menu-host';host.dataset.noTranslate='';
   const toggle=document.createElement('button');toggle.type='button';toggle.dataset.acToggle='';toggle.setAttribute('aria-expanded','false');toggle.setAttribute('aria-controls','ac-products-mega');
   toggle.innerHTML='<span></span><svg width="10" height="8" viewBox="0 0 10 8" aria-hidden="true"><path d="m1 2 4 4 4-4" fill="none" stroke="currentColor" stroke-width="1.4"/></svg>';
   const panel=document.createElement('div');panel.id='ac-products-mega';panel.className='ac-mega';panel.hidden=true;
   existing.before(host);host.append(existing,toggle,panel);
   existing.classList.add('ac-nav-fallback'); existing.tabIndex=-1;existing.setAttribute('aria-hidden','true');
   function close(restore=false){if(panel.hidden)return;panel.hidden=true;toggle.setAttribute('aria-expanded','false');if(restore)toggle.focus();}
   toggle.addEventListener('click',()=>{if(!panel.hidden){close();return;}panel.hidden=false;toggle.setAttribute('aria-expanded','true');});
   host.addEventListener('keydown',e=>{if(e.key==='Escape'&&!panel.hidden){e.stopPropagation();close(true);}});
   host.addEventListener('focusout',e=>{if(e.relatedTarget&&!host.contains(e.relatedTarget))close();});
   document.addEventListener('pointerdown',e=>{if(!host.contains(e.target))close();});
   panel.addEventListener('click',e=>{if(e.target.closest('a'))close();});
   window.addEventListener('hashchange',()=>close());
  }
  const panel=$('.ac-mega',host); if(panel.dataset.locale===language()){updateNav();return;}
  panel.dataset.locale=language();
  putText($('button span',host),tx(copy('Products','产品','Productos','Продукция')));
  panel.replaceChildren();
  const over=document.createElement('a');over.className='ac-all-link';over.href=href();over.dataset.acFamily='';over.textContent=tx(copy('View all products','查看全部产品','Ver todos los productos','Все продукты'))+' ↗';panel.append(over);
  ids.forEach((f,i)=>{
   const a=document.createElement('a');a.className='ac-menu-card';a.href=href(f);a.dataset.acFamily=f;
   a.innerHTML=icon(i)+'<span><strong></strong><small></small></span>';putText($('strong',a),tx(title[i]));putText($('small',a),tx(blurbs[i]));panel.append(a);
  });
  updateNav();
 }
 function animate(el){if(!matchMedia('(prefers-reduced-motion: reduce)').matches&&el.animate)el.animate([{opacity:.72,transform:'translateY(5px)'},{opacity:1,transform:'none'}],{duration:200,easing:'ease-out'});}
 const catalogueVisuals={"anthrise-125kw-261kwh":["warehouse",228,224,1.0,[7.32,1.22,84.55,82.11],"7.32% 10.16%,11.79% 7.72%,11.38% 3.66%,13.01% 1.63%,15.45% 2.44%,16.26% 6.91%,78.05% 6.91%,78.46% 2.85%,80.49% 1.22%,82.93% 3.25%,83.33% 7.72%,90.65% 9.35%,91.87% 12.6%,91.46% 77.24%,86.59% 82.93%,8.94% 83.33%,8.54% 77.64%,8.54% 12.2%"],"ar-bs5120":["balcony",249,214,1.0,[5.28,16.26,89.84,73.58],"5.28% 26.42%,7.72% 21.54%,13.01% 18.29%,21.95% 17.07%,82.52% 16.26%,89.84% 19.51%,93.5% 23.98%,95.12% 29.27%,95.12% 84.96%,92.28% 88.21%,86.59% 89.84%,73.17% 89.43%,69.92% 88.21%,13.82% 88.21%,9.76% 89.84%,6.5% 87.4%,5.28% 84.96%"],"series_ascend":["tower",145,226,0.85074,[21.95,3.25,54.47,89.84],"21.95% 8.54%,26.02% 5.28%,64.63% 3.25%,74.8% 8.13%,74.39% 82.93%,76.02% 85.77%,76.42% 90.65%,71.54% 93.09%,68.29% 92.68%,66.67% 90.65%,28.05% 90.65%,27.64% 92.68%,22.36% 92.68%,22.36% 86.99%"],"solvia-6":["inverter",175,221,0.75,[15.45,10.98,69.51,79.26],"15.45% 17.48%,17.48% 13.41%,23.17% 11.38%,76.02% 10.98%,81.71% 13.01%,84.55% 16.67%,84.96% 77.24%,81.71% 81.71%,79.27% 84.15%,77.64% 84.15%,76.83% 86.99%,54.47% 86.99%,52.85% 90.24%,42.28% 90.24%,41.06% 86.99%,36.59% 86.99%,34.96% 89.84%,20.73% 89.84%,19.51% 83.33%,17.48% 80.89%,15.45% 78.46%"],"ess10":["wall",144,212,1.33333,[30.49,23.17,38.21,54.07],"31.3% 23.98%,33.74% 23.17%,66.26% 23.17%,68.7% 25.2%,68.7% 74.8%,67.07% 77.24%,63.01% 77.24%,61.38% 76.02%,32.11% 76.42%,30.49% 74.39%,30.49% 25.2%"],"preassembled16":["shelf",290,151,1.59745,[4.31,4.84,91.39,90.32],null],"home32":["utility",264,195,1.22514,[4.28,4.81,91.44,90.38],null],"series_root":["shelf",306,96,2.89412,[7.32,4.07,85.77,94.71],"8.94% 17.07%,16.67% 4.47%,86.59% 4.07%,92.28% 17.07%,93.09% 96.34%,90.24% 98.78%,8.54% 98.78%,7.32% 95.93%,7.72% 20.73%"],"series_union":["utility",210,186,1.5,[17.48,18.7,64.63,70.73],"18.29% 25.61%,21.54% 21.14%,33.33% 18.7%,74.8% 19.11%,80.89% 23.58%,82.11% 27.24%,82.11% 84.96%,79.27% 88.21%,74.8% 89.02%,65.04% 89.43%,61.38% 87.8%,32.52% 87.8%,30.89% 89.43%,19.11% 87.8%,17.48% 85.37%,17.48% 27.24%"],"volt-500":["camp",213,199,1.03406,[7.32,4.88,88.61,91.87],"evenodd,9.76% 27.24%,20.73% 12.6%,29.67% 6.5%,38.62% 4.88%,72.36% 4.88%,80.89% 7.72%,85.77% 13.41%,90.65% 21.95%,94.31% 26.83%,95.93% 32.93%,95.93% 86.59%,93.5% 93.09%,89.43% 95.53%,21.14% 96.75%,14.63% 93.5%,9.76% 87.8%,7.72% 81.3%,7.32% 39.02%,8.54% 31.71%,9.76% 27.24%,28.05% 20.73%,30.89% 14.63%,36.99% 11.79%,70.73% 11.38%,75.61% 12.6%,77.64% 16.26%,78.86% 20.73%,28.05% 20.73%,9.76% 27.24%"],"anthrise-50kw-112kwh":["warehouse",208,224,0.87472,[14.23,0.41,71.95,96.74],"14.63% 8.94%,18.7% 7.32%,19.11% 4.07%,21.95% 2.85%,24.8% 5.28%,24.8% 8.13%,58.54% 6.91%,58.13% 2.85%,60.57% 0.41%,62.6% 2.44%,63.01% 6.91%,76.02% 9.35%,76.83% 7.32%,79.27% 7.32%,81.3% 9.76%,80.49% 11.79%,82.52% 13.82%,82.11% 16.26%,84.55% 18.7%,86.18% 30.08%,86.18% 58.54%,82.93% 62.2%,82.52% 90.65%,77.24% 97.15%,15.04% 96.34%,14.23% 93.09%,14.23% 11.38%"],"anthrise-30kw-60kwh":["warehouse",218,224,0.66667,[11.38,2.44,81.3,90.24],"11.38% 8.54%,14.63% 7.32%,14.63% 3.66%,17.07% 2.44%,19.92% 3.25%,21.14% 6.91%,69.11% 6.5%,69.11% 3.66%,71.54% 2.44%,74.39% 3.66%,76.02% 6.91%,78.46% 9.35%,78.05% 17.07%,90.65% 17.89%,92.68% 19.92%,92.28% 51.22%,90.65% 53.25%,90.65% 59.76%,87.8% 62.6%,77.64% 63.41%,77.64% 92.28%,12.2% 92.68%,11.79% 12.2%"],"ess16":["utility",165,223,0.80029,[22.76,6.91,52.44,87.4],"22.76% 15.85%,25.61% 10.16%,30.08% 8.13%,36.59% 6.91%,36.59% 8.94%,39.84% 9.35%,40.65% 7.32%,45.53% 7.32%,46.75% 9.35%,51.22% 7.72%,59.35% 7.72%,60.57% 9.35%,68.29% 9.76%,72.76% 11.79%,74.8% 15.85%,75.2% 82.93%,73.98% 86.59%,72.36% 86.99%,71.95% 92.68%,70.33% 94.31%,66.67% 94.31%,65.85% 87.8%,31.71% 87.4%,31.71% 93.09%,30.08% 94.31%,26.42% 94.31%,25.2% 88.21%,22.76% 85.77%"],"ar-12100":["rv",231,180,1.5,[19.92,2.85,60.16,84.95],"evenodd,19.92% 29.27%,20.33% 23.58%,23.98% 17.48%,32.52% 9.76%,41.46% 4.88%,47.15% 3.25%,51.63% 2.85%,55.69% 3.66%,61.79% 6.91%,69.92% 12.6%,76.42% 20.73%,78.86% 29.67%,80.08% 32.52%,79.67% 85.77%,78.05% 87.4%,21.95% 87.8%,20.33% 86.18%,20.33% 34.96%,19.92% 29.27%,22.36% 26.83%,24.39% 21.95%,29.67% 15.04%,38.62% 8.94%,47.56% 4.88%,52.85% 4.07%,60.98% 8.13%,69.51% 14.63%,75.2% 21.54%,76.83% 26.83%,73.98% 26.42%,73.58% 21.14%,67.48% 21.14%,66.67% 26.42%,33.33% 26.42%,32.52% 21.14%,26.42% 21.14%,25.2% 26.42%,22.36% 26.83%,19.92% 29.27%"],"ar-12200":["rv",251,188,1.77752,[13.82,6.5,72.36,84.56],"13.82% 32.11%,15.85% 26.83%,16.26% 16.67%,19.51% 15.04%,21.14% 7.32%,27.64% 6.5%,29.67% 8.13%,30.08% 13.01%,69.51% 12.2%,70.33% 7.32%,76.83% 6.5%,78.46% 13.01%,82.11% 15.85%,83.33% 27.24%,85.37% 31.3%,86.18% 61.79%,83.74% 65.04%,83.33% 89.43%,81.3% 91.06%,17.89% 90.24%,17.07% 88.21%,16.67% 65.45%,15.04% 64.23%,14.23% 60.98%"],"ar-12314":["rv",233,176,1.77752,[21.95,15.45,56.91,66.66],"21.95% 32.93%,23.98% 28.86%,23.58% 24.39%,28.46% 23.98%,29.67% 17.07%,32.52% 15.45%,36.18% 16.26%,36.99% 21.95%,65.85% 21.54%,67.07% 17.07%,72.36% 16.26%,73.58% 22.36%,76.42% 24.39%,76.02% 30.49%,78.46% 34.96%,78.86% 57.72%,76.02% 59.76%,75.61% 80.89%,73.17% 82.11%,27.24% 82.11%,25.61% 80.08%,24.8% 60.98%,22.76% 59.35%"],"ar-24200":["rv",249,187,1.77752,[16.26,15.45,67.48,67.48],"16.26% 34.15%,17.48% 31.3%,18.29% 26.02%,21.95% 24.8%,23.98% 17.48%,26.02% 15.45%,29.27% 15.85%,30.49% 21.54%,69.11% 21.54%,69.92% 16.26%,73.98% 15.45%,75.61% 21.54%,79.27% 22.76%,80.08% 30.89%,82.52% 32.11%,83.74% 36.99%,83.33% 58.13%,81.71% 60.57%,80.49% 60.98%,80.49% 80.89%,78.86% 82.93%,19.11% 82.93%,18.29% 80.49%,17.89% 61.38%,16.26% 60.16%"],"volt-1000":["camp",235,202,1.09425,[3.25,9.35,95.12,80.49],"3.25% 32.93%,4.47% 22.36%,6.5% 16.26%,12.2% 12.6%,75.61% 9.35%,81.3% 9.76%,91.06% 13.01%,95.12% 18.7%,97.15% 24.8%,98.37% 81.71%,96.75% 87.4%,92.28% 89.84%,17.48% 89.84%,11.79% 86.99%,5.69% 82.11%,4.07% 78.46%"],"volt-2500":["camp",242,165,1.0,[10.98,23.17,78.04,51.22],"10.98% 38.62%,12.6% 30.08%,15.85% 26.02%,23.58% 23.98%,70.33% 23.17%,80.08% 25.2%,85.77% 28.86%,89.02% 34.15%,89.02% 66.26%,86.99% 70.73%,83.33% 73.17%,24.39% 74.39%,17.89% 72.76%,13.41% 69.11%,11.38% 66.26%"],"volt-b2000":["camp",243,192,1.72798,[4.88,4.88,90.65,89.84],"4.88% 23.98%,7.32% 16.26%,15.04% 12.2%,78.46% 4.88%,84.15% 6.91%,91.06% 12.2%,93.9% 19.92%,95.53% 70.73%,95.12% 85.77%,93.09% 89.02%,83.74% 90.24%,80.08% 87.4%,28.46% 94.31%,17.89% 94.72%,11.79% 93.09%,8.94% 89.84%,6.5% 86.99%,4.88% 81.71%"],"ar-bp2560":["balcony",231,151,1.0,[4.47,21.14,91.06,58.13],"4.47% 34.55%,6.5% 27.64%,13.01% 22.76%,22.36% 21.14%,80.89% 21.54%,87.8% 23.58%,92.28% 26.83%,95.53% 33.74%,95.53% 72.36%,91.46% 74.8%,86.59% 75.2%,85.37% 78.86%,69.92% 79.27%,69.11% 78.05%,19.92% 77.24%,16.67% 78.46%,8.54% 77.64%,6.5% 74.39%,4.88% 72.36%"],"ar-bs7680":["balcony",147,224,1.5,[27.24,3.25,45.52,86.59],"27.24% 13.01%,28.46% 8.54%,34.15% 4.88%,64.23% 3.25%,68.29% 5.69%,71.95% 9.76%,72.76% 15.04%,72.76% 86.99%,70.73% 89.02%,67.07% 89.84%,29.67% 89.84%,27.64% 88.62%"],"ar-24100":["rv",227,180,1.95214,[19.92,11.79,61.79,77.23],"19.92% 29.67%,21.54% 28.46%,21.95% 20.33%,26.42% 18.7%,28.46% 13.01%,30.89% 11.79%,34.96% 13.41%,35.77% 16.67%,65.04% 16.26%,66.67% 12.6%,69.92% 12.6%,72.36% 19.51%,77.24% 19.92%,78.46% 28.86%,80.89% 32.11%,81.71% 58.94%,79.67% 64.23%,78.05% 65.04%,77.64% 87.4%,75.61% 89.02%,24.39% 89.02%,22.76% 86.59%,23.17% 65.04%,21.14% 63.82%,19.92% 58.54%"],"solvia-8":["inverter",175,218,0.75,[12.2,7.32,76.01,85.36],"12.2% 15.04%,15.45% 9.35%,21.95% 7.72%,79.67% 7.32%,86.18% 10.16%,88.21% 15.04%,88.21% 79.67%,85.37% 83.74%,80.08% 85.37%,79.67% 87.4%,56.5% 87.4%,54.07% 92.68%,42.28% 92.68%,40.24% 88.21%,34.15% 88.21%,32.11% 91.46%,19.11% 91.46%,17.89% 84.15%,14.63% 82.52%,12.2% 78.86%"],"solvia-10":["inverter",175,218,0.75,[11.79,7.72,76.42,84.56],"11.79% 16.26%,13.82% 10.98%,19.11% 8.13%,80.08% 7.72%,84.96% 10.16%,88.21% 15.04%,87.8% 78.46%,85.37% 82.52%,81.71% 83.74%,80.89% 87.4%,56.1% 87.4%,54.88% 91.87%,41.87% 92.28%,39.02% 86.99%,32.52% 86.99%,31.71% 90.65%,18.7% 91.06%,17.48% 82.52%,14.63% 81.71%,12.2% 78.46%"],"solvia-12":["inverter",175,218,0.75,[12.2,7.72,76.01,84.56],"12.2% 15.85%,15.45% 10.57%,21.54% 8.13%,80.49% 7.72%,85.77% 10.16%,87.8% 15.04%,88.21% 78.46%,85.77% 82.52%,81.71% 83.74%,81.3% 87.4%,56.91% 87.8%,55.28% 92.28%,42.28% 92.28%,39.43% 87.4%,32.93% 87.4%,31.3% 90.65%,19.11% 91.06%,17.48% 82.52%,14.63% 81.71%,12.2% 78.86%"]};
 // Catalogue-only scene composition. Source product photography and detail pages remain untouched.
 function positionCatalogueProduct(figure,image,id){
  const settings=catalogueVisuals[id];
  if(!settings)return figure.append(image);
  const [stage,w,h,ratio,[x,y,cw,ch],shape]=settings;
  const width=Math.min(w,h*ratio*cw/ch);
  const inlay=document.createElement('span');
  inlay.className='ac-scene-object';figure.dataset.stage=stage;
  inlay.style.setProperty('--object-w',width/4.8+'%');
  inlay.style.setProperty('--object-ratio',String(ratio*cw/ch));
  Object.assign(image.style,{width:10000/cw+'%',height:10000/ch+'%',left:-100*x/cw+'%',top:-100*y/ch+'%'});
  if(shape)image.style.clipPath='polygon('+shape+')';
  inlay.append(image);figure.append(inlay);
 }
 function renderCatalogue(force=false){
  if(!nativeShell)return;
  const p=selected();
  const key=language()+'|'+p.f+'|'+p.s;
  if(key===lastPage&&!force)return;lastPage=key;
  const root=$('#ac-catalogue')||document.createElement('section');
  if(!root.id){root.id='ac-catalogue';root.dataset.noTranslate='';root.setAttribute('aria-labelledby','ac-heading');$('.shelf',$('#products')).after(root);}
  const heading=document.createElement('h2');heading.id='ac-heading';heading.tabIndex=-1;heading.textContent=tx(copy('Product catalogue','产品目录','Catálogo de productos','Каталог продукции'));
  const filterbar=document.createElement('div');filterbar.className='ac-category-row';filterbar.setAttribute('role','group');filterbar.setAttribute('aria-label',tx(copy('Product categories','产品分类','Categorías','Категории')));
  const showAll=button('',tx(copy('All products','全部产品','Todos los productos','Все продукты')),!p.f,x=>useCategory(x));showAll.classList.add('ac-category');filterbar.append(showAll);
  ids.forEach((f,i)=>{const b=button(f,tx(title[i]),p.f===f,x=>useCategory(x));b.classList.add('ac-category');b.insertAdjacentHTML('afterbegin',icon(i));filterbar.append(b);});
  root.replaceChildren(heading,filterbar);
  if(filters[p.f]){
   const controls=document.createElement('div');controls.className='ac-sub-row';controls.setAttribute('role','group');controls.setAttribute('aria-label',tx(copy('Product type','产品细分','Tipo de producto','Тип изделия')));
   const add=(k,label)=>{const b=button(k,label,p.s===k,x=>useCategory(p.f,x));b.classList.add('ac-sub');controls.append(b);};
   add('',tx(copy('All types','全部类型','Todos los tipos','Все типы')));Object.entries(filters[p.f]).forEach(([k,v])=>add(k,tx(v)));
   root.append(controls);
  }
  const cards=allItems.filter(x=>(!p.f||family(x.id)===p.f)&&(!p.s||sub(x.id)===p.s));const summary=document.createElement('p');summary.className='ac-result';summary.setAttribute('role','status');summary.textContent=cards.length+' '+tx(copy('models','款产品','modelos','моделей'));root.append(summary);
  const context=document.createElement('p');context.className='ac-scene-note';context.textContent=tx(copy('Product images shown in illustrative settings.','产品原图搭配示意场景。','Imágenes de producto en entornos ilustrativos.','Изображения товаров в иллюстративной обстановке.'));root.append(context);
  const grid=document.createElement('div');grid.className='ac-grid';
  cards.forEach((x,n)=>{
   const a=document.createElement('a');a.className='ac-card';a.dataset.model=x.id;a.href=modelHref(p,x);
   const img=new Image();img.src=asset(x.previewImg||x.img);img.alt='';img.width=340;img.height=230;img.loading=n<4?'eager':'lazy';img.decoding='async';
   const figure=document.createElement('span');figure.className='ac-card-image';positionCatalogueProduct(figure,img,x.id);
   const info=document.createElement('span');info.className='ac-card-text';
   const model=document.createElement('small');model.textContent=x.code;const name=document.createElement('strong');name.textContent=prettyModel(x);
   const tail=document.createElement('span');tail.className='ac-spec';tail.textContent=tx(copy('View specifications','查看规格','Ver especificaciones','Характеристики'))+' ↗';
   info.append(model,name);if(fact(x)){const f=document.createElement('small');f.className='ac-facts';f.textContent=fact(x);info.append(f);}info.append(tail);a.append(figure,info);grid.append(a);
   if(!manualPreview)a.addEventListener('click',e=>{
    if(!plainClick(e))return;
    try{sessionStorage.setItem(scrollKey(p),String(window.scrollY));}catch{}
    if(x.id!==PILOT_MODEL||!motionOkay()||!readyImage(img)||typeof img.animate!=='function')return;
    const r=img.getBoundingClientRect();
    if(!r.width||!r.height||r.bottom<=0||r.top>=innerHeight)return;
    try{
     sessionStorage.setItem('anthrise-ci261-card-handoff',JSON.stringify({ts:Date.now(),x:r.left,y:r.top,w:r.width,h:r.height,vw:innerWidth,vh:innerHeight}));
    }catch{return;}
    const destination=new URL(a.href);
    destination.searchParams.set('from','catalogue');
    a.href=destination.href;
   });
   if(manualPreview)a.addEventListener('click',e=>{if(!plainClick(e))return;e.preventDefault();openLocalDetail(x,a);});
  });
  root.append(grid);if(force)animate(grid);
 }
 const homeLine=copy('Energy storage for homes, businesses and off-grid use.','面向家庭、工商业和离网应用的储能系统。','Almacenamiento de energía para hogares, empresas y aplicaciones aisladas.','Накопление энергии для дома, бизнеса и автономных объектов.');
 const productLine=copy('Battery storage, hybrid inverters and portable power.','储能电池、混合逆变器与便携电源。','Baterías, inversores híbridos y energía portátil.','Аккумуляторы, гибридные инверторы и портативное питание.');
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
  {at:'bat',label:copy('16.08 kWh home battery','16.08 kWh 家储电池','Batería residencial de 16,08 kWh','Домашняя батарея 16,08 кВт·ч'),note:copy('Stores energy for evenings and backup. AE-LV16314-F is a model to explore.','储存电能，供夜间及备电使用。相关型号 AE-LV16314-F。','Almacena energía para la noche y el respaldo. Consulte el modelo AE-LV16314-F.','Запас энергии для вечера и резервного питания. Модель AE-LV16314-F.')}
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
   [copy('Priority loads and backup','关键负载与备用供电','Cargas prioritarias y respaldo','Приоритетные нагрузки'),copy('Confirm essential loads and transfer requirements before specifying backup.','先明确必须保电的设备和切换要求，再做配置。','Confirme cargas esenciales y requisitos de transferencia.','Уточните важные нагрузки и требования к переключению.'),'anthrise-30kw-60kwh']
  ],[
   [copy('Independent site power','独立站点供电','Energía autónoma','Независимое питание'),copy('Size PV, storage and conversion for a remote building with limited or no grid access.','为无电网或接入受限的建筑配置光伏、储能与逆变。','Dimensione FV, batería y conversión para sitios sin red fiable.','Подберите панели, батарею и инвертор для объекта без надёжной сети.')],
   [copy('Hybrid backup','离网混合备电','Respaldo híbrido','Гибридный резерв'),copy('Consider solar and battery with an additional supply where long outages or low sunlight are expected.','在长期停电或日照不足的地方，可评估储能加额外电源。','Evalúe una fuente adicional si hay cortes largos o poca insolación.','При долгих отключениях или малом солнце оцените дополнительный источник.')],
   [copy('Portable and mobile power','便携与移动供电','Energía portátil y móvil','Портативное питание'),copy('For temporary loads, RVs and field tools, compare power, energy and available charging sources.','临时作业、房车和工具供电，按输出功率、容量和充电方式选型。','Para trabajo temporal y vehículos recreativos, compare potencia, capacidad y recarga.','Для временных работ и автодомов сравните мощность, ёмкость и зарядку.'),'volt-2500']
  ],[
   [copy('Courtyard and landscape','庭院与景观照明','Patios y paisajismo','Дворы и ландшафт'),copy('Stake lights or bollards for paths, planters and hospitality courtyards. Solar or low-voltage wiring depends on shade and operating hours.','用地插灯或庭院灯照亮步道、花坛及酒店庭院。看遮阴和亮灯时长选太阳能或低压布线。','Estacas o balizas para senderos y patios; solar o cableado de baja tensión según sombra y horario.','Грунтовые светильники или болларды; солнечное или низковольтное питание по тени и графику.')],
   [copy('Integrated solar lighting','一体式太阳能照明','Iluminación solar integrada','Моноблочное солнечное освещение'),copy('A compact choice for sunny courtyards, entrances and short private paths.','适合日照充足、希望少布线的小庭院、入口和短步道。','Opción compacta para patios soleados, accesos y senderos cortos.','Компактный вариант для солнечных дворов, входов и коротких дорожек.')],
   [copy('Split solar area lighting','分体式太阳能区域照明','Iluminación solar con panel separado','Раздельное солнечное освещение'),copy('Place the panel and lamp independently for yards, access routes and site perimeters.','灯头与光伏板分开安装，适合场院、通道及场地外围。','Instale panel y luminaria por separado en patios, accesos y perímetros.','Разместите панель и светильник отдельно на территории, въезде и периметре.')],
   [copy('Entrance and standby lighting','出入口与备用照明','Acceso e iluminación de respaldo','Входы и резервное освещение'),copy('Consider wired fixtures or battery-backed options. Define required runtime and check local rules for regulated emergency use.','可选布线或电池备用方式；先定亮灯时长，应急疏散用途另按当地规则选型。','Considere sistema cableado o batería; confirme autonomía y normativa de emergencia.','Рассмотрите проводной вариант или резервную батарею; уточните автономность и требования норм.')]
  ]
 ];
 let currentPoint=-1;
 function modelLink(id){
  const item=allItems.find(p=>p.id===id);if(!item)return null;
  const a=document.createElement('a');a.href=modelHref({},item);a.textContent=tx(sceneWords.model)+' ↗';
  if(manualPreview)a.onclick=event=>{if(plainClick(event)){event.preventDefault();openLocalDetail(item,a)}};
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
  const layout=$('.solutionLayout');if(!layout)return;
  const active=$$('.sceneNav button').findIndex(b=>b.getAttribute('aria-pressed')==='true');
  if(active<0)return;
  const key=language()+':'+active;
  const box=$('#ac-scene-points',layout)||document.createElement('div');
  if(!box.id){box.id='ac-scene-points';box.dataset.noTranslate='';layout.append(box);}
  if(box.dataset.key===key)return;
  box.dataset.key=key;currentPoint=-1;box.replaceChildren();
  const details=document.createElement('div');details.className='ac-hot-detail';details.id='ac-hot-detail';details.setAttribute('role','region');details.hidden=true;
  const pts=scenesPoints[active];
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
   const a=p.model&&modelLink(p.model);if(a)details.append(a);animate(details);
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
  button.textContent=tx(sceneWords.recommended)+' ↗';
  button.onclick=()=>openPlans(active);
  let label=$('#ac-scene-label');
  if(!label){label=document.createElement('span');label.id='ac-scene-label';label.dataset.noTranslate='';$('.solutionLayout').append(label);}
  label.hidden=active===2;
  putText(label,tx(sceneWords.display));
 }
 function openPlans(active){
  const d=$('#ac-plan-dialog')||document.createElement('dialog');
  if(!d.id){d.id='ac-plan-dialog';d.dataset.noTranslate='';d.setAttribute('aria-labelledby','ac-plan-title');document.body.append(d);}
  const main=document.createElement('div'),body=document.createElement('div'),title=document.createElement('h2'),intro=document.createElement('p'),close=document.createElement('button');
  const section=$('.sceneNav button[aria-pressed=true]').textContent;
  title.textContent=section+' · '+tx(sceneWords.recommended);title.id='ac-plan-title';intro.textContent=tx(sceneWords.concept);
  close.type='button';close.className='ac-plan-close';close.autofocus=true;close.textContent='×';close.setAttribute('aria-label',tx(sceneWords.close));close.onclick=()=>d.close();
  for(const [name,copyText,model] of plans[active]){
   const article=document.createElement('article'),h=document.createElement('h3'),p=document.createElement('p'),links=document.createElement('div');
   h.textContent=tx(name);p.textContent=tx(copyText);
   const related=model&&modelLink(model);if(related)links.append(related);
   links.append(inquiryLink(tx(name),section));article.append(h,p,links);body.append(article);
  }
  main.className='ac-plan-content';body.className='ac-plan-grid';main.append(title,intro,body);d.replaceChildren(close,main);d.showModal();
 }
 function updateCopy(){
  if(!nativeShell)return;
  const l=language();const d=tx(meta),t=tx(browserTitle);
  if(document.title!==t)document.title=t;
  for(const key of ['meta[name=description]','meta[property="og:description"]']){const m=$(key);if(m&&m.content!==d)m.content=d;}
  if($('meta[property="og:title"]'))$('meta[property="og:title"]').content=t;
  putText($('#products .hero h1'),tx(productLine));putText($('#products .hero p'),tx(productDesc));putText($('#home h1'),tx(homeLine));
  const cta=$('#home .homeScene a.cta[href="#solar"],#home .homeScene a[data-ac-family]');if(cta){cta.dataset.acFamily='';putText(cta,tx(copy('Explore Products','查看产品','Ver productos','Смотреть продукцию'))+' ↗');putLink(cta,href());}
  const homeKicker=$('#home .homeScene .homeProductStatus--ci');
  if(homeKicker)putText(homeKicker,tx(copy('Commercial energy storage','工商业储能','Almacenamiento comercial','Коммерческое накопление энергии')));
  const text=$('.sceneText p'), active=$$('.sceneNav button').findIndex(b=>b.getAttribute('aria-pressed')==='true');if(active>=0)putText(text,tx(useCases[active]));
  const light=tx(copy('Lighting solutions','照明解决方案','Soluciones de iluminación','Световые решения'));
  putText($('.sceneNav button:last-child span'),light);
  if(active===3){
   putText($('.sceneText h1'),light);
   const rows=$$('.sceneText dd');
   putText(rows[0],tx(copy('Courtyards · Paths · Entrances','庭院 · 步道 · 出入口','Patios · Senderos · Accesos','Дворы · Дорожки · Входы')));
   putText(rows[1],tx(copy('Solar · Wired · Battery backup','太阳能 · 布线 · 电池备用','Solar · Cableada · Con respaldo','Солнечное · Проводное · Резервное')));
   putText(rows[2],tx(copy('Plan mounting, coverage and runtime','按安装条件、照度范围和时长选型','Planifique el montaje, la cobertura y la autonomía','Учитывайте установку, зону освещения и автономность')));
  }
  putText($('.sceneInquiry'),tx(sceneWords.discuss)+' ↗');
  putText($('#contact select[name=topic] option:nth-child(4)'),light);
  const related=$('.sceneProducts');
  if(related){related.dataset.acFamily='storage';related.dataset.acSub=active===0?'residential':active===1?'commercial':'';putLink(related,href('storage',related.dataset.acSub));}
  putText($('#contact form button'),tx(copy('Open email draft','打开邮件草稿','Abrir borrador de correo','Открыть черновик письма'))+' ↗');
  putText($('#contact .contactIntro p'),tx(copy('Tell our Shenzhen sales team what you need to power, or ask about a specific model.','告诉我们需要供电的设备，或咨询你关注的型号。','Cuéntenos qué necesita alimentar o consulte un modelo con nuestro equipo comercial en Shenzhen.','Расскажите нашей команде в Шэньчжэне о нагрузках или уточните конкретную модель.')));
  const resource=$('.siteResources a[href="#solar"],.siteResources a[data-ac-family]');if(resource){resource.dataset.acFamily='';putLink(resource,href());putText(resource,tx(copy('Product catalogue','产品目录','Catálogo de productos','Каталог продукции')));}
 }
 function stableScenes(){
  const stage=$('.solutionStage'),layers=$$('.solutionBacks .photo');
  if(!stage||layers.length!==4||typeof window.showSolution!=='function')return;
  // Explicit tabs keep the current scene stable while a visitor reads, scrolls or opens a hotspot.
  const choose=(index,reset=false)=>{
   const i=Math.max(0,Math.min(layers.length-1,Number(index)||0));
   stage.dataset.acScene=['residential','commercial','offgrid','lighting'][i];
   window.showSolution(i);
   layers.forEach((layer,n)=>{layer.dataset.layer=n===i?'base':'';});
   stage.removeAttribute('data-expanding');
   if(reset)scrollTo({top:0,behavior:'instant'});
   refresh();
  };
  window.renderSolution=()=>{};
  window.seekSolution=choose;
  stage.classList.add('ac-explicit-scenes');
  choose(Math.max(0,$$('.sceneNav button').findIndex(b=>b.getAttribute('aria-pressed')==='true')));
 }
 let queued=false;
 function refresh(){installMenu();renderCatalogue();renderPoints();updateCopy();updateNav();}
 function queue(){if(queued)return;queued=true;requestAnimationFrame(()=>{queued=false;refresh();});}
 function routeChanged(){
  if(nativeShell&&location.hash==='#solar'){
    const url=href(); history.replaceState({},'',url);if(typeof route==='function')route();renderCatalogue(true);
  }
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
  addEventListener('anthrise:language-ready',()=>{refresh();detailBack();});
 }
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start,{once:true});else start();
})();
