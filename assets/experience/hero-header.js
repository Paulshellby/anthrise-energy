/* Restore the normal, readable sticky-nav treatment at the end of the hero. */
(() => {
 'use strict';
 const header=document.querySelector('.contact-standalone > #site-header, .ai-page > .ai-insights-header');
 const hero=document.querySelector('.contact-standalone > main > .ct-hero, .ai-page > main > .ai-hero, .ai-page > main .ai-hero');
 if(!header||!hero)return;
 let frame=0;
 const apply=()=>{
  frame=0;
  const headerHeight=header.getBoundingClientRect().height;
  header.toggleAttribute('data-hero-scrolled',hero.getBoundingClientRect().bottom<=headerHeight);
 };
 const queue=()=>{if(!frame)frame=requestAnimationFrame(apply)};
 window.addEventListener('scroll',queue,{passive:true});
 window.addEventListener('resize',queue,{passive:true});
 window.addEventListener('pageshow',queue);
 if(window.ResizeObserver){const ro=new ResizeObserver(queue);ro.observe(header);ro.observe(hero);}
 apply();
})();
