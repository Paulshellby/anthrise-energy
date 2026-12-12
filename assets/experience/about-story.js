/* About story and localized market labels. */
(() => {
 const copy = {
  "en": {
    "lines": [
      "Designing for the hours solar can’t cover",
      "From energy demand to field-ready systems",
      "Solar generation and electricity demand rarely peak at the same time. Storage shifts surplus generation into high-demand hours. The inverter determines how that stored energy is converted and delivered when the load calls for it.",
      "From load profile to production line",
      "Anthrise brings together around 200 people across dedicated R&D, engineering and production teams. We begin with the load and installation conditions, then design and integrate the battery, inverter or solar lighting system. Assembly and functional testing follow before the product is handed over for deployment.",
      "Application engineering",
      "Load profiles, sizing and integration",
      "Production and testing",
      "Assembly, functional checks and delivery",
      "Nearly 100 countries across major markets",
      "Explore geographic regions on the globe",
      "See how we build",
      "The engineering principle",
      "Pause globe rotation",
      "Start globe rotation"
    ],
    "markets": [
      "North America",
      "Europe",
      "Latin America",
      "Oceania",
      "Central Asia",
      "Southeast Asia",
      "Africa",
      "Gulf region",
      "East Asia",
      "South Asia"
    ],
    "map": "Geographic globe",
    "locations": [
      "Locate a country or region",
      "Choose a geographic location",
      "Regional view"
    ]
  },
  "zh": {
    "lines": [
      "为光伏出力以外的时段设计",
      "从用电需求到现场交付",
      "光伏出力和用电负荷的峰值往往错开。储能把富余电量移到需求高峰，逆变器则决定电池侧的直流电如何转换为负载需要的交流电。容量、功率和控制策略需要结合实际工况一起设计。",
      "从负荷曲线走到产线",
      "昂旭启元约有 200 人，设有独立的研发、工程和生产团队。我们从负荷、安装条件和使用场景出发，完成储能、混合逆变器和太阳能照明的方案设计与系统集成，再通过装配和功能测试把方案落实到交付。",
      "应用工程",
      "负荷分析、容量选型与系统集成",
      "生产与测试",
      "装配、功能检验和项目交付",
      "覆盖主流市场近 100 个国家",
      "在地球上按地理位置浏览",
      "了解产品制造流程",
      "工程原理",
      "暂停地球旋转",
      "开始地球旋转"
    ],
    "markets": [
      "北美",
      "欧洲",
      "拉丁美洲",
      "大洋洲",
      "中亚",
      "东南亚",
      "非洲",
      "海湾地区",
      "东亚",
      "南亚"
    ],
    "map": "全球地理热点",
    "locations": [
      "定位国家或地区",
      "选择地理位置",
      "区域概览"
    ]
  },
  "es": {
    "lines": [
      "Energía para las horas en que el sol no alcanza",
      "De la demanda eléctrica a la puesta en servicio",
      "La generación solar y el consumo rara vez alcanzan su máximo al mismo tiempo. Las baterías trasladan el excedente a las horas de mayor demanda. El inversor convierte y entrega esa energía cuando la carga la necesita.",
      "Del perfil de consumo a la línea de producción",
      "Anthrise cuenta con unas 200 personas y equipos especializados en I+D, ingeniería y producción. Partimos de la carga y las condiciones de instalación para diseñar e integrar sistemas de almacenamiento, inversores híbridos e iluminación solar. El montaje y las pruebas funcionales preceden a la entrega.",
      "Ingeniería de aplicaciones",
      "Análisis de cargas, dimensionamiento e integración",
      "Producción y pruebas",
      "Montaje, verificación funcional y entrega",
      "Presencia en casi 100 países de los principales mercados",
      "Explore las regiones geográficas en el globo",
      "Conoce cómo fabricamos",
      "El principio técnico",
      "Pausar la rotación del globo",
      "Iniciar la rotación del globo"
    ],
    "markets": [
      "Norteamérica",
      "Europa",
      "América Latina",
      "Oceanía",
      "Asia Central",
      "Sudeste Asiático",
      "África",
      "Región del Golfo",
      "Asia Oriental",
      "Asia Meridional"
    ],
    "map": "Globo geográfico",
    "locations": [
      "Localizar un país o región",
      "Elegir una ubicación geográfica",
      "Vista regional"
    ]
  },
  "ru": {
    "lines": [
      "Энергия в часы, когда солнца недостаточно",
      "От профиля потребления до поставки системы",
      "Пики солнечной выработки и потребления редко совпадают. Накопитель переносит избыток энергии на часы повышенного спроса, а инвертор преобразует и подаёт её в соответствии с нагрузкой.",
      "От расчёта нагрузки до серийной сборки",
      "В Anthrise работает около 200 человек. Команды разработки, инженерии и производства анализируют нагрузку и условия монтажа, проектируют и интегрируют накопители, гибридные инверторы и солнечное освещение. Перед поставкой изделия проходят сборку и функциональные испытания.",
      "Прикладная инженерия",
      "Анализ нагрузки, подбор и интеграция",
      "Производство и испытания",
      "Сборка, проверка функций и поставка",
      "Охват основных рынков почти в 100 странах",
      "Географические регионы на глобусе",
      "Как мы производим",
      "Инженерный принцип",
      "Приостановить вращение глобуса",
      "Запустить вращение глобуса"
    ],
    "markets": [
      "Северная Америка",
      "Европа",
      "Латинская Америка",
      "Океания",
      "Центральная Азия",
      "Юго-Восточная Азия",
      "Африка",
      "Регион Персидского залива",
      "Восточная Азия",
      "Южная Азия"
    ],
    "map": "Географический глобус",
    "locations": [
      "Найти страну или регион",
      "Выбрать географическое положение",
      "Обзор региона"
    ]
  }
};
 const section = document.querySelector('#about');
 function render() {
  const locale = (window.ANTHRISE_I18N?.language || document.documentElement.lang).split('-')[0];
  const {lines,markets,map,locations} = copy[locale] || copy.en;
  section.querySelectorAll('[data-about-line]').forEach(node => {
   node.textContent = lines[Number(node.dataset.aboutLine)];
  });
  
  section.querySelector('.earth').setAttribute('aria-label',map);
  window.ANTHRISE_GLOBE_COPY={locale,markets,locations};
  window.dispatchEvent(new Event('anthrise:markets-localized'));
 }
 render();
 window.addEventListener('anthrise:language-ready',render);
})();
