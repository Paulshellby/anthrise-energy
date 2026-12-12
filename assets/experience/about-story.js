/* About story and localized market labels. */
(() => {
 const copy = {
 "en": {
  "lines": [
   "Designing for the hours solar can’t cover",
   "From energy demand to field-ready systems",
   "Solar generation and electricity demand rarely peak at the same time. Storage shifts surplus generation into high-demand hours. The inverter determines how that stored energy is converted and delivered when the load calls for it.",
   "From load profile to product selection",
   "We start with your loads, installation conditions and backup needs. From Shenzhen, we coordinate product selection and supply for battery storage, inverters and solar lighting.",
   "Application engineering",
   "Load profiles, sizing and integration",
   "Supply and documentation",
   "Model specifications and delivery planning",
   "Explore application markets",
   "Explore geographic regions on the globe",
   "See how we build",
   "The engineering principle",
   "Pause globe rotation",
   "Start globe rotation"
  ],
  "markets": [
   "United States",
   "Europe",
   "Latin America",
   "Australia",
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
   "从负载分析到产品选型",
   "我们从你的负载、安装环境与备电需求出发，在深圳协调储能电池、逆变器及太阳能照明的选型与供货。",
   "应用工程",
   "负荷分析、容量选型与系统集成",
   "供货与技术资料",
   "型号规格与交付计划",
   "浏览应用市场",
   "在地球上按地理位置浏览",
   "了解产品制造流程",
   "工程原理",
   "暂停地球旋转",
   "开始地球旋转"
  ],
  "markets": [
   "美国",
   "欧洲",
   "拉丁美洲",
   "澳大利亚",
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
   "De la demanda a la selección del equipo",
   "Partimos de sus cargas, las condiciones de instalación y las necesidades de respaldo. Desde Shenzhen coordinamos la selección y el suministro de baterías, inversores e iluminación solar.",
   "Ingeniería de aplicaciones",
   "Análisis de cargas, dimensionamiento e integración",
   "Suministro y documentación",
   "Especificaciones y planificación de la entrega",
   "Explore los mercados de aplicación",
   "Explore las regiones geográficas en el globo",
   "Conoce cómo fabricamos",
   "El principio técnico",
   "Pausar la rotación del globo",
   "Iniciar la rotación del globo"
  ],
  "markets": [
   "Estados Unidos",
   "Europa",
   "América Latina",
   "Australia",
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
   "От графика нагрузки к подбору оборудования",
   "Мы учитываем нагрузку, условия монтажа и требования к резерву. Из Шэньчжэня координируем подбор и поставку накопителей, инверторов и солнечных светильников.",
   "Прикладная инженерия",
   "Анализ нагрузки, подбор и интеграция",
   "Поставка и документация",
   "Характеристики и планирование поставки",
   "Обзор рынков применения",
   "Географические регионы на глобусе",
   "Как мы производим",
   "Инженерный принцип",
   "Приостановить вращение глобуса",
   "Запустить вращение глобуса"
  ],
  "markets": [
   "США",
   "Европа",
   "Латинская Америка",
   "Австралия",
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
