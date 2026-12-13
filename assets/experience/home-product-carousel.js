/* Home-only slide rotation. The same clock drives the timeline and the active scene. */
(() => {
  function init() {
    const home = document.getElementById("home");
    const carousel = home?.querySelector(".homeCarousel");
    if (!carousel || carousel.dataset.ready) return;
    const slides = Array.from(carousel.querySelectorAll(".homeTrack > .homeScene"));
    const meters = Array.from(carousel.querySelectorAll(".homeCarouselMeter"));
    const previous = carousel.querySelector(".homeCarouselPrev");
    const next = carousel.querySelector(".homeCarouselNext");
    const toggle = carousel.querySelector(".homeCarouselPause");
    const status = carousel.querySelector(".homeCarouselStatus");
    if (slides.length !== 3 || meters.length !== 3 || !previous || !next || !toggle) return;
    carousel.dataset.ready = "true";
    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    const ms = 6000;
    let active = 0, touch = null, paused = reduced.matches, hovering = false;
    let overrideHover = false, spent = 0, last = null, frame = 0;
    let keyboard = false;
    function isHome() {
      const hash = location.hash.slice(1);
      return !home.hidden && (!hash || hash === "home" || hash === "storage-range");
    }
    function running() {
      return !paused && !document.hidden && isHome() && (!hovering || overrideHover) && !touch;
    }
    function paintControl() {
      const label = paused ? toggle.dataset.playLabel : toggle.dataset.pauseLabel;
      toggle.setAttribute("aria-label", label); toggle.title = label;
      toggle.classList.toggle("is-paused", paused);
    }
    function paintProgress() {
      meters.forEach((meter, i) => {
        meter.classList.toggle("is-active", i === active);
        meter.style.setProperty("--fill", i < active ? "1" : i > active ? "0" : String(Math.min(1, spent/ms)));
      });
    }
    function move(position, manual) {
      const dest = (position + slides.length) % slides.length;
      if (dest !== active && slides[active].contains(document.activeElement)) {
        next.focus({preventScroll:true});
      }
      active = dest; spent = 0; last = null;
      carousel.style.setProperty("--home-index", String(active));
      slides.forEach((slide, i) => {
        slide.inert = i !== active;
        slide.setAttribute("aria-hidden", String(i !== active));
        slide.classList.toggle("moving", i === active);
      });
      paintProgress();
      if (manual && status) status.textContent = slides[active].getAttribute("aria-label");
    }
    function tick(now) {
      frame = 0;
      if (!running()) { last = null; return; }
      if (last !== null) spent += now - last;
      last = now;
      if (spent >= ms) move(active+1, false);
      else paintProgress();
      frame = requestAnimationFrame(tick);
    }
    function sync() {
      if (running()) { if (!frame) frame = requestAnimationFrame(tick); }
      else { if (frame) cancelAnimationFrame(frame); frame = 0; last = null; }
    }
    previous.addEventListener("click",()=>{move(active-1,true);sync();});
    next.addEventListener("click",()=>{move(active+1,true);sync();});
    toggle.addEventListener("click",()=>{
      paused = !paused; overrideHover = !paused;
      paintControl();sync();
    });
    document.addEventListener("keydown",()=>{keyboard=true},true);
    document.addEventListener("pointerdown",()=>{keyboard=false},true);
    carousel.addEventListener("focusin",()=>{
      if (keyboard) {paused=true;paintControl();sync();}
    });
    carousel.addEventListener("pointerenter",e=>{if(e.pointerType==="mouse"){hovering=true;sync();}});
    carousel.addEventListener("pointerleave",e=>{if(e.pointerType==="mouse"){hovering=false;overrideHover=false;sync();}});
    carousel.addEventListener("keydown",e=>{
      const dest={ArrowLeft:active-1,ArrowRight:active+1,Home:0,End:slides.length-1}[e.key];
      if(dest===undefined||e.altKey||e.ctrlKey||e.metaKey||e.shiftKey)return;
      e.preventDefault(); paused=true;paintControl();move(dest,true);sync();
    });
    carousel.addEventListener("touchstart",e=>{
      const t=e.touches[0];
      touch=e.touches.length===1?{id:t.identifier,x:t.clientX,y:t.clientY}:null;
      sync();
    },{passive:true});
    carousel.addEventListener("touchcancel",()=>{touch=null;sync();},{passive:true});
    carousel.addEventListener("touchend",e=>{
      if(touch) {
        const t=Array.from(e.changedTouches).find(p=>p.identifier===touch.id);
        if(t){const x=t.clientX-touch.x,y=t.clientY-touch.y;if(Math.abs(x)>48&&Math.abs(x)>Math.abs(y)*1.3)move(active+(x<0?1:-1),true);}
      }
      touch=null;sync();
    },{passive:true});
    document.addEventListener("anthrise-home-product-slide",e=>{move(Number(e.detail)||0,true);sync();});
    document.addEventListener("visibilitychange",sync);
    addEventListener("hashchange",()=>requestAnimationFrame(sync));
    reduced.addEventListener("change",e=>{if(e.matches){paused=true;paintControl();sync();}});
    const header=document.querySelector("body > header");
    if(header){
      const measure=()=>home.style.setProperty("--home-header",Math.ceil(header.getBoundingClientRect().height)+"px");
      measure();
      if("ResizeObserver" in window)new ResizeObserver(measure).observe(header);
    }
    move(0,false);paintControl();sync();
  }
  if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",init,{once:true});
  else init();
})();
