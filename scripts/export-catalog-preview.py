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
s=s.replace('<html ', '<html data-anthrise-html-preview ',1)
s=re.sub(r'<script\b[^>]*\bsrc="/assets/(?:locale-config|global-languages)\.js[^"]*"[^>]*></script>','',s)
for src in ['assets/experience/home-copy.js','assets/experience/about-story.js']:
 content=(ROOT/src).read_text('utf-8').replace('</script','<\\/script')
 s=re.sub(r'<script\b[^>]*\bsrc="/'+re.escape(src)+r'[^"]*"[^>]*></script>',lambda _:'<script>'+content+'</script>',s)
s=re.sub(r'<script\b[^>]*\bsrc="/assets/experience/network-globe\.js[^"]*"[^>]*></script>', '<script defer src="'+SITE+'/assets/experience/network-globe.js?v=20261205-market-coverage"></script>',s)
def imgdata(im, maxsize=1800, quality=84):
 im=im.copy()
 im.thumbnail((maxsize,maxsize),Image.Resampling.LANCZOS)
 b=BytesIO();im.save(b,'webp',quality=quality,method=4)
 return 'data:image/webp;base64,'+base64.b64encode(b.getvalue()).decode('ascii')

media={}
for mode in ['wide','phone']:
 entry={}
 for kind,suffix,mime in [('video','mp4','video/mp4'),('poster','webp','image/webp')]:
  path=ROOT/'assets/experience'/f'ci-campus-{mode}.{suffix}'
  if path.exists():entry[kind]='data:'+mime+';base64,'+base64.b64encode(path.read_bytes()).decode('ascii')
 if len(entry)==2:media[mode]=entry
embedded_media='<script>window.ANTHRISE_CI_FILM='+json.dumps(media,separators=(',',':'))+';</script>' if len(media)==2 else ''
def slim(m):
 d=json.loads(m[1])
 for item in d['items']:
  image=ROOT/urlsplit(item['img']).path.lstrip('/')
  if image.is_file():
   item['previewImg']=imgdata(Image.open(image),610,83)
 if len(media)==2:
  # Home hero already has the high-quality campaign plate and poster.
  for key in ('cabinet','home0'): d['art'][key]=imgdata(Image.new('RGB',(2,2),'#142330'),2,70)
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
for src in ['assets/experience/storage-fjord.webp','assets/experience/solution-home-installed.webp','images/detail-current/ar-bs5120-1.webp','images/detail-current/series_ascend-1.webp']:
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
marker='</head>'
insert='<style>'+css+'\n.preview-disclosure{position:fixed;z-index:22;bottom:8px;left:8px;padding:5px 9px;border-radius:5px;background:#183842;color:#fff;font:600 11px system-ui;pointer-events:none} #about .earth canvas{min-height:180px}</style>'
if marker in s:s=s.replace(marker,insert+marker,1)
else:s=s.replace('</style><header>', '</style>'+insert+'<header>',1)
s=s.replace('</html>','<small class="preview-disclosure">ANTHRISE · NOT PUBLISHED</small>'+embedded_media+'<script>'+js+'</script></html>',1)
args.output.write_text(s,'utf-8')
print(args.output.name,args.output.stat().st_size,'bytes')
