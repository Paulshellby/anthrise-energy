/* Derive a preview-safe dossier from the current product catalogue and model-level documentation. */
const fs=require('node:fs'),path=require('node:path');
const root=path.resolve(__dirname,'..');global.window={};
for(const name of ['product-catalog','product-angles','product-detail-current','anthrise-model-names'])require(path.join(root,'assets',name+'.js'));
const items=JSON.parse(fs.readFileSync(path.join(root,'index.html'),'utf8').match(/<script id="data" type="application\/json">(.*?)<\/script>/s)[1]).items;
const label={
 energy:['Nominal energy','标称能量','Energía nominal','Номинальная энергия'],
 class:['Energy class','标称容量级别','Clase de energía','Класс ёмкости'],
 power:['Rated AC power','额定交流功率','Potencia CA nominal','Номинальная мощность AC'],
 out:['AC output profile','交流输出版本','Configuración de salida CA','Вариант выхода AC'],
 dc:['Nominal DC voltage','标称直流电压','Tensión CC nominal','Номинальное напряжение DC'],
 bat:['Battery system','电池系统','Sistema de batería','Аккумуляторная система'],
 max:['Maximum PV power','最大光伏功率','Potencia FV máxima','Макс. мощность ФЭ'],
 mppt:['MPPT trackers','MPPT 路数','Seguidores MPPT','Трекеры MPPT'],
 charge:['Max solar charging','最大光伏充电功率','Carga solar máx.','Макс. солнечная зарядка'],
 modules:['Battery modules','PACK 数量','Módulos de batería','Модули батареи'],
 host:['Compatible host (target)','适配主机（目标）','Unidad compatible (objetivo)','Совместимая станция (цель)'],
 mount:['Configuration','配置方式','Configuración','Конфигурация']
};
const row=(k,...v)=>({label:label[k],value:v});
const pdf=(file)=>'current/ANTHRISE_'+file+'_Specifications_V1.0.pdf';
const extra={
 'anthrise-125kw-261kwh':{sheet:pdf('AE-VAULT-261'),rows:[row('class','261 kWh'),row('power','125 kW'),row('energy','261.248 kWh'),row('dc','832 V'),row('modules','5')]},
 'anthrise-50kw-112kwh':{sheet:null,rows:[row('class','112 kWh'),row('power','50 kW'),row('energy','112.5376 kWh'),row('dc','358.4 V'),row('modules','7')]},
 'anthrise-30kw-60kwh':{sheet:pdf('AE-VAULT-30-60'),rows:[row('class','60 kWh'),row('energy','61.44 kWh'),row('dc','307.2 V'),row('modules','6')],omitPower:true},
 'volt-b2000':{sheet:'current/ANTHRISE_AE-VOLT-B2000_Specifications.pdf',rows:[row('energy','2048 Wh'),row('host','AE-VOLT-2500')]},
 'ar-bs5120':{sheet:'current/ANTHRISE_Balcony_ESS_Specifications.pdf',rows:[row('energy','5.12 kWh'),row('mount','Main unit + 1 module','主机＋1 个扩容包','Unidad principal + 1 módulo','Блок + 1 модуль')]},
 'ar-bs7680':{sheet:'current/ANTHRISE_Balcony_ESS_Specifications.pdf',rows:[row('energy','7.68 kWh'),row('mount','Main unit + 2 modules','主机＋2 个扩容包','Unidad principal + 2 módulos','Блок + 2 модуля')]},
 'ar-bp2560':{sheet:'current/ANTHRISE_Balcony_ESS_Specifications.pdf',rows:[row('energy','2.56 kWh'),row('mount','Expansion battery module','扩容电池模块','Módulo de expansión','Модуль расширения')]}
};
for(const [size,energy,power,pv,plugs] of [[500,512,500,200,1],[1000,1024,1800,600,2],[2500,2048,2400,1000,3]])extra['volt-'+size]={
 sheet:'current/ANTHRISE_AE-VOLT-'+size+'_Specifications_V1.1.pdf',
 rows:[row('energy',energy+' Wh'),row('power',power+' W'),row('out',plugs+' × Schuko · 230 V / 50 Hz'),row('charge',pv+' W')]
};
for(const [size,pv,mppt] of [[6,9,2],[8,12,3],[10,15,3],[12,18,3]])extra['solvia-'+size]={
 sheet:'current/ANTHRISE_SOLVIA_Hybrid_Inverter_Specifications_V1.0.pdf',
 rows:[row('power',size+' kW'),row('bat','48 V'),row('mppt',String(mppt)),row('max',pv+' kW')]
};
const cat=(p)=>p.family==='ci-ess'?'commercial':p.family==='balcony'?'balcony':p.family==='deep-cycle'?'deepcycle':p.category==='inverter'?'inverter':p.category==='portable'?'portable':'residential';
const db={};
for(const card of items){
 const original=window.ANTHRISE_PRODUCTS.find(x=>x.id===card.id);
 if(!original)throw Error(card.id+' unavailable');
 const p={...original,...window.ANTHRISE_DETAIL_CURRENT[card.id]}, e=extra[p.id];
 const sourceGallery=[...new Set(p.gallery||window.ANTHRISE_ANGLES[p.image]||[p.image])].slice(0,3).map(x=>x.split('?')[0]);
 const gallery=p.family==='ci-ess'?sourceGallery.slice(0,1):sourceGallery;
 const full=p.specs?.length?p.specs:[];
 const specs=[...(e?.rows||p.displaySpecs||[]),...(!e?full:[])].filter((r,i,a)=>a.findIndex(x=>x.label[0]===r.label[0])===i);
 // The 60 kWh sheet is explicitly a development target and pending reconciliation.
 // Do not infer AC power from the historical URL or model spelling.
 const descr=p.id==='ar-bp2560'?['2.56 kWh expansion battery module. Confirm the intended host before ordering.','2.56 kWh 扩容电池模块，订货前请核对适配主机。','Módulo de expansión de 2,56 kWh. Confirma la unidad principal antes de pedir.','Модуль расширения 2,56 кВт·ч. Уточните совместимый блок перед заказом.']:
  [p.descriptionEn,p.descriptionZh,p.descriptionEs,p.descriptionRu];
 db[p.id]={id:p.id,model:p.modelCode,name:p.id==='ar-bp2560'?['2.56 kWh Expansion Battery','2.56 kWh 扩容电池','Batería de expansión de 2,56 kWh','Модуль расширения 2,56 кВт·ч']:[p.en,p.zh,card.names?.es,card.names?.ru],desc:descr,family:cat(p),gallery,labels:p.family==='ci-ess'?[['Closed cabinet','关柜外观','Armario cerrado','Закрытый шкаф']]:(p.galleryLabels||[]),specs,related:(p.relatedIds||[]).filter(x=>items.some(i=>i.id===x)).slice(0,4),
 sheet:p.id==='anthrise-50kw-112kwh'?'':e?.sheet||p.datasheet||'',dev:!!e||['series_union','series_ascend','series_root'].includes(p.id),
 powerClarification:!!e?.omitPower,
 displayModel:window.ANTHRISE_MODEL_NAMES[p.id]?.model||p.modelCode,
 modelAliases:window.ANTHRISE_MODEL_NAMES[p.id]?.aliases||[p.modelCode]};
 if(!window.ANTHRISE_MODEL_NAMES[p.id])throw Error(p.id+' missing approved display model');
 for(const img of gallery)if(!fs.existsSync(path.join(root,img)))throw Error(img);
 if(db[p.id].sheet&&!fs.existsSync(path.join(root,'downloads',db[p.id].sheet)))throw Error(db[p.id].sheet);
 if(!specs.length)throw Error(p.id+' missing sourced specs');
}
fs.writeFileSync(path.join(root,'assets','anthrise-detail-dossiers.js'),'window.ANTHRISE_DETAIL_DOSSIERS='+JSON.stringify(db)+';\n');
console.log(Object.keys(db).length+' model dossiers');
