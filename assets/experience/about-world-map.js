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
 ru:{label:'Выберите рынок',placeholder:'Выберите страну или регион',initial:'Ваш следующий энергетический проект',initialBody:'Выберите рынок, чтобы обсудить продукцию, технические требования и поставку.',contact:'Обсудить проект',engineering:'Инженерия и качество',china:'Инженерные требования, подбор продукции и координация поставок из Китая.',market:'Обсудите подбор продукции, требования рынка и поставку с нашим отделом продаж.',regions:['Китай','Азия','Ближний Восток','Африка','Европа','Северная Америка','Латинская Америка','Океания']},
 'pt-BR':{"label":"Explore por mercado","placeholder":"Selecione um país ou região","initial":"Seu próximo projeto de energia","initialBody":"Escolha um mercado para conversar sobre produtos, requisitos técnicos e entrega.","contact":"Converse sobre um projeto","engineering":"Engenharia e qualidade","china":"Coordenação de engenharia, seleção de produtos e cadeia de suprimentos a partir da China.","market":"Converse com nossa equipe comercial sobre seleção de produtos, requisitos do mercado e entrega.","regions":["China","Ásia","Oriente Médio","África","Europa","América do Norte","América Latina","Oceania"]},
 vi:{"label":"Khám phá theo thị trường","placeholder":"Chọn quốc gia hoặc khu vực","initial":"Dự án năng lượng tiếp theo của bạn","initialBody":"Chọn thị trường để trao đổi về sản phẩm, yêu cầu kỹ thuật và giao hàng.","contact":"Trao đổi về dự án","engineering":"Kỹ thuật và chất lượng","china":"Phối hợp kỹ thuật, lựa chọn sản phẩm và chuỗi cung ứng từ Trung Quốc.","market":"Trao đổi với đội ngũ kinh doanh về lựa chọn sản phẩm, yêu cầu thị trường và giao hàng.","regions":["Trung Quốc","Châu Á","Trung Đông","Châu Phi","Châu Âu","Bắc Mỹ","Châu Mỹ Latinh","Châu Đại Dương"]}
 };
 const hotspotLabel=()=>words().engineering;
 const codes=['china','asia','middle','africa','europe','north','latin','oceania'],m49=['CN','142','145','002','150','021','419','009'];
 const language=()=>window.ANTHRISE_I18N?.language||new URLSearchParams(location.search).get('lang')||document.documentElement.lang||'en';
 const base=()=>language().split('-')[0];
 const words=()=>packs[language()]||packs[base()]||packs.en;
 const canonicalBuild=()=>'/manufacturing'+(['zh','es','ru'].includes(base())?'-'+base():'')+'.html?lang='+encodeURIComponent(language());
 let metadata={},selection='',kind='',loaded=false,loading=false,hovered=null;
 const regionColors={china:'#d96c63',asia:'#80b5d1',middle:'#d5a566',africa:'#91b67d',europe:'#9da6d9',north:'#8eb0d9',latin:'#81b7a4',oceania:'#cf9ba9'};
 const tooltip=document.createElement('div');tooltip.className='ar-map-tooltip';tooltip.hidden=true;tooltip.setAttribute('aria-hidden','true');hero.append(tooltip);
 const names=()=>{try{return new Intl.DisplayNames([language()],{type:'region',fallback:'none'})}catch{return new Intl.DisplayNames(['en'],{type:'region',fallback:'none'})}};
 const countryName=id=>{const x=metadata[id];if(!x)return id;try{if(/^[A-Z]{2}$/.test(x.code))return names().of(x.code)||x.name}catch{}return x.name};
 const regionName=id=>{const i=codes.indexOf(id);if(i<0)return id;if(packs[language()]||packs[base()])return words().regions[i];try{return names().of(m49[i])||words().regions[i]}catch{return words().regions[i]}};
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
  const svg=graphics.querySelector('svg');if(svg){svg.classList.toggle('has-selection',!!selection);for(const path of svg.querySelectorAll('path[data-country]')){const active=kind==='country'?path.dataset.country===selection:kind==='region'?path.dataset.region===selection:false;path.classList.toggle('is-selected',active);path.style.setProperty('--market-color',kind==='region'&&active?regionColors[selection]:(metadata[path.dataset.country]?.accent||regionColors[path.dataset.region]||'#b9b9b9'));}}
  if(select.options.length>1)select.value=kind==='country'?selection:'';
  const marker=graphics.querySelector('.ar-engineering-hotspot');if(marker)marker.setAttribute('aria-label',hotspotLabel());
 }
 function pick(id,type){selection=id;kind=type;update();}
 function openEngineering(){
  pick('CN','country');
  const section=root.querySelector('#about-engineering');
  if(section)section.scrollIntoView({behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'instant':'smooth',block:'start'});
  else location.href=canonicalBuild();
 }
 function positionTooltip(e){
  const box=hero.getBoundingClientRect(),x=e.clientX-box.left,y=e.clientY-box.top;
  tooltip.style.left=Math.max(8,Math.min(box.width-tooltip.offsetWidth-8,x+15))+'px';
  tooltip.style.top=Math.max(8,Math.min(box.height-tooltip.offsetHeight-8,y+13))+'px';
 }
 function mountEngineeringHotspot(svg){
  const ns='http://www.w3.org/2000/svg',marker=document.createElementNS(ns,'g');
  // Accurate location on the same equirectangular projection as the country's vector outline.
  const x=36+(114.0579+180)/360*1608,y=22+(85-22.5431)/175*768;
  marker.setAttribute('class','ar-engineering-hotspot');marker.setAttribute('transform',`translate(${x.toFixed(2)} ${y.toFixed(2)})`);
  marker.setAttribute('role','button');marker.setAttribute('tabindex','0');marker.setAttribute('aria-label',hotspotLabel());
  for(const [cls,r] of [['ar-hotspot-hit',34],['ar-hotspot-pulse',20],['ar-hotspot-ring',12],['ar-hotspot-core',6]]){
   const circle=document.createElementNS(ns,'circle');circle.setAttribute('class',cls);circle.setAttribute('r',String(r));marker.append(circle);
  }
  function show(e){clearHover();hovered=marker;tooltip.replaceChildren();const name=document.createElement('strong');name.textContent=hotspotLabel();tooltip.append(name);tooltip.style.setProperty('--market-color','#f2bc6a');tooltip.hidden=false;positionTooltip(e);}
  marker.addEventListener('click',e=>{e.stopPropagation();clearHover();openEngineering();});
  marker.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();clearHover();openEngineering();}});
  marker.addEventListener('focus',()=>{const rect=marker.getBoundingClientRect();show({clientX:rect.left+rect.width/2,clientY:rect.top+rect.height/2});});
  marker.addEventListener('blur',clearHover);
  marker.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse')show(e);});
  marker.addEventListener('pointermove',e=>{if(e.pointerType==='mouse'){if(hovered!==marker)show(e);else positionTooltip(e);}});
  svg.append(marker);
 }
 function fill(){
  const w=words();const first=document.createElement('option');first.value='';first.textContent=w.placeholder;select.replaceChildren(first);
  const entries=Object.keys(metadata).filter(x=>metadata[x].region!=='antarctica').sort((a,b)=>countryName(a).localeCompare(countryName(b),language()));
  for(const id of entries){const o=document.createElement('option');o.value=id;o.textContent=countryName(id);select.append(o);}
  select.disabled=false;update();
 }
 for(const id of codes){const b=document.createElement('button');b.type='button';b.dataset.region=id;b.setAttribute('aria-pressed','false');b.addEventListener('click',()=>pick(id,'region'));b.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse')highlightRegion(id,true)});b.addEventListener('pointerleave',clearHover);zones.append(b);}
 select.disabled=true;select.addEventListener('change',()=>{if(select.value)pick(select.value,'country');else pick('','')});
 graphics.addEventListener('click',e=>{const path=e.target.closest('path[data-country]');if(path&&path.dataset.region!=='antarctica')pick(path.dataset.country,'country')});
 function clearHover(){hovered=null;tooltip.hidden=true;graphics.querySelectorAll('.is-hovered').forEach(x=>x.classList.remove('is-hovered'));update();}
 function highlightRegion(region,on){clearHover();if(!on)return;for(const path of graphics.querySelectorAll('path[data-region="'+region+'"]')){path.classList.add('is-hovered');path.style.setProperty('--market-color',regionColors[region]);}}
 function hoverCountry(path,e){
  if(hovered!==path){clearHover();hovered=path;path.classList.add('is-hovered');tooltip.replaceChildren();const name=document.createElement('strong'),region=document.createElement('small');name.textContent=countryName(path.dataset.country);region.textContent=regionName(path.dataset.region);tooltip.append(name);if(region.textContent!==name.textContent)tooltip.append(region);tooltip.style.setProperty('--market-color',metadata[path.dataset.country]?.accent||regionColors[path.dataset.region]);tooltip.hidden=false;}
  positionTooltip(e);
 }
 graphics.addEventListener('pointermove',e=>{if(e.pointerType!=='mouse'||e.target.closest('.ar-engineering-hotspot'))return;const path=e.target.closest('path[data-country]');if(path&&path.dataset.region!=='antarctica')hoverCountry(path,e);else if(hovered)clearHover()});
 graphics.addEventListener('pointerleave',clearHover);

 root.addEventListener('click',e=>{const a=e.target.closest('[data-scroll-engineering="true"]');if(!a)return;const section=root.querySelector('#about-engineering');if(section){e.preventDefault();section.scrollIntoView({behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'instant':'smooth',block:'start'});}});
 async function mount(){if(root.hidden||loading||loaded)return;loading=true;try{
  const [map,data]=await Promise.all([fetch('/assets/experience/anthrise-world-map.svg?v=20270101-mapcolor'),fetch('/assets/experience/world-markets.json?v=20270101-mapcolor')]);if(!map.ok||!data.ok)throw Error('Map unavailable');
  metadata=await data.json();const svg=new DOMParser().parseFromString(await map.text(),'image/svg+xml').documentElement;svg.removeAttribute('aria-hidden');svg.setAttribute('role','group');graphics.removeAttribute('aria-hidden');const interactive=document.importNode(svg,true);graphics.replaceChildren(interactive);mountEngineeringHotspot(interactive);loaded=true;fill();
 }catch{graphics.dataset.fallback='true';update();}finally{loading=false;}}
 new MutationObserver(mount).observe(root,{attributes:true,attributeFilter:['hidden']});
 addEventListener('anthrise:language-ready',()=>{if(loaded)fill();else update();});
 update();mount();
})();
