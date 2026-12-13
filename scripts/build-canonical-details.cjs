const fs=require("node:fs"), path=require("node:path"),vm=require("node:vm");
const root=process.argv[2]?path.resolve(process.argv[2]):path.join(__dirname,"..");
const get=(x)=>fs.readFileSync(path.join(root,x),"utf8");
const write=(x,s)=>fs.writeFileSync(path.join(root,x),s);
const esc=s=>String(s).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;");
const K=k=>k.replace(/[A-Z]/g,x=>"-"+x.toLowerCase());
class Elem{
 constructor(t){this.tag=t;this.a={};this.children=[];this.dataset={};this.hidden=false;this.inert=false;}
 append(...x){this.children.push(...x)}
 replaceChildren(...x){this.children=x}
 setAttribute(k,v){this.a[k]=v}
 getAttribute(k){return this.a[k]}
 set textContent(v){this.children=[String(v)]}
 get textContent(){return this.children.map(x=>typeof x==="string"?x:x.textContent).join("")}
 toHTML(){
  const a={...this.a};
  for(const [k,v] of Object.entries(this.dataset))a["data-"+K(k)]=v;
  for(const [k,out] of Object.entries({id:'id',className:'class',href:'href',src:'src',alt:'alt',type:'type',tabIndex:'tabindex',ariaLabel:'aria-label',loading:'loading',decoding:'decoding',target:'target',rel:'rel'})){if(this[k]!==undefined&&(this[k]!==""||k==="alt"))a[out]=this[k];}
  const attrs=Object.entries(a).map(([k,v])=>` ${k}="${esc(v)}"`).join("")+(this.hidden?" hidden":"")+(this.inert?" inert":"");
  const content=this.children.map(x=>typeof x==="string"?esc(x):x.toHTML()).join("");
  return ["img","meta","link","br"].includes(this.tag)?`<${this.tag}${attrs}>`:`<${this.tag}${attrs}>${content}</${this.tag}>`;
 }
}
const boot=get('assets/anthrise-product-detail.js');
const bag={}; vm.runInNewContext(get('assets/anthrise-detail-dossiers.js'),{window:bag});
const DB=bag.ANTHRISE_DETAIL_DOSSIERS;
const packs={
 en:["Home","Products","Solutions","About us","Contact","Main navigation"],
 zh:["首页","产品","解决方案","关于我们","联系我们","主导航"],
 es:["Inicio","Productos","Soluciones","Empresa","Contacto","Navegación principal"],
 ru:["Главная","Продукция","Решения","О компании","Контакты","Основная навигация"]
};
const homes={en:'/',zh:'/home-zh.html',es:'/home-es.html',ru:'/home-ru.html'};
const names=fs.readdirSync(path.join(root,'products')).filter(x=>x.endsWith('.html'));
for(const file of names){
 const lang=file.match(/-(en|zh|es|ru)\.html$/)[1];const id=file.replace(/-(en|zh|es|ru)\.html$/,'');const orig=get('products/'+file);
 const win={ANTHRISE_DETAIL_DOSSIERS:DB,ANTHRISE_PAGE:{id,lang}};
 const page=new Elem('main'); page.id='ar-product-detail';page.className='ar-detail';
 page.dataset.noTranslate='';page.dataset.canonicalProduct='';
 const d={documentElement:{hasAttribute:()=>false,lang},body:new Elem('body'),getElementById:x=>x===page.id?page:null,querySelector:()=>null,createElement:t=>new Elem(t),addEventListener(){},title:''};
 vm.runInNewContext(boot,{window:win,document:d,location:{hash:''},addEventListener(){},matchMedia:()=>({matches:true})});
 if(!page.children.length)throw Error(file+' missing static content');
 const locale=lang==='zh'?'zh-Hans':lang, menu=packs[lang],home=homes[lang], target=lang==='en'?'/contact.html':'/contact.html?lang='+lang;
 const links=[home+'#home',home+'#products',home+'#solutions',home+'#about',target];
 const headTags=(orig.match(/<head>([\s\S]*?)<\/head>/i)?.[1]||"").match(/<(?:meta|link)\s+[^>]*>/gi)||[];
 let meta=headTags.filter(x=>/rel="(?:canonical|alternate)"|name="(?:description|robots)"|property="og:/i.test(x)).join('\n');
 if(id==='anthrise-50kw-112kwh'){
   meta=meta.replace(/(<meta[^>]*property="og:image"[^>]*content=")[^"]+/, '$1https://anthrise-tech.com/'+DB[id].gallery[0]);
 }
 let ld=orig.match(/<script[^>]*type="application\/ld\+json"[^>]*>(.*?)<\/script>/s)?.[1];
 if(ld&&id==='anthrise-50kw-112kwh'){let j=JSON.parse(ld);j.image=['https://anthrise-tech.com/'+DB[id].gallery[0]];ld=JSON.stringify(j);}
 const html=`<!doctype html><html lang="${locale}" data-page-locale><head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${esc(d.title)}</title>
${meta}
<link rel="icon" href="/favicon.ico">
<link rel="stylesheet" href="/assets/locale.css?v=20261122-locale1">
<link rel="stylesheet" href="/assets/site-navigation.css?v=20261201-transparent-locale">
<link rel="stylesheet" href="/assets/anthrise-product-detail.css?v=20261213-direct">
${page.children[0]?.dataset?.productScene?'<link rel="stylesheet" href="/assets/experience/product-applications.css?v=20261214-application-fit">':''}
${ld?'<script type="application/ld+json">'+ld+'</script>':''}
<script>window.ANTHRISE_PAGE=${JSON.stringify({id,lang})};</script>
<script defer src="/assets/locale-config.js?v=20261122-locale1"></script>
<script defer src="/assets/global-languages.js?v=20261213-direct"></script>
<script defer src="/assets/anthrise-detail-dossiers.js?v=20261213-direct"></script>
<script defer src="/assets/P261214-application-fit"></script>
<script defer src="/assets/site-contact.js?v=20261213-direct"></script>
</head><body class="ar-native-detail" data-ar-page="detail">
<header id="site-header"><div class="header-inner"><a class="brand-link" href="${home}#home" aria-label="ANTHRISE"><img src="/assets/brand/anthrise-manufacturing-dark.webp" alt="ANTHRISE" width="145" height="34"></a><nav aria-label="${menu[5]}">${links.map((l,i)=>`<a href="${l}"${i===1?' aria-current="page"':''}>${menu[i]}</a>`).join(' ')}</nav></div></header>
${page.toHTML()}
</body></html>
`;
 write('products/'+file,html);
}
console.log(names.length+" canonical details rendered with the current DOM template");
