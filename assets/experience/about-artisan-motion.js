(() => {
 const hero=document.querySelector('#about>.aboutHero'),layer=hero?.querySelector('.ar-artisan-stage');
 if(!layer)return;
 function fit(){
  const w=hero.clientWidth,h=hero.clientHeight;if(!w||!h)return;
  const r=1672/941, H=Math.max(h,w/r), W=H*r;
  for(const [id,v] of Object.entries({w:W,h:H,x:(w-W)/2,y:(h-H)/2})){layer.style.setProperty('--ar-stage-'+id,v+'px')}
 }
 new ResizeObserver(fit).observe(hero);fit();
})();
