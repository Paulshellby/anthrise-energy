"""Refresh Quick Help product comparisons, search and article lists from canonical pages.

Run after product specifications, current portfolio, or published Insights change.
Publish the updated assistant asset with cache/version changes and regression tests.
"""
from pathlib import Path
import html,json,re
root=Path(__file__).resolve().parents[1]
def plain(s):return ' '.join(html.unescape(re.sub(r'<[^>]+>',' ',s)).split())
records=[]
modeltext=(root/'assets/anthrise-model-names.js').read_text()
models=json.loads(re.search(r'window\.ANTHRISE_MODEL_NAMES=(\{.*?\});',modeltext,re.S).group(1))
families={'residential','balcony','commercial','deepcycle','inverter','portable','mobility'}
for p in sorted((root/'products').glob('*-en.html')):
 stem=p.stem[:-3];s=p.read_text();f=re.search(r'data-family="([^"]+)"',s)
 if not f or f.group(1) not in families:continue
 v={}
 for lang in ['en','zh','es','ru']:
  q=root/'products'/f'{stem}-{lang}.html'
  if not q.exists():continue
  s=q.read_text();title=plain(re.search(r'<title>(.*?)</title>',s,re.S).group(1)).split('| ANTHRISE')[0].strip()
  spec=re.search(r'<dl class="ar-detail-specs">(.*?)</dl>',s,re.S)
  fields=[] if not spec else [[plain(a),plain(b)] for a,b in re.findall(r'<dt[^>]*>(.*?)</dt>\s*<dd[^>]*>(.*?)</dd>',spec.group(1),re.S)][:8]
  v[lang]={'title':title,'spec':fields}
 model=models.get(stem,{})
 records.append({'id':stem,'family':f.group(1),'model':model.get('model','AE-HARBOR 16 PRO' if stem=='harbor-16-pro' else stem),'aliases':model.get('aliases',[]),'locale':v})
manifest=json.loads((root/'assets/insights/editorial-manifest.json').read_text())['articles']
guides=[{'slug':k,'locale':{l:{'title':a['title'],'excerpt':a['excerpt'],'url':a['url']} for l,a in v['locales'].items() if (root/a['url'].lstrip('/')/'index.html').exists()}} for k,v in manifest.items()]
p=root/'assets/anthrise-assistant.js';old=p.read_text();new,count=re.subn(r'^const qhData=.*;$',lambda _: 'const qhData='+json.dumps({'products':records,'guides':guides},ensure_ascii=False,separators=(',',':'))+';',old,count=1,flags=re.M)
if count!=1:raise RuntimeError("Quick Help catalogue data marker not found")
if new!=old:p.write_text(new)
print(f'Quick Help product records {len(records)}, guide records {len(guides)}, updated={new!=old}')
