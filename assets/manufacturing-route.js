(() => {
 const nav = document.querySelector('.mfg-route');
 const header = document.querySelector('#site-header');
 const hero = document.querySelector('.mfg-hero');
 if (!nav) return;
 const links = [...nav.querySelectorAll('a[href^="#"]')];
 const sections = links.map(link => document.getElementById(link.hash.slice(1)));
 const track = nav.querySelector('ol');
 const status = nav.querySelector('[data-route-status]');
 let current = -1;
 let frame;

 function highlight(index) {
  if (current === index) return;
  current = index;
  links.forEach((link, i) => {
   link.parentElement.toggleAttribute('data-visited', i < index);
   if(i === index) link.setAttribute('aria-current','step');
   else link.removeAttribute('aria-current');
   sections[i].parentElement.toggleAttribute('data-current', i === index);
  });
  status.textContent = String(index + 1).padStart(2,'0') + ' / ' + String(links.length).padStart(2,'0');
  const bounds = track.getBoundingClientRect();
  const node = links[index].getBoundingClientRect();
  if (node.left < bounds.left || node.right > bounds.right) {
   track.scrollLeft += (node.left + node.right - bounds.left - bounds.right) / 2;
  }
 }
 function update() {
  header.toggleAttribute('data-over-hero',hero.getBoundingClientRect().bottom>header.offsetHeight);
  const baseline = nav.getBoundingClientRect().bottom + 82;
  let found = 0;
  sections.forEach((section,index) => {
   if (section.getBoundingClientRect().top <= baseline) found = index;
  });
  if (window.scrollY + innerHeight >= document.documentElement.scrollHeight - 3) found = sections.length - 1;
  highlight(found);
 }
 const schedule = () => {
  cancelAnimationFrame(frame);
  frame = requestAnimationFrame(update);
 };
 new ResizeObserver(() => {
  document.documentElement.style.setProperty('--mfg-route-height', nav.offsetHeight + 'px');
  schedule();
 }).observe(nav);
 addEventListener('scroll',schedule,{passive:true});
 addEventListener('hashchange',schedule);
 schedule();
})();
