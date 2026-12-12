(() => {
'use strict';
const lang=()=>{const x=(window.ANTHRISE_I18N?.language||document.documentElement.lang||'en').split('-')[0];return ['en','zh','es','ru'].includes(x)?x:'en'};
const by=(en,zh,es,ru)=>({en,zh,es,ru}[lang()]);
const el=(tag,css,text)=>{const e=document.createElement(tag);if(css)e.className=css;if(text)e.textContent=text;return e;};
const name=()=>by('Insights','行业洞察','Guías','Материалы');
const heading=()=>by('Make better energy decisions.','先把储能选型想清楚。','Toma mejores decisiones energéticas.','Выбирайте энергосистемы осознанно.');
const description=()=>by('Sizing, solar resources and compatibility explained for real projects.','从容量、日照到兼容性，用具体项目讲清楚怎么选。','Dimensionamiento, recurso solar y compatibilidad para proyectos reales.','Расчёт ёмкости, солнечный ресурс и совместимость для реальных проектов.');
const read=()=>by('Read guide','阅读指南','Leer guía','Читать');
const back=()=>by('All guides','全部指南','Todas las guías','Все материалы');
let dialog;
function action(text,fn,css='ai-cta'){const b=el('button',css,text);b.type='button';b.onclick=fn;return b}
function sources(container,item){const title=el('h2','',by('Sources','参考来源','Fuentes','Источники'));const list=el('ul');for(const {label,url} of item.sources){
 const li=el('li');const a=el('a','',label);a.href=url;a.target='_blank';a.rel='noopener noreferrer';li.append(a);list.append(li);
 }container.append(title,list);}
function view(slug){
 const data=window.ANTHRISE_INSIGHTS?.[lang()]||[];
 const art=data.find(i=>i.slug===slug);
 const cover=el('div','ai-hero');
 cover.append(el('span','ai-overline',art?.tag||'ANTHRISE · '+name()),el('h1','',art?.title||heading()),el('p','',art?.excerpt||description()));
 const main=el('main','ai-insights');main.append(cover);
 const body=el('div','ai-insight-wrap');main.append(body);
 if(art){
  const c=el('article','ai-article');c.append(action('‹ '+back(),()=>show(),'ai-secondary'));
  for(const part of art.sections)c.append(el('h2','',part.heading),el('p','',part.body));
  sources(c,art);c.append(action(by('Open energy advisor','打开能源选型助手','Abrir asesor energético','Открыть помощник'),()=>window.ANTHRISE_openAdvisor?.('calc')));body.append(c);
 }else{
  const grid=el('section','ai-entries');for(const i of data){
   const a=el('a','ai-entry');a.href='#insights-'+i.slug;
   a.onclick=e=>{e.preventDefault();show(i.slug)};
   a.append(el('small','',i.tag),el('h2','',i.title),el('p','',i.excerpt),el('span','',read()+' ↗'));grid.append(a);
  }
  body.append(grid);const p=el('p');p.append(action(by('Open energy advisor','打开能源选型助手','Abrir asesor energético','Открыть помощник'),()=>window.ANTHRISE_openAdvisor?.('calc')));body.append(p);
 }
 return main;
}
function show(slug){
 if(!dialog){dialog=el('dialog','ai-dialog');dialog.id='ar-insights-dialog';document.body.append(dialog)}
 const close=action('×',()=>dialog.close(),'ai-close');close.ariaLabel=by('Close','关闭','Cerrar','Закрыть');
 dialog.setAttribute('aria-label',name());dialog.replaceChildren(close,view(slug));if(!dialog.open)dialog.showModal();dialog.scrollTop=0;close.focus();
}
window.ANTHRISE_openInsights=show;
if(document.documentElement.hasAttribute('data-anthrise-html-preview')){
 const deep=()=>{const a=location.hash.match(/^#insights(?:-(.+))?$/);if(a)show(a[1])};
 addEventListener('hashchange',deep);if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',deep,{once:true});else deep();
}
})();
