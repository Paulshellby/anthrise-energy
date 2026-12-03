/* About story translations for the four editorial languages. */
(() => {
 const copy = {
  "en": [
    "Clean energy for humanity’s rise.",
    "Engineered for everyday life.",
    "We believe solar power and other renewables can improve life for more people. Battery storage makes that practical. It holds the energy we generate now so homes, businesses and communities can use it when they need it.",
    "How ANTHRISE puts that into practice",
    "We bring research, manufacturing and sales together. We design battery storage, hybrid inverters and lighting around real needs, test how the systems work together, and help installers, distributors and project teams put them to use.",
    "R&D",
    "System design and application engineering",
    "Manufacturing",
    "Assembly, testing and dispatch",
    "16+ markets",
    "Serving installers, distributors and project teams",
    "See how we build"
  ],
  "zh": [
    "以清洁能源，助人类向上。",
    "以工程实践，让电力服务日常。",
    "我们相信，太阳能和其他可再生能源能让更多人过上更好的生活。储能把当下发出的电存起来，让家庭、企业和社区在需要时用得上。",
    "昂旭如何把愿景做成产品",
    "我们把研发、生产与销售做在一起。围绕实际用电需求，设计电池储能、混合逆变器和照明产品，验证系统之间如何配合，再与安装商、经销商和项目团队一起把方案用到现场。",
    "研发",
    "系统设计与应用开发",
    "生产",
    "装配、测试与发运",
    "16+ 个市场",
    "服务安装商、经销商与项目团队",
    "了解产品如何做出来"
  ],
  "es": [
    "Energía limpia para el progreso humano.",
    "Diseñada para la vida diaria.",
    "Creemos que la energía solar y otras renovables pueden mejorar la vida de más personas. Las baterías almacenan la energía generada hoy para que hogares, empresas y comunidades la usen cuando la necesiten.",
    "Cómo lo llevamos a la práctica",
    "Integramos investigación, fabricación y ventas. Diseñamos sistemas de almacenamiento, inversores híbridos e iluminación para necesidades reales, comprobamos cómo funcionan juntos y ayudamos a instaladores, distribuidores y equipos de proyecto a ponerlos en servicio.",
    "I+D",
    "Diseño de sistemas y aplicaciones",
    "Fabricación",
    "Montaje, pruebas y despacho",
    "Más de 16 mercados",
    "Apoyo a instaladores, distribuidores y proyectos",
    "Así fabricamos"
  ],
  "ru": [
    "Чистая энергия для развития человечества.",
    "Инженерия для повседневной жизни.",
    "Солнечная энергия и другие возобновляемые источники могут улучшить жизнь людей. Аккумуляторы сохраняют выработанную энергию, чтобы дома, предприятия и сообщества могли использовать её тогда, когда она нужна.",
    "Как ANTHRISE воплощает эту идею",
    "Мы объединяем разработку, производство и продажи. Проектируем накопители, гибридные инверторы и освещение под реальные задачи, проверяем их совместную работу и помогаем монтажникам, дистрибьюторам и проектным командам внедрять решения.",
    "Разработка",
    "Проектирование систем и применений",
    "Производство",
    "Сборка, испытания и отгрузка",
    "Более 16 рынков",
    "Поддержка монтажников, дистрибьюторов и проектов",
    "Как мы производим"
  ]
};
 function render(){
  const locale=window.ANTHRISE_I18N?.language || document.documentElement.lang;
  const lines=copy[locale] || copy.en;
  document.querySelectorAll("[data-about-line]").forEach(node=>{node.textContent=lines[Number(node.dataset.aboutLine)];});
 }
 render();
 window.addEventListener("anthrise:language-ready",render);
})();
