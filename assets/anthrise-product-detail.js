/* Public catalogue cards use canonical product detail pages; offline previews retain the inline route. */
(() => {
'use strict';
const preview=document.documentElement.hasAttribute('data-anthrise-html-preview');
const db=window.ANTHRISE_DETAIL_DOSSIERS||{},data=document.querySelector('#data');
const nativeDetail=!data&&db[window.ANTHRISE_PAGE?.id]?window.ANTHRISE_PAGE.id:'';
if((!data&&!nativeDetail)||!Object.keys(db).length)return;
const cards=data?JSON.parse(data.textContent).items:[];const indexed=new Map(cards.map(x=>[x.id,x]));
const site='https://anthrise-tech.com';
const languages=['en','zh','es','ru'];
const lang=()=>{const l=(window.ANTHRISE_I18N?.language||document.documentElement.lang);return languages.includes(l)?l:'en';};
const tx=(arr)=>arr?.[languages.indexOf(lang())]||arr?.[0]||'';
const T=(en,zh,es,ru)=>tx([en,zh,es,ru]);
const label={
 gallery:['Gallery','产品与结构视图','Galería','Галерея'],
 specs:['Specifications','技术规格','Especificaciones','Характеристики'],
 documentation:['Documents & selection','资料与选型','Documentos y selección','Документы и подбор'],
 back:['Back to catalogue','返回产品导览','Volver al catálogo','В каталог'],
 inquiry:['Ask about this model','咨询此型号','Consultar este modelo','Запросить эту модель'],
 datasheet:['Request a product datasheet', '索取产品规格书', 'Solicitar ficha técnica', 'Запросить технический паспорт'],
 dev:['Confirm the order configuration and market requirements with the ANTHRISE team.','订购配置及市场准入请与昂旭团队确认。','Confirma la configuración del pedido y los requisitos del mercado con ANTHRISE.','Уточните конфигурацию заказа и требования рынка у ANTHRISE.'],
 production:['Dimensions, compatibility, warranty and approvals must be confirmed for the exact order configuration and market.','实际尺寸、兼容、质保和认证按订货配置和市场确认。','Confirma dimensiones, compatibilidad, garantía y certificaciones de la configuración y del mercado.','Сверьте габариты, совместимость, гарантию и допуски для вашей конфигурации и рынка.'],
 related:['Related models','同系列／相关型号','Modelos relacionados','Связанные модели'],
 galleryNote:['Product images and views from the ANTHRISE catalogue.','昂旭产品目录图片与视图。','Imágenes y vistas del catálogo de ANTHRISE.','Изображения и виды из каталога ANTHRISE.'],
 power:['Confirm rated AC power against the exact order configuration.','额定交流功率请按订货配置单独确认。','Confirma la potencia CA nominal de la configuración solicitada.','Уточните номинальную мощность AC для выбранной конфигурации.']
};
const labels={
 'Front view':['Front view','正面','Vista frontal','Вид спереди'],
 'Angled view':['Angled view','斜视','Vista en ángulo','Вид под углом'],
 'Side view':['Side view','侧面','Vista lateral','Вид сбоку'],
 'Right-side view':['Right-side view','右侧','Vista lateral derecha','Вид справа'],
 'Second angled view':['Second angled view','另一斜视角度','Otra vista en ángulo','Другой вид под углом'],
 'Rear view':['Rear view','背面','Vista trasera','Вид сзади'],
 'Closed cabinet':['Closed cabinet','关柜','Armario cerrado','Закрытый шкаф'],
 'Open cabinet':['Open cabinet','开柜结构','Armario abierto','Открытый шкаф'],
 'Interior detail':['Interior detail','柜内局部','Detalle interior','Внутренний вид'],
};
const family={
 mobility:[['TRAILFORCE · Mobility Batteries','TRAILFORCE · 动力电池','TRAILFORCE · Baterías de movilidad','TRAILFORCE · Тяговые аккумуляторы'],['Share the cart make and model, battery tray dimensions, controller current, charger voltage and quantity to confirm fit.','提供车款、原电池仓尺寸、控制器电流、充电器电压及采购数量，确认适配。','Indique modelo del vehículo, dimensiones del compartimento, corriente del controlador, tensión del cargador y cantidad.','Укажите модель машины, размеры отсека, ток контроллера, напряжение зарядного устройства и количество.']],
 residential:[['Residential & system storage','家用与系统储能','Almacenamiento residencial','Домашние накопители'],['Share inverter model, DC voltage, backup loads and expected operating conditions.','提供逆变器型号、直流电压、备电负载和运行条件。','Indica inversor, tensión CC, cargas y condiciones de uso.','Укажите инвертор, напряжение DC, нагрузки и условия эксплуатации.']],
 commercial:[['Commercial & industrial','工商业储能','Comercial e industrial','Коммерческие системы'],['Share interval demand, grid connection, installation conditions and storage use case.','提供分时负荷、并网条件、安装环境和储能用途。','Comparte demanda por intervalos, conexión, condiciones de instalación y aplicación.','Укажите график нагрузки, подключение, условия установки и задачу.']],
 balcony:[['Balcony energy','阳台储能','Energía de balcón','Балконные системы'],['Confirm the main unit and number of expansion modules, local output limits and installation requirements.','确认主机与扩容数量、当地输出限制和安装要求。','Confirma unidad principal, módulos, límites locales y montaje.','Уточните основное устройство, модули, ограничения мощности и установку.']],
 inverter:[['Hybrid inverters','混合逆变器','Inversores híbridos','Гибридные инверторы'],['Confirm battery voltage, protocol, phase, frequency and regional grid approval before selecting the model.','选型前确认电池电压、通信协议、相数、频率及当地并网准入。','Confirma tensión de batería, protocolo, fases, frecuencia y normativa de red.','Сверьте напряжение батареи, протокол, фазы, частоту и допуск сети.']],
 deepcycle:[['12 V / 24 V batteries','12V／24V 电池','Baterías de 12/24 V','Батареи 12/24 В'],['Share the charger, load type and required features. Do not treat deep-cycle ratings as a starter rating.','提供充电器、负载类型和功能需求，深循环规格不等于启动车辆的规格。','Indica cargador, carga y funciones. No uses la especificación de ciclo profundo como capacidad de arranque.','Укажите зарядное устройство, нагрузку и функции. Не путайте тяговый и пусковой режимы.']],
 portable:[['Portable power','便携电源','Energía portátil','Портативное питание'],['Confirm the local socket, nominal AC voltage, frequency and the devices you will run.','确认当地插座、交流电压、频率和要带的设备。','Confirma enchufe, tensión, frecuencia y equipos previstos.','Уточните розетку, напряжение AC, частоту и подключаемые приборы.']]
};
const E=(tag,cls,text)=>{const a=document.createElement(tag);if(cls)a.className=cls;if(text)a.textContent=text;return a;};
const aLink=(text,href,cls)=>{const a=E('a',cls,text);a.href=href;return a};
const b=(text,cb,cls)=>{const el=E('button',cls,text);el.type='button';el.onclick=cb;return el;};
const key=k=>tx(label[k]);
const asset=p=>p?.startsWith('data:')?p:p?'/'+p.replace(/^\//,''):'';
const url=(p)=>preview&&p&&!p.startsWith('data:')?site+asset(p):asset(p);
const relatedStudio={"anthrise-125kw-261kwh": "/images/catalogue-studio/vault-261.webp", "series_ascend": "/images/catalogue-studio/ascend.webp", "ess10": "/images/catalogue-studio/harbor-05100-w.webp", "series_union": "/images/catalogue-studio/nexus-5.webp", "ar-12100": "/images/catalogue-studio/waypoint-12100.webp", "ar-12200": "/images/catalogue-studio/waypoint-12200.webp", "ar-12314": "/images/catalogue-studio/waypoint-12314.webp", "ar-24100": "/images/catalogue-studio/waypoint-24100.webp", "ar-24200": "/images/catalogue-studio/waypoint-24200.webp"};
const cardImage=id=>{if(relatedStudio[id])return url(relatedStudio[id]);const c=indexed.get(id);return c?.previewImg||url(c?.img||db[id]?.gallery[0])};
const ascendStudio=["images/detail-current/ascend-stack-off-20261218.webp","images/detail-current/ascend-control-off-20261218.webp","images/detail-current/ascend-module-off-20261218.webp"];
const smart12314=['front','right','left'].map(a=>'images/detail-current/ae-12314-white-'+a+'-20270101.webp');
const waySmartIds=new Set(['ar-12100','ar-12200','ar-24100','ar-24200']);
const waySmartAsset=(id,index)=>id==='ar-24100'?'images/detail-current/ae-24100-white-'+['front','angled','side'][index]+'-20270101.webp':['ar-12100','ar-12200','ar-24200'].includes(id)?'images/detail-current/ae-'+id.slice(3)+'-white-'+['front','right','left'][index]+'-20270101.webp':'images/detail-current/'+id+'-smart-tan-'+(index+1)+'-20261218.webp';
const cover=(p,index)=>p.id==='ess10'?url(['images/catalogue-studio/harbor-05100-w.webp','images/detail-current/harbor5-angled-white-20270101.webp','images/detail-current/harbor5-side-white-20270101.webp'][index]):p.id==='series_union'?url(p.gallery[index]):waySmartIds.has(p.id)?url(waySmartAsset(p.id,index)):p.id==='ar-12314'&&smart12314[index]?url(smart12314[index]):p.id==='series_ascend'&&ascendStudio[index]?url(ascendStudio[index]):nativeDetail&&p.id==='ess16'&&index===0?url('images/detail-current/ess16-front-approved-logo.webp'):nativeDetail&&p.id==='ess16'&&index===1?url('images/detail-current/ess16-oblique-white.webp'):nativeDetail&&p.id==='ess16'&&index===2?url('images/detail-current/ess16-side-white.webp'):index===0?(cardImage(p.id)||url(p.gallery[0])):(window.ANTHRISE_DETAIL_PREVIEW_IMAGES?.[p.gallery[index]]||url(p.gallery[index]));
const image=(src,alt='')=>{const i=E('img');i.src=src;i.alt=alt;i.decoding='async';return i};
const currentLocale=()=>window.ANTHRISE_I18N?.language||new URLSearchParams(location.search).get('lang')||lang();
const canonicalModelURL=id=>'/products/'+encodeURIComponent(id)+'-'+(languages.includes(currentLocale())?currentLocale():'en')+'.html?lang='+encodeURIComponent(currentLocale());
const modelURL=id=>!preview?canonicalModelURL(id):'#product/'+encodeURIComponent(id);
const catalogueURL=()=>nativeDetail?({en:'/',zh:'/home-zh.html',es:'/home-es.html',ru:'/home-ru.html'}[lang()]+(nativeDetail==='trailforce-golf-51100'?'?family=mobility&sub=golf-cart':'')+'#products'):'#products';
const publishedVoltScenes={
 'volt-500':'/images/product-applications/volt-500-camp-lantern-20261217.webp',
 'volt-1000':'/images/product-applications/volt-1000-field-work-20261217.webp',
 'volt-2500':'/images/product-applications/volt-2500-coffee-stand-20261217.webp'
};
const aliasRoutes=new Map();
for(const p of Object.values(db)){for(const code of p.modelAliases||[]){if(/^[a-z0-9_-]+$/i.test(code))aliasRoutes.set(code.toLowerCase(),p.id);}}
const readId=()=>{const token=location.hash.match(/^#product\/([a-z0-9_-]+)$/i)?.[1]?.toLowerCase();return nativeDetail||(db[token]?token:aliasRoutes.get(token));};
let page=nativeDetail?document.getElementById('ar-product-detail'):null,cur='',ret=null,active=false;
const nativeExplainer=page?.querySelector?.('#visual-explainer');
// Keep the editorial product-specific cards and concise tables from the
// canonical localized page when rebuilding the interactive gallery.
const nativeFeatureSnapshot=page?.querySelector?.('#ar-pd-features')?.cloneNode(true);
const nativeSpecSnapshot=page?.querySelector?.('#ar-pd-specs')?.cloneNode(true);
function navJump(el){el.scrollIntoView({block:'start',behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'});el.tabIndex=-1;el.focus({preventScroll:true});}
function build(p){
 const capacity=p.capacity,specTitle=nativeSpecSnapshot?.querySelector('h2')?.textContent||(capacity?tx(capacity.heading):key('specs')),quoteLabel=capacity?tx(capacity.quote):key('inquiry');
 const name=tx(p.name),c=family[p.family]||family.residential,
 mail='mailto:inquiry@anthrise-tech.com?subject='+encodeURIComponent('ANTHRISE · '+p.model)+'&body='+encodeURIComponent(T('Market/country:\nUse case:\nQuantity:\n','目的国：\n使用场景：\n数量：\n','Mercado/país:\nAplicación:\nCantidad:\n','Рынок/страна:\nПрименение:\nКоличество:\n')+p.model);
 const hero=E('section','ar-detail-hero ar-detail-application'),info=E('div','ar-detail-application-copy');
 const scenario=({commercial:'industrial',balcony:'balcony',inverter:'inverter',deepcycle:'rv',portable:'portable',mobility:'golf-cart'})[p.family]||
  (p.id==='series_root'||p.id==='preassembled16'?'rack':p.id==='home32'?'utility':'home');
 hero.dataset.scenario=scenario;
 if(['trailforce-golf-51100','anthrise-125kw-261kwh','anthrise-50kw-112kwh','ar-12100','ar-12200','ar-12314','ar-24100','ar-24200','ar-bs5120','ess10','ess16','home32','preassembled16','series_ascend','series_root','series_union','solvia-10','solvia-12','solvia-6','solvia-8','volt-1000','volt-2500','volt-500','volt-b2000'].includes(p.id))hero.dataset.productScene=p.id;

 // The application photo is a real hero image, not a transparent product over a background.
 if(nativeDetail&&hero.dataset.productScene){
  const scene=E('img','ar-detail-scene-photo');
  scene.alt=T('Application scene: ','应用场景：','Escena de aplicación: ','Сценарий применения: ')+name;
  scene.decoding='async';
  scene.hidden=!waySmartIds.has(p.id)&&!['trailforce-golf-51100','ar-bs5120','anthrise-125kw-261kwh','anthrise-50kw-112kwh','preassembled16','series_root','series_ascend','series_union','ar-12314','ess16','ess10'].includes(p.id); // New CSS displays this only when the decoded image is ready.
  scene.fetchPriority='high';
  const showScene=()=>{if(scene.naturalWidth&&!scene.hidden)hero.classList.add('ar-detail-scene-ready');};
  scene.addEventListener('load',showScene,{once:true});
  scene.src=p.id==='trailforce-golf-51100'?'/images/golf-cart/07-AE-TR-51100-GC-golf-course-illustration.webp':p.id==='ess10'?'/images/product-applications/harbor5-residential-warm-20261222.webp':p.id==='ess16'?'/images/product-applications/harbor16-standard-utility-20261222.webp':p.id==='series_union'?'/images/product-applications/nexus-utility-off-20261222.webp':p.id==='ar-bs5120'?'/images/product-applications/meridian-stardust-balcony.webp':p.id==='anthrise-125kw-261kwh'?'/images/product-applications/vault261-industrial-yard-20261222.webp':p.id==='anthrise-50kw-112kwh'?'/images/product-applications/vault112-industrial-yard-20261222.webp':p.id==='preassembled16'?'/images/product-applications/ready16-full-rack-20261222.webp':p.id==='series_root'?'/images/product-applications/anchor-full-rack-20261222.webp':p.id==='series_ascend'?'/images/product-applications/ascend-stack-off-20261218.webp':p.id==='ar-12314'?'/images/product-applications/ae-12314-smart-winter-lodge-20270101.webp':p.id==='ar-12200'?'/images/product-applications/ae-12200-smart-marine-20270101.webp':p.id==='ar-24100'?'/images/product-applications/ae-24100-smart-workshop-20270101.webp':waySmartIds.has(p.id)?'/images/product-applications/'+p.id+'-smart-tan-scene-20261218.webp':(publishedVoltScenes[p.id]||'/images/product-applications/'+p.id+'.webp');
  hero.append(scene);
  if(scene.complete)showScene();
 }

 const back=aLink('‹ '+key('back'),catalogueURL(),'ar-detail-back');back.onclick=e=>{
  if(e.metaKey||e.ctrlKey||e.altKey||e.shiftKey)return;
  if(ret&&ret.hash==='#products'){
   e.preventDefault();
   const oldURL=location.href;
   history.pushState(ret.state,'','#products');
   dispatchEvent(new HashChangeEvent('hashchange',{oldURL,newURL:location.href}));
  }
 };
 const heading=name.startsWith(p.model+' · ')?name.slice(p.model.length+3):name;
 const h=E('h1','',heading);h.tabIndex=-1;
 info.append(back,E('span','ar-detail-id',(p.displayModel||p.model)+' · '+tx(c[0])),h);
 if(p.id==='series_union')info.append(E('small','ar-model-alias',T('Variants: ','可选型号：','Variantes: ','Варианты: ')+(p.modelAliases||[]).filter(c=>/^AE-NEXUS-5K-/.test(c)).join(' / ')));
 if(tx(p.desc))info.append(E('p','',tx(p.desc)));
 const chip=E('div','ar-detail-chiprow');
 const ordered=p.specs.filter(s=>/^nominal energy|rated ac|nominal voltage|max. continuous|energy class|mppt|capacity|configuration/i.test(s.label[0]));
 const hits=capacity?[{label:capacity.rangeLabel,value:[capacity.range]}]:[...ordered,...p.specs.filter(s=>!ordered.includes(s))].slice(0,3);
 for(const s of hits){const x=E('div');x.append(E('span','',tx(s.label)),E('strong','',tx(s.value)));chip.append(x)}
 info.append(chip);
 const topActions=E('div','ar-detail-actions');
 topActions.append(aLink(quoteLabel,mail,'ar-detail-action primary'));info.append(topActions);hero.append(info);
 const nav=E('nav','ar-detail-page-nav');nav.ariaLabel=T('Product sections','详情页目录','Secciones','Разделы');
 const wrap=E('div','ar-detail-wrap');
 const gallery=E('section','ar-detail-section');gallery.id='ar-pd-gallery';gallery.append(E('h2','',key('gallery')));
 const g=E('div','ar-detail-gallery'), showcase=E('figure'), display=image(cover(p,0),name),caption=E('figcaption'),
 views=E('div','ar-detail-angles');showcase.append(display,caption);g.append(showcase,views);
 const angles=[];
 const viewName=j=>{if(['ar-12100','ar-12200','ar-12314','ar-24200'].includes(p.id)&&j===1)return T('Right three-quarter','右侧斜视','Vista de tres cuartos derecha','Вид справа под углом');if(['ar-12100','ar-12200','ar-12314','ar-24200'].includes(p.id)&&j===2)return T('Left three-quarter','左侧斜视','Vista de tres cuartos izquierda','Вид слева под углом');const raw=p.labels[j]||[];return (tx(labels[raw[0]]||raw)||T('View','视图','Vista','Вид')+' '+(j+1)).replace(/\s*[（(](?:photo|render|foto|renderizado|фото|визуализация|实拍|渲染)[）)]/gi,'')};
 function switchView(j){
  display.src=cover(p,j);display.alt=name+' · '+viewName(j);caption.textContent=viewName(j);
  angles.forEach((x,n)=>x.setAttribute('aria-pressed',String(n===j)));
  if(!matchMedia('(prefers-reduced-motion: reduce)').matches)display.animate?.([{opacity:.55},{opacity:1}],{duration:180});
 }
 p.gallery.forEach((_,j)=>{const x=b('',()=>switchView(j));const img=image(cover(p,j));img.loading='lazy';x.append(img,E('span','',viewName(j)));angles.push(x);views.append(x);});
 switchView(0);gallery.append(g);
 const specs=nativeSpecSnapshot?.cloneNode(true)||E('section','ar-detail-section');specs.id='ar-pd-specs';
 const features=nativeFeatureSnapshot?.cloneNode(true)||null;
 if(!nativeSpecSnapshot){specs.append(E('h2','',specTitle));
 const rows=E('dl','ar-detail-specs');
 rows.append(...(capacity?capacity.rows.map(r=>({label:[r.label],value:r.text})):p.specs).map(r=>{const x=E('div');x.append(E('dt','',tx(r.label)),E('dd','',tx(r.value)));return x;}));if(p.id==='ess16'||p.id==='harbor-16-pro'){const row=E('div');row.append(E('dt','',T('Warranty','质保','Garantía','Гарантия')),E('dd','',p.id==='ess16'?T('5 years / 10 years (optional)','5年／10年可选','5 años / 10 años (opcional)','5 лет / 10 лет (на выбор)'):T('10 years','10年','10 años','10 лет')));rows.append(row);}specs.append(rows);
 if(nativeExplainer&&p.id===nativeDetail)specs.append(nativeExplainer);
 if(p.powerClarification)specs.append(E('p','',key('power')));
 }
 const support=E('section','ar-detail-section');support.id='ar-pd-docs';support.append(E('h2','',key('documentation')));
 const note=E('div','ar-detail-support');note.append(E('h3','',tx(c[0])),E('p','',tx(c[1])));
 const links=E('div','ar-detail-actions');links.append(aLink(quoteLabel,mail,'ar-detail-action primary'));
 links.append(aLink(key('datasheet'),url('contact.html?lang='+lang()+'&spec='+encodeURIComponent(p.model)+'#inquiry'),'ar-detail-action secondary'));
 if(p.downloads){const language=lang()==='es'?'es':'en';links.append(aLink(language==='es'?'Descargar catálogo PDF':T('Download catalogue (EN)','下载英文产品目录','Descargar catálogo (EN)','Скачать каталог (EN)'),url(p.downloads[language]),'ar-detail-action secondary'));}
 const warrantyPath='/warranty-policy'+(lang()==='en'?'':'-'+lang())+'.html';
 links.append(aLink(T('View Warranty Policy','查看质保政策','Consultar política de garantía','Условия гарантии'),url(warrantyPath),'ar-detail-action secondary warranty-detail-link'));
 if(p.family==='commercial')links.append(aLink(T('Commercial peak-shaving sizing guide','工商业削峰容量选型指南（英文）','Guía de dimensionamiento para reducir picos de demanda (en inglés)','Руководство по подбору накопителя для снижения пиков (на английском)'),url('/insights/commercial-peak-shaving-battery-sizing/'),'ar-detail-action secondary'));
 note.append(links);support.append(note);wrap.append(gallery);if(features)wrap.append(features);wrap.append(specs);
 let installation=null;
 if(p.installation){installation=E('section','ar-detail-section ar-golf-installation');installation.id='ar-pd-installation';installation.append(E('h2','',T('Under-seat installation','座椅下方安装','Instalación bajo el asiento','Монтаж под сиденьем')),E('p','',T('Application illustration: the battery sits in a recessed tray beneath the front seat, not in the footwell. Confirm vehicle-specific compartment clearance, terminal access, fastening and electrical match before fitting.','应用示意：电池置于前排座椅下凹入式托盘，不占脚踏空间。安装前需核对具体车型的电池仓尺寸、端子空间、固定方式及电气匹配。','Ilustración de aplicación: la batería se sitúa en una bandeja bajo el asiento delantero, no en el reposapiés. Compruebe espacio, terminales, fijación y compatibilidad eléctrica antes del montaje.','Пример применения: батарея находится в нише под передним сиденьем, не в пространстве для ног. Перед установкой проверьте габариты, доступ к клеммам, крепление и электрическую совместимость.')));const img=image(url(p.installation.image),T('Illustration of golf cart under-seat battery compartment','球车座椅下电池仓安装示意','Ilustración del compartimento bajo el asiento','Иллюстрация батарейного отсека под сиденьем'));img.loading='lazy';installation.append(img);wrap.append(installation);}
 wrap.append(support);
 if(p.related.length){
  const rr=E('section','ar-detail-section');rr.append(E('h2','',key('related')));const grid=E('div','ar-detail-related');
  for(const id of p.related){const r=db[id];if(!r)continue;const a=aLink('',modelURL(id));a.dataset.relatedModel=id;const im=image(cardImage(id));im.loading='lazy';const photo=E('div','ar-related-photo');photo.append(im);a.append(photo,E('span','',(r.displayModel?r.displayModel+' · ':'')+tx(r.name)));grid.append(a);}
  rr.append(grid);wrap.append(rr);
 }
 topActions.append(b(T('View product photos','看产品原图','Ver fotos del producto','Фото изделия'),()=>navJump(gallery),'ar-detail-action secondary'),b(specTitle,()=>navJump(specs),'ar-detail-action secondary'));
 for(const [tag,node] of [['gallery',gallery],...(features?[['features',features]]:[]),['specs',specs],...(installation?[['installation',installation]]:[]),['documentation',support]])nav.append(b(tag==='specs'?specTitle:tag==='features'?T('Applications & features','应用与卖点','Aplicaciones y funciones','Применение и особенности'):tag==='installation'?T('Installation','安装','Instalación','Монтаж'):key(tag),()=>navJump(node)));
 page.replaceChildren(hero,nav,wrap);return h;
}
function route({scroll=false,focus=false}={}){
 const id=readId(),p=db[id];
 if(id&&p&&!preview&&!nativeDetail&&location.hash.startsWith('#product/')){location.replace(canonicalModelURL(id));return null;}
 if(!p){
  if(page)page.hidden=true;
  if(document.body.dataset.arPage==='detail')delete document.body.dataset.arPage;
  if(active&&ret&&location.hash==='#products'){
   const prev=ret;ret=null;requestAnimationFrame(()=>{
    window.scrollTo({top:prev.top,behavior:'instant'});
    document.querySelector('.ac-card[data-model="'+prev.id+'"]')?.focus({preventScroll:true});
   });
  }
  active=false;return null;
 }
 if(!page){
  page=E('main','ar-detail');page.id='ar-product-detail';page.dataset.noTranslate='';
  const existing=nativeDetail?document.querySelector('main#content,main'):document.getElementById('products');
  if(!existing)return null;
  existing.after(page);
  if(nativeDetail){existing.hidden=true;page.dataset.canonicalProduct='';}
 }
 document.body.dataset.arPage='detail';page.hidden=false;page.dataset.family=p.family;
 const changed=cur!==id+'|'+lang();const title=changed?build(p):page.querySelector('h1');
 cur=id+'|'+lang();active=true;
 const localizedName=tx(p.name),publicCode=p.displayModel||p.model;
 if(!nativeDetail||!document.documentElement.hasAttribute('data-native-seo-title'))document.title=(localizedName.startsWith(publicCode+' · ')?localizedName:[publicCode,localizedName].filter(Boolean).join(' · '))+' | ANTHRISE';
 if(scroll)window.scrollTo({top:0,behavior:'instant'});if(focus)title?.focus({preventScroll:true});return title;
}
function enter(id,source){
 if(!preview&&db[id]){location.assign(canonicalModelURL(id));return;}
 if(location.hash==='#products')ret={hash:location.hash,top:scrollY,id,state:history.state};
 history.pushState(history.state,'',modelURL(id));
 route({scroll:true,focus:true});
}
window.ANTHRISE_openProduct=enter;
document.addEventListener('click',e=>{
 const item=e.target.closest('a.ac-card[data-model],a[href^="#product/"]');
 if(nativeDetail||!item||e.defaultPrevented||e.button!==0||e.ctrlKey||e.metaKey||e.altKey||e.shiftKey)return;
 const id=item.dataset.model||item.hash.slice(9);
 if(!preview&&item.getAttribute('href')?.startsWith('/products/'))return;
 if(!preview&&db[id]){e.preventDefault();location.assign(canonicalModelURL(id));return;}
 if(!db[id])return;e.preventDefault();enter(id,item.closest('.ac-card'));
},true);
addEventListener('hashchange',()=>route({scroll:!!readId()}));
addEventListener('anthrise:language-ready',()=>route());
route({scroll:!nativeDetail&&!!readId()});
})();
