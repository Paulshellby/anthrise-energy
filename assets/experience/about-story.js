/* About story and localized market labels. */
(() => {
 const copy = {
  "en": {
    "lines": [
      "Renewable power, ready when it’s needed.",
      "From system design to delivery.",
      "As solar and other renewables supply more of our electricity, when that power is available matters as much as how much we generate. Battery storage shifts energy from periods of surplus to times of demand, giving homes and businesses more control over when they use it.",
      "How we turn that principle into products",
      "Anthrise has around 200 people, including dedicated R&D, engineering and production teams. We develop battery storage, hybrid inverters and solar lighting around the needs of each application, then take the systems through integration, assembly and testing before delivery.",
      "R&D and engineering",
      "System design and application engineering",
      "Production",
      "Assembly, testing and dispatch",
      "16+ countries",
      "Six key export markets",
      "See how we build"
    ],
    "markets": [
      "United States",
      "Europe",
      "Latin America",
      "Australia",
      "Central Asia",
      "Southeast Asia"
    ],
    "map": "Export market globe"
  },
  "zh": {
    "lines": [
      "让清洁电力在需要时可用",
      "从系统设计到制造交付",
      "随着太阳能等可再生能源在电力供应中的比重提高，何时能用上电，与发多少电同样重要。储能把富余电量留到用电高峰或发电不足时使用，让家庭和企业更灵活地安排用电。",
      "昂旭如何把这一原理做成产品",
      "昂旭启元拥有约 200 人，设有专门的研发、工程和生产团队。我们从实际用电需求出发，开发储能系统、混合逆变器和太阳能照明产品，完成系统集成、生产装配和测试后交付。",
      "研发与工程",
      "系统设计与应用开发",
      "生产",
      "装配、测试与发运",
      "16+ 个国家",
      "六个重点出口市场",
      "了解产品制造流程"
    ],
    "markets": [
      "美国",
      "欧洲",
      "拉丁美洲",
      "澳大利亚",
      "中亚",
      "东南亚"
    ],
    "map": "出口市场地球图"
  },
  "es": {
    "lines": [
      "Energía renovable cuando se necesita.",
      "Del diseño de sistemas a la entrega.",
      "A medida que la energía solar y otras renovables aportan más electricidad, importa tanto cuándo está disponible como cuánto se genera. Las baterías guardan el excedente para cubrir los picos de demanda y los periodos de menor generación.",
      "Cómo aplicamos este principio",
      "Anthrise cuenta con unas 200 personas y equipos especializados en I+D, ingeniería y producción. Diseñamos sistemas de almacenamiento, inversores híbridos e iluminación solar según las necesidades de cada aplicación. Nos encargamos de la integración, el montaje y las pruebas antes de la entrega.",
      "I+D e ingeniería",
      "Diseño de sistemas y aplicaciones",
      "Producción",
      "Montaje, pruebas y despacho",
      "16+ países",
      "Seis mercados de exportación clave",
      "Conoce nuestro proceso de fabricación"
    ],
    "markets": [
      "Estados Unidos",
      "Europa",
      "América Latina",
      "Australia",
      "Asia Central",
      "Sudeste Asiático"
    ],
    "map": "Globo de mercados de exportación"
  },
  "ru": {
    "lines": [
      "Возобновляемая энергия тогда, когда она нужна.",
      "От проектирования до поставки.",
      "С ростом доли солнечной и другой возобновляемой энергетики важно учитывать и объём выработки, и время, когда электроэнергия доступна. Накопители сохраняют избыток энергии для часов высокого спроса и периодов низкой выработки.",
      "Как мы воплощаем этот принцип",
      "В Anthrise работает около 200 человек. У нас есть отдельные команды разработки, инженерии и производства. Мы разрабатываем системы накопления энергии, гибридные инверторы и солнечное освещение с учётом задач применения и ведём изделия от интеграции до сборки, испытаний и поставки.",
      "Разработка и инженерия",
      "Проектирование систем и решений",
      "Производство",
      "Сборка, испытания и отгрузка",
      "16+ стран",
      "Шесть ключевых экспортных рынков",
      "Как мы производим"
    ],
    "markets": [
      "США",
      "Европа",
      "Латинская Америка",
      "Австралия",
      "Центральная Азия",
      "Юго-Восточная Азия"
    ],
    "map": "Глобус экспортных рынков"
  }
};
 const section = document.querySelector('#about');
 function render() {
  const locale = window.ANTHRISE_I18N?.language || document.documentElement.lang;
  const {lines,markets,map} = copy[locale] || copy.en;
  section.querySelectorAll('[data-about-line]').forEach(node => {
   node.textContent = lines[Number(node.dataset.aboutLine)];
  });
  section.querySelectorAll('[data-market-index]').forEach(node => {
   node.textContent = markets[Number(node.dataset.marketIndex)];
  });
  section.querySelector('.earth').setAttribute('aria-label',map);
  window.dispatchEvent(new Event('anthrise:markets-localized'));
 }
 render();
 window.addEventListener('anthrise:language-ready',render);
})();
