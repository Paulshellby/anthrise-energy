/* Export-only local manufacturing walkthrough using the actual localized page contents. */
(() => {
 const link=document.querySelector('#about a:has([data-about-line="11"])');
 const data=document.querySelector('#ac-manufacturing-data');
 if(!link||!data)return;
 link.addEventListener('click',event=>{
  if(event.button!==0||event.metaKey||event.ctrlKey||event.altKey||event.shiftKey)return;
  event.preventDefault();
  const [sources,images,css,js]=JSON.parse(data.textContent);
  const lang=(window.ANTHRISE_GLOBE_COPY?.locale||document.documentElement.lang||'en').split('-')[0];
  const content=(sources[lang]||sources.en).replace(/\/images\/manufacturing\/([^"?]+)(?:\?[^"]*)?/g,(_,name)=>images[name]||'');
  const script=code=>'<script>'+code+'</'+'script>';
  const d=document.createElement('dialog');d.id='ac-manufacturing-preview';
  d.style.cssText='position:fixed;inset:0;margin:auto;box-sizing:border-box;width:min(1160px,calc(100% - 20px));height:calc(100dvh - 26px);max-width:none;max-height:none;overflow:hidden;padding:0;border:1px solid #aec1c8;background:#e6edf1;border-radius:14px';
  const close=document.createElement('button');close.type='button';close.textContent='×';close.setAttribute('aria-label',({zh:'关闭',es:'Cerrar',ru:'Закрыть'})[lang]||'Close');close.style.cssText='position:absolute;top:7px;right:12px;z-index:5;width:44px;height:44px;border-radius:50%;border:1px solid #d5e7ee;background:#142c39;color:white;font-size:24px;cursor:pointer';close.onclick=()=>d.close();
  const frame=document.createElement('iframe');frame.title=link.textContent.trim();d.setAttribute('aria-label',frame.title);
  frame.setAttribute('sandbox','allow-scripts');frame.style.cssText='display:block;width:100%;height:100%;border:0';
  const anchorNav=`document.addEventListener('click',e=>{const a=e.target.closest('a[href^="#"]');if(!a)return;const el=document.getElementById(a.getAttribute('href').slice(1));if(!el)return;e.preventDefault();el.scrollIntoView();});`;
  frame.srcdoc='<!doctype html><html lang="'+lang+'"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><style>'+css+'html{--mfg-header:0px}.mfg-hero{margin:0}.mfg-route{top:0}.mfg-route-label{padding-inline-end:49px}</style><header id="site-header" hidden></header><main>'+content+'</main>'+script(js)+script(anchorNav)+'</html>';
  d.append(frame,close);document.body.append(d);d.showModal();close.focus();
  d.addEventListener('close',()=>{d.remove();link.focus({preventScroll:true});},{once:true});
 });
})();
