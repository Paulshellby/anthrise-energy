(()=>{'use strict';
const icons={whatsapp:'<path d="M20 11.5a8 8 0 0 1-12 7L3 20l1.4-4.6A8 8 0 1 1 20 11.5Z"/><path d="M8 7c0 5 3 8 7 8l1-2-3-1-1 1-2-2 1-1-1-3Z"/>',facebook:'<path d="M14 21v-8h3l.5-4H14V7c0-1 .5-2 2-2h2V2h-3c-3 0-5 2-5 5v2H7v4h3v8"/>',instagram:'<rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r=".7"/>',linkedin:'<rect x="3" y="9" width="4" height="12" rx=".5"/><circle cx="5" cy="4.5" r="2"/><path d="M11 21V9h4v2c3-4 6-1 6 2v8h-4v-7c0-2-2-2-2 0v7Z"/>'};
const address='Office 2285, 2/F, No. 49 Huasheng Road, Shuiwei Community, Dalang Sub-district, Longhua District, Shenzhen, Guangdong, China';
const aboutCopy={"en": ["Purpose with a practical path.", "Cleaner energy should create value where life happens: in a home that needs dependable backup, a business planning its next step, or a community making better use of sunlight. Anthrise Technology works toward that future by connecting energy products with clearly defined needs.", "From energy needs to informed choices.", "Based in Shenzhen, we bring together battery storage, hybrid inverters, solar products, portable power and lighting for residential, commercial and off-grid applications. We support distributors, installers and project partners with a clear starting point for product selection and project discussions.", "Our approach starts with the essentials: daily consumption, peak loads, backup duration and installation conditions. We then review model options, system compatibility and the documentation needed for the project. By keeping the conversation specific and the information clear, we help partners move from a broad requirement toward a configuration they can assess with confidence."], "zh": ["以长远使命，回应当下所需。", "清洁能源的价值，始于人们真实的生活：让家庭多一份用电安心，让企业更从容地规划发展，也让社区更好地利用阳光。昂旭启元希望以更清晰的产品选择与务实的项目沟通，让能源转型成为日常生活中可感知的进步。", "把能源需求，变成清晰选择。", "立足深圳，我们围绕储能电池、混合逆变器、光伏、便携电源与照明，为家庭、商业及离网应用提供产品选型与项目沟通支持，服务经销商、安装商和项目合作伙伴。", "我们的工作从实际条件开始：每日用电量、峰值负载、备电时长及安装环境。在此基础上，逐项梳理型号选择、系统兼容性和项目资料，让客户更容易比较方案、理解配置，并为后续的技术确认与采购决策建立清晰依据。"], "es": ["Un propósito con un camino concreto.", "La energía limpia debe aportar valor a la vida cotidiana: respaldo para el hogar, continuidad para los negocios y un mejor uso de la luz solar en las comunidades. En Anthrise Technology conectamos los productos energéticos con necesidades bien definidas.", "De las necesidades a decisiones informadas.", "Desde Shenzhen, reunimos baterías de almacenamiento, inversores híbridos, productos solares, energía portátil e iluminación para aplicaciones residenciales, comerciales y aisladas. Apoyamos a distribuidores, instaladores y socios de proyectos en la selección de productos.", "Partimos del consumo diario, los picos de carga, la autonomía y las condiciones de instalación. Después revisamos las opciones, la compatibilidad del sistema y la documentación del proyecto. Una información clara permite comparar configuraciones y preparar las siguientes decisiones técnicas y comerciales."], "ru": ["Большая цель. Практический подход.", "Чистая энергия должна приносить пользу в повседневной жизни: давать дому резервное питание, помогать бизнесу планировать работу и позволять сообществам эффективнее использовать солнечный свет. Anthrise Technology связывает энергетические продукты с конкретными потребностями.", "От потребностей к обоснованному выбору.", "Работая в Шэньчжэне, мы объединяем аккумуляторные накопители, гибридные инверторы, солнечные продукты, портативные станции и освещение для бытовых, коммерческих и автономных задач. Мы помогаем дистрибьюторам, монтажным компаниям и партнёрам выбирать продукты и обсуждать проекты.", "Начинаем с суточного потребления, пиковых нагрузок, времени резерва и условий монтажа. Затем рассматриваем модели, совместимость системы и проектную документацию. Чёткая информация помогает сравнить конфигурации и подготовить последующие технические и закупочные решения."]};
function update(){const lang=document.documentElement.lang.split("-")[0];const c=aboutCopy[lang]||aboutCopy.en;const company=document.querySelector(".company-copy");if(company){const heads=company.querySelectorAll(".company-mission h3"),paras=company.querySelectorAll(".company-mission p");heads.forEach((n,i)=>n.textContent=c[i===0?0:2]);paras.forEach((n,i)=>n.textContent=c[[1,3,4][i]]);const name=company.querySelector(".company-legal-name strong");if(name)name.textContent=lang==="zh"?"深圳市昂旭启元科技有限公司":"Anthrise Technology";}const zh=document.documentElement.lang.startsWith('zh');document.querySelectorAll('.company-address').forEach(n=>{n.innerHTML='<b>'+(zh?'公司地址':'Company address')+'</b>'+(zh?'广东省深圳市龙华区大浪街道水围社区华盛路49号2层2285铺':address)+'<br>'+(zh?'邮编：':'Zip Code: ')+'518109';});document.querySelectorAll('.social-contact').forEach(n=>{n.innerHTML='';for(const [key,label,url] of [['whatsapp','WhatsApp','https://wa.me/8615768897280'],['facebook','Facebook','https://www.facebook.com/share/19xgM2wjvQ/?mibextid=wwXIfr'],['instagram','Instagram',null],['linkedin','LinkedIn',null]]){const a=document.createElement(url?'a':'span');a.className='social-chip';if(url){a.href=url;a.target='_blank';a.rel='noopener noreferrer';}else{a.setAttribute('aria-disabled','true');a.title=zh?'官方账号即将上线':'Official account coming soon';}a.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true">'+icons[key]+'</svg><span>'+label+'</span>'+(!url?'<small>'+(zh?'待上线':'Soon')+'</small>':'');n.append(a);}});}
function mountProductDetail(){
const picture=document.querySelector('.product-layout #pictureArea');
if(!picture)return;
const label={en:'Switch background',zh:'切换展示背景',es:'Cambiar fondo',ru:'Сменить фон'};
const button=document.createElement('button');
button.type='button';
button.className='detail-light';
button.setAttribute('aria-pressed','false');
button.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5"/></svg>';
function localize(){
 const text=label[document.documentElement.lang.split('-')[0]]||label.en;
 button.title=text;
 button.setAttribute('aria-label',text);
}
localize();
new MutationObserver(localize).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});
button.addEventListener('click',()=>{
 const dusk=document.body.toggleAttribute('data-detail-dusk');
 button.setAttribute('aria-pressed',String(dusk));
});
picture.append(button);
const footer=document.querySelector('footer:has(.company-address):has(.footer-email)');
if(!footer)return;
const identity=footer.querySelector('#companyIdentity');
const address=footer.querySelector('.company-address');
const links=[...footer.querySelectorAll('.footer-phone,.footer-email,.footer-social,nav')].filter(link=>!link.parentElement.closest('.footer-social,nav'));
const detail=document.createElement('div');
detail.className='detail-contact';
const contact=document.createElement('div');
contact.className='detail-contact-links';
const brand=document.createElement('div');
brand.className='detail-contact-brand';
if(identity){
 const slogan=[...footer.childNodes].find(node=>node.nodeType===Node.TEXT_NODE&&node.textContent.trim());
 brand.append(identity);
 if(slogan)brand.append(slogan);
}
for(const anchor of document.querySelectorAll('.product-jump a[href^="#"]')){
 const hash=anchor.getAttribute('href');
 if(document.getElementById(hash.slice(1)))anchor.href=location.pathname+location.search+hash;
}
const wrappers=new Set([address,...links].map(node=>node.parentElement));
contact.append(...links);
detail.append(brand,address,contact);
footer.append(detail);
for(const wrapper of wrappers){
 if(wrapper.matches('.container')&&!wrapper.textContent.trim()&&!wrapper.children.length)wrapper.remove();
}
footer.classList.add('detail-footer');
}
function mount(){mountProductDetail();update();new MutationObserver(update).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});
const svg='<svg class="energy-motion" viewBox="0 0 1400 600" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><defs><radialGradient id="energy-haze"><stop stop-color="#98c7ad" stop-opacity=".35"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient></defs><ellipse cx="1000" cy="300" rx="500" ry="260" fill="url(#energy-haze)"/>'+[0,1,2,3,4].map((n)=>'<path d="M-80 '+(230+n*32)+' C280 '+(50+n*36)+' 450 '+(560-n*29)+' 760 '+(260+n*23)+' S1200 '+(100+n*35)+' 1480 '+(300+n*26)+'"/><path class="energy-pulse" style="animation-delay:-'+n*3+'s" d="M-80 '+(230+n*32)+' C280 '+(50+n*36)+' 450 '+(560-n*29)+' 760 '+(260+n*23)+' S1200 '+(100+n*35)+' 1480 '+(300+n*26)+'"/>').join('')+'<circle cx="250" cy="245" r="3"/><circle cx="1100" cy="260" r="3"/></svg>';
document.querySelectorAll('.showroom,footer.footer').forEach(n=>{n.insertAdjacentHTML('afterbegin',svg);n.classList.add('motion-ready');});
const stage=document.querySelector('.showroom');if(stage&&matchMedia('(hover:hover) and (prefers-reduced-motion:no-preference)').matches){stage.addEventListener('pointermove',e=>{const r=stage.getBoundingClientRect();stage.style.setProperty('--pointer-x',((e.clientX-r.left)/r.width-.5)*14+'px');stage.style.setProperty('--pointer-y',((e.clientY-r.top)/r.height-.5)*8+'px');});stage.addEventListener('pointerleave',()=>{stage.style.setProperty('--pointer-x','0px');stage.style.setProperty('--pointer-y','0px');});}
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',mount);else mount();
})();
