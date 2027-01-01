"""Build readable, language-specific Insights HTML pages for the public site."""
from pathlib import Path
import html, json, subprocess
from visual_explainers import FIG, CSS, figure
root=Path(__file__).resolve().parents[1]
esc=lambda x:html.escape(x,quote=True)
src=root/'assets/anthrise-insights-content.js'
locale_data=json.loads(subprocess.check_output(['node','-e','global.window={};require(process.argv[1]);process.stdout.write(JSON.stringify(window.ANTHRISE_INSIGHTS))',str(src)],text=True))
local={
'en':['Insights','Make better energy decisions.','Sizing, solar resources and compatibility explained for real projects.','Read guide','All guides','Open Quick Help','Home','Solutions','Contact','en'],
'zh':['行业洞察','先把储能选型想清楚。','从容量、日照到兼容性，用具体项目讲清楚怎么选。','阅读指南','全部指南','打开 Quick Help','首页','解决方案','联系我们','zh-Hans'],
'es':['Guías','Toma mejores decisiones energéticas.','Dimensionamiento, recurso solar y compatibilidad para proyectos reales.','Leer guía','Todas las guías','Abrir Quick Help','Inicio','Soluciones','Contacto','es'],
'ru':['Материалы','Выбирайте энергосистемы осознанно.','Расчёт ёмкости, солнечный ресурс и совместимость для реальных проектов.','Читать','Все материалы','Открыть Quick Help','Главная','Решения','Контакты','ru'],
}
def path(lang,slug=''):
    return '/insights/'+ (lang+'/' if lang!='en' else '') + (slug+'/' if slug else '')
nav_copy={
    'en':('Products','About us','Contact','Main navigation','Choose language'),
    'zh':('产品','关于我们','联系我们','主导航','选择语言'),
    'es':('Productos','Empresa','Contacto','Navegación principal','Elegir idioma'),
    'ru':('Продукция','О компании','Связаться','Основная навигация','Выбрать язык'),
}
globe='<svg viewBox="0 0 32 32" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.45"><circle cx="16" cy="16" r="10.5"/><ellipse cx="16" cy="16" rx="5" ry="10.5"/><path d="M6 16h20M8 11.5h16M8 20.5h16"/></svg>'
def navigation(lang, slug, navbase, name, home, solutions):
    products,about,contact,primary,choose=nav_copy[lang]
    switch=''.join('<a href="'+path(k,slug)+'"'+(' aria-current="page"' if k==lang else '')+' lang="'+v[-1]+'" hreflang="'+v[-1]+'">'+n+'</a>' for (k,v),n in zip(local.items(),['English','简体中文','Español','Русский']))
    links=[]
    for key,label in [('home',home),('products',products),('solutions',solutions),('about',about),('insights',name),('contact',contact)]:
        if key=='insights':
            links.append('<a class="ai-navlink" data-primary-page="insights" href="'+path(lang)+'" aria-current="'+('location' if slug else 'page')+'">'+esc(label)+'</a>')
        else:
            links.append('<a data-primary-page="'+key+'" href="'+(navbase if key=='home' else navbase+'#'+key)+'">'+esc(label)+'</a>')
    return (
        '<header class="anthrise-unified-header anthrise-nav-frame ai-insights-header">'
        '<a class="anthrise-nav-brand" href="'+navbase+'" aria-label="ANTHRISE: '+esc(home)+'">'
        '<img width="198" height="44" src="/assets/experience/anthrise-header-wordmark.svg" data-brand-vector alt="ANTHRISE"></a>'
        '<nav class="anthrise-primary-nav" aria-label="'+esc(primary)+'" data-no-translate>'
        '<div class="anthrise-nav-links" data-insights-nav>'+''.join(links)+'</div>'
        '<details class="site-language-picker"><summary aria-label="'+esc(choose)+'">'+globe+
        '<span class="site-language-code">'+('中' if lang=='zh' else lang.upper())+'</span><span aria-hidden="true">⌄</span></summary>'
        '<div class="global-language-panel"><strong>'+esc(choose)+'</strong><div class="global-language-grid">'+switch+'</div></div>'
        '</details></nav></header>'
    )
