"""Refresh live Insights hubs and metadata from published article pages.
Run after publishing an article. Existing content and URLs are never overwritten by the older 3-article generator.
Cover paths and verified publish dates are maintained in assets/insights/editorial-manifest.json.
"""
from pathlib import Path
import re,json,html,datetime
from html.parser import HTMLParser
root=Path(__file__).resolve().parents[1]
manifest_path=root/'assets/insights/editorial-manifest.json'
manifest=json.loads(manifest_path.read_text())
records=manifest['articles']
origin='https://anthrise-tech.com'
local={
'en':('Energy insights','Featured guide','Latest guides','Read guide','Practical guides on battery sizing, solar planning and compatibility.','en'),
'zh':('能源洞察','重点推荐','最新指南','阅读指南','围绕储能选型、光伏规划与系统兼容的实用指南。','zh-Hans'),
'es':('Perspectivas energéticas','Guía destacada','Últimas guías','Leer guía','Guías prácticas sobre dimensionamiento, planificación solar y compatibilidad.','es'),
'ru':('Энергетические материалы','Рекомендуемая статья','Последние материалы','Читать','Практические материалы о подборе батарей, солнечной генерации и совместимости.','ru')}
esc=lambda s:html.escape(str(s),quote=True)
def plain(s):return html.unescape(re.sub('<[^>]*>','',s)).strip()
def path(lang,slug=''):return '/insights/'+(lang+'/' if lang!='en' else '')+(slug+'/' if slug else '')
def file(url):return root/url.lstrip('/')/'index.html'
def add_meta(s,key,value,kind='property'):
 s=re.sub(r'<meta\s+'+kind+r'="'+re.escape(key)+r'"[^>]*>','',s,flags=re.I)
 return s.replace('</head>',f'<meta {kind}="{key}" content="{esc(value)}"></head>',1)
def schema(s,nodes):
 s=re.sub(r'<script\s+type="application/ld\+json"[^>]*>.*?</script>','',s,flags=re.S)
 return s.replace('</head>','<script type="application/ld+json">'+json.dumps({'@context':'https://schema.org','@graph':nodes},ensure_ascii=False,separators=(',',':'))+'</script></head>',1)
def old_schema(s):
 out=[]
 for x in re.findall(r'<script\s+type="application/ld\+json"[^>]*>(.*?)</script>',s,re.S):
  try:
   n=json.loads(x)
   out+=n.get('@graph',[n])
  except:pass
 return out
def tag_value(s,rx):
 m=re.search(rx,s,re.S);return plain(m.group(1)) if m else ''
def article_meta(s,lang,slug):
 main=re.search(r'<main\b.*?</header>',s,re.S)
 if not main:return None
 m=main.group(0)
 title=tag_value(m,r'<h1[^>]*>(.*?)</h1>')
 excerpt=tag_value(m,r'<p[^>]*>(.*?)</p>')
 tag=tag_value(m,r'<span class="ai-overline"[^>]*>(.*?)</span>').replace('ANTHRISE · ','',1)
 if not title or not excerpt:return None
 date=next((x.get('datePublished') for x in old_schema(s) if x.get('@type') in ('Article','BlogPosting') and x.get('datePublished')),None)
 return {'lang':lang,'slug':slug,'title':title,'excerpt':excerpt,'tag':tag,'date':date,'url':path(lang,slug)}
# discover every existing, public canonical article; never invent missing translations
articles={}
for lang in local:
 base=root/'insights'/(lang if lang!='en' else '')
 for p in base.glob('*/index.html'):
  slug=p.parent.name
  if slug in local:continue
  s=p.read_text()
  if re.search(r'<meta[^>]+name="robots"[^>]+noindex',s,re.I):continue
  a=article_meta(s,lang,slug)
  if a:articles.setdefault(slug,{})[lang]=a
for slug,translations in articles.items():
 if slug not in records:
  # A newly published article can supply its own verified cover via og:image.
  p=file(next(iter(translations.values()))['url'])
  s=p.read_text();og=tag_value(s,r'<meta property="og:image" content="([^"]+)"')
  cover=og.removeprefix(origin) if og.startswith(origin+'/') else '/images/applications/workshop-v1.webp'
  if not (root/cover.lstrip('/')).is_file():cover='/images/applications/workshop-v1.webp'
  records[slug]={'cover':cover,'alt':{k:v['tag'] for k,v in translations.items()},'published':next((x['date'] for x in translations.values() if x['date']),None)}
