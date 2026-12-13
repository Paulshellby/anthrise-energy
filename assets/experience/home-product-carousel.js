/* Home's three product environments move horizontally on deliberate input only. */
(() => {
  function init() {
    const carousel = document.querySelector(".homeCarousel");
    if (!carousel || carousel.dataset.ready) return;
    const slides = Array.from(carousel.querySelectorAll(".homeTrack > .homeScene"));
    const dots = Array.from(carousel.querySelectorAll(".homeCarouselDot"));
    const status = carousel.querySelector(".homeCarouselStatus");
    if (slides.length !== 3 || dots.length !== slides.length) return;
    carousel.dataset.ready = "true";
    let active = 0, touch = null;
    function move(next, announce = true) {
      const target = (next + slides.length) % slides.length;
      if (target !== active && slides[active].contains(document.activeElement)) {
        dots[target].focus({preventScroll:true});
      }
      active = target;
      carousel.style.setProperty("--home-index",String(active));
      const pane = slides[active];
      slides.forEach((slide, i) => {
        slide.inert = i !== active;
        slide.setAttribute("aria-hidden", String(i !== active));
        slide.classList.toggle("moving", i === active);
      });
      dots.forEach((dot, i) => dot.setAttribute("aria-pressed", String(i === active)));
      if (announce && status) status.textContent = pane.getAttribute("aria-label");
    }
    carousel.querySelector(".homeCarouselPrev").addEventListener("click", () => move(active - 1));
    carousel.querySelector(".homeCarouselNext").addEventListener("click", () => move(active + 1));
    dots.forEach((dot, i) => dot.addEventListener("click", () => move(i)));
    carousel.addEventListener("keydown", event => {
      const next = {ArrowLeft: active - 1, ArrowRight: active + 1, Home: 0, End: slides.length - 1}[event.key];
      if (next === undefined || event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
      event.preventDefault();
      move(next);
      if (dots.includes(document.activeElement)) dots[active].focus({preventScroll:true});
    });
    carousel.addEventListener("touchstart", event => {
      const t=event.touches[0];
      touch=event.touches.length===1 ? {id:t.identifier,x:t.clientX,y:t.clientY} : null;
    },{passive:true});
    carousel.addEventListener("touchcancel", () => {touch=null}, {passive:true});
    carousel.addEventListener("touchend", event => {
      if (!touch) return;
      const t=Array.from(event.changedTouches).find(input => input.identifier===touch.id);
      if (t) {
        const x=t.clientX-touch.x, y=t.clientY-touch.y;
        if (Math.abs(x)>55 && Math.abs(x)>Math.abs(y)*1.3) move(active+(x<0?1:-1));
      }
      touch=null;
    },{passive:true});
    document.addEventListener("anthrise-home-product-slide", event => move(Number(event.detail) || 0));
    move(0,false);
  }
  if(document.readyState==="loading") document.addEventListener("DOMContentLoaded",init,{once:true});
  else init();
})();
