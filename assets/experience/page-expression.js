/* Each interaction explains its own content. No text depends on animation to be visible. */
(() => {
 'use strict';
 const reduce=matchMedia('(prefers-reduced-motion: reduce)');
 const running=new WeakMap();
 function motion(node, frames, ms=340, delay=0){
  if(!node||!node.animate||reduce.matches||document.hidden)return;
  running.get(node)?.cancel();
  const animation=node.animate(frames,{duration:ms,delay,fill:'backwards',easing:'cubic-bezier(.21,.65,.28,1)'});
  running.set(node,animation);
 }
 function onChange(node,read,change,attrs){
  if(!node)return;
  let value=read(), queued=0;
  const check=()=>{queued=0;const next=read();if(next===value||!next)return;value=next;change(next);};
  new MutationObserver(()=>{if(!queued)queued=requestAnimationFrame(check);}).observe(node,attrs?{subtree:true,attributes:true,attributeFilter:attrs}:{subtree:true,childList:true,characterData:true});
 }
 function solution(){
  const shell=document.querySelector('#solution-scenes,.solution-experience');
  if(!shell||shell.classList.contains('ar-solution-editorial'))return;
  const caption=shell.querySelector('.sceneText,.solution-copy')||shell;
  const title=shell.querySelector('.sceneText h1,#solution-title');
  if(!title)return;
  const desc=shell.querySelector('.sceneText p,#solution-description');
  const details=shell.querySelector('.sceneText dl,#solution-facts');
  const choose=()=>shell.dataset.scene||['home','commercial','offgrid','outdoor','mobility'][[...shell.querySelectorAll('.sceneNav button')].findIndex(b=>b.getAttribute('aria-pressed')==='true')]||'home';
  const signatures={
   home:{from:{opacity:.56,clipPath:'inset(0 0 16% 0)',transform:'translateY(7px)'},ms:410},
   commercial:{from:{opacity:.55,transform:'translateX(-12px)'},ms:365},
   offgrid:{from:{opacity:.64,clipPath:'inset(0 12% 0 0)',transform:'translateX(7px)'},ms:420},
   outdoor:{from:{opacity:.45,filter:'brightness(.77)'},ms:485}
  };
  onChange(title,()=>title.textContent.trim(),()=>{
   if(shell.hidden)return;
   const kind=choose(), sig=signatures[kind]||signatures.home;
   caption.dataset.solutionExpression=kind;
   motion(title,[sig.from,{opacity:1,clipPath:'inset(0)',transform:'none',filter:'none'}],sig.ms);
   motion(desc,[{opacity:.61},{opacity:1}],sig.ms,65);
   motion(details,[{opacity:.65,transform:'translateX(5px)'},{opacity:1,transform:'none'}],sig.ms,100);
  });
 }
 function globe(){
  const block=document.getElementById('about');
  if(!block)return;
  let name,observer;
  const attach=()=>{
   const node=block.querySelector('.globe-country-name');
   if(!node||node===name)return;
   observer?.disconnect();name=node;
   let last=node.textContent.trim();
   observer=new MutationObserver(()=>{
    const current=node.textContent.trim();
    if(!current||current===last||block.hidden)return;
    last=current;
    motion(node,[{opacity:.55,transform:'translateX(-4px)'},{opacity:1,transform:'none'}],265);
    motion(node.closest('.globe-country-readout'),[{boxShadow:'0 0 0 3px #eeeeee5c'},{boxShadow:'0 0 0 0 #eeeeee00'}],400);
   });
   observer.observe(node,{childList:true,characterData:true,subtree:true});
  };
  attach();new MutationObserver(attach).observe(block,{subtree:true,childList:true});
 }
 function product(){
  const main=document.getElementById('ar-product-detail');
  if(!main)return;
  onChange(main,()=>main.querySelector('.ar-detail-gallery figcaption')?.textContent.trim(),()=>{
   const fig=main.querySelector('.ar-detail-gallery figure');
   motion(fig?.querySelector('img'),[{opacity:.62,transform:'scale(.987)'},{opacity:1,transform:'none'}],270);
   motion(fig?.querySelector('figcaption'),[{opacity:.55,transform:'translateY(3px)'},{opacity:1,transform:'none'}],300,25);
  });
 }
 function contact(){
  const form=document.getElementById('ct-form');
  if(!form)return;
  form.dataset.liveProgress='';
  const req=[...form.querySelectorAll('[required]')];
  const slots=req.map(()=>{const x=document.createElement('i');return x;});
  const rail=document.createElement('div');rail.className='ct-completion';rail.setAttribute('aria-hidden','true');rail.append(...slots);
  form.prepend(rail);
  const update=()=>{
   req.forEach((x,i)=>{
    const valid=x.validity.valid&&!!x.value.trim();
    x.closest('label')?.toggleAttribute('data-field-ready',valid);
    slots[i].toggleAttribute('data-field-ready',valid);
   });
  };
  form.addEventListener('input',update);form.addEventListener('change',update); update();
 }
 solution();globe();product();contact();
 /* Viewport choreography: copy stays in the DOM, never scroll-jacked or wait-hidden. */
 const played=new WeakSet();
 const VIS={
  wave:[{opacity:.4,translate:'0 10px',offset:0},{opacity:.87,translate:'0 -2px',offset:.67},{opacity:1,translate:'0 0'}],
  water:[{opacity:.42,translate:'0 11px',offset:0},{opacity:.86,translate:'0 2px',offset:.64},{opacity:1,translate:'0 0'}],
  lens:[{opacity:.55,translate:'10px 0'},{opacity:1,translate:'0 0'}],
  copper:[{opacity:.61,translate:'0 6px'},{opacity:1,translate:'0 0'}],
  pulse:[{opacity:.6,translate:'-6px 0'},{opacity:1,translate:'0 0'}],
  soft:[{opacity:.64,translate:'0 5px'},{opacity:1,translate:'0 0'}]
 };
 function playGroup(items,profile,max=6){
  if(reduce.matches||document.hidden)return;
  [...items].slice(0,max).forEach((n,i)=>motion(n,VIS[profile],profile==='wave'?450:390,Math.min(i*56,185)));
 }
 function observeBatch(target,children,profile,threshold=.1){
  if(!target||!window.IntersectionObserver)return;
  const observer=new IntersectionObserver(entries=>{
   for(const e of entries){
    if(!e.isIntersecting||document.hidden||played.has(e.target))continue;
    played.add(e.target);
    playGroup(children(e.target),profile);
    observer.unobserve(e.target);
   }
  },{threshold,rootMargin:'0px 0px -3% 0px'});
  observer.observe(target);
 }
 function editorial(){
  const first=document.querySelector('body.ai-page main .ai-hero');
  observeBatch(first,n=>n.querySelectorAll('.ai-overline,h1,p'),'wave');
  document.querySelectorAll('body.ai-page .ai-entry').forEach(entry=>{
   observeBatch(entry,n=>n.querySelectorAll('small,h2,p'),'wave',.19);
  });
  const article=document.querySelector('body.ai-page .ai-article');
  if(!article)return;
  let pos=0;
  article.querySelectorAll(':scope > :is(h2,h3,p,ul,ol,figure,table,.ai-article-note)').forEach(node=>{
   if(!window.IntersectionObserver)return;
   const n=pos++;
   observeBatch(node,x=>[x],/^H/.test(node.tagName)?'wave':n%3===0?'soft':'water',.08);
  });
 }
 function homeCaptions(){
  const home=document.getElementById('home'), carousel=home?.querySelector('.homeCarousel');
  if(!carousel)return;
  let last;
  const paint=()=>{
   if(home.hidden||!carousel.getClientRects().length){last=null;return;}
   const slide=carousel.querySelector('.homeTrack > .homeScene[aria-hidden="false"]');
   if(!slide||slide===last)return;
   last=slide;
   const ii=[...carousel.querySelectorAll('.homeTrack > .homeScene')].indexOf(slide);
   playGroup(slide.querySelectorAll('.homeCaption :is(.homeEyebrow,h1,h2,p)'),['pulse','water','lens'][ii]||'pulse');
  };
  const o=new MutationObserver(paint);o.observe(carousel,{subtree:true,attributes:true,attributeFilter:['aria-hidden']});
  new MutationObserver(paint).observe(home,{attributes:true,attributeFilter:['hidden','class','style']});
  window.addEventListener('hashchange',()=>requestAnimationFrame(paint));
  requestAnimationFrame(paint);
 }
 function aboutIntro(){
  const panel=document.getElementById('about');
  const copy=panel?.querySelector('.aboutHero > .aboutCopy');
  if(!copy||!window.IntersectionObserver)return;
  const story=copy.querySelector('.about-story');
  const headline=story?.querySelector('h1');
  if(!story||!headline)return;
  const eyebrow=copy.querySelector(':scope > .eyebrow');
  const groups=new Map();
  const active=new WeakSet();
  const animated=new Set();
  const clean=()=>{
   for(const n of animated)running.get(n)?.cancel();
   animated.clear();
  };
  const intro=(nodes,style,spacing)=>{
   nodes.forEach((n,i)=>{
    if(!n)return;
    animated.add(n);
    const start=style==='first'?
     i===0?{opacity:.5,transform:'translateX(-8px)'}:
      {opacity:.38,clipPath:'inset(0 0 35% 0)',transform:'translateY('+ (i===1?17:11)+'px)'}:
     style==='fact'?{opacity:.58,transform:'translateY(8px)'}:
     i===0?{opacity:.54,transform:'translateX(-8px)'}:{opacity:.62,transform:'translateY(6px)'};
    const end={opacity:1,clipPath:'inset(0)',transform:'none'};
    motion(n,[start,end],style==='first'?475:355,i*spacing);
   });
  };
  groups.set(headline,{nodes:[eyebrow,...headline.querySelectorAll(':scope > span')],style:'first',spacing:95});
  story.querySelectorAll(':scope > h2').forEach(h=>{
   groups.set(h,{nodes:[h,h.nextElementSibling?.matches('p')?h.nextElementSibling:null],style:'story',spacing:85});
  });
  const facts=story.querySelector(':scope > .aboutFacts');
  if(facts)groups.set(facts,{nodes:[...facts.children],style:'fact',spacing:58});
  const enter=new IntersectionObserver(entries=>{
   for(const e of entries){
    if(!e.isIntersecting){active.delete(e.target);continue;}
    if(panel.hidden||active.has(e.target)||reduce.matches||document.hidden)continue;
    const group=groups.get(e.target);
    if(!group)continue;
    active.add(e.target);intro(group.nodes,group.style,group.spacing);
   }
  },{threshold:.14,rootMargin:'0px 0px -4% 0px'});
  for(const n of groups.keys())enter.observe(n);
  const reset=()=>{
   clean();
   for(const n of groups.keys())active.delete(n);
  };
  reduce.addEventListener('change',()=>{
   if(reduce.matches)reset();
  });
  new MutationObserver(()=>{if(panel.hidden)reset();}).observe(panel,{attributes:true,attributeFilter:['hidden']});
 }
 function layoutMotion(){
  const initial=(selector,child,profile)=>document.querySelectorAll(selector).forEach(node=>observeBatch(node,n=>n.querySelectorAll(child),profile));
  initial('#products .shelf-heading,#products .ac-hero','h1,h2,p','lens');
  aboutIntro();
  initial('#solution-scenes:not(.ar-solution-editorial) .sceneText','h1,p,dl','pulse');
  initial('.ct-hero-copy,.ct-details,.ct-card','[data-copy],h1,h2,p','copper');
  const d=document.getElementById('ar-product-detail');
  if(!d)return;
  initial('.ar-detail-application-copy','h1,p','lens');
 }
 editorial();homeCaptions();layoutMotion();
 /* Product details use position, not a once-only reveal. Moving back reverses the same curve. */
 function detailScrollCopy(){
  const detail=document.getElementById('ar-product-detail');
  if(!detail||!window.requestAnimationFrame)return;
  const selector='.ar-detail-section > :is(h2,p),.ar-detail-specs > div,.ar-detail-support > :is(h3,p),.ar-detail-related > a';
  let nodes=[],frame=0;
  const value=new WeakMap();
  const reduce=matchMedia('(prefers-reduced-motion: reduce)');
  const math=(top,height)=>{
   const start=height*.96, end=height*.68;
   const p=Math.min(1,Math.max(0,(start-top)/Math.max(72,start-end)));
   return p*p*(3-2*p);
  };
  function paint(){
   frame=0;
   if(reduce.matches){for(const el of nodes){el.removeAttribute('data-ae-scroll-copy');el.style.removeProperty('--ae-copy-progress');value.delete(el);}return;}
   const height=window.innerHeight;
   if(!height)return;
   const drawn=nodes.map(el=>{
    const rect=el.getBoundingClientRect();
    return [el,el.matches(':focus-within')||el.matches(':target')||el.closest('section:target')?1:math(rect.top,height)];
   });
   for(const [el,p] of drawn){
    const v=p.toFixed(3);
    if(value.get(el)===v)continue;
    value.set(el,v);
    el.setAttribute('data-ae-scroll-copy','');
    el.style.setProperty('--ae-copy-progress',v);
   }
  }
  function request(){if(!frame)frame=requestAnimationFrame(paint);}
  function refresh(){nodes=[...detail.querySelectorAll(selector)];request();}
  window.addEventListener('scroll',request,{passive:true});
  window.addEventListener('resize',request,{passive:true});
  window.addEventListener('pageshow',request);
  window.addEventListener('hashchange',request);
  detail.addEventListener('focusin',request);detail.addEventListener('focusout',request);
  reduce.addEventListener?.('change',request);
  new MutationObserver(records=>{if(records.some(r=>[...r.addedNodes,...r.removedNodes].some(n=>n.nodeType===1)))refresh();}).observe(detail,{subtree:true,childList:true});
  refresh();
 }
 detailScrollCopy();

})();
