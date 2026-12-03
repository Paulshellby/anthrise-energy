/* Geographic dot globe with illustrative routes originating in southern China. */
(() => {
 const globe = document.querySelector('#about .earth');
 const canvas = globe?.querySelector('canvas');
 const section = globe?.closest('#about');
 const ctx = canvas?.getContext('2d');
 if (!ctx || !section) return;

 const motion = matchMedia('(prefers-reduced-motion: reduce)');
 const map = new Image();
 const rad = Math.PI / 180;
 const full = 2 * Math.PI;
 const point = (lon,lat) => {
  const a = lon * rad, b = lat * rad;
  return [Math.cos(b)*Math.sin(a), Math.sin(b), Math.cos(b)*Math.cos(a)];
 };
 const home = point(113.7,23.1);
 const targets = [[16,51],[53,25],[38,-18],[105,2],[145,34],[146,-34],[156,56],[-120,40],[-78,-12]];
 const routes = targets.map(([lon,lat]) => {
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
 let dots=[], size=0, frame=0, start=0, last=0;
 function resize() {
  const width = globe.clientWidth;
  if (!width) return;
  size = Math.min(1000,Math.round(width*Math.min(devicePixelRatio||1,1.65)));
  canvas.width = canvas.height = size;
 }

 function paint(seconds) {
  if (!size || !dots.length) return;
  const center = size/2, radius = size*.43;
  const lon = (91+Math.sin(seconds*.23)*12)*rad;
  const lat = 22*rad;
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
   const level=Math.min(3,Math.floor(z*3+.1+d.brightness*.8));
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
   const visible=(x,y,z)=>z>0||Math.hypot(x-center,y-center)>radius*1.005;
   ctx.strokeStyle=i%3===0?'#f5b66980':'#62d8d592';
   ctx.lineWidth=Math.max(.65,size*.0012);strokeSegment(path,visible);
   const target=project(path.at(-1));
   if(target[2]>0)billboard(...target.slice(0,2),Math.max(1.6,size*.0032),'#9ce8dd');
   const t=motion.matches?.65:(seconds*.25+i*.137)%1;
   const [x,y,z]=project(path[Math.min(80,Math.round(t*80))]);
   if(visible(x,y,z))billboard(x,y,Math.max(1.4,size*.003),'#fff1c5');
  });
  const [x,y]=project(home);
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
  if(section.hidden||document.hidden||!dots.length)return;
  resize();
  if(motion.matches)paint(0);
  else {start=0;last=0;paint(0);frame=requestAnimationFrame(tick);}
 }

 map.onload=()=>{
  const lookup=document.createElement('canvas');
  lookup.width=720;lookup.height=360;
  const reader=lookup.getContext('2d',{willReadFrequently:true});
  reader.drawImage(map,0,0,720,360);
  const data=reader.getImageData(0,0,720,360).data;
  for(let lat=-57;lat<=82;lat+=1.83){
   const step=1.8/Math.max(.27,Math.cos(lat*rad));
   for(let lon=-180;lon<180;lon+=step){
    const u=Math.min(719,Math.floor((lon+180)*2)),v=Math.floor((90-lat)*2);
    const p=(v*720+u)*4;
    const red=data[p],green=data[p+1],blue=data[p+2];
    if(red+green>blue*1.7 && red>blue*.86 && (red+green+blue)>93)
     dots.push({vector:point(lon,lat),brightness:(red+green+blue)/765});
   }
  }
  sync();
 };
 map.src='/assets/experience/about-earth/earth.jpg';
 addEventListener('hashchange',sync);
 document.addEventListener('visibilitychange',sync);
 motion.addEventListener('change',sync);
 new MutationObserver(sync).observe(section,{attributes:true,attributeFilter:['hidden']});
 new ResizeObserver(()=>{if(!section.hidden){resize();if(motion.matches)paint(0);}}).observe(globe);
})();
