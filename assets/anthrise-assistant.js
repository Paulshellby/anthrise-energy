/* No network, API key, or automated sending. Calculator uses a separate deterministic module. */
(() => {
'use strict';
const preview=document.documentElement.hasAttribute('data-anthrise-html-preview');
if(window.ANTHRISE_openAdvisor)return;
const fullLocale=()=>window.ANTHRISE_I18N?.language||document.documentElement.dataset.siteLocale||document.documentElement.lang||'en';
const primaryLocales=['en','zh','es','ru'];
const extendedLocales=new Set(['af','ar','bn','de','fa','fil','fr','ha','he','hi','id','it','ja','ko','mi','ms','nl','pl','pt-BR','sw','th','tr','ur','vi','zh-Hant','zu']);
const locale=()=>primaryLocales.includes(fullLocale())?fullLocale():'en';
const qhPacks=window.ANTHRISE_QH_LOCALES||(window.ANTHRISE_QH_LOCALES={});
const qhPending=new Map();
const qhRTL=()=>['ar','fa','he','ur'].includes(fullLocale());
function ensureQhLocale(code=fullLocale()){
 if(!extendedLocales.has(code)||qhPacks[code])return Promise.resolve(true);
 if(!qhPending.has(code)){const p=new Promise(resolve=>{const s=document.createElement('script');s.async=true;s.src='/assets/quick-help-i18n/'+encodeURIComponent(code)+'.js?v=20270101-qh-alllang';s.onload=()=>resolve(!!qhPacks[code]);s.onerror=()=>{s.remove();resolve(false)};document.head.append(s)});qhPending.set(code,p);p.then(ok=>{if(!ok)qhPending.delete(code)});}
 return qhPending.get(code);
}
const by=(en,zh,es,ru)=>{
 const l=fullLocale();if(primaryLocales.includes(l))return {en,zh,es,ru}[l];
 if(en==='Quick Help')return en;
 return qhPacks[l]?.[en]||window.ANTHRISE_I18N?.text?.(en)||en;
};
const lit={
 title:['Quick Help','Quick Help','Quick Help','Quick Help'],
 sub:['Plan a first estimate, find answers or prepare an enquiry.','先做初步选型、查问题，或整理询盘。','Estima, consulta dudas o prepara una solicitud.','Оценка системы, ответы и подготовка запроса.'],
 calc:['Sizing tool','选型计算','Calculadora','Расчёт'], faq:['Questions','常见问题','Preguntas','Вопросы'], sales:['Contact sales','联系销售','Contactar con ventas','Связаться с продажами'],
 close:['Close','关闭','Cerrar','Закрыть'], country:['Country / city','国家／城市','País / ciudad','Страна / город'],
 use:['Application','使用场景','Aplicación','Применение'], use0:['Home backup','家庭备电','Respaldo residencial','Резерв для дома'],
 use1:['Solar self-consumption','光伏自用','Autoconsumo solar','Собственное потребление'], use2:['Off-grid / portable','离网／便携','Aislado / portátil','Автономная / портативная система'],
 use3:['Balcony storage','阳台储能','Batería de balcón','Балконный накопитель'], use4:['Commercial storage','工商储能','Almacenamiento comercial','Коммерческий накопитель'],
 use5:['Lighting project','照明项目','Proyecto de iluminación','Проект освещения'], use6:['Distributor / OEM','经销／OEM','Distribución / OEM','Дистрибьютор / OEM'],
 load:['Device','设备','Equipo','Прибор'], watts:['Running W','运行 W','W en marcha','Рабочие Вт'], hrs:['Hours/day','时／天','Horas/día','Часов/день'], qty:['Qty','数量','Unid.','Кол-во'],
 add:['Add device','添加设备','Añadir equipo','Добавить прибор'], sample:['Load an example','载入示例','Cargar ejemplo','Загрузить пример'],
 backup:['Backup duration (h)','备电时长（小时）','Respaldo (h)','Резерв (ч)'], sun:['Local peak sun hours/day (optional)','当地等效峰值日照（小时／天，可留空）','Horas solares pico/día (opcional)','Пиковые солнечные часы/день (необязательно)'],
 meta:['Use city, month and roof orientation; not hours of daylight. Leave blank if unknown.','按城市、月份、屋面朝向核对，不是白昼时长。不清楚就留空。','Usa ciudad, mes y orientación; no las horas de luz. Déjalo vacío si no lo sabes.','Укажите данные для города, месяца и ориентации, не длину дня.'],
 adv:['Calculation assumptions','计算假设','Hipótesis','Допущения'],
 yield:['PV yield before inverter (%)','光伏侧综合效率，不含逆变器（%）','Rendimiento FV antes del inversor (%)','КПД ФЭ до инвертора (%)'],
 efficiency:['Inverter efficiency (%)','逆变效率（%）','Eficiencia del inversor (%)','КПД инвертора (%)'],
 usable:['Usable battery window (%)','电池可用比例（%）','Ventana útil de batería (%)','Доступная доля батареи (%)'],
 reserve:['Reserve from usable energy (%)','在可用容量内再留余量（%）','Reserva dentro de la energía útil (%)','Резерв от доступной энергии (%)'],
 demand:['Known simultaneous running load (W)','已知同时运行功率（W，可留空）','Carga simultánea conocida (W)','Известная одновременная нагрузка (Вт)'],
 go:['Estimate','开始估算','Calcular','Рассчитать'],
 err:['Check the inputs highlighted below. Enter at least one operating load with nonzero watts and hours.','请检查下面的输入，至少有一个设备的运行功率和时长大于零。','Revisa los datos e introduce al menos una carga con potencia y horas positivas.','Проверьте значения. Укажите минимум один прибор с ненулевой мощностью и временем.'],
 out:['Planning estimate','初步估算','Estimación preliminar','Предварительная оценка'],
 daily:['Daily AC load','每天用电量','Demanda CA diaria','Нагрузка AC за день'], ac:['AC energy for backup','备电所需交流电量','Energía CA de respaldo','Энергия AC для резерва'],
 bat:['Minimum nominal battery','估算电池标称容量','Capacidad nominal estimada','Номинальная ёмкость батареи'], pv:['PV for average daily energy','日均能量所需光伏','FV para la energía media diaria','ФЭ для среднесуточной энергии'],
 power:['Simultaneous running load','同时运行功率','Carga simultánea','Одновременная нагрузка'],
 compare:['Energy-only comparison','仅比较容量','Comparación solo por energía','Сравнение только по энергии'],
 yes:['Meets this energy estimate','达到估算电量','Cubre la energía estimada','Покрывает расчётную энергию'], no:['Below this energy estimate','低于估算电量','No cubre la energía estimada','Не покрывает расчётную энергию'],
 assumption:['Estimate assumes the entered daily load is spread over the day during the outage. For a specific outage window, use its measured energy instead; the tool is not an installation design. No surge, local code, PV recharge time or battery/inverter compatibility is confirmed.','备电按日均负荷折算。若停电集中在高负荷时段，应按那段的实测用电选型。结果不确认启动峰值、当地并网、光伏补电时间或设备兼容性。','El respaldo usa la carga media diaria. Para una franja concreta usa el consumo medido. No valida picos de arranque, normativa, tiempo de recarga ni compatibilidad.','Резерв рассчитан по среднесуточной нагрузке. Для конкретного интервала используйте его измеренное потребление. Не учтены пуски, местные нормы, время подзарядки и совместимость.'],
 site:['Notes for the sales team','给销售团队的项目说明','Notas para el equipo de ventas','Заметки для отдела продаж'],
 handoff:['Prepare sales email','生成询盘邮件','Preparar correo','Подготовить письмо'],
 handoffHelp:['The email opens as a draft. Nothing is sent by the website.','只打开邮件草稿，网站不会自动发送。','Se abre como borrador. La web no envía nada.','Откроется черновик. Сайт ничего не отправляет.'],
 ask:['Search or ask about sizing, solar hours, compatibility or quotes','查容量、日照、兼容性、报价','Busca sobre tamaño, sol, compatibilidad o precios','Поиск: ёмкость, солнце, совместимость, цены'],
 offline:['Browse product and sizing answers, or contact sales for your project.','查询产品与选型问题，也可直接联系销售。','Consulta preguntas de producto y dimensionamiento o contacta con ventas.','Ответы о продукции и подборе; для проекта свяжитесь с отделом продаж.'],
 missing:['No matching answer. Try another term or ask sales.','没有匹配的答案，换个关键词或联系销售。','No se encontró respuesta. Prueba otra palabra o consulta a ventas.','Нет совпадений. Измените запрос или обратитесь в отдел продаж.']
};
const t=k=>by(...lit[k]);
const guides=[
 [/(size|kwh|capacity|backup|容量|备电|respaldo|kwh|ёмк|резерв)/i,
 ['What battery size do I need?','电池应该买多大？','¿Qué capacidad necesito?','Какая нужна ёмкость?'],
 ['List the appliances you need during the outage. The tool estimates energy in kWh; check simultaneous kW and starting surges separately.','列出停电要带的电器，先算 kWh，再单独核对同时用电功率和启动冲击。','Anota los equipos necesarios. Calcula kWh y revisa por separado potencia simultánea y picos de arranque.','Перечислите приборы, рассчитайте кВт·ч и отдельно проверьте рабочую мощность и пусковые токи.']],
 [/(sun|irradi|winter|日照|冬季|solar|光伏|horas|солн|зима)/i,
 ['Which sunlight value should I enter?','日照怎么填？','¿Qué dato solar debo usar?','Какие данные солнца вводить?'],
 ['Use local peak sun hours for the roof plane and relevant month, not the length of daylight. For off-grid design check the lowest-resource months and cloudy-day recovery.','用当地对应月份和屋面朝向的等效峰值日照，不是白天有多久。离网还要看低日照月份和连阴天后的补电。','Usa horas solares pico del mes y la orientación de la cubierta. En aislada, revisa meses de baja radiación y recuperación tras días nublados.','Используйте пиковые солнечные часы для месяца и плоскости крыши. Для автономной системы проверьте малосолнечные месяцы и восстановление заряда.']],
 [/(compati|inverter|phase|voltage|bms|逆变|兼容|单相|三相|voltaje|inversor|фаз|инвер|совмест)/i,
 ['Will this battery work with my inverter?','电池和逆变器兼容吗？','¿Es compatible con mi inversor?','Совместим ли аккумулятор с инвертором?'],
 ['Match the exact model, battery voltage window, BMS communications and firmware. Confirm local voltage, phase, frequency and approvals before ordering.','核对确切型号、电池电压范围、BMS 通讯和固件；下单前确认当地电压、相数、频率和准入要求。','Comprueba el modelo exacto, rango de tensión, comunicación BMS y firmware. Verifica tensión, fases, frecuencia y requisitos locales.','Сверьте модель, диапазон напряжения, протокол BMS и прошивку, а также местное напряжение, фазы и требования.']],
 [/(price|quote|wholesale|dealer|certif|ddp|报价|经销|认证|precio|mayor|certif|цен|дистриб|сертиф)/i,
 ['Can I get a quote or certification documents?','如何报价或确认认证？','¿Puedo pedir precio o certificados?','Как получить цену или сертификаты?'],
 ['Send the country, exact model or use case, quantity and required delivery window. The sales team verifies the terms and model-specific documents.','提供目的地、型号或使用场景、数量和交期，销售会核对条款与具体型号文件。','Indica país, modelo o aplicación, cantidad y fecha de entrega. Ventas verifica las condiciones y documentos del modelo.','Укажите страну, модель или задачу, количество и срок поставки. Отдел продаж проверит условия и документы.']]
];
const routeHints=[
 ['Check critical loads, outage duration and surge.','核对关键负载、需要备电多久、启动冲击。','Verifica cargas críticas, duración y picos.','Проверьте критичные нагрузки, длительность и пуск.'],
 ['Share an hourly load profile, roof orientation, tariffs and local export rules.','提供分时负荷、屋面朝向、电价和当地上网规则。','Indica carga horaria, orientación, tarifa y reglas de vertido.','Укажите почасовую нагрузку, крышу, тариф и правила экспорта.'],
 ['Check worst-month solar input, days of autonomy and a second charging source.','核对低日照月份、备电天数和备用充电方式。','Comprueba el peor mes, autonomía y respaldo de carga.','Проверьте худший месяц, автономность и резервную зарядку.'],
 ['Confirm local plug, microinverter, mounting and export limits; the residential estimate is not applicable.','先确认插座、微逆、阳台安装和防逆流要求；不套用家储计算。','Verifica enchufe, microinversor, montaje y vertido local.','Проверьте розетку, микроинвертор, монтаж и ограничения сети.'],
 ['Share interval load data, peak demand, tariff, three-phase supply and purpose. Request engineering review.','提供分时负荷、峰值、费率、电网相制和目标，交由工程复核。','Comparte curva de carga, demanda, tarifa, fases y objetivo.','Передайте график нагрузки, пик, тариф, фазы и цель.'],
 ['Share mounting height, area, target lux, operating hours and shading. Request a lighting design.','提供安装高度、范围、照度、亮灯时长和遮挡，另做照明布点。','Indica altura, área, lux, horario y sombras.','Укажите высоту, площадь, люксы, время и затенение.'],
 ['Share your market, channel, product range, target quantities and approvals.','提供销售市场、渠道、品类、目标数量和认证。','Indica mercado, canal, gama, volumen y certificados.','Укажите рынок, канал, ассортимент, объём и сертификаты.']
];
let dialog,tab='calc',calc=null,last=null,place='',use=0;
let rows=[],chosen={},notes='';
const svg='<svg class="ar-support-avatar" width="32" height="32" viewBox="0 0 32 32" fill="none" aria-hidden="true" focusable="false"><path class="ar-face-outline" d="M8.8 5.3h14.4a5 5 0 0 1 5 5v9.5a5 5 0 0 1-5 5h-8.4l-6.4 4.3v-4.3a5 5 0 0 1-4.6-5v-9.5a5 5 0 0 1 5-5Z"/><circle class="ar-face-eye" cx="12" cy="14" r="1.45"/><circle class="ar-face-eye" cx="20" cy="14" r="1.45"/><path class="ar-face-smile" d="M12.4 18.4a5.1 5.1 0 0 0 7.2 0"/><path class="ar-face-mark" d="M21.7 5.3h3.4"/></svg>';
const supportText=()=>t('title');
const supportIntro=()=>by('Select the next step for your energy project.','从容量估算、产品答疑或项目咨询开始。','Elige cómo seguir con tu proyecto energético.','Выберите следующий шаг для вашего проекта.');
const welcomeItems=()=>[
 ['calc',by('Estimate capacity','估算储能容量','Estimar capacidad','Оценить ёмкость'),by('Start with your loads and backup time.','按设备用电和备电时长估算。','Según el consumo y el tiempo de respaldo.','По нагрузке и времени резервирования.')],
 ['faq',by('Product questions','产品与技术答疑','Dudas sobre productos','Вопросы о продукции'),by('Check compatibility and sizing basics.','查看兼容性和选型常见问题。','Consulta compatibilidad y dimensionamiento.','Совместимость и подбор оборудования.')],
 ['sales',by('Discuss a project','咨询项目方案','Consultar un proyecto','Обсудить проект'),by('Prepare an enquiry for the sales team.','整理需求，联系项目团队。','Prepara una consulta para ventas.','Подготовьте запрос для отдела продаж.') ]
];
function face(){
 const x=el('span','ar-support-face');x.setAttribute('aria-hidden','true');
 x.innerHTML='<svg class="ar-support-avatar ar-gauge" viewBox="0 0 24 24" fill="none" aria-hidden="true"><circle cx="12" cy="12" r="10"/><path d="M6 14a6 6 0 0 1 12 0M12 4v2M5 10l2 1M19 10l-2 1"/><path class="ar-gauge-needle" d="m12 12 5-4"/><circle cx="12" cy="12" r="1.2" fill="currentColor"/></svg>';
 return x;
}
const all=(s,r=document)=>[...r.querySelectorAll(s)];
const el=(tag,classes,text)=>{const x=document.createElement(tag);if(classes)x.className=classes;if(text)x.textContent=text;return x;};
const button=(label,classes,action)=>{const b=el('button',classes,label);b.type='button';b.onclick=action;return b};
const uNum=(a)=>new Intl.NumberFormat(fullLocale(),{maximumFractionDigits:2,minimumFractionDigits:2}).format(a);
function field(label,attrs={}){
 const l=el('label','ai-field',label);const i=el('input');
 Object.assign(i,attrs);l.append(i);return [l,i];
}
function initRows(){if(!rows.length)rows=[{n:'',watts:'',hours:'',qty:'1'}]}
function snapshot(){
 if(!calc?.isConnected)return;
 chosen={...chosen,...Object.fromEntries(new FormData(calc))};
 const edited=all('.ai-load',calc);if(edited.length)rows=edited.map(r=>Object.fromEntries(all('input',r).map(i=>[i.dataset.key,i.value])));
 place=chosen.place||'';use=+chosen.use||0;
}
const estimateInputs=(data)=>({
 loads:rows.map(({watts,hours,qty})=>({watts:Number(watts),hours:Number(hours),qty:Number(qty)})),
 autonomyHours:Number(data.backup),peakSunHours:data.sun===''?null:Number(data.sun),
 systemYield:Number(data.yield)/100,inverterEfficiency:Number(data.efficiency)/100,
 usableBatteryFraction:Number(data.usable)/100,reserveFraction:Number(data.reserve)/100,
 peakLoadWatts:data.demand===''?null:Number(data.demand)
});
function buildCalc(panel){
 initRows();calc=el('form','ai-form');const form=calc;panel.append(form);
 const f=el('div','ai-fields');
 const [placeBox]=field(t('country'),{name:'place',maxLength:120,value:place});
 const l=el('label','ai-field',t('use'));const sel=el('select');sel.name='use';for(let j=0;j<7;j++)sel.add(new Option(t('use'+j),j));
 sel.value=use;l.append(sel);f.append(placeBox,l);form.append(f);
 const hint=el('p','ai-hint',by(...routeHints[use]));form.append(hint);
 const controls=el('div','ai-form');form.append(controls);
 sel.onchange=()=>{snapshot();last=null;paint('calc')};
 if(use>=3){form.append(button(t('sales'),'ai-cta',()=>{snapshot();qhProjectFamily=({3:'balcony',4:'commercial',5:'lighting',6:''})[use]||'';paint('sales')}));calc.querySelector('[name="place"]').oninput=e=>{place=e.target.value};return;}
 const loads=el('div','ai-loads');
 rows.forEach((load,j)=>{
  const line=el('div','ai-load');
  for(const [k,num,range] of [['n',false,[]],['watts',true,[0,100000]],['hours',true,[0,24]],['qty',true,[1,1000]]]){
   const [a,i]=field(t(k==='n'?'load':k==='hours'?'hrs':k),{type:num?'number':'text',value:load[k]||'',ariaLabel:t(k==='n'?'load':k==='hours'?'hrs':k)+' '+(j+1)});
   if(num){i.min=range[0];i.max=range[1];i.step=k==='qty'?1:'any';i.required=true;} else a.classList.add('ai-load-name');
   i.dataset.key=k;line.append(a);
  }
  const remove=button('×','ai-remove',()=>{snapshot();rows.splice(j,1);last=null;paint('calc')});
  remove.setAttribute('aria-label',t('close')+' '+t('load')+' '+(j+1));remove.disabled=rows.length<2;line.append(remove);loads.append(line);
 });controls.append(loads);
 const actions=el('div','ai-row');
 actions.append(button(t('add'),'ai-secondary',()=>{snapshot();if(rows.length>=30)return;rows.push({n:'',watts:'',hours:'',qty:'1'});last=null;paint('calc');all('.ai-load-name input',dialog).at(-1)?.focus()}),
 button(t('sample'),'ai-secondary',()=>{snapshot();rows=[{n:by('Light','照明','Luz','Свет'),watts:50,hours:6,qty:2},{n:by('Router','路由器','Router','Роутер'),watts:15,hours:24,qty:1},{n:by('Fridge (measured average)','冰箱（实测平均）','Frigorífico (promedio)','Холодильник (среднее)'),watts:80,hours:24,qty:1}];last=null;paint('calc')}));controls.append(actions);
 const vars=el('div','ai-fields');
 const [bh]=field(t('backup'),{type:'number',name:'backup',min:0.24,max:168,step:'any',value:chosen.backup??'24',required:true});
 const [sh]=field(t('sun'),{type:'number',name:'sun',min:0,max:24,step:'any',value:chosen.sun??''});sh.append(el('small','',t('meta')));
 vars.append(bh,sh);controls.append(vars);
 const local=el('p','ai-muted');[['PVWatts (NREL)','https://pvwatts.nrel.gov/'],['PVGIS (JRC)','https://re.jrc.ec.europa.eu/pvg_tools/en/']].forEach(([label,url],i)=>{if(i)local.append(' · ');const a=el('a','',label);a.href=url;a.target='_blank';a.rel='noopener noreferrer';local.append(a)});controls.append(local);
 const advanced=el('details','ai-drawer');advanced.append(el('summary','',t('adv')));
 const av=el('div','ai-advanced');
 for(const [k,def,min,max] of [['yield',80,1,100],['efficiency',92,1,100],['usable',85,1,100],['reserve',10,0,95],['demand','',1,100000]])av.append(field(t(k),{type:'number',step:'any',min,max,value:chosen[k]??def,name:k,required:k!=='demand'})[0]);
 advanced.append(av);controls.append(advanced);
 const submit=el('button','ai-cta',t('go'));submit.type='submit';controls.append(submit);
 const result=el('section','ai-result');result.hidden=!last;result.tabIndex=-1;result.setAttribute('aria-live','polite');panel.append(result);
 function output(){
  result.replaceChildren();result.hidden=false;
  if(!last?.ok){result.append(el('div','ai-error',t('err')));if(last?.errors?.length)result.append(el('code','',last.errors.map(e=>e.field).join(' · ')));return;}
  result.append(el('h3','',t('out')));const m=el('div','ai-metrics');
  for(const [k,v,u] of [['daily',last.dailyKWh,'kWh'],['ac',last.backupAcKWh,'kWh'],['bat',last.nominalBatteryKWh,'kWh'],['pv',last.estimatedPvKWdc,'kWp'],['power',last.peakRunningWatts/1000,'kW']]){
   const cell=el('div','',t(k));cell.append(el('strong','',v==null?'—':uNum(v)+' '+u));m.append(cell);
  }
  result.append(m,el('p','ai-muted',t('assumption')),el('h4','',t('compare')));
  for(const ref of last.references)result.append(el('p','',ref.model+' · '+uNum(ref.nameplateKWh)+' kWh · '+t(ref.meetsEnergyOnly?'yes':'no')));
  result.append(button(t('sales'),'ai-cta',()=>{snapshot();paint('sales')}));
 }
 form.oninput=()=>{last=null;result.hidden=true};
 form.onsubmit=e=>{e.preventDefault();snapshot();last=window.ANTHRISE_ESTIMATE?.(estimateInputs(chosen));output();result.focus();};
 if(last)output();
}
function buildFAQ(panel){
 const input=el('input','ai-search');input.type='search';input.placeholder=t('ask');input.ariaLabel=t('ask');panel.append(input,el('p','ai-muted',t('offline')));
 const list=el('section','ai-faq');panel.append(list);
 function render(){list.replaceChildren();const q=input.value.trim().toLowerCase();let count=0;for(const [keywords,title,answer] of guides){
  const name=by(...title);if(q&&!keywords.test(q)&&!name.toLowerCase().includes(q)&&!by(...answer).toLowerCase().includes(q))continue;
  count++;const d=el('details');if(q)d.open=true;d.append(el('summary','',name),el('p','',by(...answer)));list.append(d);
 }
 if(!count){list.append(el('p','',t('missing')),button(t('sales'),'ai-secondary',()=>paint('sales')));}
 }input.oninput=render;render();
}
function buildSales(panel){
 const [loc,i]=field(t('country'),{name:'place',value:place,maxLength:120});i.oninput=()=>{place=i.value;sync()};
 const lb=el('label','ai-field',t('site'));const txt=el('textarea','ai-search');txt.rows=4;txt.maxLength=1400;txt.value=notes;lb.append(txt);
 txt.oninput=()=>{notes=txt.value;sync()};const intro=el('p','ai-hint',by(...routeHints[use]));const mail=el('a','ai-cta',t('handoff'));
 function sync(){
  const r=last?.ok?'\n'+t('daily')+': '+uNum(last.dailyKWh)+' kWh\n'+t('bat')+': '+uNum(last.nominalBatteryKWh)+' kWh'+(last.estimatedPvKWdc==null?'':'\n'+t('pv')+': '+uNum(last.estimatedPvKWdc)+' kWp'):'';
  const body=t('use')+': '+t('use'+use)+'\n'+t('country')+': '+place+r+'\n\n'+notes;
  mail.href='mailto:inquiry@anthrise-tech.com?subject='+encodeURIComponent('ANTHRISE · '+t('use'+use))+'&body='+encodeURIComponent(body);
 }
 sync();panel.append(intro,loc,lb,el('p','ai-muted',t('handoffHelp')),mail);
}
/* Quick Help compass. Catalog and guide entries are extracted from the published
   canonical pages, so no specifications or compatibility claims are invented. */
const qhData={"products":[{"id":"anthrise-125kw-261kwh","family":"commercial","model":"AE-VAULT-261","aliases":["AE-VAULT-261","AR-VAULT-261","AE-C-VAULT-261"],"locale":{"en":{"title":"AE-VAULT-261 · Commercial Energy Storage System","spec":[["Rated AC power","125 kW"],["Nominal energy","261.248 kWh"],["Nominal DC voltage","832 V"],["Battery modules","5"]]},"zh":{"title":"AE-VAULT-261 · 工商业储能系统","spec":[["额定交流功率","125 kW"],["标称能量","261.248 kWh"],["标称直流电压","832 V"],["PACK 数量","5"]]},"es":{"title":"AE-VAULT-261 · Sistema de almacenamiento comercial","spec":[["Potencia CA nominal","125 kW"],["Energía nominal","261.248 kWh"],["Tensión CC nominal","832 V"],["Módulos de batería","5"]]},"ru":{"title":"AE-VAULT-261 · Коммерческая система накопления энергии","spec":[["Номинальная мощность AC","125 kW"],["Номинальная энергия","261.248 kWh"],["Номинальное напряжение DC","832 V"],["Модули батареи","5"]]}}},{"id":"anthrise-50kw-112kwh","family":"commercial","model":"AE-VAULT-50-112","aliases":["AE-VAULT-50-112","AR-VAULT-50-112","AE-C-VAULT-50-112"],"locale":{"en":{"title":"AE-VAULT-50-112 · 60–112 kWh Commercial Energy Storage","spec":[["60 kWh","Compact project option. Inverter sizing depends on site loads."],["112 kWh","112.54 kWh nominal battery energy. 50 kW inverter option."]]},"zh":{"title":"AE-VAULT-50-112 · 60–112 kWh 工商业储能","spec":[["60 kWh","适合容量需求较小的项目，逆变器按现场负载选配。"],["112 kWh","标称电池能量 112.54 kWh，可选配 50 kW 逆变器。"]]},"es":{"title":"AE-VAULT-50-112 · Almacenamiento comercial de 60–112 kWh","spec":[["60 kWh","Opción para proyectos de menor capacidad. El inversor se dimensiona según la carga."],["112 kWh","Energía nominal de batería: 112,54 kWh. Opción de inversor de 50 kW."]]},"ru":{"title":"AE-VAULT-50-112 · Коммерческие системы накопления 60–112 кВт·ч","spec":[["60 kWh","Для проектов с меньшей потребностью в ёмкости. Инвертор подбирается по нагрузке."],["112 kWh","Номинальная энергия батареи — 112,54 кВт·ч. Доступен вариант с инвертором 50 кВт."]]}}},{"id":"ar-12100","family":"deepcycle","model":"AE-WAYPOINT-12100","aliases":["AE-WAYPOINT-12100","AR-WAYPOINT-12100","AR-12100"],"locale":{"en":{"title":"AE-WAYPOINT-12100 · 12.8 V 100 Ah LiFePO₄ Deep Cycle Battery","spec":[["Nominal voltage","12.8 V"],["Capacity","100 Ah"],["Energy","1280 Wh"],["Dimensions","260 × 168 × 209 mm"],["Cell arrangement","4S1P (4 × 3.2 V 100 Ah)"],["Approximate weight","11.5 kg"]]},"zh":{"title":"AE-WAYPOINT-12100 · 12.8 V 100 Ah 磷酸铁锂深循环电池","spec":[["标称电压","12.8 V"],["容量","100 Ah"],["能量","1280 Wh"],["尺寸","260 × 168 × 209 mm"],["电芯配置","4S1P (4 × 3.2 V 100 Ah)"],["约重","11.5 kg"]]},"es":{"title":"AE-WAYPOINT-12100 · 12.8 V 100 Ah Batería LiFePO₄ de ciclo profundo","spec":[["Nominal voltage","12.8 V"],["Capacity","100 Ah"],["Energy","1280 Wh"],["Dimensions","260 × 168 × 209 mm"],["Cell arrangement","4S1P (4 × 3.2 V 100 Ah)"],["Approximate weight","11.5 kg"]]},"ru":{"title":"AE-WAYPOINT-12100 · 12.8 В 100 А·чтяговый аккумулятор LiFePO₄","spec":[["Nominal voltage","12.8 V"],["Capacity","100 Ah"],["Energy","1280 Wh"],["Dimensions","260 × 168 × 209 mm"],["Cell arrangement","4S1P (4 × 3.2 V 100 Ah)"],["Approximate weight","11.5 kg"]]}}},{"id":"ar-12200","family":"deepcycle","model":"AE-WAYPOINT-12200","aliases":["AE-WAYPOINT-12200","AR-WAYPOINT-12200","AR-12200"],"locale":{"en":{"title":"AE-WAYPOINT-12200 · 12.8 V 200 Ah LiFePO₄ Deep Cycle Battery","spec":[["Nominal voltage","12.8 V"],["Capacity","200 Ah"],["Energy","2560 Wh"],["Dimensions","333 × 176 × 240 mm"],["Cell arrangement","4S1P (4 × 3.2 V 200 Ah)"],["Approximate weight","19.5 kg"]]},"zh":{"title":"AE-WAYPOINT-12200 · 12.8 V 200 Ah 磷酸铁锂深循环电池","spec":[["标称电压","12.8 V"],["容量","200 Ah"],["能量","2560 Wh"],["尺寸","333 × 176 × 240 mm"],["电芯配置","4S1P (4 × 3.2 V 200 Ah)"],["约重","19.5 kg"]]},"es":{"title":"AE-WAYPOINT-12200 · 12.8 V 200 Ah Batería LiFePO₄ de ciclo profundo","spec":[["Nominal voltage","12.8 V"],["Capacity","200 Ah"],["Energy","2560 Wh"],["Dimensions","333 × 176 × 240 mm"],["Cell arrangement","4S1P (4 × 3.2 V 200 Ah)"],["Approximate weight","19.5 kg"]]},"ru":{"title":"AE-WAYPOINT-12200 · 12.8 В 200 А·чтяговый аккумулятор LiFePO₄","spec":[["Nominal voltage","12.8 V"],["Capacity","200 Ah"],["Energy","2560 Wh"],["Dimensions","333 × 176 × 240 mm"],["Cell arrangement","4S1P (4 × 3.2 V 200 Ah)"],["Approximate weight","19.5 kg"]]}}},{"id":"ar-12314","family":"deepcycle","model":"AE-WAYPOINT-12314","aliases":["AE-WAYPOINT-12314","AR-WAYPOINT-12314","AR-12314"],"locale":{"en":{"title":"AE-WAYPOINT-12314 · 12.8 V 314 Ah LiFePO₄ Deep Cycle Battery","spec":[["Nominal voltage","12.8 V"],["Capacity","314 Ah"],["Energy","4019.2 Wh"],["Dimensions","384 × 194 × 248 mm"],["Cell arrangement","4S1P (4 × 3.2 V 314 Ah)"],["Approximate weight","27.0 kg"]]},"zh":{"title":"AE-WAYPOINT-12314 · 12.8 V 314 Ah 磷酸铁锂深循环电池","spec":[["标称电压","12.8 V"],["容量","314 Ah"],["能量","4019.2 Wh"],["尺寸","384 × 194 × 248 mm"],["电芯配置","4S1P (4 × 3.2 V 314 Ah)"],["约重","27.0 kg"]]},"es":{"title":"AE-WAYPOINT-12314 · 12.8 V 314 Ah Batería LiFePO₄ de ciclo profundo","spec":[["Nominal voltage","12.8 V"],["Capacity","314 Ah"],["Energy","4019.2 Wh"],["Dimensions","384 × 194 × 248 mm"],["Cell arrangement","4S1P (4 × 3.2 V 314 Ah)"],["Approximate weight","27.0 kg"]]},"ru":{"title":"AE-WAYPOINT-12314 · 12.8 В 314 А·чтяговый аккумулятор LiFePO₄","spec":[["Nominal voltage","12.8 V"],["Capacity","314 Ah"],["Energy","4019.2 Wh"],["Dimensions","384 × 194 × 248 mm"],["Cell arrangement","4S1P (4 × 3.2 V 314 Ah)"],["Approximate weight","27.0 kg"]]}}},{"id":"ar-24100","family":"deepcycle","model":"AE-WAYPOINT-24100","aliases":["AE-WAYPOINT-24100","AR-WAYPOINT-24100","AR-24100"],"locale":{"en":{"title":"AE-WAYPOINT-24100 · 25.6 V 100 Ah LiFePO₄ Deep Cycle Battery","spec":[["Nominal voltage","25.6 V"],["Nominal capacity","100 Ah"],["Nominal energy","2560 Wh"]]},"zh":{"title":"AE-WAYPOINT-24100 · 25.6 V 100 Ah 磷酸铁锂深循环电池","spec":[["标称电压","25.6 V"],["标称容量","100 Ah"],["标称能量","2560 Wh"]]},"es":{"title":"AE-WAYPOINT-24100 · 25.6 V 100 Ah Batería LiFePO₄ de ciclo profundo","spec":[["Nominal voltage","25.6 V"],["Nominal capacity","100 Ah"],["Nominal energy","2560 Wh"]]},"ru":{"title":"AE-WAYPOINT-24100 · 25.6 В 100 А·чтяговый аккумулятор LiFePO₄","spec":[["Nominal voltage","25.6 V"],["Nominal capacity","100 Ah"],["Nominal energy","2560 Wh"]]}}},{"id":"ar-24200","family":"deepcycle","model":"AE-WAYPOINT-24200","aliases":["AE-WAYPOINT-24200","AR-WAYPOINT-24200","AR-24200"],"locale":{"en":{"title":"AE-WAYPOINT-24200 · 25.6 V 200 Ah LiFePO₄ Deep Cycle Battery","spec":[["Nominal voltage","25.6 V"],["Capacity","200 Ah"],["Energy","5120 Wh"],["Dimensions","520 × 269 × 220 mm"],["Cell arrangement","8S1P (8 × 3.2 V 200 Ah)"],["Approximate weight","38.0 kg"]]},"zh":{"title":"AE-WAYPOINT-24200 · 25.6 V 200 Ah 磷酸铁锂深循环电池","spec":[["标称电压","25.6 V"],["容量","200 Ah"],["能量","5120 Wh"],["尺寸","520 × 269 × 220 mm"],["电芯配置","8S1P (8 × 3.2 V 200 Ah)"],["约重","38.0 kg"]]},"es":{"title":"AE-WAYPOINT-24200 · 25.6 V 200 Ah Batería LiFePO₄ de ciclo profundo","spec":[["Nominal voltage","25.6 V"],["Capacity","200 Ah"],["Energy","5120 Wh"],["Dimensions","520 × 269 × 220 mm"],["Cell arrangement","8S1P (8 × 3.2 V 200 Ah)"],["Approximate weight","38.0 kg"]]},"ru":{"title":"AE-WAYPOINT-24200 · 25.6 В 200 А·чтяговый аккумулятор LiFePO₄","spec":[["Nominal voltage","25.6 V"],["Capacity","200 Ah"],["Energy","5120 Wh"],["Dimensions","520 × 269 × 220 mm"],["Cell arrangement","8S1P (8 × 3.2 V 200 Ah)"],["Approximate weight","38.0 kg"]]}}},{"id":"ar-bs5120","family":"balcony","model":"AE-MERIDIAN-5120","aliases":["AE-MERIDIAN-5120","AR-MERIDIAN-5120","AR-BS5120"],"locale":{"en":{"title":"Balcony solar battery storage · MERIDIAN","spec":[["Nominal energy","5.12 kWh"],["Configuration","Main unit + 1 module"]]},"zh":{"title":"阳台光伏储能系统 · MERIDIAN","spec":[["标称能量","5.12 kWh"],["配置方式","主机＋1 个扩容包"]]},"es":{"title":"Batería para placas solares de balcón · MERIDIAN","spec":[["Energía nominal","5.12 kWh"],["Configuración","Unidad principal + 1 módulo"]]},"ru":{"title":"Накопитель для балконных солнечных панелей · MERIDIAN","spec":[["Номинальная энергия","5.12 kWh"],["Конфигурация","Блок + 1 модуль"]]}}},{"id":"ess10","family":"residential","model":"AE-HARBOR-05100-W","aliases":["AE-HARBOR-05100-W","AR-HARBOR-05100-W","AE-LV05100-W"],"locale":{"en":{"title":"AE-HARBOR-05100-W · 5.12 kWh Wall-Mounted Home Battery","spec":[["Battery chemistry","LiFePO₄"],["Nominal energy","5.12 kWh"],["Nominal voltage / capacity","51.2 V DC / 100 Ah"],["Body dimensions (W × H × D)","520 × 540 × 190 mm"]]},"zh":{"title":"AE-HARBOR-05100-W · 5.12 kWh 壁挂式家用储能电池","spec":[["电池类型","LiFePO₄"],["标称能量","5.12 kWh"],["标称电压／容量","51.2 V DC / 100 Ah"],["机身尺寸（宽 × 高 × 深）","520 × 540 × 190 mm"]]},"es":{"title":"AE-HARBOR-05100-W · Batería residencial de pared de 5,12 kWh","spec":[["Química de la batería","LiFePO₄"],["Energía nominal","5.12 kWh"],["Tensión y capacidad nominales","51.2 V DC / 100 Ah"],["Dimensiones del cuerpo (ancho × alto × fondo)","520 × 540 × 190 mm"]]},"ru":{"title":"AE-HARBOR-05100-W · Настенная домашняя батарея 5,12 кВт·ч","spec":[["Химия аккумулятора","LiFePO₄"],["Номинальная энергия","5.12 kWh"],["Номинальное напряжение и ёмкость","51.2 V DC / 100 Ah"],["Размеры корпуса (Ш × В × Г)","520 × 540 × 190 mm"]]}}},{"id":"ess16","family":"residential","model":"AE-HARBOR-16314-F","aliases":["AE-HARBOR-16314-F","AR-HARBOR-16314-F","AE-LV16314-F"],"locale":{"en":{"title":"AE-HARBOR-16314-F · 16.08 kWh Floor-Mounted Home Battery","spec":[["Battery chemistry","LiFePO₄"],["Nominal energy","16.08 kWh"],["Nominal voltage / capacity","51.2 V / 314 Ah"],["Max. continuous charge / discharge","150 A / 200 A"],["Dimensions with casters (W × H × D)","460 × 850 × 260 mm"],["Warranty","5 years / 10 years (optional)"]]},"zh":{"title":"AE-HARBOR-16314-F · 16.08 kWh 落地式家用储能电池","spec":[["电池类型","LiFePO₄"],["标称能量","16.08 kWh"],["标称电压／容量","51.2 V / 314 Ah"],["最大持续充电／放电","150 A / 200 A"],["含脚轮尺寸（宽 × 高 × 深）","460 × 850 × 260 mm"],["质保","5年／10年可选"]]},"es":{"title":"AE-HARBOR-16314-F · Batería residencial de suelo de 16,08 kWh","spec":[["Química de la batería","LiFePO₄"],["Energía nominal","16.08 kWh"],["Tensión y capacidad nominales","51.2 V / 314 Ah"],["Corriente continua máxima de carga / descarga","150 A / 200 A"],["Dimensiones con ruedas (ancho × alto × fondo)","460 × 850 × 260 mm"],["Garantía","5 años / 10 años (opcional)"]]},"ru":{"title":"AE-HARBOR-16314-F · Напольная домашняя батарея 16,08 кВт·ч","spec":[["Химия аккумулятора","LiFePO₄"],["Номинальная энергия","16.08 kWh"],["Номинальное напряжение и ёмкость","51.2 V / 314 Ah"],["Макс. длительный ток заряда / разряда","150 A / 200 A"],["Размеры с колёсами (Ш × В × Г)","460 × 850 × 260 mm"],["Гарантия","5 лет / 10 лет (на выбор)"]]}}},{"id":"harbor-16-pro","family":"residential","model":"AE-HARBOR 16 PRO","aliases":[],"locale":{"en":{"title":"16.08 kWh floor-standing home battery | AE-HARBOR 16 PRO","spec":[["Battery chemistry","LiFePO₄ (LFP), 16S1P"],["Voltage / capacity / energy","51.2 V DC / 314 Ah / 16.08 kWh"],["Usable energy (90% DoD)","Approx. 14.47 kWh DC at 90% DoD"],["Operating voltage / BMS","44.8–57.6 V DC / 200 A"],["Charge / discharge current","150 A / 200 A"],["Parallel units","Up to 16 · 257.23 kWh nominal"],["Communication","RS485A / CAN / RS232 / RS485B"],["Enclosure / cycle life","IP65 · ≥8,000 cycles (acceptance)"]]},"zh":{"title":"16.08 kWh 家用落地储能电池 | AE-HARBOR 16 PRO","spec":[["电芯体系","磷酸铁锂（LFP）"],["标称电压 / 容量 / 能量","51.2 V DC / 314 Ah / 16.08 kWh"],["可用能量（90% DoD）","约 14.47 kWh（90% 放电深度）"],["工作电压 / BMS","44.8–57.6 V DC / 200 A"],["充电 / 放电电流","150 A / 200 A"],["并联数量","最多16台 · 257.23 kWh标称"],["通信接口","RS485A / CAN / RS232 / RS485B"],["防护等级 / 循环寿命","IP65 · ≥8,000次（验收要求）"]]},"es":{"title":"Batería residencial de suelo de 16,08 kWh | AE-HARBOR 16 PRO","spec":[["Química","LiFePO₄ (LFP), 16S1P"],["Tensión / capacidad / energía","51,2 V CC / 314 Ah / 16,08 kWh"],["Energía útil (90 % DoD)","Aprox. 14,47 kWh CC al 90 % de DoD"],["Tensión operativa / BMS","44,8–57,6 V CC / 200 A"],["Corriente de carga / descarga","150 A / 200 A"],["Unidades en paralelo","Hasta 16 · 257,23 kWh nominales"],["Comunicaciones","RS485A / CAN / RS232 / RS485B"],["Envolvente / vida útil","IP65 · ≥8.000 ciclos (aceptación)"]]},"ru":{"title":"Напольная домашняя батарея 16,08 кВт·ч | AE-HARBOR 16 PRO","spec":[["Химия","LiFePO₄ (LFP), 16S1P"],["Напряжение / ёмкость / энергия","51,2 В DC / 314 А·ч / 16,08 кВт·ч"],["Доступная энергия (90 % DoD)","Около 14,47 кВт·ч DC при глубине разряда 90 %"],["Рабочее напряжение / BMS","44,8–57,6 В DC / 200 А"],["Ток заряда / разряда","150 А / 200 А"],["Параллельное подключение","До 16 · 257,23 кВт·ч номинально"],["Связь","RS485A / CAN / RS232 / RS485B"],["Корпус / ресурс циклов","IP65 · ≥8 000 циклов (приёмка)"]]}}},{"id":"home32","family":"residential","model":"AE-READY-32","aliases":["AE-READY-32","AR-READY-32","AE-E-READY-32"],"locale":{"en":{"title":"AE-READY-32 · 32.15 kWh Floor-standing home storage battery","spec":[["Nominal energy","32.15 kWh"],["Nominal voltage","51.2 V"],["Nominal capacity","628 Ah"],["Battery chemistry","LiFePO4"],["Charge / discharge current","200 A @ 25 ± 2 °C / 200 A @ 25 ± 2 °C"],["Working voltage","42–58.4 V"],["Communications","CAN / RS485"],["Enclosure protection","IP20"]]},"zh":{"title":"AE-READY-32 · 32.15 kWh 落地式家用储能电池","spec":[["标称能量","32.15 kWh"],["标称电压","51.2 V"],["标称容量","628 Ah"],["电池类型","LiFePO4"],["充电 / 放电电流","200 A @ 25 ± 2 °C / 200 A @ 25 ± 2 °C"],["工作电压","42–58.4 V"],["通讯接口","CAN / RS485"],["防护等级","IP20"]]},"es":{"title":"AE-READY-32 · 32.15 kWh Batería residencial de suelo","spec":[["Energía nominal","32.15 kWh"],["Tensión nominal","51.2 V"],["Capacidad nominal","628 Ah"],["Química de batería","LiFePO4"],["Corriente de carga / descarga","200 A @ 25 ± 2 °C / 200 A @ 25 ± 2 °C"],["Tensión de trabajo","42–58.4 V"],["Comunicaciones","CAN / RS485"],["Protección de carcasa","IP20"]]},"ru":{"title":"AE-READY-32 · 32.15 kWh Напольный домашний аккумулятор","spec":[["Номинальная энергия","32.15 kWh"],["Номинальное напряжение","51.2 V"],["Номинальная ёмкость","628 Ah"],["Тип аккумулятора","LiFePO4"],["Ток заряда / разряда","200 A @ 25 ± 2 °C / 200 A @ 25 ± 2 °C"],["Рабочее напряжение","42–58.4 V"],["Связь","CAN / RS485"],["Степень защиты","IP20"]]}}},{"id":"preassembled16","family":"residential","model":"AE-READY-16","aliases":["AE-READY-16","AR-READY-16","AE-E-READY-16"],"locale":{"en":{"title":"AE-READY-16 · 16.08 kWh Pre-assembled storage battery","spec":[["Nominal energy","16.08 kWh"],["Nominal voltage","51.2 V"],["Nominal capacity","314 Ah"],["Battery chemistry","LiFePO4"],["Charge / discharge current","150 A / 200 A"],["Depth of discharge / usable energy","90% / 14.47 kWh"],["Communications","RS232 / RS485 / CAN"]]},"zh":{"title":"AE-READY-16 · 16.08 kWh 预装式储能电池","spec":[["标称能量","16.08 kWh"],["标称电压","51.2 V"],["标称容量","314 Ah"],["电池类型","LiFePO4"],["充电／放电电流","150 A / 200 A"],["放电深度 / 可用能量","90% / 14.47 kWh"],["通信接口","RS232 / RS485 / CAN"]]},"es":{"title":"AE-READY-16 · 16.08 kWh Batería de almacenamiento preensamblada","spec":[["Energía nominal","16.08 kWh"],["Tensión nominal","51.2 V"],["Capacidad nominal","314 Ah"],["Química de batería","LiFePO4"],["Corriente de carga / descarga","150 A / 200 A"],["DoD / energía útil","90% / 14.47 kWh"],["Comunicaciones","RS232 / RS485 / CAN"]]},"ru":{"title":"AE-READY-16 · 16.08 kWh Предсобранный аккумулятор","spec":[["Номинальная энергия","16.08 kWh"],["Номинальное напряжение","51.2 V"],["Номинальная ёмкость","314 Ah"],["Тип аккумулятора","LiFePO4"],["Ток заряда / разряда","150 A / 200 A"],["Глубина разряда / доступная энергия","90% / 14.47 kWh"],["Интерфейсы связи","RS232 / RS485 / CAN"]]}}},{"id":"series_ascend","family":"residential","model":"AE-ASCEND","aliases":["AE-ASCEND","AR-ASCEND","AE-E-ASCEND"],"locale":{"en":{"title":"AE-ASCEND · High-Voltage Modular Battery Stack","spec":[["Battery chemistry","LiFePO₄"],["Module energy","5.12 kWh"],["Module voltage / capacity","51.2 V / 100 Ah"],["Proposed stack energy (5–12 modules)","25.60–61.44 kWh"],["8-module example","409.6 V / 40.96 kWh"]]},"zh":{"title":"AE-ASCEND · 高压模块化堆叠储能电池","spec":[["电池类型","LiFePO₄"],["单模块能量","5.12 kWh"],["单模块电压／容量","51.2 V / 100 Ah"],["拟议堆叠能量（5–12 个模块）","25.60–61.44 kWh"],["8 模块示例","409.6 V / 40.96 kWh"]]},"es":{"title":"AE-ASCEND · Batería modular apilable de alta tensión","spec":[["Química de la batería","LiFePO₄"],["Module energy","5.12 kWh"],["Module voltage / capacity","51.2 V / 100 Ah"],["Proposed stack energy (5–12 modules)","25.60–61.44 kWh"],["8-module example","409.6 V / 40.96 kWh"]]},"ru":{"title":"AE-ASCEND · Модульная высоковольтная батарея","spec":[["Химия аккумулятора","LiFePO₄"],["Module energy","5.12 kWh"],["Module voltage / capacity","51.2 V / 100 Ah"],["Proposed stack energy (5–12 modules)","25.60–61.44 kWh"],["8-module example","409.6 V / 40.96 kWh"]]}}},{"id":"series_root","family":"residential","model":"AE-ANCHOR-51100-W / AE-ANCHOR-51100-B","aliases":["AE-ANCHOR-51100-W / AE-ANCHOR-51100-B","AE-ANCHOR-51100-W","AE-ANCHOR-51100-B","AE-ANCHOR-51100-W / AR-ANCHOR-51100-B","AE-R51100-W / AR-R51100-B","AR-ANCHOR-51100-W / AR-ANCHOR-51100-B","AR-R51100-W / AR-R51100-B","AR-ANCHOR-51100-W","AR-ANCHOR-51100-B","AR-R51100-W","AR-R51100-B"],"locale":{"en":{"title":"AE-ANCHOR-51100-W / AE-ANCHOR-51100-B · 5.12 kWh Rack-Mount Battery","spec":[["Battery chemistry","LiFePO₄"],["Nominal energy","5.12 kWh"],["Nominal voltage / capacity","51.2 V / 100 Ah"],["Rack format","19-inch / 3U"]]},"zh":{"title":"AE-ANCHOR-51100-W / AE-ANCHOR-51100-B · 5.12 kWh 机架式储能电池","spec":[["电池类型","LiFePO₄"],["标称能量","5.12 kWh"],["标称电压／容量","51.2 V / 100 Ah"],["机架规格","19-inch / 3U"]]},"es":{"title":"AE-ANCHOR-51100-W / AE-ANCHOR-51100-B · Batería para rack de 5,12 kWh","spec":[["Química de la batería","LiFePO₄"],["Energía nominal","5.12 kWh"],["Tensión y capacidad nominales","51.2 V / 100 Ah"],["Rack format","19-inch / 3U"]]},"ru":{"title":"AE-ANCHOR-51100-W / AE-ANCHOR-51100-B · Стоечная батарея 5,12 кВт·ч","spec":[["Химия аккумулятора","LiFePO₄"],["Номинальная энергия","5.12 kWh"],["Номинальное напряжение и ёмкость","51.2 V / 100 Ah"],["Rack format","19-inch / 3U"]]}}},{"id":"series_union","family":"residential","model":"AE-NEXUS","aliases":["AE-NEXUS","AE-NEXUS-5K-20","AE-NEXUS-5K-25","AR-NEXUS","AE-NEXUS","AR-NEXUS-5K-20","AR-NEXUS-5K-25","AE-NEXUS-5K-20","AE-NEXUS-5K-25"],"locale":{"en":{"title":"AE-NEXUS · NEXUS All-in-One Energy Storage System","spec":[["Battery chemistry","LiFePO₄"],["Inverter rated power","5 kW"],["System energy","5.12–25.60 kWh"],["Module voltage / capacity","51.2 V / 100 Ah"],["Max. PV input","5.5 kW"]]},"zh":{"title":"AE-NEXUS · NEXUS 储能逆变一体机","spec":[["电池类型","LiFePO₄"],["逆变器额定功率","5 kW"],["系统能量","5.12–25.60 kWh"],["单模块电压／容量","51.2 V / 100 Ah"],["最大光伏输入","5.5 kW"]]},"es":{"title":"AE-NEXUS · Sistema de almacenamiento todo en uno NEXUS","spec":[["Química de la batería","LiFePO₄"],["Inverter rated power","5 kW"],["System energy","5.12–25.60 kWh"],["Module voltage / capacity","51.2 V / 100 Ah"],["Max. PV input","5.5 kW"]]},"ru":{"title":"AE-NEXUS · Интегрированная система накопления NEXUS","spec":[["Химия аккумулятора","LiFePO₄"],["Inverter rated power","5 kW"],["System energy","5.12–25.60 kWh"],["Module voltage / capacity","51.2 V / 100 Ah"],["Max. PV input","5.5 kW"]]}}},{"id":"solvia-10","family":"inverter","model":"AE-SOLVIA-10","aliases":["AE-SOLVIA-10","AR-SOLVIA-10","AE-I-SOLVIA-10"],"locale":{"en":{"title":"AE-SOLVIA-10 · SOLVIA 10 · Hybrid Inverter","spec":[["Rated AC power","10 kW"],["Battery system","48 V"],["MPPT trackers","3"],["Maximum PV power","15 kW"]]},"zh":{"title":"AE-SOLVIA-10 · SOLVIA 10 · 混合逆变器","spec":[["额定交流功率","10 kW"],["电池系统","48 V"],["MPPT 路数","3"],["最大光伏功率","15 kW"]]},"es":{"title":"AE-SOLVIA-10 · SOLVIA 10 · Inversor híbrido","spec":[["Potencia CA nominal","10 kW"],["Sistema de batería","48 V"],["Seguidores MPPT","3"],["Potencia FV máxima","15 kW"]]},"ru":{"title":"AE-SOLVIA-10 · SOLVIA 10 · Гибридный инвертор","spec":[["Номинальная мощность AC","10 kW"],["Аккумуляторная система","48 V"],["Трекеры MPPT","3"],["Макс. мощность ФЭ","15 kW"]]}}},{"id":"solvia-12","family":"inverter","model":"AE-SOLVIA-12","aliases":["AE-SOLVIA-12","AR-SOLVIA-12","AE-I-SOLVIA-12"],"locale":{"en":{"title":"AE-SOLVIA-12 · SOLVIA 12 · Hybrid Inverter","spec":[["Rated AC power","12 kW"],["Battery system","48 V"],["MPPT trackers","3"],["Maximum PV power","18 kW"]]},"zh":{"title":"AE-SOLVIA-12 · SOLVIA 12 · 混合逆变器","spec":[["额定交流功率","12 kW"],["电池系统","48 V"],["MPPT 路数","3"],["最大光伏功率","18 kW"]]},"es":{"title":"AE-SOLVIA-12 · SOLVIA 12 · Inversor híbrido","spec":[["Potencia CA nominal","12 kW"],["Sistema de batería","48 V"],["Seguidores MPPT","3"],["Potencia FV máxima","18 kW"]]},"ru":{"title":"AE-SOLVIA-12 · SOLVIA 12 · Гибридный инвертор","spec":[["Номинальная мощность AC","12 kW"],["Аккумуляторная система","48 V"],["Трекеры MPPT","3"],["Макс. мощность ФЭ","18 kW"]]}}},{"id":"solvia-6","family":"inverter","model":"AE-SOLVIA-6","aliases":["AE-SOLVIA-6","AR-SOLVIA-6","AE-I-SOLVIA-6"],"locale":{"en":{"title":"AE-SOLVIA-6 · SOLVIA 6 · Hybrid Inverter","spec":[["Rated AC power","6 kW"],["Battery system","48 V"],["MPPT trackers","2"],["Maximum PV power","9 kW"]]},"zh":{"title":"AE-SOLVIA-6 · SOLVIA 6 · 混合逆变器","spec":[["额定交流功率","6 kW"],["电池系统","48 V"],["MPPT 路数","2"],["最大光伏功率","9 kW"]]},"es":{"title":"AE-SOLVIA-6 · SOLVIA 6 · Inversor híbrido","spec":[["Potencia CA nominal","6 kW"],["Sistema de batería","48 V"],["Seguidores MPPT","2"],["Potencia FV máxima","9 kW"]]},"ru":{"title":"AE-SOLVIA-6 · SOLVIA 6 · Гибридный инвертор","spec":[["Номинальная мощность AC","6 kW"],["Аккумуляторная система","48 V"],["Трекеры MPPT","2"],["Макс. мощность ФЭ","9 kW"]]}}},{"id":"solvia-8","family":"inverter","model":"AE-SOLVIA-8","aliases":["AE-SOLVIA-8","AR-SOLVIA-8","AE-I-SOLVIA-8"],"locale":{"en":{"title":"AE-SOLVIA-8 · SOLVIA 8 · Hybrid Inverter","spec":[["Rated AC power","8 kW"],["Battery system","48 V"],["MPPT trackers","3"],["Maximum PV power","12 kW"]]},"zh":{"title":"AE-SOLVIA-8 · SOLVIA 8 · 混合逆变器","spec":[["额定交流功率","8 kW"],["电池系统","48 V"],["MPPT 路数","3"],["最大光伏功率","12 kW"]]},"es":{"title":"AE-SOLVIA-8 · SOLVIA 8 · Inversor híbrido","spec":[["Potencia CA nominal","8 kW"],["Sistema de batería","48 V"],["Seguidores MPPT","3"],["Potencia FV máxima","12 kW"]]},"ru":{"title":"AE-SOLVIA-8 · SOLVIA 8 · Гибридный инвертор","spec":[["Номинальная мощность AC","8 kW"],["Аккумуляторная система","48 V"],["Трекеры MPPT","3"],["Макс. мощность ФЭ","12 kW"]]}}},{"id":"trailforce-golf-51100","family":"mobility","model":"AE-TR-51100-GC","aliases":["AE-TR-51100-GC","TRAILFORCE-51100","51.2V100Ah-Golf-Cart"],"locale":{"en":{"title":"AE-TR-51100-GC · 51.2 V 100 Ah LiFePO₄ Golf Cart Battery","spec":[["Nominal energy","5.12 kWh"],["Nominal voltage / capacity","51.2 V / 100 Ah"],["Battery chemistry","LiFePO₄"],["Rated / maximum discharge","100 A / 200 A"],["Standard / maximum charge current","50 A / 100 A"],["Charge voltage","58.4 ± 0.2 V"],["Cycle life (0.5C / 80% DoD)","> 3500 cycles"],["Charge / discharge temperature","0–55 °C / −20–55 °C"]]},"zh":{"title":"AE-TR-51100-GC · 51.2 V 100 Ah 高尔夫球车磷酸铁锂电池","spec":[["标称能量","5.12 kWh"],["标称电压 / 容量","51.2 V / 100 Ah"],["电池类型","LiFePO₄"],["额定 / 最大放电电流","100 A / 200 A"],["标准／最大充电电流","50 A / 100 A"],["充电电压","58.4 ± 0.2 V"],["循环寿命（0.5C／80% DoD）","> 3500 次"],["充电 / 放电温度","0–55 °C / −20–55 °C"]]},"es":{"title":"AE-TR-51100-GC · Batería LiFePO₄ de 51,2 V y 100 Ah para carros de golf","spec":[["Energía nominal","5.12 kWh"],["Tensión nominal / capacidad","51.2 V / 100 Ah"],["Química","LiFePO₄"],["Descarga nominal / máxima","100 A / 200 A"],["Corriente de carga estándar / máxima","50 A / 100 A"],["Tensión de carga","58.4 ± 0.2 V"],["Vida útil (0,5C / 80% DoD)","> 3500 ciclos"],["Temperatura de carga / descarga","0–55 °C / −20–55 °C"]]},"ru":{"title":"AE-TR-51100-GC · Аккумулятор LiFePO₄ 51,2 В 100 А·ч для гольф-каров","spec":[["Номинальная энергия","5.12 kWh"],["Номинальное напряжение / ёмкость","51.2 V / 100 Ah"],["Химический состав","LiFePO₄"],["Номинальный / максимальный ток разряда","100 A / 200 A"],["Стандартный / максимальный ток заряда","50 A / 100 A"],["Напряжение заряда","58.4 ± 0.2 V"],["Ресурс (0,5C / 80% DoD)","> 3500 циклов"],["Температура заряда / разряда","0–55 °C / −20–55 °C"]]}}},{"id":"trailforce-traction","family":"mobility","model":"TRAILFORCE · AE-TR","aliases":["AE-TR-64150","AE-TR-768060","AE-TR-768122","AE-TR","64V150Ah","72V60Ah","72V122Ah"],"locale":{"en":{"title":"64 V & 72 V-class LiFePO₄ traction batteries | TRAILFORCE","spec":[]},"zh":{"title":"64V / 72V级磷酸铁锂动力电池 | TRAILFORCE","spec":[]},"es":{"title":"Baterías de tracción LiFePO₄ de 64 V y clase 72 V | TRAILFORCE","spec":[]},"ru":{"title":"Тяговые аккумуляторы LiFePO₄ 64 В и класса 72 В | TRAILFORCE","spec":[]}}},{"id":"volt-1000","family":"portable","model":"AE-VOLT-1000","aliases":["AE-VOLT-1000","AR-VOLT-1000","AE-E-VOLT-1000"],"locale":{"en":{"title":"AE-VOLT-1000 · VOLT 1000 · Portable Power Station","spec":[["Nominal energy","1024 Wh"],["Rated AC power","1800 W"],["AC output profile","2 × Schuko · 230 V / 50 Hz"],["Max solar charging","600 W"]]},"zh":{"title":"AE-VOLT-1000 · VOLT 1000 · 便携式储能电源","spec":[["标称能量","1024 Wh"],["额定交流功率","1800 W"],["交流输出版本","2 × Schuko · 230 V / 50 Hz"],["最大光伏充电功率","600 W"]]},"es":{"title":"AE-VOLT-1000 · VOLT 1000 · Estación de energía portátil","spec":[["Energía nominal","1024 Wh"],["Potencia CA nominal","1800 W"],["Configuración de salida CA","2 × Schuko · 230 V / 50 Hz"],["Carga solar máx.","600 W"]]},"ru":{"title":"AE-VOLT-1000 · VOLT 1000 · Портативная электростанция","spec":[["Номинальная энергия","1024 Wh"],["Номинальная мощность AC","1800 W"],["Вариант выхода AC","2 × Schuko · 230 V / 50 Hz"],["Макс. солнечная зарядка","600 W"]]}}},{"id":"volt-2500","family":"portable","model":"AE-VOLT-2500","aliases":["AE-VOLT-2500","AR-VOLT-2500","AE-E-VOLT-2500"],"locale":{"en":{"title":"AE-VOLT-2500 · VOLT 2500 · Portable Power Station","spec":[["Nominal energy","2048 Wh"],["Rated AC power","2400 W"],["AC output profile","3 × Schuko · 230 V / 50 Hz"],["Max solar charging","1000 W"]]},"zh":{"title":"AE-VOLT-2500 · VOLT 2500 · 便携式储能电源","spec":[["标称能量","2048 Wh"],["额定交流功率","2400 W"],["交流输出版本","3 × Schuko · 230 V / 50 Hz"],["最大光伏充电功率","1000 W"]]},"es":{"title":"AE-VOLT-2500 · VOLT 2500 · Estación de energía portátil","spec":[["Energía nominal","2048 Wh"],["Potencia CA nominal","2400 W"],["Configuración de salida CA","3 × Schuko · 230 V / 50 Hz"],["Carga solar máx.","1000 W"]]},"ru":{"title":"AE-VOLT-2500 · VOLT 2500 · Портативная электростанция","spec":[["Номинальная энергия","2048 Wh"],["Номинальная мощность AC","2400 W"],["Вариант выхода AC","3 × Schuko · 230 V / 50 Hz"],["Макс. солнечная зарядка","1000 W"]]}}},{"id":"volt-500","family":"portable","model":"AE-VOLT-500","aliases":["AE-VOLT-500","AR-VOLT-500","AE-E-VOLT-500"],"locale":{"en":{"title":"AE-VOLT-500 · VOLT 500 · Portable Power Station","spec":[["Nominal energy","512 Wh"],["Rated AC power","500 W"],["AC output profile","1 × Schuko · 230 V / 50 Hz"],["Max solar charging","200 W"]]},"zh":{"title":"AE-VOLT-500 · VOLT 500 · 便携式储能电源","spec":[["标称能量","512 Wh"],["额定交流功率","500 W"],["交流输出版本","1 × Schuko · 230 V / 50 Hz"],["最大光伏充电功率","200 W"]]},"es":{"title":"AE-VOLT-500 · VOLT 500 · Estación de energía portátil","spec":[["Energía nominal","512 Wh"],["Potencia CA nominal","500 W"],["Configuración de salida CA","1 × Schuko · 230 V / 50 Hz"],["Carga solar máx.","200 W"]]},"ru":{"title":"AE-VOLT-500 · VOLT 500 · Портативная электростанция","spec":[["Номинальная энергия","512 Wh"],["Номинальная мощность AC","500 W"],["Вариант выхода AC","1 × Schuko · 230 V / 50 Hz"],["Макс. солнечная зарядка","200 W"]]}}},{"id":"volt-b2000","family":"portable","model":"AE-VOLT-B2000","aliases":["AE-VOLT-B2000","AR-VOLT-B2000","AE-E-VOLT-B2000"],"locale":{"en":{"title":"AE-VOLT-B2000 · VOLT B2000 · Expansion Battery","spec":[["Nominal energy","2048 Wh"],["Compatible host","AE-VOLT-2500"]]},"zh":{"title":"AE-VOLT-B2000 · VOLT B2000 · 扩展电池","spec":[["标称能量","2048 Wh"],["适配主机","AE-VOLT-2500"]]},"es":{"title":"AE-VOLT-B2000 · VOLT B2000 · Batería de expansión","spec":[["Energía nominal","2048 Wh"],["Unidad compatible","AE-VOLT-2500"]]},"ru":{"title":"AE-VOLT-B2000 · VOLT B2000 · Аккумулятор расширения","spec":[["Номинальная энергия","2048 Wh"],["Совместимая станция","AE-VOLT-2500"]]}}}],"guides":[{"slug":"battery-parallel-expansion-power","locale":{"en":{"title":"Battery expansion: why more kWh does not always mean more kW","excerpt":"Learn how parallel 48 V batteries change runtime, and how inverter, BMS and DC current limits determine usable continuous power.","url":"/insights/battery-parallel-expansion-power/"},"zh":{"title":"储能电池扩容：为什么电量增加不一定意味着功率增加","excerpt":"用计算示例理解48V级电池并联后的续航、BMS限流、逆变器输入和实际持续输出功率。","url":"/insights/zh/battery-parallel-expansion-power/"},"es":{"title":"Ampliar baterías: por qué más kWh no siempre significa más kW","excerpt":"Aprende cómo la conexión en paralelo de baterías de 48 V afecta a la autonomía y cómo la corriente, el BMS y el inversor limitan la potencia continua.","url":"/insights/es/battery-parallel-expansion-power/"},"ru":{"title":"Расширение батареи: почему больше кВт·ч не всегда означает больше кВт","excerpt":"Пример расчёта параллельного подключения батарей 48 В: ёмкость, ограничение тока BMS и инвертора, непрерывная мощность.","url":"/insights/ru/battery-parallel-expansion-power/"}}},{"slug":"commercial-peak-shaving-battery-sizing","locale":{"en":{"title":"How to size a battery for commercial peak shaving","excerpt":"Use interval meter data to estimate the battery power and usable energy needed to lower billed demand. Includes a worked commercial peak-shaving example.","url":"/insights/commercial-peak-shaving-battery-sizing/"}}},{"slug":"backup-battery-sizing","locale":{"en":{"title":"Size for the outage you actually need to get through","excerpt":"Decide what must stay on, check energy and power separately, and price both a lean option and room to grow.","url":"/insights/backup-battery-sizing/"},"zh":{"title":"按你真正要扛过去的那次停电选电池","excerpt":"先定哪些设备必须运行，再分开看电量和功率，最后对比基础备电和延长续航两个方案。","url":"/insights/zh/backup-battery-sizing/"},"es":{"title":"Elija la batería para el corte que necesita cubrir","excerpt":"Defina qué debe seguir funcionando, separe energía y potencia, y pida dos ofertas comparables.","url":"/insights/es/backup-battery-sizing/"},"ru":{"title":"Как выбрать батарею под реальный сценарий отключения","excerpt":"Определите обязательные нагрузки, отдельно оцените энергию и мощность и запросите два сопоставимых предложения.","url":"/insights/ru/backup-battery-sizing/"}}},{"slug":"solar-output-by-site-and-season","locale":{"en":{"title":"Compare two roofs on the month that matters","excerpt":"An annual total helps with the bill. A monthly profile and an outage scenario tell you whether the design fits the job.","url":"/insights/solar-output-by-site-and-season/"},"zh":{"title":"比较两个屋顶，重点看最影响你的月份","excerpt":"年发电量能帮助判断电费，月度分布加上停电情景才能看出配置是否合用。","url":"/insights/zh/solar-output-by-site-and-season/"},"es":{"title":"Compare los tejados en el mes que más le importa","excerpt":"La cifra anual orienta sobre el ahorro; el perfil mensual y un escenario de corte ayudan a elegir la configuración.","url":"/insights/es/solar-output-by-site-and-season/"},"ru":{"title":"Сравнивайте крыши по месяцу, который важен для проекта","excerpt":"Годовой итог полезен для расчёта экономии. Для выбора оборудования также нужны месячные данные и сценарий отключения.","url":"/insights/ru/solar-output-by-site-and-season/"}}},{"slug":"48v-battery-inverter-compatibility","locale":{"en":{"title":"A 48 V label is only the first compatibility check","excerpt":"Approve the exact battery and inverter pairing on paper before treating it as an orderable system.","url":"/insights/48v-battery-inverter-compatibility/"},"zh":{"title":"48 V 只是一道门槛，不能当作配套承诺","excerpt":"下单前，把电池和逆变器的准确型号对应起来，逐项书面确认。","url":"/insights/zh/48v-battery-inverter-compatibility/"},"es":{"title":"48 V es solo el primer filtro de compatibilidad","excerpt":"Confirme por escrito la combinación exacta antes de ofrecerla como sistema listo para pedir.","url":"/insights/es/48v-battery-inverter-compatibility/"},"ru":{"title":"48 В — только первый шаг проверки совместимости","excerpt":"Подтвердите письменно точное сочетание батареи и инвертора до оформления заказа.","url":"/insights/ru/48v-battery-inverter-compatibility/"}}}]};
const qhLabels={
 applications:['Applications','应用场景','Aplicaciones','Применение'],
 products:['Products','产品','Productos','Продукция'],
 compat:['Compatibility','兼容核对','Compatibilidad','Совместимость'],
 guides:['Guides','技术指南','Guías','Материалы'],
 project:['Project','项目需求','Proyecto','Проект'],
 capacity:['Estimate capacity','估算容量','Estimar capacidad','Расчёт ёмкости'],
 compare:['Compare products','对比产品','Comparar productos','Сравнение'],
 search:['Search & find','搜索与查找','Buscar','Поиск'],
 start:['Start here','从这里开始','Empezar','Начать'],
 title:['Find your way.','找到适合你的方案。','Encuentra tu solución.','Найдите подходящее решение.'],
 subtitle:['Explore the energy system','探索能源应用与系统','Explora el sistema energético','Выберите энергосистему'],
 home:['Home','返回首页','Inicio','Начало'],
 all:['All products','所有产品','Todos los productos','Вся продукция'],
 view:['View details','查看详情','Ver detalles','Подробнее'],
 documents:['Product documents','产品资料','Documentos del producto','Документы'],
 choose:['Choose your application','选择你的应用场景','Selecciona tu aplicación','Выберите применение'],
 explore:['Explore products','查看相关产品','Explorar productos','Посмотреть продукцию'],
 technical:['Guides & documents','指南与产品资料','Guías y documentos','Материалы и документы'],
 searchPlaceholder:['Search models, applications or technical guides…','搜索型号、应用场景或技术指南…','Busca modelos, aplicaciones o guías…','Модели, применение или материалы…'],
 noMatches:['No exact match. Try a different term or check product questions.','没有匹配结果。试试其他词，或查看产品常见问题。','No hay coincidencias. Prueba otro término o consulta las preguntas de producto.','Нет совпадений. Попробуйте другой запрос или вопросы о продукции.'],
 faq:['Product questions','产品常见问题','Preguntas de producto','Вопросы о продукции'],
 model:['Exact inverter brand and model','逆变器品牌及完整型号','Marca y modelo exacto del inversor','Марка и точная модель инвертора'],
 battV:['Battery voltage','电池电压','Tensión de batería','Напряжение аккумулятора'],
 protocol:['Communication','通讯方式','Comunicación','Связь'],
 unknown:['Not sure','尚不确定','No estoy seguro','Неизвестно'],
 review:['Review compatibility checks','核对兼容条件','Revisar compatibilidad','Проверить условия'],
 compatIntro:['Enter the exact equipment details. A brand name or voltage alone does not establish compatibility.','输入设备的确切型号。不能只凭品牌或电压判断兼容。','Indica los datos exactos. La marca o tensión por sí solas no garantizan compatibilidad.','Укажите точные данные. Одной марки или напряжения недостаточно.'],
 compatResult:['Verify the supported battery voltage window, BMS protocol, firmware, charge/discharge current and official model-level compatibility documents. This is a checklist, not a confirmed match.','核对支持的电池电压范围、BMS 协议、固件、充放电电流及具体型号的兼容文件。本清单不是兼容认证。','Verifica rango de tensión, protocolo BMS, firmware, corriente y documentación oficial de compatibilidad por modelo. No confirma compatibilidad.','Проверьте диапазон напряжения, протокол BMS, прошивку, ток и документы по конкретной модели. Совместимость не подтверждена.'],
 modelRequired:['Enter the exact model to continue.','请输入具体型号。','Introduce el modelo exacto.','Укажите точную модель.'],
 diffIntro:['Compare the published specifications for two products in the same category. Confirm operating conditions and system match before selecting.','对比同类两款产品的公开关键参数，最终选型仍需核具体工况与系统适配。','Compara especificaciones publicadas de dos productos de la misma categoría. Comprueba condiciones y compatibilidad.','Сравните опубликованные параметры двух продуктов одной категории. Проверьте условия и совместимость.'],
 first:['First model','第一款','Primer modelo','Первая модель'],
 second:['Second model','第二款','Segundo modelo','Вторая модель'],
 fewer:['This category has one product page. Explore its model details.','该分类只有一个产品页面，可查看具体型号详情。','Esta categoría tiene una página de producto. Consulta sus detalles.','В этой категории одна страница продукта. Посмотрите подробности.'],
 modelSpecs:['View full specifications','完整参数','Ver especificaciones','Характеристики'],
 multiModel:['See the product page for the individual models and their specifications.','各型号的参数请查看具体产品页。','Consulta los modelos y sus especificaciones en la página de producto.','Модели и характеристики приведены на странице продукта.'],
 productCategory:['Product category','产品分类','Categoría','Категория'],
 next:['Related tasks','相关操作','Tareas relacionadas','Другие действия'],
 briefing:['Prepare an enquiry','准备项目询盘','Preparar una solicitud','Подготовить запрос'],
 qty:['Required quantity','预计数量','Cantidad prevista','Количество'],
 application:['Application','应用场景','Aplicación','Применение'],
 projectIntro:['Share your application, destination and requirements with the team. Nothing is sent automatically.','整理应用、目的地和项目需求。不会自动发送消息。','Comparte aplicación, destino y requisitos. No se envía nada automáticamente.','Укажите применение, страну и требования. Отправки автоматически нет.'],
 contact:['Contact sales','联系销售','Contactar con ventas','Связаться с продажами'],
 copy:['Copy project brief','复制项目摘要','Copiar resumen','Копировать запрос'],
 copied:['Copied','已复制','Copiado','Скопировано'],
 prepare:['Prepare project brief','生成项目摘要','Preparar resumen','Подготовить запрос'],
 guideLink:['View application solutions','查看应用方案','Ver soluciones','Посмотреть решения']
};
const qhT=k=>by(...qhLabels[k]);
const qhFamily={
 residential:['Residential & system storage','家用及系统储能','Almacenamiento residencial','Домашние накопители'],
 balcony:['Balcony storage','阳台储能','Almacenamiento de balcón','Балконные накопители'],
 commercial:['Commercial & industrial','工商业储能','Almacenamiento comercial','Коммерческие системы'],
 deepcycle:['Deep-cycle batteries','深循环电池','Baterías de ciclo profundo','Аккумуляторы глубокого цикла'],
 inverter:['Hybrid inverters','混合逆变器','Inversores híbridos','Гибридные инверторы'],
 portable:['Portable power','便携电源','Estaciones portátiles','Портативные станции'],
 mobility:['Mobility batteries','动力电池','Baterías de movilidad','Тяговые аккумуляторы']
};
const qhFamilyName=k=>qhFamily[k]?by(...qhFamily[k]):qhT('all');
const qhIcons={home:'<path d="M3 11 12 3l9 8v10H5V11M9 21v-7h6v7"/>',grid:'<rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/>',inverter:'<rect x="5" y="3" width="14" height="18" rx="2"/><path d="M8 10c2-4 5 4 8 0M8 15h8m-8 3h3"/>',file:'<path d="M5 3h10l4 4v14H5zM14 3v5h5M8 12h8m-8 4h8"/>',tools:'<path d="m5 20 11-11M14 3l4 3 3-1-2 5-5 1-4-4V3M3 20l2 2 4-4-2-2z"/>',dial:'<path d="M3 17a9 9 0 1 1 18 0M12 16l4-6M5 16h2m10 0h2M12 5v2"/>',compare:'<path d="M3 4h7v16H3zM14 4h7v16h-7zM5 8h3m8 0h3M5 12h3m8 0h3"/>',search:'<circle cx="10" cy="10" r="6"/><path d="m15 15 6 6"/>',light:'<path d="M12 21V6h7v3h-7M9 21h6M18 12l2 3m-5-3 1 3"/>'};
function qhIcon(k){const a=el('span','qh-icon');a.setAttribute('aria-hidden','true');a.innerHTML='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">'+qhIcons[k]+'</svg>';return a}
function qhButton(label,id,icon,select,cls='qh-pill'){const b=button('',cls,()=>select(id));b.dataset.qhMode=id;const txt=el('span','',label);b.append(qhIcon(icon),txt);return b}
const qhViews={applications:['applications','home'],products:['products','grid'],compat:['compat','inverter'],guides:['guides','file'],sales:['project','tools'],calc:['capacity','dial'],compare:['compare','compare'],faq:['search','search']};
function qhNav(id,select,cls){const [label,icon]=qhViews[id];return qhButton(qhT(label),id,icon,select,cls)}
function qhRelated(panel,ids){const area=el('div','qh-related');area.append(el('small','',qhT('next')));const row=el('div','qh-related-row');ids.forEach(id=>row.append(qhNav(id,k=>navigate(k),'ai-secondary qh-nav-button')));area.append(row);panel.append(area)}
function navigate(id){snapshot();paint(id);dialog.querySelector('.qh-back')?.focus({preventScroll:true});dialog.scrollTop=0}
function qhLink(text,href,cls='qh-link'){const a=el('a',cls,text);a.href=href;return a}
const qhTranslate=raw=>qhPacks[fullLocale()]?.[raw]||window.ANTHRISE_I18N?.text?.(raw)||raw;
const qhLocal=p=>{
 const l=fullLocale(),d=p.locale[l]||p.locale.en;
 if(primaryLocales.includes(l))return d;
 const translated=qhTranslate(d.title);return {...d,title:p.family&&translated===d.title?p.model+' · '+qhFamilyName(p.family):translated,excerpt:d.excerpt?qhTranslate(d.excerpt):d.excerpt,spec:d.spec?.map(([k,v])=>[qhTranslate(k),qhTranslate(v)])};
};
function qhWithLocale(path){const l=fullLocale();if(primaryLocales.includes(l))return path;const [url,hash]=path.split('#');return url+(url.includes('?')?'&':'?')+'lang='+encodeURIComponent(l)+(hash?'#'+hash:'')}
function qhGuideTitle(g,d){return g.locale[fullLocale()]?d.title:d.title+' · '+by('English article','英文文章','Artículo en inglés','Статья на английском')}
const qhProdUrl=p=>qhWithLocale('/products/'+p.id+'-'+locale()+'.html');
const qhHomeUrl=()=>window.ANTHRISE_I18N?.home?.(fullLocale())||(locale()==='en'?'/':('/home-'+locale()+'.html'));
const qhSolUrl=()=>qhHomeUrl()+'#solutions';
const qhContactUrl=()=>'/contact.html?lang='+encodeURIComponent(fullLocale())+'#inquiry';
const qhSelect=(label,options,value,callback)=>{
 const l=el('label','ai-field',label),sel=el('select');for(const [v,txt] of options)sel.add(new Option(txt,v));if(value!=null&&options.some(v=>v[0]===value))sel.value=value;l.append(sel);if(callback)sel.onchange=()=>callback(sel.value);return [l,sel];
};
let qhFamilyFilter='',qhProductSearch='',qhCompat={model:'',voltage:'unknown',protocol:'unknown'},qhCompatDone=false,qhCompare={family:'residential',a:'ess10',b:'harbor-16-pro'},qhProjectQty='',qhProjectFamily='';
function qhProductCard(p){
 const box=el('div','qh-product-card'),d=qhLocal(p);
 box.append(el('strong','',d.title),el('small','',qhFamilyName(p.family)));
 if(d.spec.length){const row=el('p','');row.textContent=d.spec.slice(0,3).map(x=>x[1]).join(' · ');box.append(row);}
 box.append(qhLink(qhT('view')+' →',qhProdUrl(p)));
 return box;
}
function buildProducts(panel){
 panel.append(el('h3','qh-section-title',qhT('products')));
 const [category,select]=qhSelect(qhT('productCategory'),[['',qhT('all')],...Object.keys(qhFamily).map(k=>[k,qhFamilyName(k)])],qhFamilyFilter);
 const input=el('input','ai-search');input.type='search';input.placeholder=qhT('searchPlaceholder');input.value=qhProductSearch;
 const list=el('div','qh-products');panel.append(category,input,list);
 function render(){list.replaceChildren();const q=qhProductSearch.toLowerCase().trim();const a=qhData.products.filter(p=>(!qhFamilyFilter||qhFamilyFilter===p.family)&&(!q||[p.id,p.model,...(p.aliases||[]),p.locale.en.title,qhLocal(p).title,qhFamilyName(p.family)].join(' ').toLowerCase().includes(q)));a.forEach(p=>list.append(qhProductCard(p)));if(!a.length)list.append(el('p','ai-muted',qhT('noMatches')));}
 select.onchange=()=>{qhFamilyFilter=select.value;render()};input.oninput=()=>{qhProductSearch=input.value;render()};render();qhRelated(panel,['compare','compat','guides','sales']);
}
const qhAppHints={
 residential:['Size the backup or solar storage system from loads and energy.','根据用电负载和容量需求选择家庭储能。','Dimensiona según cargas y energía.','Подбор по нагрузке и энергии.'],
 balcony:['Check microinverter, mounting, plug and local export rules.','核对微逆、阳台安装、插座与防逆流要求。','Comprueba microinversor, montaje, enchufe y vertido.','Проверьте микроинвертор, крепление и правила сети.'],
 commercial:['Review interval demand, peak power and site requirements.','核对分时负荷、峰值功率及项目条件。','Revisa la demanda, potencia y requisitos de la instalación.','Проверьте нагрузки, пиковую мощность и условия.'],
 deepcycle:['Match voltage, current and equipment dimensions.','核对电压、电流和设备安装尺寸。','Comprueba tensión, corriente y dimensiones.','Сверьте напряжение, ток и размеры.'],
 portable:['Match running output, surge, runtime and local sockets.','核对输出、启动冲击、续航及本地插座。','Comprueba potencia, picos, autonomía y enchufes.','Сверьте мощность, пуск, автономность и розетки.'],
 mobility:['Confirm vehicle controller, voltage, dimensions and charger.','确认车辆控制器、电压、尺寸和充电器。','Confirma controlador, tensión, dimensiones y cargador.','Проверьте контроллер, напряжение, размеры и зарядное устройство.'],
 inverter:['Match phases, voltage, battery protocol and regional grid rules.','核对相数、电压、电池协议与当地并网要求。','Comprueba fases, tensión, protocolo y reglas de red.','Проверьте фазы, напряжение, протокол и правила сети.']
};
function buildApplications(panel){
 panel.append(el('h3','qh-section-title',qhT('choose')));
 const grid=el('div','qh-app-grid');
 Object.keys(qhFamily).forEach(f=>{const icon=({residential:'home',balcony:'home',commercial:'grid',deepcycle:'compare',portable:'dial',mobility:'tools',inverter:'inverter'})[f];const b=button('','qh-app-card',()=>{qhFamilyFilter=f;qhProductSearch='';qhProjectFamily=f;if(f==='residential')use=0;if(f==='balcony')use=3;if(f==='commercial')use=4;if(f==='portable')use=2;navigate('products')});b.append(qhIcon(icon),el('strong','',qhFamilyName(f)),el('small','',by(...qhAppHints[f])));grid.append(b);});
 const light=el('div','qh-app-card qh-light-project');light.append(qhIcon('light'),el('strong','',by('Solar lighting projects','太阳能照明项目','Proyectos de iluminación solar','Солнечное освещение')),el('small','',by('Explore lighting applications, mounting and autonomy requirements.','查看照明应用、安装和续航需求。','Explora las aplicaciones, montaje y autonomía.','Применение, монтаж и автономность.')),qhLink(qhT('guideLink')+' →',qhSolUrl()));grid.append(light);panel.append(grid);qhRelated(panel,['calc','compat','sales']);
}
function buildCompatibility(panel){
 panel.append(el('h3','qh-section-title',qhT('compat')),el('p','ai-muted',qhT('compatIntro')));
 const [lm,model]=field(qhT('model'),{value:qhCompat.model,maxLength:150});model.oninput=()=>{qhCompat.model=model.value;qhCompatDone=false;result.hidden=true};
 const [lv,v]=qhSelect(qhT('battV'),[['unknown',qhT('unknown')],['48/51.2V','48 / 51.2 V'],['high',by('High voltage','高压','Alta tensión','Высокое напряжение')],['12/24V','12 / 24 V']],qhCompat.voltage,val=>{qhCompat.voltage=val;qhCompatDone=false;result.hidden=true});
 const [lp,p]=qhSelect(qhT('protocol'),[['unknown',qhT('unknown')],['CAN','CAN'],['RS485','RS485'],['other',by('Other','其他','Otro','Другое')]],qhCompat.protocol,val=>{qhCompat.protocol=val;qhCompatDone=false;result.hidden=true});
 const fields=el('div','ai-fields');fields.append(lv,lp);panel.append(lm,fields);
 const result=el('div','qh-feedback');result.setAttribute('aria-live','polite');result.hidden=!qhCompatDone;
 function show(){result.replaceChildren();result.hidden=false;if(!qhCompat.model.trim()){result.append(el('p','',qhT('modelRequired')));return}result.append(el('strong','',qhCompat.model+' · '+v.options[v.selectedIndex].text+' · '+p.options[p.selectedIndex].text),el('p','',qhT('compatResult')));result.append(button(qhT('contact'),'ai-cta',()=>navigate('sales')));}
 panel.append(button(qhT('review')+' →','ai-cta',()=>{qhCompatDone=!!qhCompat.model.trim();show()}),result);if(qhCompatDone)show();qhRelated(panel,['guides','products','compare']);
}
function buildCompare(panel){
 panel.append(el('h3','qh-section-title',qhT('compare')),el('p','ai-muted',qhT('diffIntro')));
 const [cat,sel]=qhSelect(qhT('productCategory'),Object.keys(qhFamily).map(k=>[k,qhFamilyName(k)]),qhCompare.family);
 const area=el('div','qh-compare-area');panel.append(cat,area);
 function draw(){area.replaceChildren();const records=qhData.products.filter(p=>p.family===qhCompare.family),opts=records.map(p=>[p.id,qhLocal(p).title]);if(!records.length)return;
 if(records.length===1){area.append(el('p','ai-muted',qhT('fewer')),qhProductCard(records[0]));return;}
 if(!records.some(p=>p.id===qhCompare.a))qhCompare.a=records[0].id;
 if(!records.some(p=>p.id===qhCompare.b))qhCompare.b=records[1].id;
 const [la,a]=qhSelect(qhT('first'),opts,qhCompare.a),[lb,b]=qhSelect(qhT('second'),opts,qhCompare.b);const inputs=el('div','ai-fields');inputs.append(la,lb);const columns=el('div','qh-compare-columns');area.append(inputs,columns);
 function populate(){columns.replaceChildren();for(const id of [a.value,b.value]){const p=records.find(v=>v.id===id),data=qhLocal(p);const c=el('div','qh-compare-card');c.append(el('h4','',data.title));if(data.spec.length){const dl=el('dl');data.spec.forEach(([k,v])=>{const d=el('div');d.append(el('dt','',k),el('dd','',v));dl.append(d)});c.append(dl)}else c.append(el('p','ai-muted',qhT('multiModel')));c.append(qhLink(qhT('modelSpecs')+' →',qhProdUrl(p)));columns.append(c);}}
 a.onchange=()=>{qhCompare.a=a.value;populate()};b.onchange=()=>{qhCompare.b=b.value;populate()};populate();
 }
 sel.onchange=()=>{qhCompare.family=sel.value;draw()};draw();qhRelated(panel,['calc','compat','guides','sales']);
}
function buildGuides(panel){
 panel.append(el('h3','qh-section-title',qhT('technical')));
 const cards=el('div','qh-guide-list');for(const g of qhData.guides){const d=qhLocal(g);if(!d)continue;const a=qhLink(qhGuideTitle(g,d),qhWithLocale(d.url),'qh-guide');a.append(el('small','',d.excerpt));cards.append(a)}
 panel.append(cards,el('h4','qh-section-title',qhT('documents')));
 const [l,sel]=qhSelect(qhT('products'),qhData.products.map(p=>[p.id,qhLocal(p).title]),qhData.products.find(p=>p.id===window.ANTHRISE_PAGE?.id)?.id||'ess10');const doc=qhLink(qhT('documents')+' →',qhProdUrl(qhData.products.find(p=>p.id===sel.value))+'#ar-pd-docs','ai-secondary');
 sel.onchange=()=>{doc.href=qhProdUrl(qhData.products.find(p=>p.id===sel.value))+'#ar-pd-docs'};
 panel.append(l,doc,qhLink(by('Warranty policy','质保政策','Garantía','Гарантия')+' →','/warranty-policy.html?lang='+encodeURIComponent(fullLocale()),'qh-link'));qhRelated(panel,['compat','calc','products']);
}
function buildSearch(panel){
 const input=el('input','ai-search');input.type='search';input.placeholder=qhT('searchPlaceholder');input.ariaLabel=qhT('search');panel.append(el('h3','qh-section-title',qhT('search')),input);
 const list=el('div','qh-search-results');panel.append(list);
 function render(){list.replaceChildren();const q=input.value.trim().toLowerCase();if(!q){qhRelated(list,['products','guides','calc','compat']);list.append(button(qhT('faq'),'ai-secondary',()=>navigate('questions')));return;}
 const ps=qhData.products.filter(p=>[p.id,p.model,...(p.aliases||[]),p.locale.en.title,qhLocal(p).title,qhFamilyName(p.family)].join(' ').toLowerCase().includes(q));const gs=qhData.guides.filter(g=>[g.slug,g.locale.en?.title,qhLocal(g)?.title,qhLocal(g)?.excerpt].join(' ').toLowerCase().includes(q));
 ps.forEach(p=>list.append(qhProductCard(p)));gs.forEach(g=>{const d=qhLocal(g);list.append(qhLink(qhGuideTitle(g,d)+' →',qhWithLocale(d.url),'qh-guide'))});
 if(!ps.length&&!gs.length)list.append(el('p','ai-muted',qhT('noMatches')));list.append(button(qhT('faq'),'ai-secondary',()=>navigate('questions')));
 }
 input.oninput=render;render();
}
function buildProject(panel){
 panel.append(el('h3','qh-section-title',qhT('briefing')),el('p','ai-muted',qhT('projectIntro')));
 const [location,pl]=field(t('country'),{value:place,maxLength:120});pl.oninput=()=>{place=pl.value;summary.hidden=true};
 const options=[['',qhT('unknown')],...Object.keys(qhFamily).map(k=>[k,qhFamilyName(k)]),['lighting',by('Solar lighting project','太阳能照明项目','Proyecto de iluminación','Проект освещения')]];
 const [app,sel]=qhSelect(qhT('application'),options,qhProjectFamily||({3:'balcony',4:'commercial',5:'lighting',2:'portable'})[use]||'residential',v=>{qhProjectFamily=v;summary.hidden=true});
 const [qty,inp]=field(qhT('qty'),{type:'number',min:1,step:1,value:qhProjectQty});inp.oninput=()=>{qhProjectQty=inp.value;summary.hidden=true};
 const note=el('label','ai-field',t('site')),txt=el('textarea','ai-search');txt.rows=4;txt.maxLength=1400;txt.value=notes;note.append(txt);txt.oninput=()=>{notes=txt.value;summary.hidden=true};
 if(!notes&&qhCompat.model.trim())txt.placeholder=qhCompat.model;
 const fields=el('div','ai-fields');fields.append(location,qty);panel.append(app,fields,note);
 const summary=el('div','qh-feedback');summary.hidden=true;summary.setAttribute('aria-live','polite');
 const prepare=button(qhT('prepare')+' →','ai-cta',()=>{
  notes=txt.value;qhProjectFamily=sel.value;const appName=sel.options[sel.selectedIndex].text;
  const lines=[qhT('application')+': '+appName,t('country')+': '+place,qhT('qty')+': '+(qhProjectQty||qhT('unknown'))];
  if(last?.ok)lines.push(t('daily')+': '+uNum(last.dailyKWh)+' kWh',t('backup')+': '+(chosen.backup||'24')+' h',t('bat')+': '+uNum(last.nominalBatteryKWh)+' kWh');
  if(qhCompat.model.trim())lines.push(qhT('model')+': '+qhCompat.model, qhT('battV')+': '+qhCompat.voltage,qhT('protocol')+': '+qhCompat.protocol);
  if(notes.trim())lines.push(notes.trim());const body=lines.join('\n');summary.replaceChildren(el('pre','qh-summary',body));const actions=el('div','ai-row');const copy=button(qhT('copy'),'ai-secondary',async()=>{try{await navigator.clipboard.writeText(body);copy.textContent=qhT('copied')}catch{const ta=el('textarea','ai-search');ta.value=body;summary.append(ta);ta.select();}});const mail=qhLink(qhT('contact')+' →','mailto:inquiry@anthrise-tech.com?subject='+encodeURIComponent('ANTHRISE · '+appName)+'&body='+encodeURIComponent(body),'ai-cta');actions.append(copy,mail);summary.append(actions,el('p','ai-muted',t('handoffHelp')));summary.hidden=false;
 });panel.append(prepare,summary);qhRelated(panel,['products','guides','compat']);
}

/* An explicit, non-modal hover preview never takes focus or locks scrolling. */
let peek, showTimer, closeTimer, returnToLauncher=false;
const canPeek=matchMedia('(hover:hover) and (pointer:fine)');
const launcher=()=>document.getElementById('ar-advisor-launch');
function syncDisclosure(){
 const b=launcher();if(!b)return;
 const peeking=!!peek&&!peek.hidden;
 b.setAttribute('aria-expanded',String(!!dialog?.open||peeking));
 b.setAttribute('aria-controls',peeking?'ar-advisor-peek':'ar-advisor');
}
function dropPeek(){
 clearTimeout(showTimer);clearTimeout(closeTimer);
 if(peek)peek.hidden=true;
 syncDisclosure();
}
function choicesView(container,select){
 const intro=el('h3','qh-welcome-title',qhT('title'));container.append(intro);
 const compass=el('div','qh-compass');compass.append(el('div','qh-compass-ring'));
 const core=qhButton(qhT('start'),'applications','dial',select,'qh-compass-core');compass.append(core);
 for(const [id,pos] of [['applications','north'],['products','west'],['compat','east'],['guides','southwest'],['sales','southeast']]){
  const b=qhNav(id,select,'qh-orbit-node');b.dataset.position=pos;compass.append(b);
 }
 container.append(compass);const tools=el('div','qh-compass-tools');for(const id of ['calc','compare','faq'])tools.append(qhNav(id,select,'qh-pill'));container.append(tools);
 const foot=el('div','qh-compass-foot');foot.append(el('span','','ANTHRISE'),button(qhT('home')+' ↗','qh-home',()=>select('welcome')));container.append(foot);
}
function studioHeading(titleId){
 const hd=el('div','ai-heading qh-heading'),icon=el('span','qh-header-icon');icon.append(qhIcon('dial'));const group=el('div','qh-heading-copy'),title=el('h2','',supportText());title.id=titleId;group.append(title);
 if(titleId==='ar-peek-title'||tab==='welcome')group.append(el('small','',qhT('subtitle')));
 else group.append(el('small','',tab==='questions'?qhT('faq'):qhT(qhViews[tab]?.[0]||'title')));
 hd.append(icon,group);return hd;
}
function postponeClose(){
 clearTimeout(showTimer);clearTimeout(closeTimer);
 closeTimer=setTimeout(()=>{
  if(!peek?.contains(document.activeElement))dropPeek();
 },380);
}
async function showPeek(){
 if(!canPeek.matches||dialog?.open)return;await ensureQhLocale();if(!canPeek.matches||dialog?.open||!launcher()?.matches(':hover'))return;
 clearTimeout(closeTimer);
 if(!peek){
  peek=el('section','ar-advisor-peek');peek.id='ar-advisor-peek';peek.dataset.noTranslate='';peek.hidden=true;
  peek.setAttribute('role','dialog');peek.setAttribute('aria-modal','false');peek.setAttribute('aria-labelledby','ar-peek-title');
  peek.addEventListener('pointerenter',()=>clearTimeout(closeTimer));
  peek.addEventListener('pointerleave',postponeClose);
  peek.addEventListener('focusout',e=>{if(!peek.contains(e.relatedTarget)&&e.relatedTarget!==launcher())postponeClose();});
  document.body.append(peek);
 }
 const x=button('×','ai-close',()=>dropPeek());x.ariaLabel=t('close');
 const pane=el('div','ai-pane ar-support-welcome qh-welcome');choicesView(pane,id=>open(id));
 const hd=studioHeading('ar-peek-title');hd.append(x);peek.dir=qhRTL()?'rtl':'ltr';peek.replaceChildren(hd,pane);peek.hidden=false;
 syncDisclosure();
}
function hoverLauncher(b){
 if(b.dataset.arHoverReady)return;b.dataset.arHoverReady='';
 b.addEventListener('pointerenter',e=>{
  if(e.pointerType!=='mouse'||!canPeek.matches||dialog?.open)return;
  clearTimeout(closeTimer);clearTimeout(showTimer);if(!peek||peek.hidden)showTimer=setTimeout(showPeek,200);
 });
 b.addEventListener('pointerleave',e=>{if(e.pointerType==='mouse')postponeClose();});
}
document.addEventListener('keydown',e=>{
 if(e.key==='Escape'&&peek&&!peek.hidden&&!dialog?.open){
  const focused=peek.contains(document.activeElement);
  dropPeek();if(focused)launcher()?.focus({preventScroll:true});
 }
});
document.addEventListener('pointerdown',e=>{if(peek&&!peek.hidden&&!peek.contains(e.target)&&!launcher()?.contains(e.target))dropPeek();},{passive:true});
canPeek.addEventListener('change',dropPeek);

function closeBtn(d){const x=button('×','ai-close',()=>d.close());x.ariaLabel=t('close');return x}
function paint(which){
 tab=which;calc=null;dialog.dataset.mode=which;dialog.dir=qhRTL()?'rtl':'ltr';const hd=studioHeading('ar-advisor-title');hd.append(closeBtn(dialog));dialog.replaceChildren(hd);
 if(which==='welcome'){
  const pane=el('div','ai-pane ar-support-welcome qh-welcome');choicesView(pane,id=>{paint(id);dialog.querySelector('.qh-back,.ai-close')?.focus({preventScroll:true});});dialog.append(pane);return;
 }
 const pane=el('div','ai-pane qh-module-pane');const back=button((qhRTL()?'› ':'‹ ')+qhT('home'),'qh-back',()=>navigate('welcome'));pane.append(back);dialog.append(pane);
 if(which==='calc'){pane.append(el('h3','qh-section-title',qhT('capacity')));buildCalc(pane);qhRelated(pane,['compare','compat','guides']);}
 else if(which==='questions'){buildFAQ(pane);qhRelated(pane,['faq','guides','compat']);}
 else if(which==='faq')buildSearch(pane);
 else if(which==='products')buildProducts(pane);
 else if(which==='applications')buildApplications(pane);
 else if(which==='compat')buildCompatibility(pane);
 else if(which==='compare')buildCompare(pane);
 else if(which==='guides')buildGuides(pane);
 else if(which==='sales')buildProject(pane);
 else {pane.append(el('p','',qhT('noMatches')));qhRelated(pane,['products','guides','sales']);}
}
async function open(which='calc',mode){
 await ensureQhLocale();
 if((peek&&!peek.hidden)||document.activeElement===launcher())returnToLauncher=true;
 dropPeek();
 if(mode!==undefined&&mode!==use){snapshot();use=mode;last=null;}else snapshot();
 if(!dialog){
  dialog=el('dialog','ai-dialog');dialog.id='ar-advisor';dialog.dataset.noTranslate='';dialog.setAttribute('aria-labelledby','ar-advisor-title');document.body.append(dialog);
  dialog.addEventListener('close',()=>{syncDisclosure();if(returnToLauncher){returnToLauncher=false;launcher()?.focus({preventScroll:true});}});
  dialog.addEventListener('click',event=>{if(event.target!==dialog)return;const r=dialog.getBoundingClientRect();if(event.clientX<r.left||event.clientX>r.right||event.clientY<r.top||event.clientY>r.bottom)dialog.close();});
 }
 paint(which);if(!dialog.open)dialog.showModal();
 syncDisclosure();
}
window.ANTHRISE_openAdvisor=open;

function addLinks(){
 const nav=document.querySelector('.anthrise-nav-links');if(!nav||nav.hasAttribute('data-insights-nav'))return;
 let a=nav.querySelector('.ai-navlink');if(!a){a=el('a','ai-navlink');a.dataset.primaryPage='insights'; a.dataset.noTranslate='';nav.querySelector('[data-primary-page="contact"]')?.before(a);}
 const actual=window.ANTHRISE_I18N?.language||locale();
 a.textContent=window.ANTHRISE_CUSTOMER_COPY?.[actual]?.Insights||by('Insights','行业洞察','Guías','Материалы');
 if(preview&&/^#insights(?:[/-]|$)/.test(location.hash))a.setAttribute('aria-current','page');else a.removeAttribute('aria-current');
 a.href=preview?'#insights':(['en','zh','es','ru'].includes(actual)?'/insights/'+(actual==='en'?'':actual+'/'):'/insights/?lang='+encodeURIComponent(actual));
 if(preview)a.onclick=e=>{e.preventDefault();window.ANTHRISE_openInsights?.()};
}
function mount(){
 if(!document.body)return;ensureQhLocale();addLinks();
 let b=document.getElementById('ar-advisor-launch');if(!b){b=button('','ai-launch',()=>open('welcome'));b.id='ar-advisor-launch';document.body.append(b)}
 b.setAttribute('aria-label',supportText());b.title=supportText();b.dataset.noTranslate='';
 b.setAttribute('aria-haspopup','dialog');syncDisclosure();
 if(!b.querySelector('.ar-support-face'))b.replaceChildren(face());
 /* The sizing guide opens only on user activation. */
 const s=document.getElementById('solution-scenes');
 if(s&&!s.querySelector('#ar-advisor-entry')){
  const box=el('div','ai-row');box.id='ar-advisor-entry';
  const b=button(t('title'),'ai-cta',()=>{
   const active=all('.sceneNav button',s).findIndex(n=>n.getAttribute('aria-pressed')==='true');
   open('calc',[0,4,2,5][active]??0);
  });box.append(b);(s.querySelector('.sceneActions')||s).append(box);
 }
 if(s?.querySelector('#ar-advisor-entry button'))s.querySelector('#ar-advisor-entry button').textContent=t('title');
 if(dialog?.open){snapshot();paint(tab)}
}
document.addEventListener('DOMContentLoaded',mount,{once:true});
if(document.readyState!=='loading')mount();
addEventListener('anthrise:language-ready',()=>{dropPeek();ensureQhLocale().then(()=>mount());});addEventListener('hashchange',()=>{dropPeek();requestAnimationFrame(mount);});
document.addEventListener('click',e=>{if(e.target.closest('[data-open-advisor]')){e.preventDefault();open('welcome')}});
})();


