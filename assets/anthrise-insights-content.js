window.ANTHRISE_INSIGHTS = (() => {
  const topics = [
    {slug:"backup-battery-sizing",sources:[
      {label:"California Air Resources Board · Residential Backup Power Tool",url:"https://ww2.arb.ca.gov/capp/cst/tch/welcome-to-the-zero-emissions-residential-backup-power-tool"},
      {label:"Schneider Electric · Conext SW installation guide, battery sizing worksheet",url:"https://solar.se.com/us/wp-content/uploads/sites/7/2021/10/SW-NA_Installation-Guide_975-0639-01-03_Rev-3_ENG.pdf#page=53"}]},
    {slug:"solar-output-by-site-and-season",sources:[
      {label:"National Laboratory of the Rockies · PVWatts results guidance",url:"https://pvwatts.nlr.gov/docs/help_results_interpret.php"},
      {label:"National Laboratory of the Rockies · SAM system design reference",url:"https://samrepo.nlr.gov/help/pvwatts_system_design.html"}]},
    {slug:"48v-battery-inverter-compatibility",sources:[
      {label:"Victron Energy · Official Dyness integration example",url:"https://www.victronenergy.com/live/battery_compatibility%3Adyness"},
      {label:"Victron Energy · Cerbo GX hardware and BMS connection guidance",url:"https://www.victronenergy.co.uk/media/pg/Cerbo_GX/en/connecting-victron-products.html"}]}
  ];
  const copy = {
    en:[
      ["Backup planning","How to size a backup battery for essential loads","Use outage duration, measured loads and inverter limits before choosing a battery capacity.",[
        ["Start with what must stay on","List the loads you need during an outage, not the whole electricity bill. Record each load’s running power and estimated hours. Use measured energy over a day for cycling loads such as refrigerators rather than assuming the nameplate power runs nonstop."],
        ["Calculate energy and check power separately","For illustration, an average 400 W over 8 hours uses 3.2 kWh AC. With 80% of nominal battery capacity available and 90% inverter efficiency, 3.2 ÷ (0.80 × 0.90) ≈ 4.45 kWh nominal, before extra margin for standby draw, temperature or ageing. If a datasheet already states usable capacity, don’t subtract the same reserve twice. Separately check simultaneous running power, startup surge (including duration) and the battery’s discharge limits."],
        ["Ask for a system-level quote","Share the load list, target hours and existing inverter model. Check whether PV can recharge during an outage on that particular system; ordinary grid-tied PV is not itself backup. For a first conservative estimate, omit PV recharge. Ask the installer to confirm protection, changeover and outage operation."]]],
      ["Solar planning","Why solar output changes by site and season","The same PV array can deliver different monthly energy on two roofs, even within one city.",[
        ["Roof geometry and weather both matter","Rated kWp describes the array, not its monthly generation. Compare roof tilt and orientation, local irradiance and shading from trees, buildings or adjacent rows. Hotter cells generally produce less power at the same irradiance, while seasonal weather and shorter days can still make a cooler month generate less overall."],
        ["Compare monthly AC energy, not just the annual total","Run estimates such as PVWatts for the project location with the same array capacity, using realistic roof orientation and losses. Model separate roof planes when relevant. Compare monthly AC kWh, especially the lowest-output months; a weather-year model is not a forecast for a particular storm or an assessment of every local obstruction."],
        ["Match generation to the job","For bill savings, compare generation timing with demand and tariff periods. For outage resilience, consider the critical load and battery recharge in the weakest relevant season, including overnight and consecutive cloudy days. Give the installer the address, roof planes, obstructions and bill or load profile."]]],
      ["System compatibility","48 V battery and inverter compatibility: what to verify","A matching voltage class or CAN socket alone does not prove that a battery and inverter can work together.",[
        ["Check the electrical envelope","Compare the battery’s full operating and charge-voltage limits with the inverter’s documented battery input range. Verify charge and continuous/peak discharge current on both sides and in the proposed module count. A nominal 51.2 V label is not a substitute for that check."],
        ["Check the exact supported combination","Request the compatibility entry or written approval for the battery model, inverter model and firmware. For closed-loop control, confirm protocol, approved cable/pinout and any gateway or terminator. A CAN or RS485 connector is an interface, not proof that devices exchange the required messages."],
        ["Ask for a commissioning checklist","Before ordering, share the exact inverter model, firmware, target power and battery count. Have qualified personnel confirm manufacturer-approved limits, protection, battery status and fault reporting, and backup operation where specified. An example of support for one pairing does not transfer to another model or brand."]]]
    ],
    zh:[
      ["备电规划","家用备电电池怎么选容量？先算关键负载","先看停电多久、哪些设备必须运行，再决定容量和逆变器功率。",[
        ["先列必须不断电的设备","别直接拿整屋电费单估算。列出停电时要用的设备、运行功率和使用时长。冰箱等间歇工作的设备优先看实测用电量，别按铭牌功率乘全天。"],
        ["容量和功率分开算","示例：关键负载平均 400 W，备用 8 小时，需要 3.2 kWh 交流电。若标称容量可用 80%、逆变效率 90%，则标称容量约 3.2 ÷ (0.80 × 0.90) ≈ 4.45 kWh，尚未计待机耗电、低温和老化余量。若规格已给可用容量，不要重复扣同一项预留。再核对同时运行功率、电机启动峰值及持续时间、电池放电上限。"],
        ["让安装商按整套系统核价","提供负载清单、目标时长和现用逆变器型号。普通并网光伏不等于停电可供电；确认该系统在停电时能否用光伏充电。首轮保守估算不计光伏补电，由安装商核对保护、切换和离网运行。"]]],
      ["光伏规划","为什么不同地点和季节，光伏发电量不一样？","同样装机功率，即使在同一城市，不同屋顶的月发电量也可能不同。",[
        ["同时看屋顶和天气","组件标称 kWp 不等于每月发多少电。比较朝向、倾角、当地日照，以及树木、建筑或组件排间的遮挡。在辐照相同的情况下，电池片越热，通常输出越低；但阴雨和日照时间缩短，仍可让冷季发电更少。"],
        ["比较逐月交流电量，不只看年总量","用 PVWatts 等工具按实际地点模拟，锁定同一装机功率，再输入合理的朝向和损耗。朝向不同的屋面可分开估算。重点看低发电月份的交流 kWh；典型气象年不是某一场阴雨的预报，也不能代替现场遮挡勘测。"],
        ["按目的匹配发电曲线","省电费就对照用电时段和电价；停电备用则关注不利月份、夜间和连续阴天能不能供关键负载并为电池补电。给安装商提供地址、屋顶朝向、遮挡和账单或负载曲线。"]]],
      ["系统兼容","48 V 储能电池和逆变器兼容，要核对什么？","同为低压 48 V，或者都有 CAN 口，不代表两台设备就能配套。",[
        ["先看电压和电流边界","核对电池完整的工作及充电电压范围，是否符合逆变器电池端限制。在拟使用的模块数量下，再分别核对允许充电电流、持续与峰值放电电流。51.2 V 标称值不是兼容结论。"],
        ["核对具体型号、固件和通信","索要对应电池、逆变器型号与固件的兼容清单或书面确认。闭环通信要核对协议、原厂认可的线缆及针脚，以及是否需要网关或终端电阻。有 CAN/RS485 只说明有该接口，不保证设备能互相理解。"],
        ["下单前确认调试清单","给厂家或安装商准确的逆变器型号、固件、目标功率和模块数。由合格人员按厂家要求核查保护及工作限值、电池状态和故障上报、以及所需的备电运行。某品牌一对型号验证通过，不能类推到其他组合。"]]]],
    es:[
      ["Respaldo","Cómo dimensionar una batería de respaldo","Antes de elegir capacidad, revise la duración del corte, las cargas medidas y los límites del inversor.",[
        ["Identifique las cargas esenciales","Anote los equipos que deben funcionar durante el corte, su potencia en marcha y las horas previstas. Para equipos cíclicos como un refrigerador, priorice el consumo medido durante un día y no multiplique la potencia de placa por 24 horas."],
        ["Separe energía de potencia","Ejemplo: un promedio de 400 W durante 8 horas requiere 3,2 kWh CA. Con un 80 % de capacidad nominal utilizable y una eficiencia del inversor del 90 %, se requieren 3,2 ÷ (0,80 × 0,90) ≈ 4,45 kWh nominales antes del margen por consumo en espera, temperatura y envejecimiento. Si la ficha ya declara la capacidad útil, no descuente dos veces la misma reserva. Compruebe aparte la potencia simultánea, el pico de arranque y su duración, y el límite de descarga."],
        ["Solicite una oferta para el sistema completo","Comparta cargas, autonomía y modelo del inversor. Una instalación FV convencional conectada a red no garantiza respaldo; confirme si su sistema puede recargar con FV durante un corte. No cuente con esa recarga en la primera estimación conservadora y pida al instalador validar protecciones, conmutación y funcionamiento sin red."]]],
      ["Diseño FV","Por qué cambia la producción solar según el lugar y la temporada","Con la misma potencia instalada, dos tejados de la misma ciudad pueden producir cantidades distintas cada mes.",[
        ["Cuente tanto con el tejado como con el clima","Los kWp nominales no indican cuánta electricidad se generará al mes. Compare inclinación, orientación, irradiación local y sombras de árboles, edificios o filas de módulos. A igual irradiancia, una célula más caliente suele rendir menos; aun así, los días cortos y nublados pueden reducir más la generación en un mes frío."],
        ["Compare la energía mensual en CA, no solo el total anual","Simule la ubicación con una herramienta como PVWatts, manteniendo la misma potencia instalada e introduciendo orientaciones y pérdidas realistas. Modele por separado los faldones cuando convenga. Observe los kWh CA de los meses menos productivos: el año meteorológico típico no pronostica una tormenta concreta ni sustituye un estudio de sombras in situ."],
        ["Ajuste la producción al objetivo","Para ahorrar, compare las horas de producción con el consumo y la tarifa. Para respaldo, revise las cargas esenciales y la recarga en la temporada más desfavorable, por la noche y durante varios días nublados. Entregue al instalador la dirección, los faldones, las sombras y la factura o el perfil de cargas."]]],
      ["Compatibilidad","Baterías de 48 V e inversores: cómo comprobar la compatibilidad","Compartir tensión nominal o un puerto CAN no basta para asegurar que la batería y el inversor funcionen juntos.",[
        ["Revise los límites eléctricos","Compare toda la ventana de funcionamiento y carga de la batería con la entrada del inversor. Compruebe las corrientes admisibles de carga y de descarga continua y de pico con el número de módulos previsto. Una tensión nominal de 51,2 V no confirma la compatibilidad."],
        ["Verifique modelos, firmware y comunicación","Pida la lista de compatibilidad o la aprobación escrita para los modelos y las versiones de firmware exactos. En comunicación de lazo cerrado, compruebe protocolo, cable y asignación de pines aprobados, y si hace falta una pasarela o terminador. CAN o RS485 indican la interfaz, no que los mensajes sean compatibles."],
        ["Pida criterios de puesta en marcha","Antes de pedir, indique modelo, firmware, potencia objetivo y número de módulos. Personal cualificado debe confirmar protecciones y límites, estado de batería y avisos de fallo, y funcionamiento de respaldo cuando proceda. Una combinación validada no avala automáticamente otras marcas o modelos."]]]
    ],
    ru:[
      ["Резервное питание","Как подобрать ёмкость батареи для резервного питания","До выбора батареи оцените длительность отключения, фактическую нагрузку и ограничения инвертора.",[
        ["Определите приоритетные нагрузки","Запишите приборы, которые должны работать при отключении, их мощность и время работы. Для холодильника и других циклических нагрузок лучше измерить суточное потребление, а не умножать паспортную мощность на 24 часа."],
        ["Раздельно проверьте энергию и мощность","Пример: средняя нагрузка 400 Вт за 8 часов потребит 3,2 кВт·ч на стороне переменного тока. При 80 % доступной номинальной ёмкости и КПД инвертора 90 % нужно 3,2 ÷ (0,80 × 0,90) ≈ 4,45 кВт·ч номинально, без запаса на холостой ход, температуру и старение. Если в паспорте уже указана полезная ёмкость, не вычитайте тот же резерв дважды. Отдельно проверьте одновременную мощность, величину и длительность пускового пика и пределы разряда."],
        ["Запросите расчёт всей системы","Передайте список нагрузок, требуемое время работы и модель инвертора. Обычная сетевая солнечная система не гарантирует резерв; уточните, сможет ли она заряжать батарею при отключении. В первом консервативном расчёте не учитывайте такую подзарядку. Попросите монтажника проверить защиту, переключение и автономный режим."]]],
      ["Солнечная генерация","Почему выработка солнечных панелей зависит от места и сезона","Две крыши с одинаковой мощностью панелей могут давать разную месячную выработку даже в одном городе.",[
        ["Учитывайте крышу и погоду","Паспортная мощность в кВтₚ не равна месячной выработке. Сравните наклон, ориентацию, местную инсоляцию и тени от деревьев, зданий и рядов модулей. При одинаковой освещённости нагрев ячейки обычно снижает мощность, но короткие дни и облачность могут сильнее снизить выработку в холодный месяц."],
        ["Сравнивайте месячные кВт·ч на выходе инвертора","Используйте для расчёта по адресу, например, PVWatts, задав одинаковую мощность и реалистичные углы и потери. При необходимости рассчитайте скаты отдельно. Проверьте месяцы с минимальной выработкой: типичный метеогод не прогнозирует конкретный шторм и не заменяет обследование местных теней."],
        ["Сопоставьте генерацию с задачей","Для экономии сопоставьте часы выработки с потреблением и тарифом. Для резерва проверьте приоритетную нагрузку, работу ночью и возможность подзарядки в слабый сезон и при нескольких пасмурных днях подряд. Передайте монтажнику адрес, данные о скатах и затенении, счёт или профиль нагрузки."]]],
      ["Совместимость","Батарея 48 В и инвертор: как проверить совместимость","Одинаковый класс напряжения или наличие разъёма CAN сами по себе не гарантируют совместимость.",[
        ["Проверьте электрические пределы","Сравните полный диапазон рабочего и зарядного напряжения батареи с допустимым входным диапазоном инвертора. Для выбранного числа модулей проверьте ток заряда и длительный и пиковый ток разряда обеих сторон. Номинал 51,2 В сам по себе не доказывает совместимость."],
        ["Проверьте модели, прошивки и обмен данными","Запросите список совместимости или письменное подтверждение для точных моделей и версий прошивок. Для управления с обменом данными проверьте протокол, рекомендованный кабель и распиновку, необходимость шлюза или терминатора. CAN или RS485 указывают тип интерфейса, но не совместимость сообщений."],
        ["Согласуйте проверку при вводе в эксплуатацию","До заказа сообщите модель и прошивку инвертора, требуемую мощность и число модулей. Квалифицированный специалист должен проверить защиту и ограничения по инструкции производителя, статус батареи, сигналы об ошибках и резервный режим, если он предусмотрен. Подтверждение одной пары не распространяется автоматически на другие модели."]]]
    ]
  };
  return Object.fromEntries(Object.entries(copy).map(([lang, items]) => [lang, items.map(([tag,title,excerpt,sections],index) => ({
    ...topics[index],tag,title,excerpt,sections:sections.map(([heading,body])=>({heading,body}))
  }))]));
})();