record_order=list(records)
for slug,translation in articles.items():
 r=records[slug]
 if not (root/r['cover'].lstrip('/')).is_file():raise ValueError(f'Missing cover: {slug}')
 r['locales']=translation
 # use verified article date from schema when present, no invented date
 if not r.get('published'):r['published']=next((x['date'] for x in translation.values() if x['date']),None)
manifest['articles']=records
manifest_path.write_text(json.dumps(manifest,ensure_ascii=False,indent=2)+'\n')
def img(r,lang,priority=False,eager=False):
 dims=f' width="{r["width"]}" height="{r["height"]}"' if r.get('width') and r.get('height') else ''
 alt=r.get('alt',{}).get(lang,r.get('alt',{}).get('en',''))
 return f'<img src="{esc(r["cover"])}" alt="{esc(alt)}"{dims} '+('fetchpriority="high" loading="eager"' if priority else ('loading="eager"' if eager else 'loading="lazy"'))+' decoding="async">'
def sort_key(slug):
 r=records[slug];return (r.get('published') or '',-record_order.index(slug) if slug in record_order else 0)
def update_article(lang,slug,a):
 p=file(a['url']);s=p.read_text();r=records[slug];url=origin+a['url'];cover=origin+r['cover']
 # use unique topic cover for this article, keep its existing body
 s=re.sub(r'<header class="ai-hero"(?: style="[^"]*")?>',f'<header class="ai-hero" style="--insight-hero:url(\'{r["cover"]}\')">',s,count=1)
 for k,v in [('og:type','article'),('og:title',a['title']),('og:description',a['excerpt']),('og:url',url),('og:site_name','ANTHRISE'),('og:image',cover),('og:image:alt',r.get('alt',{}).get(lang,''))]:s=add_meta(s,k,v)
 if a['date']:s=add_meta(s,'article:published_time',a['date'])
 for k,v in [('twitter:card','summary_large_image'),('twitter:title',a['title']),('twitter:description',a['excerpt']),('twitter:image',cover)]:s=add_meta(s,k,v,'name')
 nodes=old_schema(s);article=next((x for x in nodes if x.get('@type') in ('Article','BlogPosting')),None)
 if article is None:article={'@type':'Article'};nodes.append(article)
 article.update({'headline':a['title'],'description':a['excerpt'],'inLanguage':local[lang][-1],'image':cover,'mainEntityOfPage':url})
 article.setdefault('author',{'@type':'Organization','name':'ANTHRISE','url':origin+'/'});article.setdefault('publisher',{'@type':'Organization','name':'ANTHRISE','url':origin+'/'})
 if a['date']:article['datePublished']=a['date']
 if not any(x.get('@type')=='BreadcrumbList' for x in nodes):
  nodes.append({'@type':'BreadcrumbList','itemListElement':[{'@type':'ListItem','position':1,'name':local[lang][0],'item':origin+path(lang)},{'@type':'ListItem','position':2,'name':a['title'],'item':url}]})
 s=schema(s,nodes)
 # hreflang: only locales which actually exist.
 s=re.sub(r'<link rel="alternate" hreflang="[^"]+" href="[^"]+">','',s)
 alt=''.join(f'<link rel="alternate" hreflang="{local[k][-1]}" href="{origin+v["url"]}">' for k,v in articles[slug].items())
 if 'en' in articles[slug]:alt+=f'<link rel="alternate" hreflang="x-default" href="{origin+articles[slug]["en"]["url"]}">'
 s=s.replace('</head>',alt+'</head>',1)
 s=re.sub(r'anthrise-insights\.css\?v=[^"]+','anthrise-insights.css?v=20270101-qh-alllang',s)
 p.write_text(s)
