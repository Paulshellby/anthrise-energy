"""Export the branch's homepage and interactions as one local HTML preview."""
import argparse, base64, json, re
from io import BytesIO
from pathlib import Path
from urllib.parse import urlsplit
from PIL import Image

ROOT=Path(__file__).resolve().parents[1]
SITE='https://anthrise-tech.com'
parser=argparse.ArgumentParser(description=__doc__)
parser.add_argument('output', type=Path)
args=parser.parse_args()
s=(ROOT/'index.html').read_text('utf-8')
s=s.replace("if(hash==='pack-process'){", "if(hash==='pack-process'){location.hash='manufacturing';return;}\n if(false){",1)
s=s.replace('const hash=location.hash.slice(1);',"const hash=location.hash.slice(1);const virtualPage=/^insights(?:[/-]|$)/.test(hash)?'insights':/^manufacturing(?:[/-]|$)/.test(hash)?'manufacturing':hash.startsWith('product/')?'detail':''; if(virtualPage)document.body.dataset.arPage=virtualPage;else delete document.body.dataset.arPage;",1)
s=s.replace('<html ', '<html data-anthrise-html-preview ',1).replace('<meta name="robots" content="index,follow,max-image-preview:large">','<meta name="robots" content="noindex,follow">',1)
s=re.sub(r'<script\b[^>]*\bsrc="/assets/(?:locale-config|global-languages)\.js[^"]*"[^>]*></script>','',s)
for src in ['assets/experience/home-copy.js','assets/experience/about-story.js']:
 content=(ROOT/src).read_text('utf-8').replace('</script','<\\/script')
 s=re.sub(r'<script\b[^>]*\bsrc="/'+re.escape(src)+r'[^"]*"[^>]*></script>',lambda _:'<script>'+content+'</script>',s)

def imgdata(im, maxsize=1800, quality=84):
 im=im.copy()
 im.thumbnail((maxsize,maxsize),Image.Resampling.LANCZOS)
 b=BytesIO();im.save(b,'webp',quality=quality,method=4)
 return 'data:image/webp;base64,'+base64.b64encode(b.getvalue()).decode('ascii')

# Add the existing Earth texture and the updated canvas renderer to the offline HTML.
earth=imgdata(Image.open(ROOT/'assets/experience/about-earth/earth.jpg'),1536,76)
globe=(ROOT/'assets/experience/network-globe.js').read_text('utf-8').replace('</script','<\\/script')
s=re.sub(r'<script\b[^>]*\bsrc="/assets/experience/network-globe\.js[^"]*"[^>]*></script>',
 lambda _:'<script>window.ANTHRISE_ABOUT_EARTH_TEXTURE='+json.dumps(earth)+';</script><script>'+globe+'</script>', s)
def slim(m):
 d=json.loads(m[1])
 for item in d['items']:
  image=ROOT/urlsplit(item['img']).path.lstrip('/')
  if image.is_file():
   item['previewImg']='data:image/webp;base64,'+base64.b64encode(image.read_bytes()).decode('ascii')
 for key,url in list(d['art'].items()):
  if key=='logo' or not url.startswith('data:image/'):continue
  im=Image.open(BytesIO(base64.b64decode(url.split(',',1)[1])))
  if max(im.size)>1920:im.thumbnail((1920,1920),Image.Resampling.LANCZOS)
  b=BytesIO();im.save(b,'webp',quality=84,method=4)
  if len(b.getvalue())*4/3<len(url):d['art'][key]='data:image/webp;base64,'+base64.b64encode(b.getvalue()).decode('ascii')
 return '<script id="data" type="application/json">'+json.dumps(d,ensure_ascii=False,separators=(',',':')).replace('</','<\\/')+'</script>'
s=re.sub(r'<script id="data" type="application/json">(.*?)</script>',slim,s,flags=re.S)
for src in re.findall(r'<link rel="stylesheet" href="/([^?" ]+)',s):
 css=(ROOT/src).read_text('utf-8')
 s=re.sub(r'<link rel="stylesheet" href="/'+re.escape(src)+r'[^"]*">',lambda _:'<style>'+css+'</style>',s)
