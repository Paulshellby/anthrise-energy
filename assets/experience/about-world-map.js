(() => {
 'use strict';
 const root=document.querySelector('#about.ar-brand-about');
 if(!root||!root.querySelector('.ar-map-hero'))return;
 const hero=root.querySelector('.ar-map-hero'),graphics=hero.querySelector('.ar-map-graphics'),zones=hero.querySelector('.ar-market-zones'),select=hero.querySelector('.ar-market-select'),panel=hero.querySelector('.ar-market-panel');
 const title=panel.querySelector('h2'),description=panel.querySelector('p'),primary=panel.querySelector('.ar-market-primary'),secondary=panel.querySelector('.ar-market-secondary'),label=hero.querySelector('.ar-market-label');
 const packs={
 en:{label:'Explore by market',placeholder:'Select a country or region',initial:'Your next energy project',initialBody:'Choose a market to discuss products, technical requirements and delivery.',contact:'Discuss a project',engineering:'Engineering & quality',china:'Engineering, product selection and supply-chain coordination from China.',market:'Discuss product selection, market requirements and delivery with our sales team.',regions:['China','Asia','Middle East','Africa','Europe','North America','Latin America','Oceania']},
 zh:{label:'选择市场',placeholder:'选择国家或地区',initial:'探索您的能源项目',initialBody:'选择市场，沟通产品、技术需求与交付。',contact:'咨询项目',engineering:'工程与质量',china:'从中国协调工程需求、产品选型及供应链交付。',market:'与销售团队沟通产品选型、当地要求和交付需求。',regions:['中国','亚洲','中东','非洲','欧洲','北美','拉丁美洲','大洋洲']},
 es:{label:'Explorar mercados',placeholder:'Seleccionar país o región',initial:'Su próximo proyecto energético',initialBody:'Seleccione un mercado para consultar productos, requisitos técnicos y entrega.',contact:'Consultar un proyecto',engineering:'Ingeniería y calidad',china:'Ingeniería, selección de productos y coordinación de suministro desde China.',market:'Consulte selección de productos, requisitos del mercado y entrega con nuestro equipo comercial.',regions:['China','Asia','Oriente Medio','África','Europa','Norteamérica','Latinoamérica','Oceanía']},
 ru:{label:'Выберите рынок',placeholder:'Выберите страну или регион',initial:'Ваш следующий энергетический проект',initialBody:'Выберите рынок, чтобы обсудить продукцию, технические требования и поставку.',contact:'Обсудить проект',engineering:'Инженерия и качество',china:'Инженерные требования, подбор продукции и координация поставок из Китая.',market:'Обсудите подбор продукции, требования рынка и поставку с нашим отделом продаж.',regions:['Китай','Азия','Ближний Восток','Африка','Европа','Северная Америка','Латинская Америка','Океания']}
 };
 const codes=['china','asia','middle','africa','europe','north','latin','oceania'],m49=['CN','142','145','002','150','021','419','009'];
 const language=()=>window.ANTHRISE_I18N?.language||new URLSearchParams(location.search).get('lang')||document.documentElement.lang||'en';
 const base=()=>language().split('-')[0];
 const words=()=>packs[base()]||packs.en;
 const canonicalBuild=()=>'/manufacturing'+(['zh','es','ru'].includes(base())?'-'+base():'')+'.html?lang='+encodeURIComponent(language());
 let metadata={},selection='',kind='',loaded=false,loading=false;
 const names=()=>{try{return new Intl.DisplayNames([language()],{type:'region',fallback:'none'})}catch{return new Intl.DisplayNames(['en'],{type:'region',fallback:'none'})}};
 const countryName=id=>{const x=metadata[id];if(!x)return id;try{if(/^[A-Z]{2}$/.test(x.code))return names().of(x.code)||x.name}catch{}return x.name};
 const regionName=id=>{const i=codes.indexOf(id);if(i<0)return id;if(packs[base()])return words().regions[i];try{return names().of(m49[i])||words().regions[i]}catch{return words().regions[i]}};
 function marketLink(name){
  const u=new URL('/contact.html',location.origin);u.searchParams.set('lang',language());if(name)u.searchParams.set('market',name);u.hash='inquiry';return u.pathname+u.search+u.hash;
 }
 function update(){
  const w=words();label.textContent=w.label;select.setAttribute('aria-label',w.placeholder);
  const name=kind==='country'?countryName(selection):kind==='region'?regionName(selection):'';
  const isChina=(kind==='country'&&selection==='CN')||(kind==='region'&&selection==='china');
  title.textContent=name||w.initial;description.textContent=!name?w.initialBody:isChina?w.china:w.market;
  primary.textContent=isChina?w.engineering+' →':w.contact+' →';primary.href=isChina?canonicalBuild():marketLink(name);
  primary.dataset.scrollEngineering=isChina?'true':'false';
  secondary.hidden=!isChina;secondary.href=marketLink(name);secondary.textContent=w.contact+' →';
  zones.querySelectorAll('button').forEach(b=>{b.textContent=regionName(b.dataset.region);b.setAttribute('aria-pressed',String(kind==='region'?selection===b.dataset.region:kind==='country'?metadata[selection]?.region===b.dataset.region:false));});
  const svg=graphics.querySelector('svg');if(svg){svg.classList.toggle('has-selection',!!selection);for(const path of svg.querySelectorAll('path[data-country]')){const active=kind==='country'?path.dataset.country===selection:kind==='region'?path.dataset.region===selection:false;path.classList.toggle('is-selected',active);}}
  if(select.options.length>1)select.value=kind==='country'?selection:'';
 }
 function pick(id,type){selection=id;kind=type;update();}
 function fill(){
  const w=words();const first=document.createElement('option');first.value='';first.textContent=w.placeholder;select.replaceChildren(first);
  const entries=Object.keys(metadata).filter(x=>metadata[x].region!=='antarctica').sort((a,b)=>countryName(a).localeCompare(countryName(b),language()));
  for(const id of entries){const o=document.createElement('option');o.value=id;o.textContent=countryName(id);select.append(o);}
  select.disabled=false;update();
 }
 for(const id of codes){const b=document.createElement('button');b.type='button';b.dataset.region=id;b.setAttribute('aria-pressed','false');b.addEventListener('click',()=>pick(id,'region'));zones.append(b);}
 select.disabled=true;select.addEventListener('change',()=>{if(select.value)pick(select.value,'country');else pick('','')});
 graphics.addEventListener('click',e=>{const path=e.target.closest('path[data-country]');if(path&&path.dataset.region!=='antarctica')pick(path.dataset.country,'country')});
 graphics.addEventListener('pointerover',e=>{const path=e.target.closest('path[data-country]');if(path&&path.dataset.region!=='antarctica'&&!path.querySelector('title')){const t=document.createElementNS('http://www.w3.org/2000/svg','title');t.textContent=countryName(path.dataset.country);path.append(t);}});
 root.addEventListener('click',e=>{const a=e.target.closest('[data-scroll-engineering="true"]');if(!a)return;const section=root.querySelector('#about-engineering');if(section){e.preventDefault();section.scrollIntoView({behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'instant':'smooth',block:'start'});}});
 async function mount(){if(root.hidden||loading||loaded)return;loading=true;try{
  const [map,data]=await Promise.all([fetch('/assets/experience/anthrise-world-map.svg?v=20270101-map'),fetch('/assets/experience/world-markets.json?v=20270101-map')]);if(!map.ok||!data.ok)throw Error('Map unavailable');
  metadata=await data.json();const svg=new DOMParser().parseFromString(await map.text(),'image/svg+xml').documentElement;svg.setAttribute('aria-hidden','true');graphics.replaceChildren(document.importNode(svg,true));loaded=true;fill();
 }catch{graphics.dataset.fallback='true';update();}finally{loading=false;}}
 new MutationObserver(mount).observe(root,{attributes:true,attributeFilter:['hidden']});
 addEventListener('anthrise:language-ready',()=>{if(loaded)fill();else update();});
 update();mount();
})();
