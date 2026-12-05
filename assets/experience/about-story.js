/* About story translations for the four editorial languages. */
(() => {
 const copy = {
  "en": [
    "Clean energy for humanity’s rise.",
    "Engineered for everyday life.",
    "We believe solar power and other renewables can improve life for more people. Battery storage makes that practical. It holds the energy we generate now so homes, businesses and communities can use it when they need it.",
    "How ANTHRISE puts that into practice",
    "Anthrise brings together a team of around 200 people, including dedicated engineering, R&D and production teams. We develop energy storage systems, hybrid inverters and solar lighting, and take them from design and integration through assembly, testing and delivery.",
    "R&D",
    "System design and application engineering",
    "Manufacturing",
    "Assembly, testing and dispatch",
    "16+ countries",
    "United States · Europe · Latin America · Australia · Central Asia · Southeast Asia",
    "See how we build"
  ],
  "zh": [
    "以清洁能源，助人类向上。",
    "以工程实践，让电力服务日常。",
    "我们相信，太阳能和其他可再生能源能让更多人过上更好的生活。储能把当下发出的电存起来，让家庭、企业和社区在需要时用得上。",
    "昂旭如何把愿景做成产品",
    "昂旭启元拥有约 200 人的团队，设有专门的研发工程与生产团队。我们围绕储能、混合逆变器和太阳能照明开展系统设计与集成，并负责生产装配、测试与交付。",
    "研发",
    "系统设计与应用开发",
    "生产",
    "装配、测试与发运",
    "16+ 个国家",
    "美国 · 欧洲 · 拉丁美洲 · 澳大利亚 · 中亚 · 东南亚",
    "了解产品如何做出来"
  ],
  "es": [
    "Energía limpia para el progreso humano.",
    "Diseñada para la vida diaria.",
    "Creemos que la energía solar y otras renovables pueden mejorar la vida de más personas. Las baterías almacenan la energía generada hoy para que hogares, empresas y comunidades la usen cuando la necesiten.",
    "Cómo lo llevamos a la práctica",
    "Anthrise cuenta con un equipo de unas 200 personas, con áreas dedicadas de ingeniería, I+D y producción. Desarrollamos sistemas de almacenamiento, inversores híbridos e iluminación solar, del diseño y la integración al montaje, las pruebas y la entrega.",
    "I+D",
    "Diseño de sistemas y aplicaciones",
    "Fabricación",
    "Montaje, pruebas y despacho",
    "Más de 16 países",
    "Estados Unidos · Europa · América Latina · Australia · Asia Central · Sudeste Asiático",
    "Así fabricamos"
  ],
  "ru": [
    "Чистая энергия для развития человечества.",
    "Инженерия для повседневной жизни.",
    "Солнечная энергия и другие возобновляемые источники могут улучшить жизнь людей. Аккумуляторы сохраняют выработанную энергию, чтобы дома, предприятия и сообщества могли использовать её тогда, когда она нужна.",
    "Как ANTHRISE воплощает эту идею",
    "В Anthrise работает около 200 человек. Отдельные команды инженерии, разработки и производства ведут проекты по накопителям, гибридным инверторам и солнечному освещению от проектирования до сборки, испытаний и поставки.",
    "Разработка",
    "Проектирование систем и применений",
    "Производство",
    "Сборка, испытания и отгрузка",
    "Более 16 стран",
    "США · Европа · Латинская Америка · Австралия · Центральная Азия · Юго-Восточная Азия",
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
