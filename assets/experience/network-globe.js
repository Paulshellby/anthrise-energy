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
 const markets = [
  ['us',-98,39],
  ['europe',15,50],
  ['latam',-62,-15],
  ['australia',134,-25],
  ['central-asia',66,43],
  ['southeast-asia',105,11]
 ];
 const controls = new Map([...section.querySelectorAll('[data-market]')].map(button => [button.dataset.market,button]));
 let selected = null, currentLon = 98, currentLat = 22, turn = null;
 const pins = markets.map(([id]) => {
  const pin = document.createElement('button');
  pin.className = 'earth-marker';
  pin.type = 'button';
  pin.hidden = true;
  pin.setAttribute('aria-pressed','false');
  pin.addEventListener('click',() => select(id));
  globe.append(pin);
  controls.get(id).addEventListener('click',event => {
   select(id);
   if(event.detail && matchMedia('(max-width: 750px)').matches)
    globe.scrollIntoView({block:'nearest',behavior:motion.matches?'instant':'smooth'});
  });
  return pin;
 });
 function localizePins(){
  markets.forEach(([id],i) => {
   const name = controls.get(id).textContent;
   pins[i].setAttribute('aria-label',name);
   pins[i].title = name;
  });
 }
 function select(id){
  const [,longitude,latitude] = markets.find(([key]) => key === id);
  selected = id;
  for(const [key,control] of controls) control.setAttribute('aria-pressed',String(key === id));
  markets.forEach(([key],i) => pins[i].setAttribute('aria-pressed',String(key === id)));
  const delta = (longitude-currentLon+540)%360-180;
  turn = {fromLon:currentLon,fromLat:currentLat,toLon:currentLon+delta,toLat:latitude,started:performance.now()};
  if(motion.matches) paint(0);
 }
 localizePins();
 addEventListener('anthrise:markets-localized',localizePins);
 const routes = markets.map(([,lon,lat]) => {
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
 const landRows = ["0000000000000000000000000000","00000000810000000000000000000","000000000300000000000000000000","00000000064000000000000000000000","000000000c10000000000000000000000","0000000000700000000000000000000000","0000000000e0000000000000000000000c0","000000000083000000000000000000000081","00000000000e0000000000000000000004002","00000000000e300000000000000000000000040","000000000008f1000000000000000000000000c0","000000000000f700000000000000000000087004","000000000000ef0000000000000000000000e7000","0000000000008ff00000000e1000000000c38f7000","0000000000000ff30000000cf0000000000efff3000","0000000000000ef700000000f70000000008ffff3000","0000000000000cff10000000ef1000000000effff0000","00000000000008ff30000000cf70000000000ffff7000","00000000000000fff00000008ff3c00000000effff1000","00000000000000efff0000000ff78300000000ffff30000","00000000000000cfff1000000eff0e000000000ffff0000","00000000000000cfff3000000cff381000000008fff00000","00000000000000cfff7000000cfff17000000000cfb30008","00000000000000effff0000000fff780000000000f3600000","00000000000000fffff1000000efff010000000000f800000","00000000000000fffff3000000cfff10000000000040000000","00000000000000ffffff000000cfff10000000000800010000","00000000000000ffffff0000008fff10000000083000f10000","00000000000008ffffff1000008fff10000000000000fd2000","00000000000008fffff7000000cfff30000000060808f00000","00000000000000fffff0000000cfff7000000007c904300000","00000000000000ffff10000000cffff000000003e380000000","00000000000000efff10000000cffff100000081e380000000","00000000000000efff00000000cffff3000000438100000000","00000000000000eff7000008f8fffff7000000210300000000","00000000000000eff000000efffffff7000010000010000000","0000000000000eff3000000ffffffff7000a00200010000000","00000000000001c32000008fffffff77000300830200000000","0000000000008100000000efffffff30008300e1000000000","000000000000f100000000ffffffffe000e10cf0400000000","00000000000f1000000000fffffff9f000f08e30300000000","0000000000ef1401000008fffffffcf10cf0ef0800000000","0002000008f8103000000cffffff3ff10e78f31000000000","000000000870030000000effffffdff0ef7ef7000000000","000000000c30000000000ffffff3ff38ffffff20000000","000000000f30400000008ffffffef1effffff700000000","00000000af10200000008fffffbf3ffffffff10000000","00000000ff30100000008ffffff7efffffff70000000","00000008ffff00000000cff7ffffffffffff0000000","0000000cfff700000000ff740efffffffff12000000","0000000ffff700000000ff008fffffffff38200000","0000008ffff700000004e30ceffffffff74c00000","000000effff30000008700bff9ffffff74010000","000000fffff3000000e104ef3fffffffe020000","000000fffff3000008f0b727efffffff100000","000008fffff5000000faf0eefffffff740000","00000cfffff700000cffbe9ffffffff00000","00000cfffff800008fffffffffffff1000","00000fffff120000effffffffffff1000","00008fffff70000cffffffffffff3000","0000cfff9f3000cdfffffffffff0200","0200ffffef000032effffffff3030","0008fff1f100044dffffffff3030","080eff3c7000003ffffffff3800","0edfff0600000fcffffffff93","0ffff7818000eefffffffff1","0efffb917808ffffffffff1","fffff32c1306bfffffff7","1fffff9f00cffbfffff1","0ffeb6c70870fffff7","1003e8f1000effe00","00ef1e30048f700","00448f0000f000","002fef00028000","000cef12000000","000aff14402000"];
 const dots = [];
 let row = 0;
 for(let lat=-57;lat<=82;lat+=1.83){
  const bits = landRows[row++];
  const step = 1.8/Math.max(.27,Math.cos(lat*rad));
  let i = 0;
  for(let lon=-180;lon<180;lon+=step,i++){
   if(parseInt(bits[i>>2],16)&(1<<(i%4))) dots.push({vector:point(lon,lat)});
  }
 }
 let size=0, frame=0, start=0, last=0;
 function resize() {
  const width = globe.clientWidth;
  if (!width) return;
  size = Math.min(1000,Math.round(width*Math.min(devicePixelRatio||1,1.65)));
  canvas.width = canvas.height = size;
 }

 function paint(seconds) {
  if (!size) return;
  if(turn){
   const t = motion.matches ? 1 : Math.min(1,(performance.now()-turn.started)/1050);
   const eased = t*t*(3-2*t);
   currentLon = turn.fromLon+(turn.toLon-turn.fromLon)*eased;
   currentLat = turn.fromLat+(turn.toLat-turn.fromLat)*eased;
   if(t === 1){
    currentLon = (currentLon+540)%360-180;
    turn = null;
   }
  }
  const center = size/2, radius = size*.43;
  const lon = currentLon*rad;
  const lat = currentLat*rad;
  const cos = Math.cos(lon), sin = Math.sin(lon), cLat = Math.cos(lat), sLat = Math.sin(lat);
  const project = ([x,y,z]) => {
   const xView = x*cos-z*sin, forward=x*sin+z*cos;
   return [center+xView*radius,center-(y*cLat-forward*sLat)*radius,forward*cLat+y*sLat];
  };
  ctx.clearRect(0,0,size,size);
  const glow=ctx.createRadialGradient(center,center,radius*.88,center,center,radius*1.21);
  glow.addColorStop(0,'#66eadfc0');glow.addColorStop(.41,'#1ec2c52a');glow.addColorStop(1,'#0d758800');
  ctx.fillStyle=glow;ctx.fillRect(0,0,size,size);
  ctx.beginPath();ctx.arc(center,center,radius,0,full);
  const sphere=ctx.createRadialGradient(center-radius*.28,center-radius*.36,radius*.1,center,center,radius*1.05);
  sphere.addColorStop(0,'#173d4f');sphere.addColorStop(.62,'#0b2739');sphere.addColorStop(1,'#05131e');
  ctx.fillStyle=sphere;ctx.fill();
  ctx.lineWidth=Math.max(1.2,size*.0022);ctx.strokeStyle='#7ae9df99';ctx.stroke();
  const shades=['#549eaa70','#70c7bca8','#98e9d6d1','#b7fbeaee'];
  const batches=shades.map(()=>new Path2D());
  for(const d of dots){
   const [x,y,z]=project(d.vector);
   if(z<=0)continue;
   const level=Math.min(3,Math.floor(z*3+.35));
   const dotRadius=Math.max(.65,size*.00172)*(.45+.65*z);
   batches[level].moveTo(x+dotRadius,y);
   batches[level].arc(x,y,dotRadius,0,full);
  }
  batches.forEach((path,i)=>{ctx.fillStyle=shades[i];ctx.fill(path);});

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
  ctx.lineWidth=Math.max(.45,size*.0008);ctx.strokeStyle='#78bbc128';
  for(const line of graticules)strokeSegment(line,(_,__,z)=>z>0);
  const billboard=(x,y,r,fill)=>{
   ctx.beginPath();ctx.arc(x,y,r,0,full);ctx.fillStyle=fill;ctx.fill();
  };

  routes.forEach((path,i)=>{
   const active = markets[i][0] === selected;
   const visible = (x,y,z) => z > 0 || Math.hypot(x-center,y-center) > radius*1.005;
   ctx.strokeStyle = active ? '#ffd18cdb' : '#62d8d548';
   ctx.lineWidth = Math.max(.7,size*(active ? .0018 : .00095));
   strokeSegment(path,visible);
   const [px,py,depth] = project(path.at(-1));
   const pin = pins[i];
   pin.hidden = depth < .12;
   if(!pin.hidden){
    pin.style.left = (100*px/size)+'%';
    pin.style.top = (100*py/size)+'%';
   }
   if(motion.matches || (selected && !active)) return;
   const t = (seconds*.26+i*.137)%1;
   const [x,y,z] = project(path[Math.min(80,Math.round(t*80))]);
   if(visible(x,y,z)) billboard(x,y,Math.max(1.4,size*(active ? .0034 : .0022)),active?'#fff1c5':'#b7fbea');
  });
  const [x,y,depth] = project(home);
  if(depth <= 0) return;
  const pulse=motion.matches?.45:(seconds*.65)%1;
  const ring=Math.max(5,size*.008)+pulse*size*.028;
  ctx.strokeStyle='rgba(255,186,99,'+(.75*(1-pulse))+')';ctx.lineWidth=Math.max(1,size*.0017);
  ctx.beginPath();ctx.arc(x,y,ring,0,full);ctx.stroke();
  billboard(x,y,Math.max(3,size*.0065),'#ffc374');
  billboard(x,y,Math.max(1.6,size*.0031),'#fff1d7');
 }

 function tick(now){
  if(section.hidden||document.hidden)return;
  if(!start)start=now;
  if(now-last>=36){last=now;paint((now-start)/1000);}
  frame=requestAnimationFrame(tick);
 }
 function sync(){
  cancelAnimationFrame(frame);
  if(section.hidden||document.hidden)return;
  resize();
  if(motion.matches)paint(0);
  else {start=0;last=0;paint(0);frame=requestAnimationFrame(tick);}
 }

 sync();
 addEventListener('hashchange',sync);
 document.addEventListener('visibilitychange',sync);
 motion.addEventListener('change',sync);
 new MutationObserver(sync).observe(section,{attributes:true,attributeFilter:['hidden']});
 new ResizeObserver(()=>{if(!section.hidden){resize();if(motion.matches)paint(0);}}).observe(globe);
})();
