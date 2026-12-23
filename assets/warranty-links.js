(() => {
const paths = {"en": "/warranty-policy.html", "zh": "/warranty-policy-zh.html", "es": "/warranty-policy-es.html", "ru": "/warranty-policy-ru.html"}, labels = {"en": "Warranty Policy", "zh": "质保政策", "es": "Política de garantía", "ru": "Гарантийная политика"};
function sync() {document.querySelectorAll('footer.anthrise-warranty-footer > a[data-warranty-link]').forEach(a=>a.parentElement.remove());document.querySelectorAll('footer a[data-warranty-link]').forEach(a=>a.remove());const code=(window.ANTHRISE_I18N?.language || document.documentElement.lang || 'en').split('-')[0];const lang=paths[code]?code:'en';document.querySelectorAll('a[data-warranty-link]').forEach(a=>{a.href=paths[lang];a.textContent=labels[lang];a.lang=lang;});}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',sync,{once:true});else sync();
window.addEventListener('anthrise:language-ready',sync);
new MutationObserver(sync).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});
})();
