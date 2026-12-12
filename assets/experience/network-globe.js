/* Geographic export-market globe with illustrative routes originating in Shenzhen. */
(() => {
 const globe = document.querySelector('#about .earth');
 const canvas = globe?.querySelector('canvas');
 const section = globe?.closest('#about');
 const ctx = canvas?.getContext('2d');
 if (!ctx || !section) return;

 const motion = matchMedia('(prefers-reduced-motion: reduce)');
 const rad = Math.PI / 180;
 const full = 2 * Math.PI;
 const point = (lon,lat) => {
  const a = lon * rad, b = lat * rad;
  return [Math.cos(b)*Math.sin(a), Math.sin(b), Math.cos(b)*Math.cos(a)];
 };
 const home = point(114.06,22.54);
 const regions = [
  ['us',-98,39,[['US',-98,39],['CA',-106,57],['MX',-102,23]]],
  ['europe',15,50,[['GB',-2,54],['FR',2,46],['DE',10,51],['ES',-3,40],['PL',19,52]]],
  ['latam',-62,-15,[['BR',-52,-12],['CO',-74,4],['CL',-71,-34],['PE',-75,-10]]],
  ['australia',134,-25,[['AU',134,-25],['NZ',172,-42]]],
  ['central-asia',66,43,[['KZ',67,48],['UZ',63,41],['KG',75,41]]],
  ['southeast-asia',105,11,[['VN',107,16],['TH',101,15],['MY',109,4],['ID',117,-3],['PH',122,12]]],
  ['africa',19,6,[['MA',-6,32],['KE',38,0],['ZA',25,-29],['EG',30,27]]],
  ['gulf',48,25,[['SA',45,24],['AE',54,24],['OM',57,21]]],
  ['east-asia',127,38,[['JP',138,37],['KR',128,36],['MN',104,47]]],
  ['south-asia',78,21,[['IN',79,22],['BD',90,24],['LK',81,7]]]
 ];
 const markets=regions.flatMap(([id,lon,lat,countries],index)=>[
  {id,lon,lat,index},
  ...countries.map(([code,lon,lat])=>({id:code,lon,lat,code,parent:id,index}))
 ]);
 const lookup=new Map(markets.map(item=>[item.id,item]));
 const locationPicker=globe.querySelector('.globe-location');
 const motionButton=section.querySelector('[data-globe-motion]');
 let selected=null,currentLon=99,currentLat=24,turn=null,drag=null,spin=true,hover=false,dragEndedAt=0;
 const legend=document.createElement('p');
 legend.className='globe-map-key';
 globe.append(legend);
 const earthImage=new Image();
 let texture=null, cached=null;
 earthImage.onload=()=>{
  try{
   const c=document.createElement('canvas');c.width=768;c.height=384;
   const g=c.getContext('2d',{willReadFrequently:true});g.drawImage(earthImage,0,0,c.width,c.height);
   texture={data:g.getImageData(0,0,c.width,c.height).data,w:c.width,h:c.height};
   cached=null;if(!section.hidden)paint(0);
  }catch{/* If an image cannot load, retain the established geographic dot display. */}
 };
 earthImage.src=window.ANTHRISE_ABOUT_EARTH_TEXTURE||'/assets/experience/about-earth/earth.jpg';
 const pins=markets.map(({id,code})=>{
  const pin=document.createElement('button');
  pin.className='earth-marker';
  pin.dataset.kind=code?'country':'region';
  pin.dataset.location=id;
  pin.type='button';
  pin.hidden=true;
  pin.setAttribute('aria-pressed','false');
  pin.addEventListener('click',event=>{
   if(performance.now()-dragEndedAt<280){event.preventDefault();return}
   select(id);
  });
  globe.append(pin);
  return pin;
 });
 function localizePins(){
  if(!window.ANTHRISE_GLOBE_COPY)return;
  const {locale,markets:names,locations}=window.ANTHRISE_GLOBE_COPY;
  legend.textContent=({en:'Illustrative market routes',zh:'市场方向示意',es:'Rutas de mercado ilustrativas',ru:'Схематичные направления рынков'})[locale]||'Illustrative market routes';
  const countries=new Intl.DisplayNames([locale],{type:'region'});
  locationPicker.setAttribute('aria-label',locations[0]);
  locationPicker.replaceChildren(new Option(locations[1],''));
  const group=Array.from({length:regions.length},(_,index)=>{
   const option=document.createElement('optgroup');
   option.label=names[index];
   locationPicker.append(option);
   return option;
  });
  markets.forEach(({id,code,index},i)=>{
   const name=code?countries.of(code):names[index];
   pins[i].setAttribute('aria-label',name);
   pins[i].title=name;
   pins[i].dataset.label=name;
   group[index].append(new Option(code?name:name+' · '+locations[2],id));
  });
  locationPicker.value=selected||'';
  locationPicker.hidden=false;
 }
 function select(id){
  const item=lookup.get(id);
  if(!item)return;
  spin=false;
  updateMotionButton();
  selected=id;
  locationPicker.value=id;
  markets.forEach(({id:key},i)=>pins[i].setAttribute('aria-pressed',String(key===id)));
  const delta=(item.lon-currentLon+540)%360-180;
  turn={fromLon:currentLon,fromLat:currentLat,toLon:currentLon+delta,toLat:item.lat,started:performance.now()};
  if(motion.matches)paint(0);
 }
 locationPicker.addEventListener('change',()=>{
  if(locationPicker.value)select(locationPicker.value);
  else{turn=null;clearSelection();if(motion.matches)paint(0)}
 });
 function updateMotionButton(){
  motionButton.hidden = motion.matches;
  motionButton.querySelector('[data-motion-icon]').textContent = spin ? 'Ⅱ' : '▶';
  for(const label of motionButton.querySelectorAll('[data-about-line]')){
   label.hidden = Number(label.dataset.aboutLine) !== (spin ? 13 : 14);
  }
 }
 function clearSelection(){
  selected = null;
  locationPicker.value='';
  for(const button of pins) button.setAttribute('aria-pressed','false');
 }
 motionButton.addEventListener('click',()=>{
  spin = !spin;
  if(spin){turn=null;clearSelection();}
  updateMotionButton();
 });
 globe.addEventListener('pointerenter',event=>{if(event.pointerType==='mouse')hover=true;});
 globe.addEventListener('pointerleave',()=>{hover=false;});
 canvas.addEventListener('pointerdown',event=>{
  if(!event.isPrimary||event.button!==0)return;
  drag={id:event.pointerId,x:event.clientX,y:event.clientY,lon:currentLon,lat:currentLat,started:false};
 });
 canvas.addEventListener('pointermove',event=>{
  if(!drag||drag.id!==event.pointerId)return;
  const x=event.clientX-drag.x,y=event.clientY-drag.y;
  if(!drag.started){
   if(Math.hypot(x,y)<7||(event.pointerType==='touch'&&Math.abs(x)<Math.abs(y)))return;
   drag.started=true;
   canvas.setPointerCapture(event.pointerId);
   globe.classList.add('is-dragging');
   turn=null;
   spin=false;
   clearSelection();
   updateMotionButton();
  }
  currentLon=((drag.lon-x*.56+540)%360+360)%360-180;
  currentLat=Math.max(-70,Math.min(70,drag.lat+y*.35));
  if(motion.matches)paint(0);
 });
 function endDrag(event){
  if(!drag||drag.id!==event.pointerId)return;
  if(drag.started)dragEndedAt=performance.now();
  drag=null;
  globe.classList.remove('is-dragging');
 }
 canvas.addEventListener('pointerup',endDrag);
 canvas.addEventListener('pointercancel',endDrag);
 canvas.addEventListener('lostpointercapture',endDrag);
 updateMotionButton();
 localizePins();
 addEventListener('anthrise:markets-localized',localizePins);
 const routes = markets.map(({lon,lat}) => {
  const end = point(lon,lat);
  const angle = Math.acos(Math.min(1,Math.max(-1,home.reduce((sum,n,i)=>sum+n*end[i],0))));
  const length = Math.sin(angle);
  return Array.from({length:81},(_,i)=>{
   const t=i/80, a=Math.sin((1-t)*angle)/length, b=Math.sin(t*angle)/length;
   const height=1+Math.sin(Math.PI*t)*(.07+angle*.07);
   return home.map((n,j)=>(a*n+b*end[j])*height);
  });
 });

  const graticules=[
   ...[-60,-30,0,30,60].map(lat=>Array.from({length:73},(_,i)=>point(i*5-180,lat))),
   ...[-180,-150,-120,-90,-60,-30,0,30,60,90,120,150].map(lon=>Array.from({length:37},(_,i)=>point(lon,i*5-90)))
  ];
 // Land-only sampling from Natural Earth 1:110m land polygons (ne_110m_land).
 // Each hexadecimal digit stores four dot positions on its latitude row.
 const landRows = ["000000000400000000040004200000","00000000000000000000000000000000","000000000001000000000000000000000","00000000000000000000000000000000000","000000000000000000000000000000000000","0000000000000000000000000000000000000","000000000000000000000000000000000000000","0000000000000000000000000000000000000000","00000000000000000000000000000000000000000","0000000000008300000000000000000000000000000","00000000000007000000000000000000000000000000","000000000000060000000000000000000000000000000","0000000000000c10000000000000000000000000000000","000000000000087000000000000000000000000000000000","00000000000000e1000000000000000000000000000000000","00000000000000c70000000000000000000000000000000000","000000000000000f00000000000000000000000000000000030","000000000000000e300000000000000000000000000000000070","0000000000000008f0000000000000000000000000000000000c0","0000000000000000e3000000000000000000000000000000010081","0000000000000000e700000000000000000000000000000008100030","00000000000000008f300000000000000000000000000000000000040","00000000000000000ff1000000000000000000000000000000080000e0","00000000000000000eff00000000000000000000000000000008f100020","000000000000000008ff10000000000000000000000000000000cf100000","000000000000000000ff300000000000000000000000000004000ef10000","000000000000000000cff300000000000cf000000000000000f30eff00000","0000000000000000008fff000000000000f7000000000000008f30fff00000","0000000000000000000fff300000000000cf300000000000000cffffff00000","0000000000000000000efff000000000008ff100000000000000ffffff700000","0000000000000000000cfff300000000000fff00000000000000cffffff300000","00000000000000000008fff700000000000eff300000000000000fffffff10000","00000000000000000000ffff000000000008fff000000000000008ffffff700000","00000000000000000000efff300000000000fff304000000000000effffff100000","00000000000000000000cffff10000000000efff183000000000008ffffff700000","000000000000000000008fffff0000000000cfff30f000000000000effffff100000","000000000000000000000fffff30000000008fff70c1000000000000ffffff3004000","000000000000000000000fffff70000000000ffff0070000000000000effff7000000","000000000000000000000efffff0000000000efff70e10000000000000fffff0000000","000000000000000000000efffff3000000000effff1c300000000000008fffe1000002","100000000000000000000ffffff3000000000cfffff0f00000000000000eff830008000","000000000000000000008ffffff70000000008fffff38100000000000000ff0e0000000","00000000000000000000cfffffff0000000000fffff703000000000000000e3c00000000","00000000000000000000cfffffff1000000000cffff7040000000000000008f010000000","00000000000000000000cfffffff30000000008fffff0000000000000000002020000000","00000000000000000000cffffffff0000000008fffff10000000000000008000081000000","00000000000000000000cffffffff1000000008fffff10000000000000080200c80040000","00000000000000000000effffffff1000000000fffff10000000000000c10000ef0020000","00000000000000000000effffffff3000000000fffff10000000000008300004cf1800000","00000000000000000000effffffff1000000000fffff3000000000000c008200cf0100000","00000000000000000000effffffff0000000008fffff7000000000000c00820cff0400000","00000000000000000000cfffffff10000000008fffff7000000000000e1f930ce102000000","00000000000000000000effffff30000000000cffffff100000000000e0f330c0000000000","00000000000000000000efffff700000000000cffffff10000000000070f30000000000000","00000000000000000000cfffff3000000000008ffffff70000000000838f72400000000000","000000000000000000008fffff3000000000008fffffff0000000000c40e70000000000000","000000000000000000000fffff100000000000cfffffff1000000000660830000000000000","000000000000000000000fffff000000008108ffffffff100000000033083000000000000","000000000000000000000ffff200000000cf7cffffffff300000000081001800000000000","000000000000000000008fff7000000000ffffffffffff300000c00040000c00000000000","0000000000000000000cdfff1000000008ffffffffffff300008600030000700000000000","0000000000000000000607ff000000000cffffffffffff10000c000002008000000000000","000000000000000000010f30000000000fffffffffff7c10000e00088708400000000000","00000000000000000081040000000000cfffffffffff300000870004e300000000000000","000000000000000000d1000000000000cfffffffffff600000c3000af104100000000000","00000000000000000cf1000000000000fffffffffff3f10000e1008ff00200000000000","00000000000000002f40000000000000fffffffffff8f30008f008cf308000000000000","000000000000000cff00000000000000ffffffffff7ef7000ef00cff00c00000000000","000000000000000fb708c11000000008ffffffffff9ff7000ff00ff100000000000000","00008000000000cf1600c1000000000cfffffffff7cff700cff0cf740000000000000","00004000000000e7060c00000000000efffffffff9fff300ef78ff700000000000000","00000000000000e3009300000000000ffffffffffcfff10ffffefff1000000000000","00000000000008f3000000000000008fffffffff1fff70cffffffff3200000000000","0000000000008cf100000000000000cfffffffffeffc08fffffffff900000000000","0000000000004ff100200000000000cffffffff9ff1efffffffffff00000000000","000000000000bff008100000000000efffffff7ef76fffffffffff300000000000","000000000000dff00c000000000000effffffffffcffffffffffff10000000000","000000000004fff912000000000000efffffffff3ffffffffffff30000000000","00000000000afffff1000000000000ffff7fffffffffffffffff70000000000","00000000000ffffff100000000000cfff7c10effffffffffffff10000000000","00000000008ffffff100000000000eff70008ffffffffffffff18300000000","0000000000effffff100000000000eff0000efffffffffffff30610000000","0000000008fffffff1000000000088f70008fffffffffffff381e0000000","000000000cfffffff00000000000e0a108fff7fffffffffff13c1000000","000000000effffff30000000000c70006fff7cfffffffff78302000000","000000000fffffff70000000000f180ccfff9ffffffffff4304000000","000000008fffffff3000000000cf02e3eff3ffffffffffb704000000","00000000cfffffff7000000000f706e3687efffffffffff04000000","00000000cfffffff100000000cf1cef08fcfffffffffff78100000","00000000efffffffb000000000ffcf38fcffffffffffff8100000","00000000fffffffff10000000cfbff4f3efffffffffff1000000","00000000ffffffff140000008fffffdfffffffffffff3000000","00000000fffffff6c3000000fffffffffffffffffffb00000","0000000efffffff460000008ffffffffffffffffffb00000","0000008ffffffff70000008cfffffffffffffffffb00000","0000008fffffbff7000004feffffffffffffffff700000","000000efffffcff100000d9ffffffffffffffff30200","000000fffff7ff700000434efffffffffffff700300","000008fffff0ff000000683effffffffffff308300","00400cffff18f100000c0dcffffffffffff30c100","00400ffff30e7000000081efffffffffff70c00","0070effff087100000047efffffffffff7c400","0cfdffff70c10400008feffffffffffff7c10","0cffffff3030810000fdffffffffffffff1","0cffffff102070000cbffffffffffffff1","08ffffff5c1c30700ffffffffffffff7","5effffff1b0f0c10ed9fffffffffff3","7cffffff83e70008ffeffffffffff","1efff8e7f8f3000ffafffffffff7","0effb7391cf100c704fffffffd0","0c108bf78f7000300dfffff10","0008f6f0ff100001ffffd100","00048c1cf3000019ff3000","0002000ff000000f10000","000ce3cf300080e70300","000a63ff300001030000","00000bff308000000000","000092ff306000800000","0000ceff70c010400000","00008feff00000000000","00000e1e300000000000"];
 const dots = [];
 let row = 0;
 for(let lat=-66;lat<=84;lat+=1.24){
  const bits = landRows[row++];
  const step = 1.23/Math.max(.26,Math.cos(lat*rad));
  let i = 0;
  for(let lon=-180;lon<180;lon+=step,i++){
   if(parseInt(bits[i>>2],16)&(1<<(i%4))) dots.push({vector:point(lon,lat)});
  }
 }
 let size=0, frame=0, start=0, last=0, visibleStage=true;
 function resize() {
  const width = globe.clientWidth;
  if (!width) return;
  size = Math.min(1000,Math.round(width*Math.min(devicePixelRatio||1,1.65)));
  canvas.width = canvas.height = size;
 }

 function paint(seconds) {
  if (!size) return;
  if(turn){
   const t = motion.matches ? 1 : Math.min(1,(performance.now()-turn.started)/880);
   const eased = t*t*(3-2*t);
   currentLon = turn.fromLon+(turn.toLon-turn.fromLon)*eased;
   currentLat = turn.fromLat+(turn.toLat-turn.fromLat)*eased;
   if(t === 1){
    currentLon = (currentLon+540)%360-180;
    turn = null;
   }
  }
  const center = size/2, radius = size*.398;
  const lon = currentLon*rad;
  const lat = currentLat*rad;
  const cos = Math.cos(lon), sin = Math.sin(lon), cLat = Math.cos(lat), sLat = Math.sin(lat);
  const project = ([x,y,z]) => {
   const xView = x*cos-z*sin, forward=x*sin+z*cos;
   return [center+xView*radius,center-(y*cLat-forward*sLat)*radius,forward*cLat+y*sLat];
  };
  ctx.clearRect(0,0,size,size);
  const glow=ctx.createRadialGradient(center,center,radius*.88,center,center,radius*1.21);
  glow.addColorStop(0,'#7db4d19e');glow.addColorStop(.38,'#64a1c232');glow.addColorStop(1,'#143e6f00');
  ctx.fillStyle=glow;ctx.fillRect(0,0,size,size);
  ctx.beginPath();ctx.arc(center,center,radius,0,full);
  const sphere=ctx.createRadialGradient(center-radius*.28,center-radius*.36,radius*.1,center,center,radius*1.05);
  sphere.addColorStop(0,'#173d4f');sphere.addColorStop(.62,'#0b2739');sphere.addColorStop(1,'#05131e');
  ctx.fillStyle=sphere;ctx.fill();
  if(texture){
   // A soft globe texture keyed to the same geographic projection as every visible pin.
   const lite=224, scale=(lite-2)/2;
   if(!cached||Math.abs(currentLon-cached.lon)>.28||Math.abs(currentLat-cached.lat)>.22){
    const map=cached?.canvas||Object.assign(document.createElement('canvas'),{width:lite,height:lite});
    const g=map.getContext('2d');const img=g.createImageData(lite,lite);const d=img.data;
    for(let j=0;j<lite;j++)for(let i=0;i<lite;i++){
     const x=(i+.5-lite/2)/scale,y=(lite/2-j-.5)/scale;
     const square=x*x+y*y;if(square>1.005)continue;
     const z=Math.sqrt(Math.max(0,1-square));
     const yy=Math.max(-1,Math.min(1,y*cLat+z*sLat)),a=z*cLat-y*sLat;
     let u=(Math.atan2(x*cos+a*sin,a*cos-x*sin)/full+.5)*texture.w;
     let v=(.5-Math.asin(yy)/Math.PI)*texture.h;
     const k=(Math.min(texture.h-1,Math.max(0,Math.floor(v)))*texture.w+(Math.floor(u)+texture.w)%texture.w)*4;
     const k2=(j*lite+i)*4;const R=texture.data[k],G=texture.data[k+1],B=texture.data[k+2];
     const relief=(R*.31+G*.51+B*.18)/255;
     const light=Math.max(.10,Math.min(1, .22+x*.60+y*.24+z*.61));
     d[k2]=Math.round(7+light*(18+relief*77+R*.056));
     d[k2+1]=Math.round(17+light*(32+relief*91+G*.058));
     d[k2+2]=Math.round(29+light*(44+relief*108+B*.065));
     d[k2+3]=Math.min(255,Math.max(0,(1.004-square)*lite*121));
    }
    g.putImageData(img,0,0);cached={canvas:map,lon:currentLon,lat:currentLat};
   }
   ctx.drawImage(cached.canvas,center-radius,center-radius,radius*2,radius*2);
  }
  ctx.beginPath();ctx.arc(center,center,radius,0,full);
  ctx.lineWidth=Math.max(1.05,size*.002);ctx.strokeStyle='#73b2cb74';ctx.stroke();
  ctx.beginPath();ctx.arc(center,center,radius,-1.51,.16);
  ctx.lineWidth=Math.max(.75,size*.0014);ctx.strokeStyle='#c0dfef9e';ctx.stroke();
  if(!texture){
  const shades=['#549eaa70','#70c7bca8','#98e9d6d1','#b7fbeaee'];
  const batches=shades.map(()=>new Path2D());
  for(const d of dots){
   const [x,y,z]=project(d.vector);
   if(z<=0)continue;
   const level=Math.min(3,Math.floor(z*3+.35));
   const dotRadius=Math.max(.5,size*.00105)*(.45+.65*z);
   batches[level].moveTo(x+dotRadius,y);
   batches[level].arc(x,y,dotRadius,0,full);
  }
  batches.forEach((path,i)=>{ctx.fillStyle=shades[i];ctx.fill(path);});
  }

  function strokeSegment(coords,visible){
   ctx.beginPath();
   let drawn=false;
   for(const p of coords){
    const [x,y,z]=project(p);
    if(!visible(x,y,z)){drawn=false;continue;}
    drawn?ctx.lineTo(x,y):ctx.moveTo(x,y);
    drawn=true;
   }
   ctx.stroke();
  }
  ctx.lineWidth=Math.max(.45,size*.0008);ctx.strokeStyle='#8ab8ce24';
  for(const line of graticules)strokeSegment(line,(_,__,z)=>z>0);
  const billboard=(x,y,r,fill)=>{
   ctx.beginPath();ctx.arc(x,y,r,0,full);ctx.fillStyle=fill;ctx.fill();
  };

  const activeTarget=lookup.get(selected);
  const focusRegion=activeTarget?.parent||activeTarget?.id;
  routes.forEach((path,i)=>{
   const target=markets[i],pin=pins[i];
   const active=target.id===selected;
   if((target.code&&target.parent!==focusRegion)||(!target.code&&target.id===focusRegion&&!active)){
    pin.hidden=true;
    return;
   }
   const visible = (x,y,z) => z > 0 || Math.hypot(x-center,y-center) > radius*1.005;
   ctx.strokeStyle = active ? '#ffd18cdb' : '#62d8d548';
   ctx.lineWidth = Math.max(.7,size*(active ? .0018 : .00095));
   if(active)strokeSegment(path,visible);
   const [px,py,depth] = project(path.at(-1));
   pin.hidden = depth < .12;
   if(!pin.hidden){
    pin.style.left = (100*px/size)+'%';
    pin.style.top = (100*py/size)+'%';
   }
   if(!active||motion.matches)return;
   const t = (seconds*.26+i*.137)%1;
   const [x,y,z] = project(path[Math.min(80,Math.round(t*80))]);
   if(visible(x,y,z)) billboard(x,y,Math.max(1.4,size*(active ? .0034 : .0022)),active?'#fff1c5':'#b7fbea');
  });
  const [x,y,depth] = project(home);
  if(depth <= 0) return;
  const pulse = motion.matches || (!spin && !selected) ? .45 : (seconds*.42)%1;
  const ring=Math.max(5,size*.008)+pulse*size*.028;
  ctx.strokeStyle='rgba(255,186,99,'+(.75*(1-pulse))+')';ctx.lineWidth=Math.max(1,size*.0017);
  ctx.beginPath();ctx.arc(x,y,ring,0,full);ctx.stroke();
  billboard(x,y,Math.max(3,size*.0065),'#ffc374');
  billboard(x,y,Math.max(1.6,size*.0031),'#fff1d7');
 }

 function tick(now){
  if(section.hidden||document.hidden||!visibleStage)return;
  if(!start)start=now;
  if(now-last>=42){
   const elapsed=last?Math.min(100,now-last):0;
   if(spin&&!hover&&!drag&&!turn&&!globe.contains(document.activeElement))currentLon=(currentLon+elapsed*.00175+540)%360-180;
   last=now;
   paint((now-start)/1000);
  }
  frame=requestAnimationFrame(tick);
 }
 function sync(){
  cancelAnimationFrame(frame);
  if(section.hidden||document.hidden||!visibleStage)return;
  resize();
  if(motion.matches)paint(0);
  else {start=0;last=0;paint(0);frame=requestAnimationFrame(tick);}
 }

 sync();
 addEventListener('hashchange',sync);
 document.addEventListener('visibilitychange',sync);
 motion.addEventListener('change',()=>{updateMotionButton();sync();});
 new MutationObserver(sync).observe(section,{attributes:true,attributeFilter:['hidden']});
 if('IntersectionObserver' in window){
  new IntersectionObserver(items=>{visibleStage=items[0]?.isIntersecting!==false;sync();},{threshold:.1}).observe(globe);
 }
 new ResizeObserver(()=>{if(!section.hidden){resize();if(motion.matches)paint(0);}}).observe(globe);
})();
