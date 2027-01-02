(function(){
'use strict';
const quickOnly=document.currentScript?.hasAttribute('data-quick-only');
function mount(){
if(document.querySelector('.whatsapp-quick'))return;
const contacts={whatsapp:'https://wa.me/8615768897280',facebook:'https://www.facebook.com/share/19xgM2wjvQ/?mibextid=wwXIfr',linkedin:null,instagram:null};
const style=document.createElement('style');style.textContent='.social-contact{display:flex;justify-content:center;gap:12px;flex-wrap:wrap;padding:20px 16px;font-size:13px}.social-contact a{display:inline-flex;align-items:center;gap:8px;border:1px solid currentColor;border-radius:22px;padding:8px 16px}.social-contact a:hover{opacity:.8}.whatsapp-quick{position:fixed;left:max(10px,env(safe-area-inset-left));right:auto;top:auto;bottom:max(16px,env(safe-area-inset-bottom));z-index:90;background:#ffffff;color:#202020!important;border:1px solid #e1e1e1;box-sizing:border-box;border-radius:50%;display:flex;align-items:center;justify-content:center;gap:0;width:44px;height:44px;padding:0;font:600 13px system-ui;box-shadow:0 5px 20px #31313122;text-decoration:none}.whatsapp-quick[data-overlay-obscured],#ar-advisor-launch[data-overlay-obscured]{visibility:hidden!important;pointer-events:none!important}.whatsapp-quick svg{width:22px;height:22px;fill:none;stroke:currentColor;stroke-width:1.7}.whatsapp-quick:focus-visible,.social-contact a:focus-visible{outline:3px solid #e7b548;outline-offset:4px} .whatsapp-quick span{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%);white-space:nowrap}';document.head.append(style);
const footer=document.querySelector('footer');if(!quickOnly&&footer&&!document.body.classList.contains('ar-native-detail')&&!footer.querySelector('.social-contact')){const nav=document.createElement('nav');nav.className='social-contact';nav.setAttribute('aria-label','Social media');for(const [key,label] of [['whatsapp','WhatsApp'],['facebook','Facebook'],['linkedin','LinkedIn'],['instagram','Instagram']])if(contacts[key]){const a=document.createElement('a');a.href=contacts[key];a.target='_blank';a.rel='noopener noreferrer';a.textContent=label;nav.append(a);}(footer.querySelector(".detail-contact-links")||footer).prepend(nav);}
const quick=document.createElement('a');quick.className='whatsapp-quick';quick.href=contacts.whatsapp;quick.target='_blank';quick.rel='noopener noreferrer';quick.setAttribute('aria-label','WhatsApp · ANTHRISE');quick.setAttribute('data-no-translate','');quick.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20.5 11.5a8.5 8.5 0 0 1-12.7 7.4L3 20l1.2-4.6A8.5 8.5 0 1 1 20.5 11.5Z"/><path d="M8 7.5c-.9 3.9 2.7 7.6 6.6 8l1.7-1.9-2.5-1.4-1.1 1c-1.6-.7-2.7-1.8-3.3-3.3l.9-1.1L8.9 6.5Z"/></svg><span>WhatsApp</span>';document.body.append(quick);
// Keep the contact affordance in one physical viewport corner, including RTL.
// Never search for another position: a menu, privacy banner or modal must
// retain priority over floating shortcuts, not cause them to jump over content.
quick.title='WhatsApp';
let scheduled=0,cookieHost=null;
const panels='#ac-products-mega:not([hidden]),#as-solutions-mega:not([hidden]),.site-language-picker[open] .global-language-panel,.ar-mobile-more[open] .ar-mobile-more-panel';
const cookieResize=typeof ResizeObserver==='function'?new ResizeObserver(schedule):null;
function intersects(a,b){return a.width>0&&a.height>0&&b.width>0&&b.height>0&&a.left<b.right&&a.right>b.left&&a.top<b.bottom&&a.bottom>b.top;}
function bounds(node){
 if(!node||!node.getClientRects().length)return null;
 const style=getComputedStyle(node);
 return style.display==='none'||style.visibility==='hidden'?null:node.getBoundingClientRect();
}
function update(){
 scheduled=0;
 if(!quick.isConnected)return;
 const host=document.getElementById('anthrise-cookie-consent');
 if(host!==cookieHost){if(cookieHost)cookieResize?.unobserve(cookieHost);cookieHost=host;if(host)cookieResize?.observe(host);}
 const launcher=document.getElementById('ar-advisor-launch');
 const overlays=[...document.querySelectorAll(panels)].map(bounds).filter(Boolean);
 const cookie=bounds(host?.shadowRoot?.querySelector('.panel'));
 if(cookie)overlays.push(cookie);
 const waRect=quick.getBoundingClientRect(),helpRect=launcher?.getBoundingClientRect();
 const waCovered=overlays.some(r=>intersects(waRect,r));
 const helpCovered=!!helpRect&&overlays.some(r=>intersects(helpRect,r));
 const mobile=matchMedia('(max-width:780px)').matches;
 // If a full-width mobile disclosure occupies one corner, keep the other
 // shortcut out of that same disclosure as well. Small menus need not hide it.
 const shared=mobile&&(waCovered||helpCovered);
 quick.toggleAttribute('data-overlay-obscured',waCovered||shared||!!document.querySelector('#ar-advisor[open]'));
 launcher?.toggleAttribute('data-overlay-obscured',helpCovered||shared);
}
function schedule(){if(!scheduled)scheduled=requestAnimationFrame(update);}
window.addEventListener('resize',schedule,{passive:true});
window.addEventListener('scroll',schedule,{passive:true});
window.visualViewport?.addEventListener('resize',schedule,{passive:true});
window.visualViewport?.addEventListener('scroll',schedule,{passive:true});
window.addEventListener('anthrise:language-ready',schedule);
window.addEventListener('anthrise:cookie-choice',schedule);
document.addEventListener('toggle',schedule,true);
document.addEventListener('click',schedule,true);
if(typeof MutationObserver==='function')new MutationObserver(schedule).observe(document.body,{subtree:true,childList:true,attributes:true,attributeFilter:['hidden','open','aria-expanded']});
schedule();
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',mount,{once:true});else mount();
})();