def write(lang, art=None):
    name,head,desc,read,back,advisor,home,solutions,contact,doclang=local[lang]
    slug=art['slug'] if art else ''
    url=path(lang,slug)
    navbase='/' if lang=='en' else '/home-'+lang+'.html'
    h=art['title'] if art else head
    d=art['excerpt'] if art else desc
    if art:
        visual = FIG.get(slug)
        listing='<article class="ai-article"><a href="'+path(lang)+'">‹ '+esc(back)+'</a>'+''.join('<h2>'+esc(s['heading'])+'</h2><p>'+esc(s['body'])+'</p>'+(figure(slug,lang) if i==1 and visual and lang in visual else '') for i,s in enumerate(art['sections']))+'</article>'
    else:
        listing='<div class="ai-readings"><h2>'+esc(back)+'</h2></div><section class="ai-entries ai-news-grid">'+''.join('<a class="ai-entry" href="'+path(lang,a['slug'])+'"><small>'+esc(a['tag'])+'</small><h2>'+esc(a['title'])+'</h2><p>'+esc(a['excerpt'])+'</p><span>'+esc(read)+' ↗</span></a>' for a in locale_data[lang])+'</section>'
    related='<p class="ai-row"><button type="button" class="ai-cta" data-open-advisor>'+esc(advisor)+'</button><a href="'+navbase+'#solutions">'+esc(solutions)+'</a><a href="'+navbase+'#contact">'+esc(contact)+'</a></p>'
    alternates=''.join('<link rel="alternate" hreflang="'+v[-1]+'" href="https://anthrise-tech.com'+path(k,slug)+'">' for k,v in local.items())
    alternates+='<link rel="alternate" hreflang="x-default" href="https://anthrise-tech.com'+path('en',slug)+'">'
    text='<!DOCTYPE html>\n<html lang="'+doclang+'"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><meta name="robots" content="index,follow,max-image-preview:large"><title>'+esc((h if art else name)+' | ANTHRISE')+'</title><meta name="description" content="'+esc(d)+'"><link rel="canonical" href="https://anthrise-tech.com'+url+'">'+alternates+'<link rel="stylesheet" href="/assets/locale.css"><link rel="stylesheet" href="/assets/site-navigation.css"><link rel="stylesheet" href="/assets/anthrise-product-navigation.css?v=20261212-ar2"><link rel="stylesheet" href="/assets/anthrise-insights.css?v=20270101-qh-alllang">'+(CSS if art and slug in FIG else '')+'<script defer src="/assets/anthrise-product-navigation.js?v=20261212-ar2"></script><script defer src="/assets/anthrise-energy-estimate.js"></script><script defer src="/assets/anthrise-assistant.js?v=20270101-qh-alllang"></script><link rel="stylesheet" href="/assets/experience/page-expression.css?v=20261214-typography">\n<script defer src="/assets/experience/page-expression.js?v=20261214-typography"></script>\n</head><body class="ai-page">'+navigation(lang,slug,navbase,name,home,solutions)+'<main><header class="ai-hero"><span class="ai-overline">'+esc('ANTHRISE · '+(art['tag'] if art else name))+'</span><h1>'+esc(h)+'</h1><p>'+esc(d)+'</p></header><div class="ai-insight-wrap">'+listing+related+'</div></main></body></html>\n'
    dst=root/url.lstrip('/')/'index.html';dst.parent.mkdir(parents=True,exist_ok=True);dst.write_text(text,'utf-8')
# Prevent the legacy three-article builder from overwriting current hubs and articles.
if (root/'assets/insights/editorial-manifest.json').exists():
    import sys
    subprocess.check_call([sys.executable, str(root/'scripts/refresh-insights-hub.py')])
    raise SystemExit(0)
for loc, entries in locale_data.items():
    write(loc)
    for article in entries:write(loc,article)
