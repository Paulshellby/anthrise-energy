/* Animate reading order once, without hiding any actual values. */
(() => {
 'use strict';
 if(!window.IntersectionObserver||!window.matchMedia)return;
 const reduce=window.matchMedia('(prefers-reduced-motion: reduce)');
 if(reduce.matches)return;
 const observer=new IntersectionObserver(entries=>{
  for(const entry of entries){
   if(!entry.isIntersecting)continue;
   observer.unobserve(entry.target);
   if(!reduce.matches)entry.target.dataset.explainMotion='play';
  }
 },{threshold:.22});
 document.querySelectorAll('.explain-figure').forEach(figure=>observer.observe(figure));
})();
