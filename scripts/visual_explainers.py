"""Localized, static editorial figures. Describes source data; never edits specs."""
from html import escape

# Each locale: caption, ordered label–value pairs, context note.
FIG = {
'backup-battery-sizing':{
'en':('From AC demand to battery nameplate',[('AC energy needed','3.6 kWh'),('Usable fraction × efficiency','0.80 × 0.90'),('Divide demand by the factor','5.0 kWh')],'Example only. Standby, cold weather and ageing are not included.'),
'zh':('从用电量倒推电池标称容量',[('停电期间所需交流电量','3.6 kWh'),('电池可用比例 × 逆变效率','0.80 × 0.90'),('需求 ÷ 上一步的系数','5.0 kWh')],'算例。不含待机损耗、低温和老化影响。'),
'es':('Del consumo CA a la capacidad nominal',[('Energía CA necesaria','3,6 kWh'),('Fracción utilizable × eficiencia','0,80 × 0,90'),('Dividir la demanda por el factor','5,0 kWh')],'Ejemplo sin consumo en espera, frío ni envejecimiento.'),
'ru':('От нагрузки переменного тока к номиналу батареи',[('Потребность в энергии','3,6 кВт·ч'),('Доступная доля × КПД','0,80 × 0,90'),('Разделить потребность на коэффициент','5,0 кВт·ч')],'Пример без учёта режима ожидания, холода и старения.'),
},
'solar-output-by-site-and-season':{
'en':('Same roof, two different months',[('Brighter month: 300 kWh / 30 days','10 kWh/day'),('Weaker month: 110 kWh / 30 days','≈3.7 kWh/day')],'Illustrative monthly averages. Neither bar guarantees output on a given day.'),
'zh':('同一屋顶，不同月份的日均发电量',[('日照较好：300 kWh ÷ 30 天','10 kWh/天'),('日照较弱：110 kWh ÷ 30 天','约 3.7 kWh/天')],'这是月度算例，不代表任意一天都能发这么多电。'),
'es':('El mismo tejado, dos meses distintos',[('Mes más soleado: 300 kWh / 30 días','10 kWh/día'),('Mes menos soleado: 110 kWh / 30 días','≈3,7 kWh/día')],'Promedios ilustrativos. No garantizan la producción de un día concreto.'),
'ru':('Одна крыша, два разных месяца',[('Солнечный месяц: 300 кВт·ч / 30 дней','10 кВт·ч/день'),('Менее солнечный: 110 кВт·ч / 30 дней','≈3,7 кВт·ч/день')],'Пример среднемесячных значений, не гарантия выработки в конкретный день.'),
},
'48v-battery-inverter-compatibility':{
'en':('Three checks before calling a battery compatible',[('1 · Voltage','Overlap across operating ranges'),('2 · Current','5,000 W ÷ 48 V ÷ 0.90 ≈ 116 A'),('3 · Communication','Exact models, firmware and approved protocol')],'The current is an illustration, not a design value. All three checks are needed.'),
'zh':('不能只看 48 V：兼容性要过三关',[('01 · 电压','核对两台设备的实际工作范围'),('02 · 电流','5,000 W ÷ 48 V ÷ 0.90 ≈ 116 A'),('03 · 通信','核对具体型号、固件和支持的协议')],'116 A 是算例，不是设计值。三个条件都要核对。'),
'es':('Tres comprobaciones de compatibilidad',[('1 · Tensión','Comparar los rangos operativos'),('2 · Corriente','5.000 W ÷ 48 V ÷ 0,90 ≈ 116 A'),('3 · Comunicación','Modelos, firmware y protocolo aprobado')],'La corriente es un ejemplo, no un valor de diseño. Comprueba los tres puntos.'),
'ru':('Три проверки совместимости',[('1 · Напряжение','Сопоставить рабочие диапазоны'),('2 · Ток','5000 Вт ÷ 48 В ÷ 0,90 ≈ 116 А'),('3 · Связь','Точные модели, ПО и утверждённый протокол')],'Ток приведён для примера, а не для проектирования. Проверьте все три пункта.'),
},
'ess10':{
'en':('Where 5.12 kWh comes from',[('Nominal voltage','51.2 V'),('Rated capacity','100 Ah'),('Nominal stored energy','5,120 Wh = 5.12 kWh')],'Voltage × amp-hours gives watt-hours, not output power or guaranteed runtime.'),
'zh':('5.12 kWh 是怎么来的？',[('标称电压','51.2 V'),('额定容量','100 Ah'),('标称储能量','5,120 Wh = 5.12 kWh')],'电压 × 安时得到瓦时，不是输出功率，也不是承诺的续航。'),
'es':('De dónde salen los 5,12 kWh',[('Tensión nominal','51,2 V'),('Capacidad nominal','100 Ah'),('Energía nominal','5.120 Wh = 5,12 kWh')],'Voltios × amperios-hora da vatios-hora, no potencia ni autonomía garantizada.'),
'ru':('Откуда берутся 5,12 кВт·ч',[('Номинальное напряжение','51,2 В'),('Номинальная ёмкость','100 А·ч'),('Номинальная энергия','5120 Вт·ч = 5,12 кВт·ч')],'Вольты × ампер-часы дают ватт-часы, а не мощность или гарантированное время работы.'),
},
'series_ascend':{
'en':('What changes when you add modules in series?',[('Modules in series','Voltage adds'),('Capacity in amp-hours','Stays the same'),('Nominal energy in kWh','Rises with voltage')],'Architecture explanation; verify the permitted stack and inverter voltage window for a specific system.'),
'zh':('高压堆叠：多加模块，哪些数值会变？',[('模块串联','电压相加'),('以 Ah 计的容量','不变'),('以 kWh 计的标称能量','随电压增加')],'这是串联原理。具体可堆叠多少层，要看系统对应的逆变器电压范围与允许配置。'),
'es':('¿Qué cambia al añadir módulos en serie?',[('Módulos en serie','Las tensiones se suman'),('Capacidad en Ah','Se mantiene'),('Energía nominal en kWh','Aumenta con la tensión')],'Comprueba la configuración permitida y el rango de tensión del inversor para cada sistema.'),
'ru':('Что меняется при добавлении модулей последовательно?',[('Модули последовательно','Напряжения складываются'),('Ёмкость в А·ч','Не меняется'),('Номинальная энергия в кВт·ч','Растёт с напряжением')],'Для конкретной системы проверьте допустимую конфигурацию и диапазон напряжения инвертора.'),
}}
CSS='<link rel="stylesheet" href="/assets/visual-explainers.css?v=20261214-motion"><script defer src="/assets/visual-explainers.js?v=20261214-motion"></script>'
def figure(key, lang):
    title, items, note = FIG[key][lang]
    bars=key=='solar-output-by-site-and-season'
    cells=[]
    for i,(label,value) in enumerate(items):
        bar=('<div class="explain-track" aria-hidden="true"><i class="explain-fill'+(' explain-short' if i else '')+'"></i></div>') if bars else ''
        cells.append(f'<li><span>{escape(label)}</span><strong>{escape(value)}</strong>{bar}</li>')
    return '<figure class="explain-figure'+(' explain-bars' if bars else '')+'" id="visual-explainer"><figcaption>'+escape(title)+'</figcaption><ol>'+''.join(cells)+'</ol><p>'+escape(note)+'</p></figure>'
