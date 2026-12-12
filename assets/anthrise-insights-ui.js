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
let section,shown='';
function action(text,fn,css='ai-cta'){const b=el('button',css,text);b.type='button';b.onclick=fn;return b}
function sources(container,item){const title=el('h2','',by('Sources','参考来源','Fuentes','Источники'));const list=el('ul');for(const {label,url} of item.sources){
 const li=el('li');const a=el('a','',label);a.href=url;a.target='_blank';a.rel='noopener noreferrer';li.append(a);list.append(li);
 }container.append(title,list);}
function view(slug){
 const data=window.ANTHRISE_INSIGHTS?.[lang()]||[];
 const art=data.find(i=>i.slug===slug);
 const cover=el('div','ai-hero');
 cover.append(el('span','ai-overline',art?.tag||'ANTHRISE · '+name()),el('h1','',art?.title||heading()),el('p','',art?.excerpt||description()));
 const main=el('div','ai-insights');main.append(cover);
 const body=el('div','ai-insight-wrap');main.append(body);
 if(art){
  const c=el('article','ai-article');const link=el('a','','‹ '+back());link.href='#insights';c.append(link);
  for(const part of art.sections)c.append(el('h2','',part.heading),el('p','',part.body));
  sources(c,art);c.append(action(by('Open energy advisor','打开能源选型助手','Abrir asesor energético','Открыть помощник'),()=>window.ANTHRISE_openAdvisor?.('calc')));body.append(c);
 }else{
  const tag=el('div','ai-readings');tag.append(el('h2','',by('Latest guides','最新指南','Últimas guías','Новые материалы')),el('span','',by('Energy research and practical selection','能源技术与实用选型','Investigación y selección de equipos','Технологии и подбор оборудования')));body.append(tag);const grid=el('section','ai-entries ai-news-grid');for(const [index,i] of data.entries()){
   const a=el('a','ai-entry');a.href='#insights/'+i.slug;a.style.setProperty('--ai-order',String(index));
   a.append(el('small','',i.tag),el('h2','',i.title),el('p','',i.excerpt),el('span','',read()+' ↗'));grid.append(a);
  }
  body.append(grid);const p=el('p');p.append(action(by('Open energy advisor','打开能源选型助手','Abrir asesor energético','Открыть помощник'),()=>window.ANTHRISE_openAdvisor?.('calc')));body.append(p);
 }
 return main;
}
function route(shift=false){
 const match=location.hash.match(/^#insights(?:[/-](.+))?$/);
 if(!match){if(section)section.hidden=true;if(document.body.dataset.arPage==='insights')delete document.body.dataset.arPage;return}
 if(!section){section=el('main','ar-full-insights');section.id='ar-insights-page';
  (document.getElementById('about')||document.body.lastElementChild)?.after(section);
 }
 document.body.dataset.arPage='insights';section.hidden=false;
 const slug=match[1]||'', key=lang()+'|'+slug;
 if(key!==shown){shown=key;section.replaceChildren(view(slug));}
 const nav=document.querySelector('.ai-navlink');if(nav)nav.setAttribute('aria-current','page');
 if(shift)window.scrollTo({top:0,behavior:'instant'});
}
window.ANTHRISE_openInsights=(slug)=>{const target='#insights'+(slug?'/'+slug:'');if(location.hash!==target)location.hash=target;else route();};
if(document.documentElement.hasAttribute('data-anthrise-html-preview')){
 addEventListener('hashchange',()=>route(true));addEventListener('anthrise:language-ready',()=>route(false));
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',()=>route(),{once:true});else route();
}
})();
