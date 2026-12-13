(() => {
 'use strict';
 const key='anthrise:about-build:v1', idle=180, life=3200;
 const reduce=matchMedia('(prefers-reduced-motion: reduce)');
 const root=document.documentElement;
 const buildPath=/^\/manufacturing(?:-(?:zh|es|ru))?\.html$/;
 const homePath=/^\/(?:index\.html|home-(?:zh|es|ru)\.html)?$/;
 const unhash=href=>{const u=new URL(href);u.hash='';return u.href};
 const building=buildPath.test(location.pathname);
 if(building){
  let marker;
  try {
   const value=sessionStorage.getItem(key);
   if(!value)return;
   sessionStorage.removeItem(key);
   marker=JSON.parse(value);
  }catch{return}
  if(reduce.matches||!marker||marker.to!==location.href||!Number.isFinite(marker.at))return;
  const elapsed=Date.now()-marker.at;
  if(elapsed<0||elapsed>life||!document.referrer)return;
  try{
   const from=new URL(marker.from);
   const navigation=performance.getEntriesByType('navigation')[0];
   if(from.origin!==location.origin||!homePath.test(from.pathname)||from.hash.toLowerCase()!=='#about'||
      unhash(from.href)!==unhash(document.referrer)||(navigation&&navigation.type!=='navigate'))return;
  }catch{return}
  root.classList.add('about-build-arriving');
  setTimeout(()=>root.classList.remove('about-build-arriving'),460);
  addEventListener('pageshow',event=>{if(event.persisted)root.classList.remove('about-build-arriving')});
  return;
 }
 if(!homePath.test(location.pathname))return;
 let pending=false;
 addEventListener('pageshow',()=>{
  pending=false;
  root.classList.remove('about-build-departing');
 });
 document.addEventListener('click',event=>{
  if(reduce.matches||event.defaultPrevented||event.button!==0||
     event.ctrlKey||event.metaKey||event.altKey||event.shiftKey)return;
  const a=event.target?.closest?.('#about .globe-build-link');
  if(!a||a.hidden||a.hasAttribute('download')||(a.target&&a.target!=='_self')||
     location.hash.toLowerCase()!=='#about')return;
  let target;
  try{target=new URL(a.href,location.href)}catch{return}
  if(target.origin!==location.origin||!buildPath.test(target.pathname)||target.hash)return;
  if(pending){event.preventDefault();return}
  try{sessionStorage.setItem(key,JSON.stringify({from:location.href,to:target.href,at:Date.now()}))}
  catch{return}
  event.preventDefault();
  pending=true;
  root.classList.add('about-build-departing');
  setTimeout(()=>{
   root.classList.remove('about-build-departing');
   location.assign(target.href);
   pending=false;
  },idle);
 });
})();
