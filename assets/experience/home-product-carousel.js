/* Home-only slide rotation. The same clock drives the timeline and the active scene. */
(() => {
  function init() {
    const home = document.getElementById("home");
    const carousel = home?.querySelector(".homeCarousel");
    if (!carousel || carousel.dataset.ready) return;
    const track = carousel.querySelector(".homeTrack");
    const slides = Array.from(track?.querySelectorAll(":scope > .homeScene") || []);
    const meters = Array.from(carousel.querySelectorAll(".homeCarouselMeter"));
    const toggle = carousel.querySelector(".homeCarouselPause");
    const status = carousel.querySelector(".homeCarouselStatus");
    if (slides.length < 2 || meters.length !== slides.length || !toggle) return;
    carousel.dataset.ready = "true";
    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    const ms = 6000;
    let active = 0, touch = null, paused = reduced.matches, keyboardFocus = false;
    let spent = 0, last = null, frame = 0;
    let keyboard = false, mouse = null;
    let wrapping = false, wrapTimer = 0;
    function setPhysicalIndex(index) {carousel.style.setProperty("--home-track-index", String(index));}
    function withoutTransition(update) {
      track.classList.add("is-loop-reset");
      update();
      // Commit the identical visual position before reenabling transitions.
      track.getBoundingClientRect();
      track.classList.remove("is-loop-reset");
    }
    function finishWrap() {
      if (!wrapping) return;
      wrapping = false; clearTimeout(wrapTimer);
      withoutTransition(()=>{
        slides.forEach(slide=>slide.style.removeProperty("order"));
        setPhysicalIndex(active);
      });
    }
    track.addEventListener("transitionend",event=>{
      if(event.target===track&&event.propertyName==="transform") finishWrap();
    });
    function isHome() {
      const hash = location.hash.slice(1);
      return !home.hidden && (!hash || hash === "home" || hash === "storage-range");
    }
    function running() {
      return !paused && !document.hidden && isHome() && !keyboardFocus && !touch && !mouse;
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
      // Use the original scene nodes, not duplicate slides or duplicate ids.
      // At either boundary, temporarily move just the destination to the
      // adjacent physical slot; the current scene remains pixel-aligned.
      finishWrap();
      const dest = ((position % slides.length) + slides.length) % slides.length;
      const forwardWrap = active===slides.length-1 && position===slides.length && !reduced.matches;
      const backwardWrap = active===0 && position===-1 && !reduced.matches;
      if(forwardWrap||backwardWrap) {
        wrapping=true;
        withoutTransition(()=>{
          slides[dest].style.order=forwardWrap?"1":"-1";
          setPhysicalIndex(forwardWrap?slides.length-2:1);
        });
      }
      const moveFocus = dest !== active && slides[active].contains(document.activeElement);
      active = dest; spent = 0; last = null;
      carousel.style.setProperty("--home-index", String(active));
      setPhysicalIndex(forwardWrap?slides.length-1:backwardWrap?0:active);
      if(wrapping) wrapTimer=setTimeout(finishWrap,1500);
      slides.forEach((slide, i) => {
        slide.inert = i !== active;
        slide.setAttribute("aria-hidden", String(i !== active));
        slide.classList.toggle("moving", i === active);
      });
      if (moveFocus) (manual && keyboard ? slides[active].querySelector('a[href]') || toggle : toggle).focus({preventScroll:true});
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
    toggle.addEventListener("click",()=>{
      paused = !paused;
      paintControl();sync();
    });
    document.addEventListener("keydown",()=>{keyboard=true},true);
    document.addEventListener("pointerdown",()=>{keyboard=false;keyboardFocus=false;sync()},true);
    carousel.addEventListener("focusin",()=>{
      if (keyboard) {keyboardFocus=true;sync();}
    });
    carousel.addEventListener("focusout",()=>requestAnimationFrame(()=>{if(!carousel.contains(document.activeElement)){keyboardFocus=false;sync();}}));
    carousel.addEventListener("keydown",e=>{
      const dest={ArrowLeft:active-1,ArrowRight:active+1,Home:0,End:slides.length-1}[e.key];
      if(dest===undefined||e.altKey||e.ctrlKey||e.metaKey||e.shiftKey)return;
      e.preventDefault(); move(dest,true);sync();
    });
    // Mouse swipes are deliberately separate from the existing touch handlers.
    const mouseInteractive='a,button,input,select,textarea,label,summary,[role="button"],[role="link"],[tabindex],[contenteditable]';
    let eatMouseClickUntil=0;
    carousel.addEventListener("pointerdown",e=>{
      if(e.pointerType!=="mouse"||e.button!==0||!e.isPrimary)return;
      eatMouseClickUntil=0;
      if(e.defaultPrevented||e.altKey||e.ctrlKey||e.metaKey||e.shiftKey||!isHome()||
         e.target.closest(mouseInteractive)||!e.target.closest(".homeStage"))return;
      mouse={id:e.pointerId,x:e.clientX,y:e.clientY,axis:null};
      sync();
    });
    function endMouse(e,commit){
      if(!mouse||(e&&e.pointerId!==mouse.id))return;
      const state=mouse;mouse=null;
      carousel.classList.remove("is-mouse-dragging");
      if(commit&&state.axis!=="y"){
        const dx=e.clientX-state.x,dy=e.clientY-state.y;
        if(Math.abs(dx)>=52&&Math.abs(dx)>Math.abs(dy)*1.35){
          eatMouseClickUntil=performance.now()+180;
          move(active+(dx<0?1:-1),true);
        }
      }
      sync();
    }
    addEventListener("pointermove",e=>{
      if(!mouse||e.pointerId!==mouse.id)return;
      if(!(e.buttons&1)){endMouse(e,false);return}
      if(mouse.axis)return;
      const dx=Math.abs(e.clientX-mouse.x),dy=Math.abs(e.clientY-mouse.y);
      if(dy>=13&&dy>=dx*1.28){mouse.axis="y";return}
      if(dx<12||dx<=dy*1.25)return;
      mouse.axis="x";
      carousel.classList.add("is-mouse-dragging");
      try{carousel.setPointerCapture(e.pointerId)}catch{}
    },{passive:true});
    addEventListener("pointerup",e=>endMouse(e,true),{passive:true});
    addEventListener("pointercancel",e=>endMouse(e,false),{passive:true});
    carousel.addEventListener("lostpointercapture",e=>endMouse(e,false));
    addEventListener("blur",()=>endMouse(null,false));
    carousel.addEventListener("dragstart",e=>{if(mouse)e.preventDefault()});
    carousel.addEventListener("click",e=>{
      if(e.detail>0&&performance.now()<eatMouseClickUntil){
        eatMouseClickUntil=0;e.preventDefault();e.stopImmediatePropagation();
      }
    },true);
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
    reduced.addEventListener("change",e=>{if(e.matches)finishWrap();paused=e.matches;paintControl();sync();});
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
