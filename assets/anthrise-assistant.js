/* No network, API key, or automated sending. Calculator uses a separate deterministic module. */
(() => {
'use strict';
const preview=document.documentElement.hasAttribute('data-anthrise-html-preview');
if(window.ANTHRISE_openAdvisor)return;
const locale=()=>{const v=(window.ANTHRISE_I18N?.language||document.documentElement.lang||'en').split('-')[0];return ['en','zh','es','ru'].includes(v)?v:'en'};
const by=(en,zh,es,ru)=>({en,zh,es,ru}[locale()]);
const lit={
 title:['Energy advisor','能源选型助手','Asesor energético','Помощник по подбору'],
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
 x.innerHTML=svg+'<span class="ar-orb-gaze"><svg class="ar-orb-expression" viewBox="0 0 40 14" width="40" height="14" fill="none" aria-hidden="true" focusable="false"><g><path d="M3.8 6.3Q8.6 6 14.8 8.3M24.2 7.4Q29.7 5.6 36.1 5.7"/><path class="ar-orb-eye-glint" d="M7.4 7.2l.1 1.1m19.7-1.1l.1 1.1"/></g></svg></span>';
 return x;
}
const all=(s,r=document)=>[...r.querySelectorAll(s)];
const el=(tag,classes,text)=>{const x=document.createElement(tag);if(classes)x.className=classes;if(text)x.textContent=text;return x;};
const button=(label,classes,action)=>{const b=el('button',classes,label);b.type='button';b.onclick=action;return b};
const uNum=(a)=>new Intl.NumberFormat(locale(),{maximumFractionDigits:2,minimumFractionDigits:2}).format(a);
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
 if(use>=3){form.append(button(t('sales'),'ai-cta',()=>{snapshot();paint('sales')}));calc.querySelector('[name="place"]').oninput=e=>{place=e.target.value};return;}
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
  const name=by(...title);if(q&&!keywords.test(q)&&!name.toLowerCase().includes(q))continue;
  count++;const d=el('details');if(q)d.open=true;d.append(el('summary','',name),el('p','',by(...answer)));list.append(d);
 }
 if(!count)list.append(el('p','',t('missing')));
 list.append(button(t('sales'),'ai-secondary',()=>paint('sales')));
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
 const intro=el('p','ar-support-bubble',supportIntro()),row=el('div','ar-support-choices');
 welcomeItems().forEach(([id,label,desc],i)=>{
  const opt=button('','ar-support-choice',()=>select(id));
  const n=el('span','ar-choice-index','0'+(i+1));n.setAttribute('aria-hidden','true');
  const words=el('span','ar-choice-copy');words.append(el('strong','',label),el('small','',desc));
  const arrow=el('span','ar-choice-arrow','→');arrow.setAttribute('aria-hidden','true');
  opt.append(n,words,arrow);row.append(opt);
 });
 container.append(intro,row);
}
function studioHeading(titleId){
 const hd=el('div','ai-heading'),brand=el('span','ar-advisor-signature','ANTHRISE'),title=el('h2','',supportText());
 title.id=titleId;hd.append(brand,title);return hd;
}
function postponeClose(){
 clearTimeout(showTimer);clearTimeout(closeTimer);
 closeTimer=setTimeout(()=>{
  if(!peek?.contains(document.activeElement))dropPeek();
 },380);
}
function showPeek(){
 if(!canPeek.matches||dialog?.open)return;
 clearTimeout(closeTimer);
 if(!peek){
  peek=el('section','ar-advisor-peek');peek.id='ar-advisor-peek';peek.hidden=true;
  peek.setAttribute('role','dialog');peek.setAttribute('aria-modal','false');peek.setAttribute('aria-labelledby','ar-peek-title');
  peek.addEventListener('pointerenter',()=>clearTimeout(closeTimer));
  peek.addEventListener('pointerleave',postponeClose);
  peek.addEventListener('focusout',e=>{if(!peek.contains(e.relatedTarget)&&e.relatedTarget!==launcher())postponeClose();});
  document.body.append(peek);
 }
 const x=button('×','ai-close',()=>dropPeek());x.ariaLabel=t('close');
 const pane=el('div','ai-pane ar-support-welcome');choicesView(pane,id=>open(id));
 peek.replaceChildren(x,studioHeading('ar-peek-title'),pane);peek.hidden=false;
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
 tab=which;calc=null;dialog.dataset.mode=which;dialog.replaceChildren(closeBtn(dialog));
 const hd=studioHeading('ar-advisor-title');
 if(which!=='welcome')hd.append(el('p','',t('sub')));
 dialog.append(hd);
 if(which==='welcome'){
  const pane=el('div','ai-pane ar-support-welcome');
  choicesView(pane,id=>{paint(id);dialog.querySelector('.ai-close')?.focus({preventScroll:true});});
  dialog.append(pane);return;
 }
 const pane=el('div','ai-pane');const tabs=el('div','ai-tabs');tabs.setAttribute('role','group');
 for(const k of ['calc','faq','sales']){const b=button(t(k),'',()=>{snapshot();paint(k)});b.setAttribute('aria-pressed',String(tab===k));tabs.append(b)}pane.append(tabs);dialog.append(pane);
 if(which==='calc')buildCalc(pane);if(which==='faq')buildFAQ(pane);if(which==='sales')buildSales(pane);
}
function open(which='calc',mode){
 if((peek&&!peek.hidden)||document.activeElement===launcher())returnToLauncher=true;
 dropPeek();
 if(mode!==undefined&&mode!==use){snapshot();use=mode;last=null;}else snapshot();
 if(!dialog){
  dialog=el('dialog','ai-dialog');dialog.id='ar-advisor';dialog.setAttribute('aria-labelledby','ar-advisor-title');document.body.append(dialog);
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
 if(!document.body)return;addLinks();
 let b=document.getElementById('ar-advisor-launch');if(!b){b=button('','ai-launch',()=>open('welcome'));b.id='ar-advisor-launch';document.body.append(b)}
 b.setAttribute('aria-label',supportText());b.removeAttribute('title');b.dataset.noTranslate='';
 b.setAttribute('aria-haspopup','dialog');syncDisclosure();
 if(!b.querySelector('.ar-support-face'))b.replaceChildren(face());
 hoverLauncher(b);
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
addEventListener('anthrise:language-ready',()=>{dropPeek();mount();});addEventListener('hashchange',()=>{dropPeek();requestAnimationFrame(mount);});
document.addEventListener('click',e=>{if(e.target.closest('[data-open-advisor]')){e.preventDefault();open()}});
})();


