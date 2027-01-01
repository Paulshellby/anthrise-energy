(function(){
'use strict';
const quickOnly=document.currentScript?.hasAttribute('data-quick-only');
function mount(){
if(document.querySelector('.whatsapp-quick'))return;
const contacts={whatsapp:'https://wa.me/8615768897280',facebook:'https://www.facebook.com/share/19xgM2wjvQ/?mibextid=wwXIfr',linkedin:null,instagram:null};
const style=document.createElement('style');style.textContent='.social-contact{display:flex;justify-content:center;gap:12px;flex-wrap:wrap;padding:20px 16px;font-size:13px}.social-contact a{display:inline-flex;align-items:center;gap:8px;border:1px solid currentColor;border-radius:22px;padding:8px 16px}.social-contact a:hover{opacity:.8}.whatsapp-quick{position:fixed;left:var(--wa-x,max(10px,env(safe-area-inset-left)));top:var(--wa-y,auto);bottom:16px;z-index:90;background:#ffffff;color:#202020!important;border:1px solid #e1e1e1;box-sizing:border-box;border-radius:50%;display:flex;align-items:center;justify-content:center;gap:0;width:44px;height:44px;padding:0;font:600 13px system-ui;box-shadow:0 5px 20px #31313122;text-decoration:none}.whatsapp-quick svg{width:22px;height:22px;fill:none;stroke:currentColor;stroke-width:1.7}.whatsapp-quick:focus-visible,.social-contact a:focus-visible{outline:3px solid #e7b548;outline-offset:4px} .whatsapp-quick span{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%);white-space:nowrap}';document.head.append(style);
const footer=document.querySelector('footer');if(!quickOnly&&footer&&!document.body.classList.contains('ar-native-detail')&&!footer.querySelector('.social-contact')){const nav=document.createElement('nav');nav.className='social-contact';nav.setAttribute('aria-label','Social media');for(const [key,label] of [['whatsapp','WhatsApp'],['facebook','Facebook'],['linkedin','LinkedIn'],['instagram','Instagram']])if(contacts[key]){const a=document.createElement('a');a.href=contacts[key];a.target='_blank';a.rel='noopener noreferrer';a.textContent=label;nav.append(a);}(footer.querySelector(".detail-contact-links")||footer).prepend(nav);}
const quick=document.createElement('a');quick.className='whatsapp-quick';quick.href=contacts.whatsapp;quick.target='_blank';quick.rel='noopener noreferrer';quick.setAttribute('aria-label','WhatsApp · ANTHRISE');quick.setAttribute('data-no-translate','');quick.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20.5 11.5a8.5 8.5 0 0 1-12.7 7.4L3 20l1.2-4.6A8.5 8.5 0 1 1 20.5 11.5Z"/><path d="M8 7.5c-.9 3.9 2.7 7.6 6.6 8l1.7-1.9-2.5-1.4-1.1 1c-1.6-.7-2.7-1.8-3.3-3.3l.9-1.1L8.9 6.5Z"/></svg><span>WhatsApp</span>';document.body.append(quick);
// Compact, unobtrusive contact control. Keep it in a free viewport corner
// rather than covering real text or navigation. Re-evaluate as content scrolls.
quick.title='WhatsApp';
let scheduled=0, lastPlacement='';const size=44, inset=10;
function placeQuick(){
 scheduled=0;
 if(!quick.isConnected)return;
 const w=document.documentElement.clientWidth,h=window.innerHeight;
 const pad=6,topLimit=w<=780?122:Math.max(110,Math.round(h*.30));
 const candidates=[];
 for(const offset of Array.from({length:Math.ceil(h/56)},(_,i)=>16+i*56)){
  const y=h-offset-size;
  if(y<topLimit)continue;
  candidates.push({x:inset,y,key:'L'+offset,cost:offset===16?0:offset/16});
  // The right-hand assistant occupies the lower corner.
  if(offset>=72)candidates.push({x:w-inset-size,y,key:'R'+offset,cost:offset/16+2});
 }
 if(!candidates.length)candidates.push({x:inset,y:Math.max(0,h-size-10),key:'L16',cost:0});
 const blocks=[];
 const relevant='a[href],button,input,select,textarea,summary,[role=button],.ac-walk-meter,.homeCarouselTimeline,.ac-showcase-card,.ar-mobile-more-panel,.global-language-panel,.anthrise-cookie-consent,h1,h2,h3,h4,p,li,label,dt,dd,figcaption,small';
 const hit=(r,c)=>Math.max(0,Math.min(r.right,c.x+size+pad)-Math.max(r.left,c.x-pad))*Math.max(0,Math.min(r.bottom,c.y+size+pad)-Math.max(r.top,c.y-pad));
 for(const e of document.querySelectorAll(relevant)){
  if(e===quick||quick.contains(e)||e.closest('[hidden],[inert]')||!e.getClientRects().length)continue;
  const r=e.getBoundingClientRect();
  if(r.bottom<=topLimit||r.top>=h||r.right<=0||r.left>=w||!candidates.some(c=>hit(r,c)>0))continue;
  const st=getComputedStyle(e);if(st.visibility==='hidden'||st.display==='none'||st.opacity==='0')continue;
  if(e.matches('a[href],button,input,select,textarea,summary,[role=button],.ac-walk-meter,.homeCarouselTimeline,.ar-mobile-more-panel,.global-language-panel,.ac-showcase-card')){blocks.push({r,weight:4});continue;}
  // Score the actual line boxes, not the entire width of a paragraph.
  const walker=document.createTreeWalker(e,NodeFilter.SHOW_TEXT);
  const range=document.createRange();let n;
  while(n=walker.nextNode()){
   if(!n.nodeValue.trim())continue;
   range.selectNodeContents(n);
   for(const x of range.getClientRects())if(x.width&&x.height)blocks.push({r:x,weight:1});
  }
 }
 for(const c of candidates){c.overlap=blocks.reduce((sum,b)=>sum+hit(b.r,c)*b.weight,0)}
 const selected=candidates.sort((a,b)=>a.overlap-b.overlap||a.cost-b.cost)[0];
 // Prefer the default whenever clear; otherwise keep the current safe spot
 // to avoid distracting movement as text enters and leaves the viewport.
 const existing=candidates.find(c=>c.key===lastPlacement);
 const use=selected.overlap===0&&selected.cost===0?selected:existing&&existing.overlap<=selected.overlap+8?existing:selected;
 lastPlacement=use.key;
 quick.style.setProperty('--wa-x',use.x+'px');
 quick.style.setProperty('--wa-y',use.y+'px');
}
function schedulePlacement(){if(scheduled)return;scheduled=requestAnimationFrame(placeQuick)}
window.addEventListener('scroll',schedulePlacement,{passive:true});
window.addEventListener('resize',schedulePlacement,{passive:true});
window.addEventListener('hashchange',schedulePlacement);
window.addEventListener('anthrise:language-ready',schedulePlacement);
document.addEventListener('click',()=>setTimeout(schedulePlacement,100),true);
if(window.ResizeObserver)new ResizeObserver(schedulePlacement).observe(document.body);
requestAnimationFrame(schedulePlacement);setTimeout(schedulePlacement,700);
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',mount,{once:true});else mount();
})();
