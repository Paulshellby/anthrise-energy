"""Build readable, language-specific Insights HTML pages for the preview branch."""
from pathlib import Path
import html, json, subprocess
root=Path(__file__).resolve().parents[1]
esc=lambda x:html.escape(x,quote=True)
src=root/'assets/anthrise-insights-content.js'
locale_data=json.loads(subprocess.check_output(['node','-e','global.window={};require(process.argv[1]);process.stdout.write(JSON.stringify(window.ANTHRISE_INSIGHTS))',str(src)],text=True))
local={
'en':['Insights','Make better energy decisions.','Sizing, solar resources and compatibility explained for real projects.','Read guide','All guides','Sources','Open energy advisor','Home','Solutions','Contact','en'],
'zh':['行业洞察','先把储能选型想清楚。','从容量、日照到兼容性，用具体项目讲清楚怎么选。','阅读指南','全部指南','参考来源','打开能源选型助手','首页','解决方案','联系我们','zh-Hans'],
'es':['Guías','Toma mejores decisiones energéticas.','Dimensionamiento, recurso solar y compatibilidad para proyectos reales.','Leer guía','Todas las guías','Fuentes','Abrir asesor energético','Inicio','Soluciones','Contacto','es'],
'ru':['Материалы','Выбирайте энергосистемы осознанно.','Расчёт ёмкости, солнечный ресурс и совместимость для реальных проектов.','Читать','Все материалы','Источники','Открыть помощник','Главная','Решения','Контакты','ru'],
}
def path(lang,slug=''):
    return '/insights/'+ (lang+'/' if lang!='en' else '') + (slug+'/' if slug else '')
def write(lang, art=None):
    name,head,desc,read,back,sources,advisor,home,solutions,contact,doclang=local[lang]
    slug=art['slug'] if art else ''
    url=path(lang,slug)
    navbase='/' if lang=='en' else '/home-'+lang+'.html'
    switch=''.join('<a href="'+path(k,slug)+'"'+(' aria-current="page"' if k==lang else '')+' lang="'+v[-1]+'">'+n+'</a>' for (k,v),n in zip(local.items(),['English','简体中文','Español','Русский']))
    h=art['title'] if art else head
    d=art['excerpt'] if art else desc
    if art:
        listing='<article class="ai-article"><a href="'+path(lang)+'">‹ '+esc(back)+'</a>'+''.join('<h2>'+esc(s['heading'])+'</h2><p>'+esc(s['body'])+'</p>' for s in art['sections'])+'<h2>'+esc(sources)+'</h2><ul>'+''.join('<li><a href="'+esc(s['url'])+'">'+esc(s['label'])+'</a></li>' for s in art['sources'])+'</ul></article>'
    else:
        listing='<div class="ai-readings"><h2>'+esc(back)+'</h2></div><section class="ai-entries ai-news-grid">'+''.join('<a class="ai-entry" href="'+path(lang,a['slug'])+'"><small>'+esc(a['tag'])+'</small><h2>'+esc(a['title'])+'</h2><p>'+esc(a['excerpt'])+'</p><span>'+esc(read)+' ↗</span></a>' for a in locale_data[lang])+'</section>'
    related='<p class="ai-row"><button type="button" class="ai-cta" data-open-advisor>'+esc(advisor)+'</button><a href="'+navbase+'#solutions">'+esc(solutions)+'</a><a href="'+navbase+'#contact">'+esc(contact)+'</a></p>'
    alternates=''.join('<link rel="alternate" hreflang="'+v[-1]+'" href="https://anthrise-tech.com'+path(k,slug)+'">' for k,v in local.items())
    alternates+='<link rel="alternate" hreflang="x-default" href="https://anthrise-tech.com'+path('en',slug)+'">'
    text='<!DOCTYPE html>\n<html lang="'+doclang+'"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><meta name="robots" content="noindex,follow"><title>'+esc((h if art else name)+' | ANTHRISE')+'</title><meta name="description" content="'+esc(d)+'"><link rel="canonical" href="https://anthrise-tech.com'+url+'">'+alternates+'<link rel="stylesheet" href="/assets/anthrise-insights.css"><script defer src="/assets/anthrise-energy-estimate.js"></script><script defer src="/assets/anthrise-assistant.js"></script></head><body class="ai-page"><nav class="ai-static-nav"><a href="'+navbase+'#home">ANTHRISE · '+esc(home)+'</a><span>'+switch+'</span></nav><main><header class="ai-hero"><span class="ai-overline">'+esc(art['tag'] if art else 'ANTHRISE · '+name)+'</span><h1>'+esc(h)+'</h1><p>'+esc(d)+'</p></header><div class="ai-insight-wrap">'+listing+related+'</div></main></body></html>\n'
    dst=root/url.lstrip('/')/'index.html';dst.parent.mkdir(parents=True,exist_ok=True);dst.write_text(text,'utf-8')
for loc, entries in locale_data.items():
    write(loc)
    for article in entries:write(loc,article)
