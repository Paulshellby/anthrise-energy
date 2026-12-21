(() => {
 'use strict';
 const params=new URLSearchParams(location.search);let lang=(window.ANTHRISE_I18N?.language||params.get('lang'))==='zh'?'zh':'en';
 const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)],tr=(zh,en)=>lang==='zh'?zh:en;
 const escape=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 function localize(){document.documentElement.lang=lang==='zh'?'zh-CN':'en';$$('[data-zh][data-en]').forEach(n=>n.textContent=n.dataset[lang]);if($('#page-language'))$('#page-language').value=lang;$$('a[data-page]').forEach(a=>{const url=new URL('/'+a.dataset.page,location.origin);url.searchParams.set('lang',lang);a.href=url.pathname+url.search+url.hash});$('[data-home]').forEach(a=>a.href=lang==='zh'?'/home-zh.html':'/');$('a[data-section]').forEach(a=>a.href=(lang==='zh'?'/home-zh.html':'/')+'#'+a.dataset.section);document.title=document.body.dataset.page==='solutions'?tr('解决方案 | Anthrise Technology','Energy Solutions | Anthrise Technology'):tr('储能选型与续航计算 | Anthrise Technology','Storage Sizing & Runtime | Anthrise Technology')}
 const catalog=window.ATLAS_PRODUCTS||[];let scene=({business:'commercial',lighting:'outdoor'})[location.hash.slice(1)]||location.hash.slice(1)||'home';
 const names={home:['家庭储能','Residential'],commercial:['商业应用','Commercial'],offgrid:['离网供电','Off-grid'],outdoor:['户外照明','Outdoor lighting']};
 function renderScene(){const data=window.PLANNING_SCENES;if(!data[scene])scene='home';const s=data[scene],i=lang==='zh'?0:1;
  $('#sceneTabs').innerHTML=Object.keys(data).map(key=>'<button role="tab" data-scene="'+key+'" aria-controls="scenePanel" aria-selected="'+(scene===key)+'" tabindex="'+(scene===key?0:-1)+'">'+names[key][i]+'</button>').join('');
  $('#sceneTitle').textContent=s.title[i];$('#sceneDescription').textContent=s.desc[i];$('#sceneKicker').textContent=s.k;$('#sceneImage').src='/images/applications/'+s.image+'-v1.webp';$('#sceneImage').alt=s.title[i];$('#sceneTags').innerHTML=s.tags.map(t=>'<span>'+escape(t[i])+'</span>').join('');$('#sceneChecks').innerHTML=s.checks.map(c=>'<li>'+escape(c[lang==='zh'?1:0])+'</li>').join('');$('#sceneProducts').innerHTML=s.ids.map(id=>{const p=catalog.find(p=>p.id===id);return '<a href="/products/'+encodeURIComponent(id)+'-'+lang+'.html">'+escape(p?.modelCode||id)+'</a>'}).join('');
  $('#sceneInquiry').href='/contact.html?lang='+lang+'&estimate='+encodeURIComponent(tr('应用场景：','Application: ')+names[scene][i])+'#inquiry';
  $$('#sceneTabs button').forEach(b=>{b.onclick=()=>{scene=b.dataset.scene;history.replaceState(null,'','#'+scene);renderScene();$('#sceneTabs [aria-selected=true]').focus()};b.onkeydown=e=>{const keys=Object.keys(data);let next=keys.indexOf(scene);if(e.key==='ArrowRight')next++;else if(e.key==='ArrowLeft')next--;else if(e.key==='Home')next=0;else if(e.key==='End')next=keys.length-1;else return;e.preventDefault();scene=keys[(next+keys.length)%keys.length];history.replaceState(null,'','#'+scene);renderScene();$('#sceneTabs [aria-selected=true]').focus()}})
 }
 let estimate;
 function calculate(){const read=id=>Number($('#'+id).value),load=read('load'),hours=read('hours'),capacity=read('capacity'),usable=read('usable')/100,efficiency=read('efficiency')/100;
  const valid=[load,hours,capacity,usable,efficiency].every(n=>Number.isFinite(n)&&n>0)&&$('#planning-form').checkValidity();
  $('#apply-capacity').disabled=!valid;$('#estimate-inquiry').hidden=!valid;
  const gauge=document.querySelector('.selection-gauge');
  if(!valid){gauge?.style.setProperty('--target-coverage','0%');estimate=null;for(const id of ['required','runtime','available','days'])$('#'+id).textContent='—';$('#target-status').textContent=tr('请填写有效的负载、时长和电池容量。','Enter a valid load, duration and battery capacity.');return}
  const ratio=usable*efficiency,required=load*hours/ratio,available=capacity*ratio,runtime=available/load;estimate={load,hours,capacity,usable,efficiency,required,runtime,available,scene:$('#application').value};
  $('#required').textContent=required.toFixed(1);$('#runtime').textContent=runtime.toFixed(1);$('#available').textContent=available.toFixed(1);$('#days').textContent=(runtime/24).toFixed(2);$('#usable-value').textContent=Math.round(usable*100)+'%';$('#efficiency-value').textContent=Math.round(efficiency*100)+'%';$('#energy-fill').style.width=ratio*100+'%';
  gauge?.style.setProperty('--target-coverage',Math.min(100,runtime/hours*100)+'%');
  const meets=runtime+1e-8>=hours;$('#target-status').dataset.short=String(!meets);$('#target-status').textContent=meets?tr('当前 '+capacity+' kWh 容量的理论续航可覆盖 '+hours+' 小时目标。','The estimated runtime of '+capacity+' kWh covers your '+hours+' hour target.'):tr('当前容量预计支持 '+runtime.toFixed(1)+' 小时，低于 '+hours+' 小时目标。','The selected capacity supports about '+runtime.toFixed(1)+' hours, below your '+hours+' hour target.');
  $('#apply-capacity').textContent=tr('采用约 '+Math.ceil(required)+' kWh 容量 →','Use approximately '+Math.ceil(required)+' kWh →');
  const note=tr('储能初步估算：场景 '+$('#application').selectedOptions[0].textContent+'，持续负载 '+load+' kW，目标备电 '+hours+' 小时；可用容量 '+Math.round(usable*100)+'%，转换效率 '+Math.round(efficiency*100)+'%；计算所需额定容量 '+required.toFixed(1)+' kWh，当前所选 '+capacity+' kWh，理论续航 '+runtime.toFixed(1)+' 小时。仅供初步沟通。','Initial storage estimate: '+$('#application').value+', continuous load '+load+' kW, target '+hours+' hours; usable fraction '+Math.round(usable*100)+'%, efficiency '+Math.round(efficiency*100)+'%; required nominal capacity '+required.toFixed(1)+' kWh, selected '+capacity+' kWh, estimated runtime '+runtime.toFixed(1)+' hours. Indicative only.');
  const locale=window.ANTHRISE_I18N?.language||lang;
  const home=window.ANTHRISE_I18N?.home(locale)||tr('/home-zh.html','/');
  const inquiry=new URL(home,location.origin);
  inquiry.searchParams.set('lang',locale);
  inquiry.searchParams.set('estimate',window.ANTHRISE_I18N?.t(note)||note);
  inquiry.hash='project-inquiry';
  $('#estimate-inquiry').href=inquiry.pathname+inquiry.search+inquiry.hash;
  $$('[data-capacity]').forEach(b=>b.setAttribute('aria-pressed',String(Number(b.dataset.capacity)===capacity)))
 }
 function syncRange(){const value=Number($('#capacity').value);$('#capacity-range').max=Math.max(100,Math.ceil(value/100)*100);$('#capacity-range').value=value;$('#capacity-max').textContent=$('#capacity-range').max+' kWh'}
 function setupTool(){const form=$('#planning-form');form.addEventListener('submit',e=>e.preventDefault());form.addEventListener('input',e=>{if(e.target.id==='capacity-range')$('#capacity').value=e.target.value;else if(e.target.id==='capacity')syncRange();calculate()});form.addEventListener('change',calculate);$$('[data-capacity]').forEach(b=>b.onclick=()=>{$('#capacity').value=b.dataset.capacity;syncRange();calculate()});$('#apply-capacity').onclick=()=>{if(!estimate)return;$('#capacity').value=Math.ceil(estimate.required);syncRange();calculate()};$('#reset-plan').onclick=()=>{form.reset();syncRange();calculate()};syncRange()}
 function render(){if(document.body.dataset.page==='solutions')renderScene();else calculate()}
 localize();if(document.body.dataset.page==='tools')setupTool();render();window.addEventListener('hashchange',()=>{if(document.body.dataset.page==='solutions'){scene=location.hash.slice(1);renderScene()}});
 window.PLANNING_PREVIEW={getState:()=>({page:document.body.dataset.page,scene,estimate})};
})();
