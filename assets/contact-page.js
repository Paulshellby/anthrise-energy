(() => {
'use strict';
const fields=['eyebrow','title','lead','cta','team','details','email','phone','address','location','form','name','work','application','notes','send','hint','browse'];
const packs={
zh:['联系 ANTHRISE','聊聊你的能源项目','告诉我们应用场景、所需容量或项目时间。我们可以帮你筛选产品、梳理系统配置。','填写项目咨询','深圳销售团队','联系方式','邮箱','电话 / WhatsApp','办公室','中国广东省深圳市龙华区大浪街道水围社区华盛路49号2楼2285室，518109','项目咨询','姓名','工作邮箱','应用场景','项目说明','打开邮件草稿','这会打开你的邮件应用，不会自动发送。','浏览产品'],
es:['CONTACTO ANTHRISE','Hablemos de tu proyecto energético','Cuéntanos la aplicación, la capacidad necesaria o el plazo del proyecto para ayudarte a elegir el producto o sistema adecuado.','Preparar una consulta','EQUIPO COMERCIAL DE SHENZHEN','Datos de contacto','Correo electrónico','Teléfono / WhatsApp','Oficina',null,'Consulta de proyecto','Nombre completo','Correo de trabajo','Aplicación','Detalles del proyecto','Abrir borrador de correo','Se abrirá tu aplicación de correo. No se enviará nada automáticamente.','Ver productos'],
ru:['СВЯЗЬ С ANTHRISE','Обсудим ваш энергетический проект','Расскажите о применении, необходимой ёмкости или сроках проекта. Мы поможем подобрать продукт или конфигурацию системы.','Подготовить запрос','ОТДЕЛ ПРОДАЖ В ШЭНЬЧЖЭНЕ','Контакты','Электронная почта','Телефон / WhatsApp','Офис',null,'Запрос по проекту','Имя и фамилия','Рабочая почта','Применение','Описание проекта','Открыть черновик письма','Откроется почтовое приложение. Письмо не отправляется автоматически.','Посмотреть продукцию']};
const topics={en:['Home energy','Commercial storage','Off-grid power','Solar lighting','Other'],zh:['家庭能源','工商业储能','离网电力','照明','其他'],es:['Energía residencial','Almacenamiento comercial','Energía aislada','Iluminación solar','Otra'],ru:['Домашняя энергетика','Коммерческое хранение','Автономное питание','Солнечное освещение','Другое']};
const form=document.getElementById('ct-form');const sel=form.elements.namedItem('topic');const by={home:0,commercial:1,offgrid:2,outdoor:3,lighting:3,other:4};
const qs=new URLSearchParams(location.search);const initial=qs.get('topic')||qs.get('estimate');
if(initial){if(Object.hasOwn(by,initial))sel.selectedIndex=by[initial];else{const at=topics.en.findIndex(x=>initial.toLowerCase().includes(x.toLowerCase()));if(at>=0)sel.selectedIndex=at;else form.elements.namedItem('message').value=initial.slice(0,1600)}}
const defaults=fields.map(k=>document.querySelector('[data-copy="'+k+'"]').textContent);
function localize(){
 const wanted=window.ANTHRISE_I18N?.language||qs.get('lang')||document.documentElement.lang;
 const lng=wanted==='zh-Hans'||wanted==='zh-Hant'?'zh':wanted;
 fields.forEach((k,i)=>{const node=document.querySelector('[data-copy="'+k+'"]'); node.textContent=packs[lng]?.[i]||defaults[i]});
 [...sel.options].forEach((op,i)=>op.textContent=(topics[lng]||topics.en)[i]);
 const h={zh:'/home-zh.html',es:'/home-es.html',ru:'/home-ru.html'}[lng]|| (lng==='en'?'/':'/?lang='+encodeURIComponent(lng));
 document.querySelector('.ct-footer a').href=h+'#products';
 if(packs[lng])document.title=(packs[lng][0]+' | ANTHRISE');
}
form.addEventListener('submit',event=>{
 event.preventDefault();
 const values=new FormData(form);
 const body=['Application: '+values.get('topic'),'','Project notes:',values.get('message'),'','Name: '+values.get('name'),'Email: '+values.get('email')].join('\n');
 location.href='mailto:inquiry@anthrise-tech.com?subject='+encodeURIComponent('ANTHRISE project inquiry')+'&body='+encodeURIComponent(body);
});
addEventListener('anthrise:language-ready',localize);
localize();
})();
