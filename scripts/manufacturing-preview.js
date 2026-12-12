/* Exported preview: a full, hash-routed page, using the localized native page markup. */
(() => {
 const data=document.querySelector('#ac-manufacturing-data');
 if(!data)return;
 const [sources,images,css]=JSON.parse(data.textContent);
 const reduced=matchMedia('(prefers-reduced-motion: reduce)');
 const page=document.createElement('main');
 page.id='manufacturing';
 page.className='ac-mfg-page';
 page.hidden=true;
 page.style.display='none';
 document.querySelector('main')?.before(page);
 const surface=page.attachShadow({mode:'open'});
 const links=[...document.querySelectorAll('a[href]')].filter(link=>/^(?:https:\/\/anthrise-tech\.com)?\/?manufacturing(?:-(?:zh|es|ru))?\.html(?:[?#]|$)/.test(link.getAttribute('href')));
 links.forEach(link=>{
  const original=new URL(link.href,document.baseURI);
  link.href='#manufacturing'+(original.hash?'/'+original.hash.slice(1):'');
 });
 let lang='',nav,items=[],stations=[],status,track,current=-1,frame=0,threshold,previousHash=null;
 const currentLocale=()=> (
  window.ANTHRISE_I18N?.language || window.ANTHRISE_GLOBE_COPY?.locale ||
  document.documentElement.lang || 'en'
 ).split('-')[0];
 const routeHash=()=>location.hash.slice(1);
 const stationName=hash=>hash==='pack-process'?'pack-process':hash.split('/')[1];
 function headerHeight(){
  return document.querySelector('body > header')?.getBoundingClientRect().height||0;
 }
 function syncRail(){
  frame=0;
  if(page.hidden||!nav)return;
  const height=headerHeight();
  page.style.setProperty('--preview-mfg-header',height+'px');
  const baseline=Math.max(height,nav.getBoundingClientRect().bottom)+84;
  let index=0;
  stations.forEach((station,i)=>{if(station.getBoundingClientRect().top<=baseline)index=i;});
  if(scrollY>0&&scrollY+innerHeight>=document.documentElement.scrollHeight-4)index=stations.length-1;
  if(index===current)return;
  current=index;
  items.forEach((link,i)=>{
   link.parentElement.toggleAttribute('data-visited',i<index);
   stations[i].parentElement.toggleAttribute('data-current',i===index);
   if(i===index)link.setAttribute('aria-current','step');
   else link.removeAttribute('aria-current');
  });
  if(status)status.textContent=String(index+1).padStart(2,'0')+' / '+String(items.length).padStart(2,'0');
  const box=track.getBoundingClientRect(), active=items[index].getBoundingClientRect();
  if(active.left<box.left||active.right>box.right)track.scrollLeft+=(active.left+active.right-box.left-box.right)/2;
 }
 const schedule=()=>{if(!frame)frame=requestAnimationFrame(syncRail);};
 function mount(locale){
  const source=(sources[locale]||sources.en).replace(/\/images\/manufacturing\/([^"?]+)(?:\?[^"]*)?/g,(_,name)=>images[name]||'');
  const style=document.createElement('style');
  style.textContent=css.replace(/(^|[{},])\s*(?::root|html|body)(?=\s*[,\{])/gm,'$1:host');
  const content=document.createElement('div');
  content.className='ac-mfg-content';
  content.lang=locale;
  content.innerHTML=source;
  surface.replaceChildren(style,content);
  content.querySelectorAll('a[href^="#"]').forEach(a=>a.href='#manufacturing/'+a.getAttribute('href').slice(1));
  content.querySelectorAll('a[href^="/?lang="]').forEach(a=>{
   const url=new URL(a.href,document.baseURI);
   if(url.hash)a.href=url.hash;
  });
  const start=document.createElement('a');
  start.className='mfg-preview-start';
  start.href='#manufacturing/development';
  start.textContent=({zh:'查看十步流程',es:'Ver las diez etapas',ru:'Смотреть десять этапов'})[locale]||'Explore the ten stages';
  content.querySelector('.mfg-hero > div').append(start);
  nav=content.querySelector('.mfg-route');
  track=nav.querySelector('ol');
  status=nav.querySelector('[data-route-status]');
  items=[...nav.querySelectorAll('a')];
  stations=items.map(link=>surface.getElementById(stationName(link.hash.slice(1)))).filter(Boolean);
  current=-1;
  threshold?.disconnect();
  if('IntersectionObserver' in window&&!reduced.matches){
   threshold=new IntersectionObserver(entries=>{
    for(const entry of entries)if(entry.isIntersecting){
     entry.target.classList.add('ac-mfg-arrived');
     threshold.unobserve(entry.target);
    }
   },{threshold:.16});
   stations.forEach(station=>threshold.observe(station));
  }
  lang=locale;
 }
 function scrollToHash(hash,smooth){
  const station=surface.getElementById(stationName(hash)||'');
  if(!station){window.scrollTo({top:0,behavior:'instant'});schedule();return;}
  const top=scrollY+station.getBoundingClientRect().top-headerHeight()-nav.offsetHeight-16;
  window.scrollTo({top:Math.max(0,top),behavior:smooth&&!reduced.matches?'smooth':'instant'});
  station.tabIndex=-1;
  station.focus({preventScroll:true});
  schedule();
 }
 function route(hash){
  hash=String(hash||'').replace(/^#/,'');
  const active=/^manufacturing(?:\/[a-z-]+)?$/.test(hash)||hash==='pack-process';
  const wasActive=!page.hidden;
  const changed=hash!==previousHash;
  previousHash=hash;
  if(active)document.body.dataset.arPage='manufacturing';
  else if(document.body.dataset.arPage==='manufacturing')delete document.body.dataset.arPage;
  page.hidden=!active;
  page.style.display=active?'block':'none';
  if(!active)return false;
  if(lang!==currentLocale())mount(currentLocale());
  page.style.setProperty('--preview-mfg-header',headerHeight()+'px');
  if(changed||!wasActive)requestAnimationFrame(()=>scrollToHash(hash,wasActive&&!!stationName(hash)));
  if(!wasActive)surface.querySelector('h1')?.setAttribute('tabindex','-1');
  if(!wasActive&&!stationName(hash))surface.querySelector('h1')?.focus({preventScroll:true});
  return true;
 }
 window.ANTHRISE_MANUFACTURING_ROUTE=route;
 addEventListener('hashchange',()=>route(routeHash()));
 route(routeHash());
 addEventListener('scroll',schedule,{passive:true});
 addEventListener('resize',schedule);
 new MutationObserver(()=>{
  const locale=currentLocale();
  if(!page.hidden&&locale!==lang){mount(locale);requestAnimationFrame(()=>scrollToHash(routeHash(),false));}
 }).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});
})();