for src in ['assets/experience/about-solar-horizon.webp','assets/experience/storage-fjord.webp','assets/experience/contact-fjord-copper.webp','images/detail-current/ar-bs5120-1.webp','images/detail-current/series_ascend-1.webp']:
 if src.startswith('images/'):
  s=s.replace('src="/'+src+'"','src="'+imgdata(Image.open(ROOT/src),950,84)+'"')
 else:
  s=s.replace('/'+src,imgdata(Image.open(ROOT/src),1616,84))
s=re.sub(r'(\b(?:src|href)=")/(?!/)', lambda m:m[1]+SITE+'/', s)
s=s.replace("url(/assets/", "url("+SITE+"/assets/").replace("url('/assets/", "url('"+SITE+"/assets/")
# Existing click links can open public legacy product and support pages, but never publish the preview.
s=s.replace("return url.pathname+url.search}", "return '"+SITE+"'+url.pathname+url.search}")
s=s.replace("const url=new URL(p.href,location.href);", "const url=new URL(p.href,'"+SITE+"/');")
css=(ROOT/'assets/anthrise-product-navigation.css').read_text('utf-8')
js=(ROOT/'assets/anthrise-product-navigation.js').read_text('utf-8').replace('</script','<\\/script')
for scene in ['warehouse','courtyard','residential-day']:
 src='assets/experience/solution-'+scene+'-preview.webp'
 css=css.replace('/'+src,imgdata(Image.open(ROOT/src),1440,79))
for scene_group in ['installed','mobile']:
 src='assets/experience/catalogue-scenes-'+scene_group+'.webp'
 css=css.replace('/'+src,imgdata(Image.open(ROOT/src),1480,79))
src='assets/experience/catalogue-titanium-campus.webp'
css=css.replace('/'+src,imgdata(Image.open(ROOT/src),1700,84))
# Replace the existing locale_scripts assignment below with this block.
# gzip is standard-library only and compresses independent packs for lazy decoding.
import gzip
def inline_locale_asset(src):
 return '<script>'+((ROOT/src).read_text('utf-8').replace('</script','<\\/script'))+'</script>'
locale_config=(ROOT/'assets/locale-config.js').read_text('utf-8')
configured_locales=json.loads(locale_config.split('window.ANTHRISE_LOCALE_CONFIG=',1)[1].strip().removesuffix(';'))['names']
offline_packs={}
for locale in configured_locales:
 if locale in ('en','zh','es','ru'): continue
 path=ROOT/'assets/i18n'/(locale+'.js')
 if not path.is_file(): continue
 native_text=path.read_text('utf-8')
 prefix='window.ANTHRISE_TRANSLATIONS['+json.dumps(locale)+']='
 pack=json.loads(native_text.split(prefix,1)[1].strip().removesuffix(';'))
 offline_packs[locale]=base64.b64encode(gzip.compress(json.dumps(pack,ensure_ascii=False,separators=(',',':')).encode('utf-8'),compresslevel=9,mtime=0)).decode('ascii')
locale_scripts=''.join(inline_locale_asset(src) for src in ('assets/locale-config.js','assets/i18n/zh.js','assets/i18n/es.js','assets/i18n/ru.js'))
locale_scripts+='<script>window.ANTHRISE_OFFLINE_LANGUAGE_PACKS='+json.dumps(offline_packs,separators=(',',':'))+';</script>'
locale_scripts+=inline_locale_asset('assets/global-languages.js')
logo=base64.b64encode((ROOT/'assets/experience/anthrise-header-wordmark.svg').read_bytes()).decode('ascii')
locale_scripts+='<script>window.ANTHRISE_HEADER_WORDMARK="data:image/svg+xml;base64,'+logo+'";</script>'
insight_css=(ROOT/'assets/anthrise-insights.css').read_text('utf-8')
insight_css=insight_css.replace('/assets/experience/insights-campus.webp',imgdata(Image.open(ROOT/'assets/experience/insights-campus.webp'),1750,83))
insight_scripts=''.join('<script>'+((ROOT/('assets/anthrise-'+key+'.js')).read_text('utf-8').replace('</script','<\\/script'))+'</script>' for key in ('energy-estimate','insights-content','insights-ui','assistant'))
css+='\n'+insight_css
detail_css=(ROOT/'assets/anthrise-product-detail.css').read_text('utf-8')
for src in ['assets/experience/solution-home-energy.webp','images/applications/industrial-v1.webp']+['assets/experience/detail-bleed-'+name+'.webp' for name in ('balcony','utility','rv','portable','rack')]:
 scene=(ROOT/src)
 if scene.is_file(): detail_css=detail_css.replace('/'+src,'data:image/webp;base64,'+base64.b64encode(scene.read_bytes()).decode('ascii'))