/* A fine pointer can nudge the orb before hovering; it never changes button behavior. */
(() => {
 const eligible=matchMedia('(hover:hover) and (pointer:fine) and (prefers-reduced-motion:no-preference)');
 let frame=0,point=null,active=null;
 function reset(){
  if(active){
   for(const k of ['x','y','rot','sx','sy','skew','shape'])active.style.removeProperty('--orb-'+k);
   active.removeAttribute('data-orb-near');active=null;
  }
 }
 function paint(){
  frame=0;
  const launch=document.getElementById('ar-advisor-launch');
  const orb=launch?.querySelector('.ar-support-face');
  if(!eligible.matches||!point||!orb||document.getElementById('ar-advisor')?.matches(':not([hidden])')){reset();return}
  if(active&&active!==orb)reset();
  const r=launch.getBoundingClientRect();
  const dx=point.x-(r.left+r.width/2),dy=point.y-(r.top+r.height/2);
  const distance=Math.hypot(dx,dy),radius=105;
  if(distance>=radius){reset();return}
  active=orb;
  const weight=(1-distance/radius)**.91,ux=dx/Math.max(distance,1),uy=dy/Math.max(distance,1);
  const angle=Math.atan2(dy,dx),strength=Math.min(1,weight*1.42);
  const horizontal=[0,.5,1,1.5],vertical=[.5,1,1.5,2];
  const profile=angles=>angles.map((f,i)=>Math.round(50+strength*(27*Math.sin(angle+f*Math.PI)+15*Math.cos(angle*2+f*Math.PI+.8)+(i%2?6:-6)))+'%').join(' ');
  const values={x:9*ux*strength+'px',y:8*uy*strength+'px',rot:(10*ux-5*uy)*strength+'deg',skew:(14*ux+6*uy)*strength+'deg',sx:1+(.19+.14*Math.abs(ux))*strength,sy:1+(.19*Math.abs(uy)-.18)*strength,shape:profile(horizontal)+' / '+profile(vertical)};
  for(const [k,v] of Object.entries(values))orb.style.setProperty('--orb-'+k,v);
  orb.setAttribute('data-orb-near','');
 }
 addEventListener('pointermove',e=>{
  if(e.pointerType!=='mouse')return;
  if(!eligible.matches){reset();return}
  point={x:e.clientX,y:e.clientY};if(!frame)frame=requestAnimationFrame(paint);
 },{passive:true});
 for(const [host,event] of [[document.documentElement,'pointerleave'],[window,'blur']]){
  host.addEventListener(event,()=>{point=null;reset()},{passive:true});
 }
 eligible.addEventListener('change',()=>{point=null;reset()});
})();
