/* Product details: the scene reaches behind the header, which becomes opaque after the scene. */
(() => {
 'use strict';
 if(!document.body.classList.contains('ar-native-detail'))return;
 const header=document.querySelector('#site-header');
 if(!header)return;
 let frame=0;
 const apply=()=>{
  frame=0;
  const hero=document.querySelector('.ar-detail-application[data-product-scene]');
  if(!hero)return;
  const edge=header.getBoundingClientRect().height;
  header.toggleAttribute('data-hero-scrolled',hero.getBoundingClientRect().bottom<=edge);
 };
 const queue=()=>{if(!frame)frame=requestAnimationFrame(apply)};
 window.addEventListener('scroll',queue,{passive:true});
 window.addEventListener('resize',queue,{passive:true});
 window.addEventListener('pageshow',queue);
 window.addEventListener('anthrise:language-ready',queue);
 if(window.ResizeObserver){const ro=new ResizeObserver(queue);ro.observe(header);const main=document.querySelector('.ar-detail');if(main)ro.observe(main);}
 apply();
})();