changed_hubs=set()
def hub(lang):
 p=file(path(lang));s=p.read_text();before=s;name,featured,latest,read,desc,_=local[lang]
 ordered=sorted((slug for slug,locales in articles.items() if lang in locales),key=sort_key,reverse=True)
 if not ordered:raise ValueError(lang)
 first,*other=ordered
 # optional editorial override only within explicitly specified dates, never auto-claim a season
 override=manifest.get('featured_override',{}).get(lang)
 if override and override.get('slug') in ordered:
  date=datetime.date.today().isoformat()
  if override.get('from','')<=date<=override.get('until',''):
   first=override['slug'];other=[x for x in ordered if x!=first]
 r=records[first];a=articles[first][lang]
 dt=f'<time datetime="{esc(r["published"])}">{esc(r["published"])}</time>' if r.get('published') else ''
 hero=f'<header class="ai-hero ar-insight-feature"><div class="ar-insight-feature-copy"><h1>{esc(name)}</h1><div class="ar-insight-tag">{esc(featured)} · {esc(a["tag"])} {dt}</div><h2>{esc(a["title"])}</h2><p>{esc(a["excerpt"])}</p><a class="ar-insight-read" href="{a["url"]}">{esc(read)} <span aria-hidden="true">→</span></a></div><figure>{img(r,lang,True)}</figure></header>'
 cards=[]
 for card_index,slug in enumerate(other):
  r2=records[slug];a2=articles[slug][lang];date=f'<time datetime="{esc(r2["published"])}">{esc(r2["published"])}</time>' if r2.get('published') else ''
  cards.append(f'<a class="ai-entry" href="{a2["url"]}"><figure>{img(r2,lang,eager=card_index<4)}</figure><div class="ar-insight-card-copy"><small>{esc(a2["tag"])} {date}</small><h3>{esc(a2["title"])}</h3><p>{esc(a2["excerpt"])}</p><span>{esc(read)} →</span></div></a>')
 listing=f'<div class="ai-readings"><h2>{esc(latest)}</h2></div><section class="ai-entries ai-news-grid ar-insight-editorial-grid">{"".join(cards)}</section>'
 s=re.sub(r'<header class="ai-hero(?: ar-insight-feature)?"[^>]*>.*?</header>',lambda m:hero,s,count=1,flags=re.S)
 s=re.sub(r'<div class="ai-readings">.*?</div><section class="ai-entries ai-news-grid(?: ar-insight-editorial-grid)?">.*?</section>',lambda m:listing,s,count=1,flags=re.S)
 s=s.replace('<body class="ai-page">','<body class="ai-page ai-hub-editorial">')
 s=add_meta(s,'description',desc,'name')
 for k,v in [('og:type','website'),('og:title',name+' | ANTHRISE'),('og:description',desc),('og:url',origin+path(lang)),('og:image',origin+r['cover']),('og:image:alt',r.get('alt',{}).get(lang,''))]:s=add_meta(s,k,v)
 for k,v in [('twitter:card','summary_large_image'),('twitter:title',name+' | ANTHRISE'),('twitter:description',desc),('twitter:image',origin+r['cover'])]:s=add_meta(s,k,v,'name')
 s=schema(s,[{'@type':'CollectionPage','name':name,'description':desc,'url':origin+path(lang),'inLanguage':local[lang][-1],'mainEntity':{'@type':'ItemList','itemListElement':[{'@type':'ListItem','position':i+1,'url':origin+articles[slug][lang]['url'],'name':articles[slug][lang]['title']} for i,slug in enumerate([first]+other)]}}])
 s=re.sub(r'anthrise-insights\.css\?v=[^"]+','anthrise-insights.css?v=20270101-qh-alllang',s)
 p.write_text(s)
 if s!=before:changed_hubs.add(lang)
for slug,translations in articles.items():
 for lang,a in translations.items():update_article(lang,slug,a)
for lang in local:hub(lang)
# All article and hub links must be real local published pages.
for slug,langs in articles.items():
 for lang,a in langs.items():
  assert file(a['url']).exists(),a
# Keep discovery metadata synchronized: preserve all unrelated sitemap URLs.
sitemap=root/'sitemap.xml'
if sitemap.exists():
 xml=sitemap.read_text()
 for lang in changed_hubs:
  loc=origin+path(lang)
  pattern=r'(<url><loc>'+re.escape(loc)+r'</loc>)(?:<lastmod>[^<]+</lastmod>)?(</url>)'
  # The hub content is regenerated from current published article metadata.
  xml=re.sub(pattern,lambda m:m.group(1)+'<lastmod>'+datetime.date.today().isoformat()+'</lastmod>'+m.group(2),xml)
 for slug,langs in articles.items():
  for lang,a in langs.items():
   loc=origin+a['url']
   if '<loc>'+loc+'</loc>' not in xml:
    date=records[slug].get('published')
    xml=xml.replace('</urlset>','  <url><loc>'+loc+'</loc>'+('<lastmod>'+date+'</lastmod>' if date else '')+'</url>\n</urlset>')
 sitemap.write_text(xml)
print('Updated four hubs and',sum(len(x) for x in articles.values()),'published article pages; articles retained:',list(articles))
