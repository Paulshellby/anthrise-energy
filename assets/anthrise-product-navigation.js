/* ANTHRISE catalogue and scene interaction. Uses the existing model list, routes and photography. */
(() => {
 'use strict';
 const $=(s,r=document)=>r.querySelector(s), $$=(s,r=document)=>[...r.querySelectorAll(s)];
 const catalogueSource=$('#data');
 const nativeShell=!!(catalogueSource&&$('#products .hero')&&$('#solution-scenes'));
 const ids=['storage','inverters','batteries','portable'];
 const letters=['en','zh','es','ru'];
 const language=()=>{const l=(window.ANTHRISE_I18N?.language||document.documentElement.lang||'en').split('-')[0];return letters.includes(l)?l:'en';};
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
 function openLocalDetail(p,source){
  const d=$('#ac-preview-detail')||document.createElement('dialog');
  if(!d.id){d.id='ac-preview-detail';d.dataset.noTranslate='';document.body.append(d);}
  const close=document.createElement('button');close.type='button';close.textContent='×';close.setAttribute('aria-label','Close');close.onclick=()=>d.close();
  const img=new Image();img.src=asset(p.previewImg||p.img);img.alt=prettyModel(p);
  const head=document.createElement('h2');head.textContent=prettyModel(p);
  const notes=document.createElement('p');notes.textContent=p.code+(fact(p)?'  ·  '+fact(p):'');
  const link=document.createElement('a');link.href=modelHref({},p);link.target='_blank';link.rel='noopener';link.textContent='Open current product page ↗';
  const help=document.createElement('small');help.textContent='The external link opens the current public site. Preview changes are not deployed.';
  d.replaceChildren(close,img,head,notes,link,help);d.onclose=()=>source.focus();d.showModal();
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
  const grid=document.createElement('div');grid.className='ac-grid';
  cards.forEach((x,n)=>{
   const a=document.createElement('a');a.className='ac-card';a.dataset.model=x.id;a.href=modelHref(p,x);
   const img=new Image();img.src=asset(x.previewImg||x.img);img.alt='';img.width=340;img.height=230;img.loading=n<4?'eager':'lazy';img.decoding='async';
   const figure=document.createElement('span');figure.className='ac-card-image';figure.append(img);
   const info=document.createElement('span');info.className='ac-card-text';
   const model=document.createElement('small');model.textContent=x.code;const name=document.createElement('strong');name.textContent=prettyModel(x);
   const tail=document.createElement('span');tail.className='ac-spec';tail.textContent=tx(copy('View specifications','查看规格','Ver especificaciones','Характеристики'))+' ↗';
   info.append(model,name);if(fact(x)){const f=document.createElement('small');f.className='ac-facts';f.textContent=fact(x);info.append(f);}info.append(tail);a.append(figure,info);grid.append(a);
   if(!manualPreview)a.addEventListener('click',()=>{try{sessionStorage.setItem(scrollKey(p),String(window.scrollY));}catch{}});
   if(manualPreview)a.addEventListener('click',e=>{if(e.ctrlKey||e.metaKey||e.shiftKey||e.altKey)return;e.preventDefault();openLocalDetail(x,a);});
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
  copy('Match solar lighting to sunlight, mounting height and runtime.','按日照、安装高度和照明时长选择太阳能灯具。','Elija la iluminación solar según la insolación, la altura de montaje y la autonomía.','Выбирайте солнечные светильники по освещённости, высоте монтажа и времени работы.')
 ];
 const points=[
  {at:'pv',label:copy('Rooftop solar','屋顶光伏','Solar en el tejado','Солнечные панели'),note:copy('Generates electricity during daylight.','白天发电，为负载供电或给电池充电。','Genera electricidad durante el día.','Вырабатывают электроэнергию днём.')},
  {at:'inv',label:copy('Hybrid inverter','混合逆变器','Inversor híbrido','Гибридный инвертор'),note:copy('Manages the flow of power between solar, the battery and household loads.','协调光伏、电池和家庭负载之间的供电。','Gestiona el flujo de energía entre la solar, la batería y las cargas domésticas.','Управляет потоком энергии между панелями, батареей и нагрузками.')},
  {at:'bat',label:copy('16.08 kWh home battery','16.08 kWh 家储电池','Batería residencial de 16,08 kWh','Домашняя батарея 16,08 кВт·ч'),note:copy('Stores energy for evenings and backup. AE-LV16314-F is a model to explore.','储存电能，供夜间及备电使用。相关型号 AE-LV16314-F。','Almacena energía para la noche y el respaldo. Consulte el modelo AE-LV16314-F.','Запас энергии для вечера и резервного питания. Модель AE-LV16314-F.')}
 ];
 let currentPoint=-1;
 function renderPoints(){
  const layout=$('.solutionLayout');if(!layout)return;
  const box=$('#ac-scene-points',layout)||document.createElement('div');
  if(!box.id){box.id='ac-scene-points';box.dataset.noTranslate='';layout.append(box);}
  if(box.dataset.locale===language())return;box.dataset.locale=language();currentPoint=-1;box.replaceChildren();
  const details=document.createElement('div');details.className='ac-hot-detail';details.id='ac-hot-detail';details.setAttribute('role','region');details.hidden=true;
  const controls=points.map((p,i)=>{
   const b=document.createElement('button');b.className='ac-hot ac-hot-'+p.at;b.type='button';b.setAttribute('aria-expanded','false');b.setAttribute('aria-controls','ac-hot-detail');
   b.innerHTML='<span class="ac-plus" aria-hidden="true">+</span><span class="ac-hot-label"></span>';putText($('.ac-hot-label',b),tx(p.label));
   b.addEventListener('click',()=>pick(currentPoint===i?-1:i));box.append(b);return b;
  });
  function pick(i,refocus=false){const previous=currentPoint;currentPoint=i;controls.forEach((b,n)=>b.setAttribute('aria-expanded',String(i===n)));details.hidden=i<0;
   if(i<0){if(refocus)controls[previous]?.focus();return;}
   const p=points[i], h=document.createElement('strong'), para=document.createElement('p'), close=document.createElement('button');
   h.textContent=tx(p.label);para.textContent=tx(p.note);close.type='button';close.className='ac-hot-close';close.textContent='×';close.setAttribute('aria-label',tx(copy('Close','关闭','Cerrar','Закрыть')));close.onclick=()=>pick(-1,true);
   details.replaceChildren(close,h,para);details.setAttribute('aria-label',tx(p.label));
   if(i>0){const a=document.createElement('a');a.href=modelHref({}, {id:i===1?'solvia-6':'ess16'});a.textContent=tx(i===1?copy('Explore a hybrid inverter model','查看混合逆变器型号','Ver un inversor híbrido','Модель инвертора'):copy('View AE-LV16314-F','查看 AE-LV16314-F','Ver AE-LV16314-F','Модель AE-LV16314-F'))+' ↗';details.append(a);}animate(details);
  }
  box.addEventListener('keydown',e=>{if(e.key==='Escape'&&currentPoint>=0)pick(-1,true);});
  box.append(details);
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
  const related=$('.sceneProducts');
  if(related){related.dataset.acFamily='storage';related.dataset.acSub=active===0?'residential':active===1?'commercial':'';putLink(related,href('storage',related.dataset.acSub));}
  putText($('#contact form button'),tx(copy('Open email draft','打开邮件草稿','Abrir borrador de correo','Открыть черновик письма'))+' ↗');
  putText($('#contact .contactIntro p'),tx(copy('Tell our Shenzhen sales team what you need to power, or ask about a specific model.','告诉我们需要供电的设备，或咨询你关注的型号。','Cuéntenos qué necesita alimentar o consulte un modelo con nuestro equipo comercial en Shenzhen.','Расскажите нашей команде в Шэньчжэне о нагрузках или уточните конкретную модель.')));
  const resource=$('.siteResources a[href="#solar"],.siteResources a[data-ac-family]');if(resource){resource.dataset.acFamily='';putLink(resource,href());putText(resource,tx(copy('Product catalogue','产品目录','Catálogo de productos','Каталог продукции')));}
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
 function installCommercialFilm(){
  const section=$('#home .homeScene:first-child');if(!section||section.dataset.acCiFilm)return;
  const photo=$('.photo',section);if(!photo)return;
  section.dataset.acCiFilm='true';
  const folder='/assets/experience/';
  const media=window.ANTHRISE_CI_FILM||{
   wide:{video:folder+'ci-campus-wide.mp4',poster:folder+'ci-campus-wide.webp'},
   phone:{video:folder+'ci-campus-phone.mp4',poster:folder+'ci-campus-phone.webp'}
  };
  const narrow=matchMedia('(max-width: 650px)'), motion=matchMedia('(prefers-reduced-motion: reduce)');
  const layer=document.createElement('div');layer.className='ac-ci-media';layer.setAttribute('aria-hidden','true');
  const poster=new Image();poster.className='ac-ci-poster';poster.alt='';poster.decoding='async';
  const vid=document.createElement('video');vid.className='ac-ci-video';vid.muted=true;vid.defaultMuted=true;vid.playsInline=true;vid.preload='none';vid.disablePictureInPicture=true;vid.setAttribute('muted','');vid.setAttribute('playsinline','');vid.setAttribute('disableRemotePlayback','');
  const play=document.createElement('button');play.type='button';play.className='ac-ci-toggle';play.dataset.noTranslate='';play.hidden=true;
  const setCopy=()=>{const text=vid.paused?tx(copy('Play film','播放影片','Reproducir vídeo','Воспроизвести видео')):tx(copy('Pause film','暂停影片','Pausar vídeo','Пауза'));play.textContent=(vid.paused?'▶':'Ⅱ')+' '+text;play.setAttribute('aria-label',text);};
  let triggered=false, broken=false, shown=false;
  const mediaForView=()=>narrow.matches?media.phone:media.wide;
  const canMove=()=>!motion.matches&&!navigator.connection?.saveData;
  function refresh(){
   const source=mediaForView();if(poster.getAttribute('src')!==source.poster)poster.src=source.poster;
   play.hidden=!canMove()||broken;setCopy();
  }
  function run(restart=false){
   if(broken||!canMove())return;
   const source=mediaForView();
   if(vid.getAttribute('src')!==source.video){vid.src=source.video;vid.poster=source.poster;}
   else if(restart||vid.ended){vid.currentTime=0;}
   vid.play().catch(()=>{setCopy();});
  }
  function syncVisible(){
   const visible=!$('#home').hidden&&!section.inert&&!document.hidden&&shown;
   if(!visible||!canMove()){if(!vid.paused)vid.pause();return;}
   if(!triggered){triggered=true;run();}
  }
  poster.addEventListener('load',()=>section.classList.add('ac-ci-media-ready'),{once:true});
  vid.addEventListener('playing',()=>{section.classList.add('ac-ci-media-ready');layer.classList.add('ac-ci-is-playing');setCopy();});
  vid.addEventListener('pause',setCopy);vid.addEventListener('ended',setCopy);
  vid.addEventListener('error',()=>{broken=true;layer.classList.remove('ac-ci-is-playing');refresh();});
  play.addEventListener('click',()=>{if(vid.paused){triggered=true;run(vid.ended);}else vid.pause();});
  layer.append(poster,vid);photo.append(layer);section.append(play);
  const io=new IntersectionObserver(e=>{shown=!!e[0]?.isIntersecting;syncVisible();},{threshold:.15});io.observe(section);
  const observer=new MutationObserver(syncVisible);observer.observe($('#home'),{attributes:true,attributeFilter:['hidden']});observer.observe(section,{attributes:true,attributeFilter:['inert']});
  document.addEventListener('visibilitychange',syncVisible);
  motion.addEventListener('change',()=>{refresh();syncVisible();});
  narrow.addEventListener('change',()=>{const wasPlaying=!vid.paused;vid.pause();vid.removeAttribute('src');vid.load();layer.classList.remove('ac-ci-is-playing');refresh();if(wasPlaying&&shown)run();});
  addEventListener('anthrise:language-ready',setCopy);
  refresh();
 }
 function start(){
  if(mounted)return;mounted=true;
  document.documentElement.classList.add('ac-ready');
  routeChanged();detailBack();
  if(nativeShell){
   installCommercialFilm();
   document.addEventListener('click',e=>{
    if(e.button!==0||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return;
    const info=getProductLink(e);if(!info)return;
    e.preventDefault();useCategory(...info);
   },true);
   const observer=new MutationObserver(queue);
   for(const target of [$('.sceneNav'),$('.sceneText'),$('.hero',$('#products')),$('#about .aboutHero')])if(target)observer.observe(target,{attributes:target===$('.sceneNav'),attributeFilter:target===$('.sceneNav')?['aria-pressed']:undefined,subtree:true,childList:true,characterData:true});
  }
  addEventListener('hashchange',routeChanged);addEventListener('popstate',routeChanged);
  addEventListener('anthrise:language-ready',()=>{refresh();detailBack();});
 }
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start,{once:true});else start();
})();