css+='\n'+detail_css
detail_db=(ROOT/'assets/anthrise-detail-dossiers.js').read_text('utf-8')
gallery={}
for dossier in json.loads(detail_db.split('=',1)[1].strip().removesuffix(';')).values():
 for src in dossier['gallery'][1:]:
  if src not in gallery:
   gallery[src]=imgdata(Image.open(ROOT/src),650,77)
detail_scripts=inline_locale_asset('assets/anthrise-detail-dossiers.js')
detail_scripts+='<script>window.ANTHRISE_DETAIL_PREVIEW_IMAGES='+json.dumps(gallery,separators=(',',':'))+';</script>'
detail_scripts+=inline_locale_asset('assets/anthrise-product-detail.js')
marker='</head>'
insert='<style>'+css+'\n.preview-disclosure{position:fixed;z-index:22;bottom:8px;right:8px;padding:5px 9px;border-radius:5px;background:#183842;color:#fff;font:600 11px system-ui;pointer-events:none}body:has(#solution-scenes:not([hidden])) .preview-disclosure{right:auto;left:8px;bottom:1px;font-size:8px} #about .earth canvas{min-height:180px}@media(max-width:780px){.preview-disclosure{bottom:8px;top:auto;font-size:9px}body:has(#solution-scenes:not([hidden])) .preview-disclosure{right:auto;left:12px;bottom:1px;font-size:8px}}</style>'
if marker in s:s=s.replace(marker,insert+marker,1)
else:s=s.replace('</style><header>', '</style>'+insert+'<header>',1)
s=s.replace('</html>','<small class="preview-disclosure">ANTHRISE · NOT PUBLISHED</small>'+locale_scripts+'<script>'+js+'</script>'+insight_scripts+detail_scripts+'</html>',1)
# Show the actual manufacturing preview without taking the reviewer to production.
manufacturing={}
for lang in ('en','zh','es','ru'):
 suffix='' if lang=='en' else '-'+lang
 source=(ROOT/('manufacturing'+suffix+'.html')).read_text('utf-8')
 source=re.search(r'<main>(.*?)</main>',source,re.S)[1]
 manufacturing[lang]=source
mfg_images={im.name:imgdata(Image.open(im),760,65) for im in (ROOT/'images/manufacturing').glob('*.webp')}
mfg_images['factory-exterior.webp']='data:image/webp;base64,'+base64.b64encode((ROOT/'images/manufacturing/factory-exterior.webp').read_bytes()).decode('ascii')
mfg_css=(ROOT/'assets/manufacturing.css').read_text('utf-8')
mfg_css=re.sub(r'/images/manufacturing/([^"?)]+)(?:\?[^" )]*)?',lambda m:mfg_images[m[1]],mfg_css)
mfg_js=(ROOT/'assets/manufacturing-route.js').read_text('utf-8')
payload=json.dumps([manufacturing,mfg_images,mfg_css,mfg_js],ensure_ascii=False,separators=(',',':')).replace('</','<\\/')
popup=(ROOT/'scripts/manufacturing-preview.js').read_text('utf-8').replace('</script','<\\/script')
s=s.replace('</html>','<script id="ac-manufacturing-data" type="application/json">'+payload+'</script><script>'+popup+'</script></html>',1)
args.output.write_text(s,'utf-8')
print(args.output.name,args.output.stat().st_size,'bytes')
