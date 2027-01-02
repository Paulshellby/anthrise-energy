(() => {
'use strict';
const fields=['eyebrow','title','lead','cta','team','details','email','phone','address','location','form','name','work','application','notes','send','hint','browse'];
const packs={
zh:['联系 ANTHRISE','聊聊你的能源项目','告诉我们应用场景、所需容量或项目时间。我们可以帮你筛选产品、梳理系统配置。','填写项目咨询','销售团队','联系方式','邮箱','电话 / WhatsApp','办公室','中国广东省深圳市龙华区大浪街道水围社区华盛路49号2楼2285室，518109','项目咨询','姓名','工作邮箱','应用场景','项目说明','打开邮件草稿','这会打开你的邮件应用，不会自动发送。','浏览产品'],
es:['CONTACTO ANTHRISE','Hablemos de su proyecto energético','Cuéntenos la aplicación, la capacidad necesaria o el plazo del proyecto. Le ayudaremos a elegir el producto o sistema adecuado.','Preparar una consulta','EQUIPO COMERCIAL DE ANTHRISE','Datos de contacto','Correo electrónico','Teléfono / WhatsApp','Oficina',null,'Consulta de proyecto','Nombre completo','Correo de trabajo','Aplicación','Detalles del proyecto','Abrir borrador de correo','Se abrirá su aplicación de correo. No se enviará nada automáticamente.','Ver productos'],
ru:['СВЯЗЬ С ANTHRISE','Обсудим ваш энергетический проект','Расскажите о применении, необходимой ёмкости или сроках проекта. Мы поможем подобрать продукт или конфигурацию системы.','Подготовить запрос','ОТДЕЛ ПРОДАЖ ANTHRISE','Контакты','Электронная почта','Телефон / WhatsApp','Офис',null,'Запрос по проекту','Имя и фамилия','Рабочая почта','Применение','Описание проекта','Открыть черновик письма','Откроется почтовое приложение. Письмо не отправляется автоматически.','Посмотреть продукцию']};
const topics={en:['Home energy','Commercial storage','Off-grid power','Solar lighting','Electric mobility','Other'],zh:['家庭能源','工商业储能','离网电力','太阳能照明','电动出行','其他'],es:['Energía residencial','Almacenamiento comercial','Energía aislada','Iluminación solar','Movilidad eléctrica','Otra'],ru:['Домашняя энергетика','Коммерческое хранение','Автономное питание','Солнечное освещение','Электромобильность','Другое']};
const form=document.getElementById('ct-form');const sel=form.elements.namedItem('topic');const by={home:0,commercial:1,offgrid:2,outdoor:3,lighting:3,mobility:4,other:5};
const qs=new URLSearchParams(location.search);const initial=qs.get('topic')||qs.get('estimate');
if(initial){if(Object.hasOwn(by,initial))sel.selectedIndex=by[initial];else{const at=topics.en.findIndex(x=>initial.toLowerCase().includes(x.toLowerCase()));if(at>=0)sel.selectedIndex=at;else form.elements.namedItem('message').value=initial.slice(0,1600)}}
const lightCode=qs.get('lighting'),lightMessage=form.elements.namedItem('message');
const modelCodes=['G01','G11','G04','G09','G05','B03','B05','A02','R03','E02','W08','E01','B01','W09','B06','R04','R06','B08'];
const projectCodes=['P1','P2','P3','P4','P5','P6','P7','P8','P9'];
const useNames={
 en:['Courtyard and landscape','Integrated solar lighting','Split solar area lighting','Entrance and standby lighting','Warehouse and facility lighting','Facade and terrace','Remote sites','Paths and parking','Architectural entrances'],
 zh:['庭院与景观照明','一体式太阳能照明','分体式太阳能区域照明','出入口与备用照明','仓库与设施照明','建筑立面与露台','远端场地','步道与停车场','高端入口照明'],
 es:['Patios y paisajismo','Iluminación solar integrada','Iluminación solar con panel separado','Acceso e iluminación de respaldo','Iluminación de naves e instalaciones','Fachadas y terrazas','Instalaciones remotas','Senderos y estacionamientos','Entradas arquitectónicas'],
 ru:['Дворы и ландшафт','Моноблочное солнечное освещение','Раздельное солнечное освещение','Входы и резервное освещение','Освещение склада и цеха','Фасады и террасы','Удалённые площадки','Дорожки и парковки','Архитектурное освещение входов']
};
const prompts={
 en:['Interested in: ','City / installation site: ','Quantity or area to light: ','Required mounting and operating hours: '],
 zh:['感兴趣的选项：','城市／安装地点：','数量或照明范围：','安装要求与亮灯时长：'],
 es:['Me interesa: ','Ciudad / lugar de instalación: ','Cantidad o área por iluminar: ','Montaje y horas de funcionamiento: '],
 ru:['Интересует: ','Город / место установки: ','Количество или освещаемая зона: ','Монтаж и время работы: ']
};
const lightLang=(qs.get('lang')||'en').split('-')[0], lightWords=prompts[lightLang]||prompts.en;
if(initial==='lighting'&&!lightMessage.value&&(modelCodes.includes(lightCode)||projectCodes.includes(lightCode))){
 const picked=modelCodes.includes(lightCode)?'AE-L-'+lightCode:(useNames[lightLang]||useNames.en)[Number(lightCode[1])-1];
 lightMessage.value=[lightWords[0]+picked,'',...lightWords.slice(1)].join('\n');
}
const spec=qs.get('spec')||'';
const specRequest=spec==='AE-HARBOR 16 PRO'?spec:/^[A-Z0-9][A-Z0-9-]{1,59}(?: \/ [A-Z0-9][A-Z0-9-]{1,59})?$/i.test(spec)&&spec;
const specWords={
 en:['Please send the product datasheet for ','Country / destination: ','Intended application: '],
 zh:['请提供此型号的产品规格书：','国家／目的地：','应用场景：'],
 es:['Por favor, envíen la ficha técnica del modelo ','País / destino: ','Aplicación prevista: '],
 ru:['Просьба прислать технический паспорт модели ','Страна / место поставки: ','Область применения: ']
};
if(specRequest&&!lightMessage.value){
 const words=specWords[lightLang]||specWords.en;
 lightMessage.value=[words[0]+specRequest,'',...words.slice(1)].join('\n');
}
const market=(qs.get('market')||'').trim().slice(0,90);
if(market&&!lightMessage.value){
 const mapMarketLabel={en:'Destination market: ',zh:'目标市场：',es:'Mercado de destino: ',ru:'Рынок назначения: '}[lightLang]||'Destination market: ';
 lightMessage.value=mapMarketLabel+market+'\n\n';
}
const defaults=fields.map(k=>document.querySelector('[data-copy="'+k+'"]').textContent);
function localize(){
 const wanted=window.ANTHRISE_I18N?.language||qs.get('lang')||document.documentElement.lang;
 const lng=wanted==='zh-Hans'||wanted==='zh-Hant'?'zh':wanted;
 fields.forEach((k,i)=>{const node=document.querySelector('[data-copy="'+k+'"]');if(!node)return;node.toggleAttribute('data-no-translate',lng==='en'||Boolean(packs[lng]));node.textContent=packs[lng]?.[i]||defaults[i]});
 const localScenes=window.ANTHRISE_SOLUTIONS?.copy[wanted]?.names;
 [...sel.options].forEach((op,i)=>op.textContent=(i<5&&localScenes?localScenes[i]:(topics[lng]||topics.en)[i]));
 const h={zh:'/home-zh.html',es:'/home-es.html',ru:'/home-ru.html'}[lng]|| (lng==='en'?'/':'/?lang='+encodeURIComponent(lng));
 document.querySelector('.ct-footer a').href=h+'#products';
 if(packs[lng])document.title=(packs[lng][0]+' | ANTHRISE');
}
form.addEventListener('submit',event=>{
 event.preventDefault();
 const values=new FormData(form);
 const lng=window.ANTHRISE_I18N?.language||qs.get('lang')||'en';
 const words={en:['Application: ','Project notes:','Name: ','Email: ','ANTHRISE project inquiry','Datasheet'],zh:['应用场景：','项目说明：','姓名：','邮箱：','ANTHRISE 项目咨询','规格书'],es:['Aplicación: ','Detalles del proyecto:','Nombre: ','Correo electrónico: ','Consulta de proyecto ANTHRISE','Ficha técnica'],ru:['Применение: ','Описание проекта:','Имя: ','Электронная почта: ','Запрос по проекту ANTHRISE','Технический паспорт']}[lng]||['Application: ','Project notes:','Name: ','Email: ','ANTHRISE project inquiry','Datasheet'];
 const body=[words[0]+(sel.selectedOptions[0]?.textContent||values.get('topic')),'',words[1],values.get('message'),'',words[2]+values.get('name'),words[3]+values.get('email')].join('\n');
 location.href='mailto:inquiry@anthrise-tech.com?subject='+encodeURIComponent(specRequest?'ANTHRISE · '+specRequest+' · '+words[5]:words[4])+'&body='+encodeURIComponent(body);
});
addEventListener('anthrise:language-ready',localize);
localize();
})();
