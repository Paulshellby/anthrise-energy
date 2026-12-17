/* One site-wide locale, one globe control, static local translation packs. */
(() => {
 'use strict';
 const version='20261212-offline-locales';
 const interactive=document.documentElement.hasAttribute('data-interactive-shell');
 if(window.ANTHRISE_I18N?.version===version)return;
 const config=window.ANTHRISE_LOCALE_CONFIG;if(!config)return;
 const preview=document.documentElement.hasAttribute('data-anthrise-html-preview');
 const offlineCodes=window.ANTHRISE_OFFLINE_LANGUAGE_PACKS;
 const editableLocales=new Set(['en','zh','es','ru']);
 const names=preview?Object.fromEntries(Object.entries(config.names).filter(([code])=>editableLocales.has(code)||Object.hasOwn(offlineCodes||{},code))):config.names;
 const isRTL=code=>['ar','fa','he','ur'].includes(code);
 const labelsByLocale={
  de:'Neue redaktionelle Inhalte können auf Englisch erscheinen.',
  'pt-BR':'Novos conteúdos editoriais podem aparecer em inglês.',
  pl:'Nowsze treści redakcyjne mogą być wyświetlane po angielsku.',
  ar:'قد يظهر المحتوى التحريري الجديد باللغة الإنجليزية.'
 };
 const aliases=config.aliases,normalize=s=>String(s??'').replace(/\s+/g,' ').trim();
 const normalizeLocale=code=>({ 'zh-CN':'zh','zh-Hans':'zh','zh-TW':'zh-Hant','pt':'pt-BR','tl':'fil','iw':'he' }[code]||code);
 let saved;try{saved=localStorage.getItem('anthrise_language')||localStorage.getItem('anthrise_lang')}catch{}
 const pageLanguage=location.pathname.match(/-(zh|es|ru|en)\.html$/)?.[1];
 const explicit=normalizeLocale(new URLSearchParams(location.search).get('lang'));
 const fallback=normalizeLocale(pageLanguage||(document.documentElement.hasAttribute('data-page-locale')?document.documentElement.lang:saved)||document.documentElement.lang);
 let language=Object.hasOwn(names,explicit)?explicit:Object.hasOwn(names,fallback)?fallback:'en';
 const nativePaths={en:'/',zh:'/home-zh.html',es:'/home-es.html',ru:'/home-ru.html'};
 const insightsPage=location.pathname.startsWith('/insights/');
 const insightsNative=new Set(['en','zh','es','ru']);
 function insightsTarget(url,code){
  const links=[...document.querySelectorAll('link[rel="alternate"][hreflang]')];
  const hrefFor=locale=>links.find(link=>normalizeLocale(link.hreflang)===locale)?.getAttribute('href');
  const published=hrefFor(code);
  if(published){const local=new URL(published,url.origin);if(local.origin===url.origin)url.pathname=local.pathname;url.searchParams.delete('lang');}
  else{const fallback=hrefFor('en');if(fallback){const local=new URL(fallback,url.origin);if(local.origin===url.origin)url.pathname=local.pathname;}url.searchParams.set('lang',code);}
  return url.pathname+url.search+url.hash;
 }
 const nativeHome=/^\/(?:index\.html|home-(?:zh|es|ru)\.html)?$/;
 const homeMetadata={"en":{"title":"Battery Energy Storage, Hybrid Inverters & Solar Lighting | ANTHRISE","description":"Compare residential and commercial battery energy storage, hybrid solar inverters, portable power and outdoor solar lighting from ANTHRISE in Shenzhen.","locale":"en_US"},"zh":{"title":"储能电池、混合逆变器与太阳能照明 | 昂旭启元 ANTHRISE","description":"昂旭启元提供家用和工商储能电池、混合逆变器、便携储能及户外太阳能照明。按家庭备电、光伏自用和商业项目需求查看产品。","locale":"zh_CN"},"es":{"title":"Baterías de almacenamiento, inversores híbridos e iluminación solar | ANTHRISE","description":"Compara baterías para hogares y empresas, inversores solares híbridos, energía portátil e iluminación solar exterior de ANTHRISE en Shenzhen.","locale":"es_ES"},"ru":{"title":"Системы накопления энергии, гибридные инверторы и солнечное освещение | ANTHRISE","description":"Подберите бытовые и коммерческие накопители энергии, гибридные солнечные инверторы, портативные станции и уличное солнечное освещение ANTHRISE.","locale":"ru_RU"}};
 const retiredSections={"/energy.html":"solar","/energy-zh.html":"solar","/lighting.html":"lighting","/lighting-zh.html":"lighting","/products.html":"products","/about.html":"about","/solutions.html":"solutions"};
 let rtl=isRTL(language);
 const pattern=config.protectedPattern.replace(/AE-\[/g,'(?:A1|AE|AR)-[').replace(/\\(["'])/g,'$1').replace(/\\b/g,'(?![\\p{L}\\p{N}_])').replace('|(?:AE-','|@[A-Za-z0-9_]+|(?:AE-');
 const protectedPattern=new RegExp(pattern,'gu'),textRecords=new WeakMap(),attributeRecords=new WeakMap();
 let pack={},ready=false,started=false,pending=false,observer,resolveReady;const readyPromise=new Promise(resolve=>resolveReady=resolve);
 function parts(raw){const values=[];const key=normalize(raw).replace(protectedPattern,value=>{values.push(value);return '__P'+(values.length-1)+'__'});return {key,values}}
 function meaningful(key){const plain=key.replace(/__P\d+__/g,'').trim();if(['AC','DC','PV','ESS','EMS','LFP','SOC','DIY','CATL','EVE','CALB','NMC','TCP','LAN','WLAN','WiFi','IP','RGB','ASCEND','SEED','ROOT','RISE','HORIZON','UNION','PULSE','PULSET','ORBIT','ORBITT','TRAIL','BEACON','VOLT','RAY'].includes(plain))return false;if(/^(?:PULSE|ORBIT) \d+$/.test(plain)||/^[\d\sWVk;@.]+$/.test(plain))return false;const rest=plain.replace(/[\s\p{P}\p{S}\d]/gu,'');return rest.length>=2}
 function lookup(raw){const {key,values}=parts(raw);if(!meaningful(key))return {value:raw,covered:true,needed:false,key};const editorial=interactive&&window.ANTHRISE_HOME_COPY?.[language]?.extra?.[normalize(raw)];if(editorial)return {value:editorial,covered:true,needed:true,key};const canonical=aliases[key]||key,value=pack[canonical];if(value===undefined||!String(value).trim()){const segments=normalize(raw).split(/( · | \| )/);if(segments.length>1){for(let i=segments.length-2;i>0;i-=2){const left=lookup(segments.slice(0,i).join('')),right=lookup(segments.slice(i+1).join(''));if(left.covered&&right.covered)return {value:left.value+segments[i]+right.value,covered:true,needed:true,key,canonical}}}return {value:raw,covered:false,needed:true,key,canonical}};return {value:value.replace(/__P(\d+)__/g,(_,i)=>values[Number(i)]??''),covered:true,needed:true,key,canonical}}
 function text(raw){return lookup(String(raw??'')).value}
 function home(code=language){return nativePaths[code]||'/?lang='+encodeURIComponent(code)}
 const manufacturingPath=/^\/manufacturing(?:-(?:zh|es|ru))?\.html$/;
 const manufacturingFor=code=>'/manufacturing'+(['zh','es','ru'].includes(code)?'-'+code:'')+'.html';
 function targetFor(code){const url=new URL(location.href);if(preview){url.searchParams.set('lang',code);return url.href;}if(insightsPage)return insightsTarget(url,code);if(nativeHome.test(url.pathname))url.pathname=nativePaths[code]||'/';else if(manufacturingPath.test(url.pathname))url.pathname=manufacturingFor(code);else if(/^\/battery-storage-guide(?:-zh)?\.html$/.test(url.pathname))url.pathname=code==='zh'?'/battery-storage-guide-zh.html':'/battery-storage-guide.html';else if(url.pathname.startsWith('/products/'))url.pathname=url.pathname.replace(/-(?:[a-z]{2,3}|zh-Hant|pt-BR)\.html$/,'-'+(nativePaths[code]?code:'en')+'.html');url.searchParams.set('lang',code);return url.pathname+url.search+url.hash}
 let languageRequest=0;
 const pendingPacks=new Map();
 function loadPack(code){
  if(code==='en')return Promise.resolve({});
  if(window.ANTHRISE_TRANSLATIONS?.[code])return Promise.resolve(window.ANTHRISE_TRANSLATIONS[code]);
  if(!pendingPacks.has(code)){
   const pending=new Promise((resolve,reject)=>{
    if(preview){
     const encoded=offlineCodes?.[code];
     if(!encoded||typeof DecompressionStream!=='function'){
      reject(new Error('Offline locale unavailable: '+code));return;
     }
     const bytes=Uint8Array.from(atob(encoded),ch=>ch.charCodeAt(0));
     const stream=new Blob([bytes]).stream().pipeThrough(new DecompressionStream('gzip'));
     new Response(stream).json().then(value=>{
      (window.ANTHRISE_TRANSLATIONS||={})[code]=value;
      resolve(value);
     },reject);
     return;
    }
    const script=document.createElement('script');
    script.src='/assets/i18n/'+encodeURIComponent(code)+'.js?v=20261124-citypopup1';
    script.onload=()=>resolve(window.ANTHRISE_TRANSLATIONS?.[code]||{});
    script.onerror=()=>{script.remove();reject(new Error('Could not load '+code))};
    document.head.append(script);
   });
   pendingPacks.set(code,pending);
   pending.catch(()=>pendingPacks.delete(code));
  }
  return pendingPacks.get(code);
 }
 async function changeLanguage(code){
  if(!Object.hasOwn(names,code))return;
  const request=++languageRequest;
  if(code===language){
   document.querySelectorAll('.site-language-picker').forEach(p=>p.open=false);
   apply();
   return;
  }
  if(!preview&&(!interactive||!Object.hasOwn(nativePaths,code))){location.assign(targetFor(code));return;}
  let nextPack;
  try{nextPack=await loadPack(code)}catch{
   if(request===languageRequest){
    if(!preview)location.assign(targetFor(code));
    else {const status=document.querySelector('.preview-language-status');if(status)status.textContent='This language pack could not be opened. Try a recent browser or choose another language.';}
   }
   return;
  }
  if(request!==languageRequest)return;
  try{history.replaceState(history.state,'',targetFor(code))}catch(error){if(!preview)throw error;}
  if(!preview&&nativeHome.test(location.pathname)&&Object.hasOwn(homeMetadata,code)){
   const metadata=homeMetadata[code];
   const canonical=new URL(nativePaths[code],location.href).href;
   document.title=metadata.title;
   document.querySelector('link[rel=canonical]')?.setAttribute('href',canonical);
   document.querySelector('meta[property="og:url"]')?.setAttribute('content',canonical);
   document.querySelector('meta[property="og:title"]')?.setAttribute('content',metadata.title);
   document.querySelector('meta[property="og:locale"]')?.setAttribute('content',metadata.locale);
   for(const selector of ['meta[name=description]','meta[property="og:description"]'])document.querySelector(selector)?.setAttribute('content',metadata.description);
  }
  language=code;
  try{localStorage.setItem('anthrise_language',code);localStorage.setItem('anthrise_lang',code)}catch{}
  rtl=isRTL(code);
  pack=nextPack;
  const pickers=[...document.querySelectorAll('.site-language-picker')];
  const restoreFocus=pickers.some(p=>p.contains(document.activeElement));
  pickers.forEach(p=>p.open=false);
  mountPicker();
  apply();
  window.dispatchEvent(new Event('anthrise:language-ready'));
  if(restoreFocus)document.querySelector('.site-language-picker summary')?.focus({preventScroll:true});
 }
 const api={version,get language(){return language},home,languages:Object.keys(names),t:text,text,changeLanguage,ready:readyPromise,get isReady(){return ready},getCoverage};window.ANTHRISE_I18N=api;
 try{localStorage.setItem('anthrise_language',language);localStorage.setItem('anthrise_lang',language)}catch{}
 document.documentElement.dataset.siteLocale=language;document.documentElement.translate=false;
 const excluded='script,style,textarea,code,pre,template,.brand-subtext,.global-language-panel,.site-language-picker summary,[data-no-translate]';
 function translateNode(node){if(!node.parentElement||node.parentElement.closest(excluded))return;const actual=node.nodeValue,previous=textRecords.get(node),source=previous&&actual===previous.last?previous.source:actual;if(!normalize(source))return;const result=lookup(source);if(!result.needed)return;const value=(source.match(/^\s*/)?.[0]||'')+result.value+(source.match(/\s*$/)?.[0]||'');textRecords.set(node,{source,last:value});if(actual!==value)node.nodeValue=value}
 const attributes=['aria-label','title','placeholder','alt','data-tooltip'];
 function translateAttributes(element){if(element.closest(excluded))return;let records=attributeRecords.get(element);if(!records){records={};attributeRecords.set(element,records)}for(const name of attributes){const actual=element.getAttribute(name);if(!actual)continue;const old=records[name],source=old&&actual===old.last?old.source:actual,result=lookup(source);records[name]={source,last:result.value};if(actual!==result.value)element.setAttribute(name,result.value)}}
 function updateLinks(root){if(preview)return;const nodes=root.matches?.('a')?[root,...root.querySelectorAll('a')]:[...root.querySelectorAll('a')];for(const a of nodes){if(a.matches('[hreflang]')||a.closest('.global-language-panel,.anthrise-primary-nav')||((interactive||document.documentElement.hasAttribute('data-page-locale'))&&a.getAttribute('href')?.startsWith('#')))continue;let url;try{url=new URL(a.href,location.href)}catch{continue}if(url.origin!==location.origin)continue;if(insightsPage&&url.pathname.startsWith('/insights/')&&!insightsNative.has(language)){url.searchParams.set('lang',language);const value=url.pathname+url.search+url.hash;if(a.getAttribute('href')!==value)a.setAttribute('href',value);continue;}if(!url.pathname.endsWith('.html')&&url.pathname!=='/')continue;if(Object.hasOwn(retiredSections,url.pathname)){url.hash=url.hash==='#pack-process'?'pack-process':retiredSections[url.pathname];url.pathname=nativePaths[language]||'/';}else if(nativeHome.test(url.pathname))url.pathname=nativePaths[language]||'/';if(manufacturingPath.test(url.pathname))url.pathname=manufacturingFor(language);else if(url.pathname.startsWith('/products/'))url.pathname=url.pathname.replace(/-(?:[a-z]{2,3}|zh-Hant|pt-BR)\.html$/,'-'+(nativePaths[language]?language:'en')+'.html');url.searchParams.set('lang',language);const value=url.pathname+url.search+url.hash;if(a.getAttribute('href')!==value)a.setAttribute('href',value)}}
 function translateRoot(root){if(root.nodeType===Node.TEXT_NODE){translateNode(root);return}if(root.nodeType!==Node.ELEMENT_NODE)return;if(!root.closest(excluded)){translateAttributes(root);const walker=document.createTreeWalker(root,NodeFilter.SHOW_TEXT);let node;while(node=walker.nextNode())translateNode(node);root.querySelectorAll('[aria-label],[title],[placeholder],[alt],[data-tooltip]').forEach(translateAttributes)}updateLinks(root)}
 function enforceLanguage(){const lang=language==='zh'?'zh-Hans':language;if(document.documentElement.lang!==lang)document.documentElement.lang=lang;if(document.documentElement.dir!==(rtl?'rtl':'ltr'))document.documentElement.dir=rtl?'rtl':'ltr';if(document.documentElement.dataset.siteLocale!==language)document.documentElement.dataset.siteLocale=language}
 function apply(){if(!ready||!document.body)return;enforceLanguage();translateRoot(document.body);const value=lookup(document.title);if(value.covered&&document.title!==value.value)document.title=value.value}
 function queue(){if(pending||!ready)return;pending=true;requestAnimationFrame(()=>{pending=false;apply()})}
 function mountNavigation(header,picker){
  const frame=header.querySelector('.header-inner')||header;
  let nav=header.querySelector('.anthrise-primary-nav');
  if(!nav){
   const brand=frame.querySelector('a.brand-link,a.planning-logo,a.solution-logo,a.brand')||[...frame.querySelectorAll('a')].find(a=>a.querySelector('img'));
   if(!brand)return;
   nav=document.createElement('nav');
   nav.className='anthrise-primary-nav';
   nav.setAttribute('aria-label','Main navigation');
   nav.setAttribute('data-no-translate','');
   const links=document.createElement('div');
   links.className='anthrise-nav-links';
   for(const key of ['home','products','solutions','about','contact']){
    const link=document.createElement('a');
    link.dataset.primaryPage=key;
    links.append(link);
   }
   nav.append(links);
   header.classList.add('anthrise-unified-header');
   frame.classList.add('anthrise-nav-frame');
   brand.classList.add('anthrise-nav-brand');
   frame.append(brand,nav);
   nav.append(picker);
   for(const child of [...frame.children])if(child!==brand&&child!==nav){child.classList.add('anthrise-nav-retired');child.inert=true;child.hidden=true}
   if(frame!==header)for(const child of [...header.children])if(child!==frame){child.classList.add('anthrise-nav-retired');child.inert=true;child.hidden=true}
  }
  if(picker.parentElement!==nav)nav.append(picker);
  picker.dir=rtl?'rtl':'ltr';
  const labels={en:['Home','Products','Solutions','About us','Contact'],zh:['首页','产品','解决方案','关于我们','联系我们'],es:['Inicio','Productos','Soluciones','Empresa','Contacto'],ru:['Главная','Продукция','Решения','О компании','Связаться']};
  const copy=labels[language]||labels.en.map(text);
  const path=location.pathname,hash=location.hash.slice(1);
  const section={solar:'products',lighting:'products','pack-process':'about','storage-range':'home','project-inquiry':'contact','site-contact-anchor':'contact'};
  const current=interactive?(hash.startsWith('product/')?'products':section[hash]||hash||'home'):
   path==='/contact.html'||hash==='project-inquiry'?'contact':
   path.includes('products')||/^\/battery-storage-guide(?:-zh)?\.html$/.test(path)||/^\/(?:energy|lighting)(?:-zh)?\.html$/.test(path)?'products':
   path.endsWith('/solutions.html')?'solutions':(path.endsWith('/about.html')||manufacturingPath.test(path))?'about':
   /^\/(?:index\.html|home-(?:zh|es|ru)\.html)?$/.test(path)?'home':'';
  const homePrefix=interactive?'':home(language);
  nav.querySelectorAll('[data-primary-page]:not([data-primary-page=insights])').forEach((link,i)=>{
   const key=link.dataset.primaryPage;
   const target=key==='contact'?'/contact.html'+(language==='en'?'':'?lang='+encodeURIComponent(language)):homePrefix+'#'+key;
   const title=insightsPage?copy[['home','products','solutions','about','contact'].indexOf(key)]:copy[i];if(title&&link.textContent!==title)link.textContent=title;
   if(link.getAttribute('href')!==target)link.setAttribute('href',target);
   if(key===current)link.setAttribute('aria-current','page');
   else link.removeAttribute('aria-current');
  });

  if(insightsPage){
   const insightLink=nav.querySelector('[data-primary-page=insights]');
   if(insightLink){
    const names={en:'Insights',zh:'行业洞察',es:'Artículos',ru:'Аналитика'};
    insightLink.textContent=names[language]||text('Insights');
    insightLink.href=insightsNative.has(language)?'/insights/'+(language==='en'?'':language+'/'):'/insights/?lang='+encodeURIComponent(language);
    insightLink.setAttribute('aria-current','page');
   }
   const notice=document.querySelector('.ai-locale-notice');
   const articleLanguage=normalizeLocale(document.querySelector('.ai-page main')?.lang);
   if(notice&&articleLanguage){
    notice.textContent='This '+(document.querySelector('.ai-article')?'article':'guide list')+' is available in '+(config.names[articleLanguage]||articleLanguage)+'.';
    notice.hidden=articleLanguage===language;
   }
  }
 }
 function mountPicker(){const header=document.querySelector('#site-header,.planning-header,body>header.header,body>header');if(!header)return;let picker=header.querySelector('.site-language-picker');if(!picker){picker=document.createElement('details');picker.className='site-language-picker';(header.querySelector('.nav-tools,.header-actions,.planning-nav')||header.querySelector('.header-inner')||header).append(picker)}picker.dataset.globalLocale='';
  const open=picker.open,code={zh:'中','zh-Hant':'繁','pt-BR':'PT'}[language]||language.toUpperCase();picker.innerHTML='<summary>'+config.globe+'<span class="site-language-code">'+code+'</span><span aria-hidden="true">⌄</span></summary><div class="global-language-panel"><strong></strong><input type="search" class="global-language-search"><div class="global-language-grid"></div></div>';picker.open=open;
  picker.querySelector('summary').setAttribute('aria-label',text('Choose language')+' · '+names[language]);picker.querySelector('.global-language-panel>strong').textContent=text('Region & language')+' · '+names[language];const search=picker.querySelector('input');search.placeholder=text('Search languages');search.setAttribute('aria-label',text('Search languages'));
  if(preview){
   const status=document.createElement('p');status.className='preview-language-status';status.setAttribute('role','status');
   if(!editableLocales.has(language))status.textContent=labelsByLocale[language]||'Some newer editorial content may appear in English.';
   picker.querySelector('.global-language-panel').insertBefore(status,picker.querySelector('.global-language-grid'));
  }
  let displayNames;try{displayNames=new Intl.DisplayNames([language],{type:'region'})}catch{}
  const regionDefaults={'150':'Europe','030':'East Asia','034':'South Asia','035':'Southeast Asia','145':'West Asia','002':'Africa','019':'Americas','009':'Oceania'};
  for(const [region,codes] of config.groups){
   const choices=codes.filter(code=>Object.hasOwn(names,code));if(!choices.length)continue;
   const section=document.createElement('section'),heading=document.createElement('h3');
   heading.textContent=displayNames?.of(region)||regionDefaults[region]||region;
   section.append(heading);
   for(const code of choices){const a=document.createElement('a');a.href=targetFor(code);a.lang=code;a.dir='auto';a.dataset.language=code;a.textContent=names[code];if(code===language)a.setAttribute('aria-current','page');section.append(a)}
   picker.querySelector('.global-language-grid').append(section);
  }
  search.oninput=()=>{const query=search.value.trim().toLocaleLowerCase();picker.querySelectorAll('.global-language-grid a').forEach(a=>a.hidden=!a.textContent.toLocaleLowerCase().includes(query)&&!a.dataset.language.toLowerCase().includes(query));picker.querySelectorAll('.global-language-grid section').forEach(s=>s.hidden=![...s.querySelectorAll('a')].some(a=>!a.hidden))};
  document.body.classList.add('has-global-language-picker');
  mountNavigation(header,picker);
 }
 window.addEventListener('hashchange',()=>{const picker=document.querySelector('.site-language-picker'),header=picker?.closest('header');if(header){mountNavigation(header,picker);picker.querySelectorAll('a[data-language]').forEach(link=>{link.href=targetFor(link.dataset.language)})}});
 function removeLocalControls(){document.querySelectorAll('#atlas [data-action="language"]').forEach(n=>n.remove());for(const id of ['about-language','page-language']){const select=document.getElementById(id);if(select){const parent=select.closest('label');(parent||select).remove()}}document.querySelectorAll('header label.language,header #langBtn,header .locale-picker,header .lang-switch,header .language-switch,header .lang-btn').forEach(n=>{n.hidden=true;n.setAttribute('aria-hidden','true');n.inert=true})}
 function getCoverage(root=document.body){const missing=new Set();let needed=0,covered=0;if(!root)return {needed,covered,missing:[]};function check(source){const result=lookup(source);if(!result.needed)return;needed++;if(result.covered)covered++;else missing.add(normalize(source))}const walker=document.createTreeWalker(root,NodeFilter.SHOW_TEXT);let node;while(node=walker.nextNode()){const parent=node.parentElement;if(!parent||parent.closest(excluded+', [hidden], [inert]')||!parent.getClientRects().length)continue;const record=textRecords.get(node);check(record&&node.nodeValue===record.last?record.source:node.nodeValue)}root.querySelectorAll('[aria-label],[title],[placeholder],[alt],[data-tooltip]').forEach(n=>{if(n.closest(excluded+', [hidden], [inert]')||!n.getClientRects().length)return;const records=attributeRecords.get(n)||{};for(const name of attributes){const value=n.getAttribute(name);if(value){const record=records[name];check(record&&value===record.last?record.source:value)}}});return {needed,covered,missing:[...missing]}}
 document.addEventListener('click',event=>{const choice=event.target.closest('a[data-language]');if(choice){if(event.metaKey||event.ctrlKey||event.shiftKey||event.altKey||event.button!==0)return;event.preventDefault();event.stopImmediatePropagation();changeLanguage(choice.dataset.language);return}document.querySelectorAll('.site-language-picker').forEach(p=>{if(!p.contains(event.target))p.open=false})},true);
 document.addEventListener('invalid',event=>{const field=event.target;if(!field.setCustomValidity)return;field.setCustomValidity(text(field.validity.valueMissing?'Please complete this field.':field.validity.typeMismatch?'Please enter a valid email address.':'Please enter a valid value.'))},true);document.addEventListener('input',event=>{if(event.target.setCustomValidity)event.target.setCustomValidity('')},true);
 document.addEventListener('keydown',event=>{if(event.key==='Escape')document.querySelectorAll('.site-language-picker[open]').forEach(p=>{p.open=false;p.querySelector('summary').focus()})});
 function start(){if(started)return;started=true;removeLocalControls();mountPicker();enforceLanguage();observer=new MutationObserver(records=>{if(records.some(r=>r.target.nodeType===Node.ELEMENT_NODE&&r.target.matches?.('.site-language-picker summary')))return;queue()});observer.observe(document.body,{childList:true,subtree:true,characterData:true,attributes:true,attributeFilter:[...attributes,'href']});new MutationObserver(()=>{enforceLanguage();queue()}).observe(document.documentElement,{attributes:true,attributeFilter:['lang','dir']});const requestedAtStart=language;loadPack(requestedAtStart).then(next=>{
  if(language===requestedAtStart)pack=next;
  mountPicker();ready=true;apply();resolveReady(api);window.dispatchEvent(new Event('anthrise:language-ready'));queue()
 }).catch(error=>{
  if(!preview){console.error(error);return;}
  language='en';rtl=false;pack={};ready=true;mountPicker();apply();resolveReady(api);
  const status=document.querySelector('.preview-language-status');if(status)status.textContent='This language pack could not be opened. The preview is showing English.';
  window.dispatchEvent(new Event('anthrise:language-ready'));
 })}
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start,{once:true});else start();
})();

/* Load shared catalogue navigation after the native page has initialized. */
(() => {
 if(document.documentElement.hasAttribute('data-anthrise-html-preview'))return;
 const src='/assets/anthrise-product-navigation';
 const link=document.createElement('link'); link.rel='stylesheet'; link.href=src+'.css?v=20261217-ready-grounded'; document.head.append(link);
 for(const path of ['/assets/anthrise-model-names.js?v=20261213-ae',src+'.js?v=20261217-ready-grounded']){const js=document.createElement('script');js.async=false;js.src=path;document.head.append(js);}
})();

/* The site advisor and Insights are local assets. The standalone exporter inlines them. */
(() => {
 if(document.documentElement.hasAttribute('data-anthrise-html-preview'))return;
 const shell=document.documentElement.hasAttribute('data-interactive-shell');
 if(!document.querySelector('link[href^="/assets/anthrise-insights.css"]')){
  const link=document.createElement('link');link.rel='stylesheet';link.href='/assets/anthrise-insights.css?v=20261214-support';document.head.append(link);
 }
 const entries=shell?['energy-estimate','insights-content','insights-ui','assistant']:['energy-estimate','assistant'];
 for(const id of entries){
  if(document.querySelector('script[src^="/assets/anthrise-'+id+'.js"]'))continue;
  const script=document.createElement('script');script.async=false;script.src='/assets/anthrise-'+id+'.js?v='+(id==='assistant'?'20261214-support':'20261213-ae');document.head.append(script);
 }
})();

/* Per-model previews extend the catalogue shell; published canonical detail pages are untouched. */
(() => {
 if(document.documentElement.hasAttribute('data-anthrise-html-preview')||(!document.documentElement.hasAttribute('data-interactive-shell')&&!window.ANTHRISE_PAGE?.id))return;
 if(!document.querySelector('link[href^="/assets/anthrise-product-detail.css"]')){const link=document.createElement('link');link.rel='stylesheet';link.href='/assets/anthrise-product-detail.css?v=20261213-direct';document.head.append(link);}
 for(const id of ['detail-dossiers','product-detail']){
  if(document.querySelector('script[src^="/assets/anthrise-'+id+'.js"]'))continue;
  const script=document.createElement('script');script.async=false;script.src='/assets/anthrise-'+id+'.js?v='+(id==='product-detail'?'20261217-volt-inline':'20261213-direct');document.head.append(script);
 }
})();

/* Product details and the catalogue share an optional presentation enhancement; core content is static. */
(() => {
 if(document.documentElement.hasAttribute('data-anthrise-html-preview')||/^\/manufacturing(?:-[a-z]+)?\.html$/.test(location.pathname))return;
 if(!window.ANTHRISE_PAGE?.id && !document.documentElement.hasAttribute('data-interactive-shell'))return;
 const base='/assets/experience/page-expression';
 if(!document.querySelector('link[href^="'+base+'.css"]')){
  const css=document.createElement('link');css.rel='stylesheet';css.href=base+'.css?v=20261214-scrollcopy';document.head.append(css);
 }
 if(!document.querySelector('script[src^="'+base+'.js"]')){
  const js=document.createElement('script');js.src=base+'.js?v=20261214-scrollcopy';document.head.append(js);
 }
})();
