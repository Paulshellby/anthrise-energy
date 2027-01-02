(() => {
'use strict';
const fields=['eyebrow','title','lead','cta','team','details','email','phone','address','location','form','name','work','application','notes','send','hint','browse'];
const packs={
fr:["CONTACTER ANTHRISE","Parlons de votre projet énergétique.","Indiquez votre application, la capacité requise ou le calendrier de votre projet. Nous vous aiderons à identifier le produit ou la configuration du système adaptés.","Préparer une demande de projet","ÉQUIPE COMMERCIALE ANTHRISE","Coordonnées","E-mail","Téléphone / WhatsApp","Bureau",null,"Demande de projet","Nom complet","E-mail professionnel","Application","Notes sur le projet","Ouvrir le brouillon d’e-mail","Votre application de messagerie s’ouvre. Aucun message n’est envoyé automatiquement.","Parcourir les produits"],
zh:['联系 ANTHRISE','聊聊你的能源项目','告诉我们应用场景、所需容量或项目时间。我们可以帮你筛选产品、梳理系统配置。','填写项目咨询','销售团队','联系方式','邮箱','电话 / WhatsApp','办公室','中国广东省深圳市龙华区大浪街道水围社区华盛路49号2楼2285室，518109','项目咨询','姓名','工作邮箱','应用场景','项目说明','打开邮件草稿','这会打开你的邮件应用，不会自动发送。','浏览产品'],
es:['CONTACTO ANTHRISE','Hablemos de su proyecto energético','Cuéntenos la aplicación, la capacidad necesaria o el plazo del proyecto. Le ayudaremos a elegir el producto o sistema adecuado.','Preparar una consulta','EQUIPO COMERCIAL DE ANTHRISE','Datos de contacto','Correo electrónico','Teléfono / WhatsApp','Oficina',null,'Consulta de proyecto','Nombre completo','Correo de trabajo','Aplicación','Detalles del proyecto','Abrir borrador de correo','Se abrirá su aplicación de correo. No se enviará nada automáticamente.','Ver productos'],
ru:['СВЯЗЬ С ANTHRISE','Обсудим ваш энергетический проект','Расскажите о применении, необходимой ёмкости или сроках проекта. Мы поможем подобрать продукт или конфигурацию системы.','Подготовить запрос','ОТДЕЛ ПРОДАЖ ANTHRISE','Контакты','Электронная почта','Телефон / WhatsApp','Офис',null,'Запрос по проекту','Имя и фамилия','Рабочая почта','Применение','Описание проекта','Открыть черновик письма','Откроется почтовое приложение. Письмо не отправляется автоматически.','Посмотреть продукцию'],
'pt-BR':["CONTATO ANTHRISE","Vamos conversar sobre seu projeto de energia","Conte-nos sobre a aplicação, a capacidade necessária ou o prazo do projeto. Ajudaremos você a identificar o produto ou o sistema adequado.","Preparar uma consulta","EQUIPE COMERCIAL ANTHRISE","Dados de contato","E-mail","Telefone / WhatsApp","Escritório",null,"Consulta sobre o projeto","Nome completo","E-mail profissional","Aplicação","Detalhes do projeto","Abrir rascunho de e-mail","Seu aplicativo de e-mail será aberto. Nenhuma mensagem será enviada automaticamente.","Ver produtos"],
vi:["LIÊN HỆ ANTHRISE","Cùng trao đổi về dự án năng lượng của bạn","Hãy cung cấp ứng dụng, dung lượng cần thiết hoặc tiến độ dự án. Chúng tôi sẽ giúp xác định sản phẩm hoặc hệ thống phù hợp.","Chuẩn bị yêu cầu tư vấn","ĐỘI NGŨ KINH DOANH ANTHRISE","Thông tin liên hệ","Email","Điện thoại / WhatsApp","Văn phòng",null,"Yêu cầu tư vấn dự án","Họ và tên","Email công việc","Ứng dụng","Chi tiết dự án","Mở bản nháp email","Ứng dụng email của bạn sẽ mở. Không có thư nào được tự động gửi.","Xem sản phẩm"]};
Object.assign(packs,{"de":["ANTHRISE KONTAKTIEREN","Sprechen wir über Ihr Energieprojekt.","Teilen Sie uns Ihre Anwendung, benötigte Kapazität oder Ihren Projektzeitplan mit. Wir helfen Ihnen, das passende Produkt oder die passende Systemkonfiguration zu finden.","Projektanfrage vorbereiten","ANTHRISE VERTRIEBSTEAM","Kontaktdaten","E-Mail","Telefon / WhatsApp","Büro",null,"Projektanfrage","Vollständiger Name","Geschäftliche E-Mail-Adresse","Anwendung","Projektnotizen","E-Mail-Entwurf öffnen","Dadurch wird Ihre E-Mail-App geöffnet. Es wird nichts gesendet, bis Sie selbst senden.","Produkte entdecken"],"pl":["KONTAKT Z ANTHRISE","Porozmawiajmy o Twoim projekcie energetycznym.","Przekaż zastosowanie, wymaganą pojemność lub harmonogram projektu. Pomożemy Ci określić właściwy produkt lub konfigurację systemu.","Przygotuj zapytanie projektowe","ZESPÓŁ SPRZEDAŻY ANTHRISE","Dane kontaktowe","E-mail","Telefon / WhatsApp","Biuro",null,"Zapytanie projektowe","Imię i nazwisko","Firmowy adres e-mail","Zastosowanie","Uwagi dotyczące projektu","Otwórz szkic e-maila","Otworzy to Twoją aplikację pocztową. Nic nie zostanie wysłane, dopóki samodzielnie nie wyślesz wiadomości.","Przeglądaj produkty"]});
const topics={fr:["Énergie résidentielle","Stockage commercial","Alimentation hors réseau","Éclairage solaire","Mobilité électrique","Autre"],en:['Home energy','Commercial storage','Off-grid power','Solar lighting','Electric mobility','Other'],zh:['家庭能源','工商业储能','离网电力','太阳能照明','电动出行','其他'],es:['Energía residencial','Almacenamiento comercial','Energía aislada','Iluminación solar','Movilidad eléctrica','Otra'],ru:['Домашняя энергетика','Коммерческое хранение','Автономное питание','Солнечное освещение','Электромобильность','Другое'],'pt-BR':["Energia residencial","Armazenamento comercial","Energia off-grid","Iluminação solar","Mobilidade elétrica","Outro"],vi:["Năng lượng dân dụng","Lưu trữ năng lượng thương mại","Điện độc lập với lưới","Chiếu sáng mặt trời","Phương tiện điện","Khác"]};
Object.assign(topics,{"de":["Energie für zu Hause","Gewerbespeicher","Netzunabhängige Stromversorgung","Solarbeleuchtung","Elektromobilität","Sonstiges"],"pl":["Energia dla domu","Magazyny energii dla firm","Zasilanie wyspowe","Oświetlenie solarne","Elektromobilność","Inne"]});
const form=document.getElementById('ct-form');const sel=form.elements.namedItem('topic');const by={home:0,commercial:1,offgrid:2,outdoor:3,lighting:3,mobility:4,other:5};
const qs=new URLSearchParams(location.search);const initial=qs.get('topic')||qs.get('estimate');
if(initial){if(Object.hasOwn(by,initial))sel.selectedIndex=by[initial];else{const at=topics.en.findIndex(x=>initial.toLowerCase().includes(x.toLowerCase()));if(at>=0)sel.selectedIndex=at;else form.elements.namedItem('message').value=initial.slice(0,1600)}}
const lightCode=qs.get('lighting'),lightMessage=form.elements.namedItem('message');
const modelCodes=['G01','G11','G04','G09','G05','B03','B05','A02','R03','E02','W08','E01','B01','W09','B06','R04','R06','B08'];
const projectCodes=['P1','P2','P3','P4','P5','P6','P7','P8','P9'];
const useNames={
 fr:["Cours et espaces paysagers","Éclairage solaire intégré","Éclairage solaire de zone à panneau séparé","Éclairage des accès et de secours","Éclairage des entrepôts et installations","Façades et terrasses","Sites éloignés","Allées et parkings","Entrées architecturales"],
 en:['Courtyard and landscape','Integrated solar lighting','Split solar area lighting','Entrance and standby lighting','Warehouse and facility lighting','Facade and terrace','Remote sites','Paths and parking','Architectural entrances'],
 zh:['庭院与景观照明','一体式太阳能照明','分体式太阳能区域照明','出入口与备用照明','仓库与设施照明','建筑立面与露台','远端场地','步道与停车场','高端入口照明'],
 es:['Patios y paisajismo','Iluminación solar integrada','Iluminación solar con panel separado','Acceso e iluminación de respaldo','Iluminación de naves e instalaciones','Fachadas y terrazas','Instalaciones remotas','Senderos y estacionamientos','Entradas arquitectónicas'],
 ru:['Дворы и ландшафт','Моноблочное солнечное освещение','Раздельное солнечное освещение','Входы и резервное освещение','Освещение склада и цеха','Фасады и террасы','Удалённые площадки','Дорожки и парковки','Архитектурное освещение входов'],
 'pt-BR':["Pátios e paisagismo","Iluminação solar integrada","Iluminação solar com painel separado","Acessos e iluminação de reserva","Iluminação de galpões e instalações","Fachadas e terraços","Locais remotos","Caminhos e estacionamentos","Entradas arquitetônicas"],
 vi:["Sân vườn và cảnh quan","Đèn mặt trời liền thể","Đèn khu vực tấm pin rời","Chiếu sáng lối vào và dự phòng","Chiếu sáng kho xưởng và cơ sở","Mặt đứng và sân hiên","Địa điểm xa lưới","Lối đi và bãi đỗ xe","Lối vào công trình"]
};
Object.assign(useNames,{"de":["Innenhof und Landschaft","Integrierte Solarleuchten","Solar-Flächenbeleuchtung mit separatem Solarmodul","Eingangs- und Bereitschaftsbeleuchtung","Lagerhallen- und Anlagenbeleuchtung","Fassade und Terrasse","Abgelegene Standorte","Wege und Parkplätze","Architektonische Eingangsbereiche"],"pl":["Dziedzińce i tereny zielone","Zintegrowane oświetlenie solarne","Solarne oświetlenie obszaru z oddzielnym modułem","Oświetlenie wejść i rezerwowe","Oświetlenie magazynów i obiektów","Elewacje i tarasy","Odległe lokalizacje","Ścieżki i parkingi","Wejścia do budynków"]});
const prompts={
 fr:["Intérêt pour : ","Ville / lieu d’installation : ","Quantité ou surface à éclairer : ","Montage et heures de fonctionnement requis : "],
 en:['Interested in: ','City / installation site: ','Quantity or area to light: ','Required mounting and operating hours: '],
 zh:['感兴趣的选项：','城市／安装地点：','数量或照明范围：','安装要求与亮灯时长：'],
 es:['Me interesa: ','Ciudad / lugar de instalación: ','Cantidad o área por iluminar: ','Montaje y horas de funcionamiento: '],
 ru:['Интересует: ','Город / место установки: ','Количество или освещаемая зона: ','Монтаж и время работы: '],
 'pt-BR':["Tenho interesse em: ","Cidade / local de instalação: ","Quantidade ou área a iluminar: ","Montagem e horas de operação necessárias: "],
 vi:["Quan tâm đến: ","Thành phố / vị trí lắp đặt: ","Số lượng hoặc diện tích chiếu sáng: ","Yêu cầu lắp đặt và thời gian hoạt động: "]
};
Object.assign(prompts,{"de":["Interesse an: ","Stadt / Installationsort: ","Menge oder zu beleuchtende Fläche: ","Erforderliche Montage und Betriebsstunden: "],"pl":["Interesuje mnie: ","Miasto / miejsce instalacji: ","Liczba opraw lub powierzchnia do oświetlenia: ","Wymagany montaż i godziny pracy: "]});
const lightRequested=qs.get('lang')||'en',lightLang=lightRequested==='zh-Hans'?'zh':lightRequested, lightWords=prompts[lightLang]||prompts.en;
if(initial==='lighting'&&!lightMessage.value&&(modelCodes.includes(lightCode)||projectCodes.includes(lightCode))){
 const picked=modelCodes.includes(lightCode)?'AE-L-'+lightCode:(useNames[lightLang]||useNames.en)[Number(lightCode[1])-1];
 lightMessage.value=[lightWords[0]+picked,'',...lightWords.slice(1)].join('\n');
}
const spec=qs.get('spec')||'';
const specRequest=spec==='AE-HARBOR 16 PRO'?spec:/^[A-Z0-9][A-Z0-9-]{1,59}(?: \/ [A-Z0-9][A-Z0-9-]{1,59})?$/i.test(spec)&&spec;
const specWords={
 fr:["Veuillez envoyer la fiche technique du modèle ","Pays / destination : ","Application prévue : "],
 en:['Please send the product datasheet for ','Country / destination: ','Intended application: '],
 zh:['请提供此型号的产品规格书：','国家／目的地：','应用场景：'],
 es:['Por favor, envíen la ficha técnica del modelo ','País / destino: ','Aplicación prevista: '],
 ru:['Просьба прислать технический паспорт модели ','Страна / место поставки: ','Область применения: '],
 'pt-BR':["Por favor, enviem a ficha técnica do modelo ","País / destino: ","Aplicação prevista: "],
 vi:["Vui lòng gửi bảng thông số kỹ thuật cho mẫu ","Quốc gia / điểm đến: ","Ứng dụng dự kiến: "]
};
Object.assign(specWords,{"de":["Bitte senden Sie das Produktdatenblatt für ","Land / Bestimmungsort: ","Vorgesehene Anwendung: "],"pl":["Proszę o kartę katalogową produktu ","Kraj / miejsce docelowe: ","Planowane zastosowanie: "]});
if(specRequest&&!lightMessage.value){
 const words=specWords[lightLang]||specWords.en;
 lightMessage.value=[words[0]+specRequest,'',...words.slice(1)].join('\n');
}
const market=(qs.get('market')||'').trim().slice(0,90);
const mapMarketLabels={fr:'Marché de destination : ',en:'Destination market: ',zh:'目标市场：',es:'Mercado de destino: ',ru:'Рынок назначения: ','pt-BR':'Mercado de destino: ',vi:'Thị trường đích: ',de:'Zielmarkt: ',pl:'Rynek docelowy: '};
if(market&&!lightMessage.value){
 const mapMarketLabel=mapMarketLabels[lightLang]||mapMarketLabels.en;
 lightMessage.value=mapMarketLabel+market+'\n\n';
}
const draftKey='anthrise-contact-locale-draft';let authoredMessage=Boolean(initial&&!Object.hasOwn(by,initial));
lightMessage.addEventListener('input',()=>{authoredMessage=true});
try{const raw=sessionStorage.getItem(draftKey);sessionStorage.removeItem(draftKey);const saved=raw?JSON.parse(raw):null;if(saved&&Date.now()-saved.time<600000){for(const id of ['name','email','topic'])if(saved[id]!==undefined&&form.elements.namedItem(id))form.elements.namedItem(id).value=saved[id];if(saved.authoredMessage&&typeof saved.message==='string'){lightMessage.value=saved.message;authoredMessage=true}}}catch{}
window.addEventListener('anthrise:before-language-change',()=>{try{sessionStorage.setItem(draftKey,JSON.stringify({time:Date.now(),name:form.elements.namedItem('name').value,email:form.elements.namedItem('email').value,topic:sel.value,authoredMessage,message:authoredMessage?lightMessage.value:undefined}))}catch{}});
const defaults=fields.map(k=>document.querySelector('[data-copy="'+k+'"]').textContent);
const exactLocal=(s)=>{const code=window.ANTHRISE_I18N?.language||lightLang;const curated=window.ANTHRISE_CURATED_I18N?.[code];const t=curated?.[s]||curated?.[s.trim()]||window.ANTHRISE_I18N?.t?.(s)||s;return s.endsWith(' ')&&!t.endsWith(' ')?t+' ':t};
const reviewedSubmit={"de":["Anwendung: ","Projektnotizen:","Name: ","E-Mail: ","ANTHRISE Projektanfrage","Datenblatt"],"pl":["Zastosowanie: ","Uwagi dotyczące projektu:","Imię i nazwisko: ","E-mail: ","Zapytanie projektowe ANTHRISE","Karta katalogowa"]};
function localizePrefill(lng){if(authoredMessage)return;if(specRequest){const words=specWords[lng]||specWords.en.map(exactLocal);lightMessage.value=[words[0]+specRequest,'',...words.slice(1)].join('\n');}else if(initial==='lighting'&&(modelCodes.includes(lightCode)||projectCodes.includes(lightCode))){const words=prompts[lng]||prompts.en.map(exactLocal),names=useNames[lng]||useNames.en.map(exactLocal),picked=modelCodes.includes(lightCode)?'AE-L-'+lightCode:names[Number(lightCode[1])-1];lightMessage.value=[words[0]+picked,'',...words.slice(1)].join('\n');}else if(market){lightMessage.value=(mapMarketLabels[lng]||exactLocal(mapMarketLabels.en))+market+'\n\n';}}
function localize(){
 const wanted=window.ANTHRISE_I18N?.language||qs.get('lang')||document.documentElement.lang;
 const lng=wanted==='zh-Hans'?'zh':wanted;
 fields.forEach((k,i)=>{const node=document.querySelector('[data-copy="'+k+'"]');if(!node)return;node.toggleAttribute('data-no-translate',lng==='en'||Boolean(packs[lng]));node.textContent=packs[lng]?.[i]||exactLocal(defaults[i])});
 const localScenes=window.ANTHRISE_SOLUTIONS?.copy[wanted]?.names;
 [...sel.options].forEach((op,i)=>op.textContent=(i<5&&localScenes?localScenes[i]:(topics[lng]||topics.en.map(exactLocal))[i]));
 const h={zh:'/home-zh.html',es:'/home-es.html',ru:'/home-ru.html'}[lng]|| (lng==='en'?'/':'/?lang='+encodeURIComponent(lng));
 document.querySelector('.ct-footer a').href=h+'#products';
 if(packs[lng])document.title=(packs[lng][0]+' | ANTHRISE');localizePrefill(lng);
}
form.addEventListener('submit',event=>{
 event.preventDefault();
 const values=new FormData(form);
 const lng=window.ANTHRISE_I18N?.language||qs.get('lang')||'en';
 const words={fr:["Application : ","Notes sur le projet :","Nom : ","E-mail : ","Demande de projet ANTHRISE","Fiche technique"],en:['Application: ','Project notes:','Name: ','Email: ','ANTHRISE project inquiry','Datasheet'],zh:['应用场景：','项目说明：','姓名：','邮箱：','ANTHRISE 项目咨询','规格书'],es:['Aplicación: ','Detalles del proyecto:','Nombre: ','Correo electrónico: ','Consulta de proyecto ANTHRISE','Ficha técnica'],ru:['Применение: ','Описание проекта:','Имя: ','Электронная почта: ','Запрос по проекту ANTHRISE','Технический паспорт'],'pt-BR':['Aplicação: ','Detalhes do projeto:','Nome: ','E-mail: ','Consulta de projeto ANTHRISE','Ficha técnica'],vi:['Ứng dụng: ','Chi tiết dự án:','Họ và tên: ','Email: ','Yêu cầu tư vấn dự án ANTHRISE','Bảng thông số kỹ thuật']}[lng]||reviewedSubmit[lng]||['Application: ','Project notes:','Name: ','Email: ','ANTHRISE project inquiry','Datasheet'].map(exactLocal);
 const body=[words[0]+(sel.selectedOptions[0]?.textContent||values.get('topic')),'',words[1],values.get('message'),'',words[2]+values.get('name'),words[3]+values.get('email')].join('\n');
 location.href='mailto:inquiry@anthrise-tech.com?subject='+encodeURIComponent(specRequest?'ANTHRISE · '+specRequest+' · '+words[5]:words[4])+'&body='+encodeURIComponent(body);
});
addEventListener('anthrise:language-ready',localize);
localize();
})();
