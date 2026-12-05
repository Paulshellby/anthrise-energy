(() => {
  const palettes = {
    GUARD: ['#101e2c', '#235361', '#b7d8d6'],
    BLOOM: ['#172a28', '#4f6d53', '#cedbbb'],
    ROAM: ['#302927', '#845d36', '#e9ce9c'],
    BEAM: ['#142838', '#375d76', '#c4d8e1'],
  };
  const labels = {
    en: ['Smart Lighting', 'Collections', 'View product details', 'Previous light', 'Next light', 'Pause slideshow', 'Play slideshow'],
    zh: ['智能照明', '返回产品分类', '查看产品详情', '上一款灯具', '下一款灯具', '暂停轮播', '播放轮播'],
    es: ['Iluminación inteligente', 'Colecciones', 'Ver detalles del producto', 'Luminaria anterior', 'Siguiente luminaria', 'Pausar carrusel', 'Reproducir carrusel'],
    ru: ['Умное освещение', 'Коллекции', 'Подробнее о продукте', 'Предыдущий светильник', 'Следующий светильник', 'Пауза карусели', 'Запустить карусель'],
  };
  const el = (tag, className) => {
    const node = document.createElement(tag);
    if (className) node.className = className;
    return node;
  };

  window.createLightingShowroom = (root, products, reduced) => {
    const pictures = root.querySelector('.lighting-track');
    const stage = root.querySelector('.lighting-stage');
    const info = root.querySelector('.lighting-readout');
    const heading = info.querySelector('h3');
    const code = info.querySelector('.lighting-code');
    const specs = info.querySelector('dl');
    const details = info.querySelector('a');
    const play = root.querySelector('[data-lighting-play]');
    const previous = root.querySelector('[data-lighting-prev]');
    const next = root.querySelector('[data-lighting-next]');
    const counter = root.querySelector('.lighting-counter');
    const catalogue = window.ANTHRISE_LIGHTING_SPECS || {};
    const hoverPointer = matchMedia('(hover: hover) and (pointer: fine)');
    if (!products.length) return {setOpen() {}};

    let current = 0;
    let running = !reduced.matches;
    let timer;
    let drag;
    let swipeClickPointer;
    let activateMotion;

    const locale = () => window.ANTHRISE_I18N?.language || document.documentElement.lang.split('-')[0];
    const local = values => values?.[['en', 'zh', 'es', 'ru'].indexOf(locale())] || values?.[0] || '';
    const text = value => window.ANTHRISE_I18N?.t(value) || value;
    function href(product) {
      const lang = locale();
      const url = new URL(product.href, location.href);
      if (labels[lang]) url.pathname = url.pathname.replace(/-en\.html$/, '-' + lang + '.html');
      if (lang) url.searchParams.set('lang', lang);
      return url.pathname + url.search;
    }

    const cards = products.map(product => {
      const card = el('a', 'lighting-product');
      card.dataset.lightingId = product.id;
      card.draggable = false;
      const img = el('img');
      img.alt = '';
      img.draggable = false;
      img.decoding = 'async';
      card.append(img);
      card.addEventListener('click', event => {
        if (swipeClickPointer !== undefined && (event.pointerId === undefined || event.pointerId === swipeClickPointer) && event.detail) {
          event.preventDefault();
          swipeClickPointer = undefined;
        }
      });
      return card;
    });
    pictures.append(...cards);

    function schedule() {
      clearTimeout(timer);
      if (!running || root.hidden || document.hidden || (hoverPointer.matches && stage.matches(':hover')) || (root.contains(document.activeElement) && document.activeElement !== root && document.activeElement !== play)) return;
      timer = setTimeout(() => select(current + 1, false), 5200);
    }

    function render() {
      const language = locale();
      const copy = labels[language] || labels.en.map(text);
      const item = products[current];
      const data = catalogue[item.id];
      const translateName = product => product.names?.[language] || (language === 'zh' ? catalogue[product.id]?.zh || product.name : text(product.name));
      const [sky, wall, floor] = palettes[item.code.split('-')[2]] || palettes.GUARD;
      root.style.setProperty('--light-sky', sky);
      root.style.setProperty('--light-wall', wall);
      root.style.setProperty('--light-floor', floor);
      root.querySelector('h2').textContent = copy[0];
      root.querySelector('.lighting-back').textContent = '← ' + copy[1];
      previous.setAttribute('aria-label', copy[3]);
      next.setAttribute('aria-label', copy[4]);
      play.setAttribute('aria-label', running ? copy[5] : copy[6]);
      play.setAttribute('aria-pressed', String(running));
      play.textContent = running ? 'Ⅱ' : '▶';
      counter.textContent = (current + 1) + ' / ' + products.length;
      heading.textContent = translateName(item);
      code.textContent = item.code;
      details.textContent = copy[2] + ' ↗';
      details.href = href(item);
      specs.replaceChildren(...(data?.specs || []).map(({label, value}) => {
        const node = el('div');
        const dt = el('dt');
        dt.textContent = text(local(label));
        const dd = el('dd');
        dd.textContent = local(value);
        node.append(dt, dd);
        return node;
      }));
      specs.hidden = !specs.childElementCount;

      cards.forEach((card, i) => {
        const half = Math.floor(products.length / 2);
        const offset = (i - current + products.length + half) % products.length - half;
        const visible = Math.abs(offset) < 2;
        card.style.setProperty('--offset', offset);
        card.dataset.visible = String(visible);
        card.dataset.active = String(offset === 0);
        card.inert = !visible;
        card.tabIndex = offset === 0 ? 0 : -1;
        if (visible) {
          const product = products[i];
          const img = card.firstElementChild;
          if (!img.hasAttribute('src')) img.src = '/assets/experience/lighting-studio/' + product.id + '-1.webp';
          card.href = href(product);
          card.setAttribute('aria-label', translateName(product));
        }
      });
    }

    function select(i, manual = true) {
      if (manual) running = false;
      current = (i + products.length) % products.length;
      render();
      schedule();
    }

    previous.addEventListener('click', () => select(current - 1));
    next.addEventListener('click', () => select(current + 1));
    play.addEventListener('click', () => {
      running = !running;
      render();
      schedule();
    });
    stage.addEventListener('pointerdown', event => {
      if (!event.isPrimary || event.button !== 0) return;
      swipeClickPointer = undefined;
      clearTimeout(timer);
      drag = {id: event.pointerId, x: event.clientX, y: event.clientY};
    });
    stage.addEventListener('pointermove', event => {
      if (drag?.id !== event.pointerId || stage.hasPointerCapture(event.pointerId)) return;
      const x = Math.abs(event.clientX - drag.x);
      const y = Math.abs(event.clientY - drag.y);
      if (x > 12 && x > y) stage.setPointerCapture(event.pointerId);
    });
    stage.addEventListener('pointerup', event => {
      if (drag?.id !== event.pointerId) return;
      const dx = event.clientX - drag.x;
      const dy = event.clientY - drag.y;
      drag = undefined;
      if (Math.abs(dx) > 38 && Math.abs(dx) > Math.abs(dy)) {
        swipeClickPointer = event.pointerId;
        select(current - Math.sign(dx));
      } else {
        schedule();
      }
    });
    stage.addEventListener('pointercancel', () => {drag = undefined; schedule();});
    stage.addEventListener('mouseenter', schedule);
    stage.addEventListener('mouseleave', schedule);
    root.addEventListener('focusin', schedule);
    root.addEventListener('focusout', () => queueMicrotask(schedule));
    root.addEventListener('keydown', event => {
      const direction = {ArrowLeft: -1, ArrowRight: 1}[event.key];
      if (direction) {
        event.preventDefault();
        select(current + direction);
        if (event.target.closest('.lighting-product')) cards[current].focus();
      } else if (event.key === 'Escape') {
        location.hash = 'products';
      }
    });
    reduced.addEventListener('change', () => {
      if (reduced.matches) running = false;
      if (!root.hidden) render();
      schedule();
    });
    document.addEventListener('visibilitychange', schedule);
    window.addEventListener('anthrise:language-ready', () => {
      if (!root.hidden) render();
    });

    return {
      setOpen(open) {
        if (open === !root.hidden) return;
        cancelAnimationFrame(activateMotion);
        root.classList.remove('lighting-ready');
        root.hidden = !open;
        if (open) {
          root.scrollTop = 0;
          render();
          root.focus({preventScroll: true});
          activateMotion = requestAnimationFrame(() => {
            activateMotion = requestAnimationFrame(() => root.classList.add('lighting-ready'));
          });
        }
        schedule();
      },
    };
  };
})();
