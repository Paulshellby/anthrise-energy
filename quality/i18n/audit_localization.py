import urllib.request, urllib.parse, xml.etree.ElementTree as ET, concurrent.futures as cf, re, json, pathlib, time, os
from lxml import html
import argparse
parser=argparse.ArgumentParser(description='Audit sitemap HTML for locale structure and likely untranslated source text; requires lxml.')
parser.add_argument('--repo',default='Paulshellby/anthrise-energy')
parser.add_argument('--ref',required=True,help='Exact commit SHA or reviewed immutable ref')
parser.add_argument('--output',default='quality/i18n/report')
args=parser.parse_args()
repo='https://raw.githubusercontent.com/'+args.repo+'/'+args.ref+'/'
out=pathlib.Path(args.output)
out.mkdir(parents=True,exist_ok=True)
source=out/('source-'+args.ref.replace('/','-'));source.mkdir(exist_ok=True)
def load(path):
 dest=source/path
 if dest.exists():return dest.read_bytes()
 with urllib.request.urlopen(urllib.request.Request(repo+urllib.parse.quote(path,safe='/'),headers={'User-Agent':'ANTHRISE-localization-QA'}),timeout=30) as r: content=r.read()
 dest.parent.mkdir(parents=True,exist_ok=True);dest.write_bytes(content);return content
root=ET.fromstring(load('sitemap.xml'))
ns={'s':'http://www.sitemaps.org/schemas/sitemap/0.9'}
urls=[e.text for e in root.findall('s:url/s:loc',ns)]
def route(url):
 path=urllib.parse.urlparse(url).path.lstrip('/')
 return path+'index.html' if not path or path.endswith('/') else path
def locale(path):
 m=re.search(r'-(en|zh|es|ru)\.html$',path)
 if m:return m.group(1)
 m=re.match(r'insights/(zh|es|ru)/',path)
 return m.group(1) if m else 'en'
def family(path):
 if path.startswith('products/'):return 'product'
 if path.startswith('insights/'):return 'insights'
 if re.match(r'home-|index.html',path):return 'home'
 return path
def normalize(s):return ' '.join(s.split())
def texts(tree):
 out=[]
 for e in tree.xpath('//main//*[self::h1 or self::h2 or self::h3 or self::p or self::button or self::dt or self::figcaption or self::label or self::legend or self::a]'):
  if e.xpath('ancestor::script|ancestor::style|ancestor::svg|ancestor::template'):continue
  txt=normalize(e.text_content())
  if not txt or len(txt)>400:continue
  if any(x in txt for x in ['@anthrise-tech.com','http://','https://']):continue
  out.append((e.tag,txt))
 return list(dict.fromkeys(out))
def english_key(t):
 t=re.sub(r'(?:AE|AR|A1)-[A-Z0-9-]+|\b(?:ANTHRISE|Quick Help|Bluetooth|LiFePO[₄4]|BMS|MPPT|CAN|RS485|RS232|OEM|ODM|IEC|ISO|LED|USB|AC|DC|PV|SOC|ESS|EMS|PCS|CE|RoHS|IP\d+|VOLT|HARBOR|NEXUS|SOLVIA|WAYPOINT|TRAILFORCE|ANCHOR|MERIDIAN|ASCEND|VAULT|WiFi|WhatsApp|Telegram|Facebook|LinkedIn|Instagram)\b','',t,flags=re.I)
 t=re.sub(r'\d+(?:[.,]\d+)?\s*(?:kWh|kW|Ah|Wh|V|A|mm|kg|Hz|h|W|m|%|°C)?','',t,flags=re.I)
 return normalize(t)
def collect(url):
 p=route(url);l=locale(p)
 try:
  b=load(p);doc=html.fromstring(b)
  canon=doc.xpath('//link[@rel="canonical"]/@href');alts={a.get('hreflang'):a.get('href') for a in doc.xpath('//link[@rel="alternate"][@hreflang]')}
  title=normalize(''.join(doc.xpath('//title/text()')));meta=doc.xpath('//meta[@name="description"]/@content')
  data={'url':url,'path':p,'requestedLocale':l,'htmlLang':doc.xpath('string(/html/@lang)'),'family':family(p),'canonical':canon[0] if canon else None,'alternates':alts,'title':title,'description':meta[0] if meta else None,'hasGlobalEngine':bool(doc.xpath('//script[contains(@src,"global-languages.js")]')),'mainNoTranslate':bool(doc.xpath('//main[@data-no-translate]')),'texts':texts(doc)}
  return data
 except Exception as e:return {'url':url,'path':p,'error':str(e)}
with cf.ThreadPoolExecutor(max_workers=6) as ex:
 rows=list(ex.map(collect,urls))
index={r['path']:r for r in rows if not r.get('error')}
def basepath(p,l):
 if p.startswith('products/'):return re.sub(r'-(zh|es|ru)\.html$','-en.html',p)
 if p.startswith('insights/'):return re.sub(r'^insights/(zh|es|ru)/','insights/',p)
 if p.startswith('home-'):return 'index.html'
 return re.sub(r'-(zh|es|ru)\.html$','.html',p)
def suspect(t,l,en):
 v=english_key(t)
 if len(re.findall(r'[A-Za-z]{3,}',v))<2:return False
 if l=='zh':return not re.search(r'[\u3400-\u9fff]',v)
 if l=='ru':return not re.search(r'[А-Яа-яЁё]',v)
 if l=='es':return t in en and bool(re.search(r'\b(?:the|and|with|for|of|to|battery|energy|view|product|model|capacity|voltage|current|dimensions|weight|specifications|installation|warranty|system|backup|application|power|storage|charge|discharge|rated)\b',v,re.I))
 return False
for r in rows:
 if r.get('error'):continue
 l=r['requestedLocale'];en=set(t for _,t in index.get(basepath(r['path'],l),{}).get('texts',[]))
 su=[{'tag':tag,'text':t} for tag,t in r['texts'] if suspect(t,l,en)]
 r['suspectCount']=len(su);r['suspectExamples']=su[:12]
 r['visibleStaticTextCount']=len(r.pop('texts'))
 r['dynamicStatus']='requires-browser-QA' if r['hasGlobalEngine'] else 'native-or-retired-route-check'
summary={}
for r in rows:
 l=r.get('requestedLocale','failed');s=summary.setdefault(l,{'pages':0,'suspectPages':0,'suspectStrings':0,'errors':0});s['pages']+=1;s['errors']+=bool(r.get('error'));s['suspectPages']+=bool(r.get('suspectCount'));s['suspectStrings']+=r.get('suspectCount',0)
report={'commit':args.ref,'method':'static source scan from sitemap; heuristic false positives possible; no claim of complete DOM translation','summary':summary,'routes':rows}
(out/'core-localization-matrix.json').write_text(json.dumps(report,ensure_ascii=False,indent=2))
print(json.dumps(summary,ensure_ascii=False));print('FAILED',json.dumps([r for r in rows if r.get('error')],ensure_ascii=False));print('SUSPECTS',json.dumps(sorted([r for r in rows if r.get('suspectCount')],key=lambda x:-x['suspectCount'])[:20],ensure_ascii=False))
