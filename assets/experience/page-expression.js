/* Each interaction explains its own content. No text depends on animation to be visible. */
(() => {
 'use strict';
 const reduce=matchMedia('(prefers-reduced-motion: reduce)');
 const running=new WeakMap();
 function motion(node, frames, ms=340, delay=0){
  if(!node||!node.animate||reduce.matches||document.hidden)return;
  running.get(node)?.cancel();
  const animation=node.animate(frames,{duration:ms,delay,easing:'cubic-bezier(.21,.65,.28,1)'});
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
  if(!shell)return;
  const caption=shell.querySelector('.sceneText,.solution-copy')||shell;
  const title=shell.querySelector('.sceneText h1,#solution-title');
  if(!title)return;
  const desc=shell.querySelector('.sceneText p,#solution-description');
  const details=shell.querySelector('.sceneText dl,#solution-facts');
  const choose=()=>shell.dataset.scene||['home','commercial','offgrid','outdoor'][[...shell.querySelectorAll('.sceneNav button')].findIndex(b=>b.getAttribute('aria-pressed')==='true')]||'home';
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
    motion(node.closest('.globe-country-readout'),[{boxShadow:'0 0 0 3px #a8ffe55c'},{boxShadow:'0 0 0 0 #a8ffe500'}],400);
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
})();
