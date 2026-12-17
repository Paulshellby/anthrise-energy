/* Self-contained WebGL scene, using the existing locally hosted Earth and cloud maps. */
(() => {
 const host=document.querySelector('.ar-orbit'), visual=host?.querySelector('.ar-orbit__visual'), canvas=host?.querySelector('canvas'), btn=host?.querySelector('.ar-orbit__motion');
 if(!host||!visual||!canvas||!btn)return;
 host.querySelector('[data-orbit-down]').addEventListener('click',e=>{
  e.preventDefault();const next=document.querySelector('#ar-practical-title');
  if(next){next.focus({preventScroll:true});document.querySelector('.ar-practical').scrollIntoView({behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'});}
 });
 const media=matchMedia('(prefers-reduced-motion: reduce)'), small=matchMedia('(max-width: 820px)');
 const lang=()=>String(window.ANTHRISE_I18N?.language||document.documentElement.lang).split('-')[0];
 const labels={en:['Pause animation','Play animation'],zh:['暂停动画','播放动画'],es:['Pausar animación','Reproducir animación'],ru:['Пауза анимации','Воспроизвести анимацию']};
 let gl, program, buffer, frame=0, prev=0, elapsed=0, visible=false, userPaused=false, ready=false, initialized=false, loaded=0, x=0,y=0, tx=0,ty=0, size=[1,1];
 const allowed=()=>ready&&visible&&!document.hidden&&!media.matches&&!userPaused;
 const label=()=>{btn.textContent=(labels[lang()]||labels.en)[userPaused?1:0];btn.setAttribute('aria-pressed',String(userPaused));btn.hidden=!ready||media.matches};
 const vertex='attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}';
 const fragment=`precision mediump float;
 uniform vec2 uRes,uEarth,uSun,uDrift;uniform float uT,uEr,uSr;
 uniform sampler2D uMap,uCloud,uNight;
 float h(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
 float n(vec2 p){vec2 i=floor(p),f=fract(p);vec2 g=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),g.x),mix(h(i+vec2(0,1)),h(i+1.),g.x),g.y);}
 vec2 uvFor(vec3 v,float time,float tilt){
  v.xy=mat2(cos(tilt),-sin(tilt),sin(tilt),cos(tilt))*v.xy;
  return vec2(fract(.5+atan(v.x,v.z)/6.2831853+time),.5-asin(clamp(v.y,-1.,1.))/3.1415926);
 }
 void main(){
  vec2 p=(2.*gl_FragCoord.xy-uRes)/uRes.y;
  vec2 ec=uEarth+uDrift*.017, sc=uSun+uDrift*.009;
  float dust=h(floor(gl_FragCoord.xy/3.));float tiny=step(.994,dust)*step(.56,h(floor(gl_FragCoord.xy/3.)+41.));
  vec3 col=vec3(.030,.048,.080)+vec3(.055,.071,.104)*exp(-length((p-ec)*vec2(.6,.8)) * 2.);
  col+=tiny*vec3(.14,.20,.26)*(1.-smoothstep(.15,1.5,length(p-ec)));
  vec2 sp=(p-sc)/uSr;float sd=length(sp);
  col+=vec3(.60,.19,.052)*exp(-max(sd-1.,0.)*9.)*.22;
  if(sd<1.002){
   vec3 sN=vec3(sp,sqrt(max(0.,1.-sd*sd)));
   vec2 suv=uvFor(sN,mod(uT*.018,1.),-.1);
   vec2 s=vec2(suv.x*84.,suv.y*43.);float grain=n(s*1.2)+n(s*2.8)*.48+n(s*6.)*.27;
   float bands=n(s*vec2(.18,.45)+vec2(12.,5.));float fil=n(s+vec2(grain*2.4,bands*4.));
   float spot=0.;
   spot+=.85*exp(-dot((suv-vec2(.54,.36))*vec2(29.,33.),(suv-vec2(.54,.36))*vec2(29.,33.)));
   spot+=.56*exp(-dot((suv-vec2(.73,.24))*vec2(40.,29.),(suv-vec2(.73,.24))*vec2(40.,29.)));
   spot+=.52*exp(-dot((suv-vec2(.12,.33))*vec2(29.,34.),(suv-vec2(.12,.33))*vec2(29.,34.)));
   float heat=clamp(.18+fil*.40+grain*.22+bands*.26-spot*.63,0.,1.);
   vec3 photo=mix(vec3(.48,.105,.038),vec3(1.,.73,.39),heat)*(.61+.39*sN.z);
   photo+=vec3(.98,.48,.16)*pow(sd,9.)*.37;
   col=mix(col,photo,1.-smoothstep(.995,1.002,sd));
  }
  vec2 q=(p-ec)/uEr;float r=length(q);
  col+=vec3(.09,.24,.43)*exp(-abs(r-1.)*19.)*.27;
  if(r<1.004){
    vec3 v=vec3(q,sqrt(max(0.,1.-r*r)));
    vec2 uv=uvFor(v,mod(.045+uT*.034,1.),-.12);
    vec3 land=texture2D(uMap,uv).rgb;
    float cloud=texture2D(uCloud,vec2(fract(uv.x+uT*.004),uv.y)).r;
    float city=texture2D(uNight,uv).r;
    float l=dot(v,normalize(vec3(normalize(sc-ec)*.93,.28)));
    float d=smoothstep(-.115,.31,l);float rim=pow(clamp(1.-v.z,0.,1.),4.);
    vec3 day=land*(.68+.57*max(l,0.));day=mix(day,vec3(.84,.92,1.),smoothstep(.28,.88,cloud)*.62);
    vec3 night=land*vec3(.105,.18,.27)+vec3(.018,.033,.056);
    night+=pow(city,.88)*vec3(1.,.61,.29);
    vec3 earth=mix(night,day,d)+vec3(.18,.40,.68)*rim*(.22+d*.6);
    earth+=vec3(.55,.23,.08)*exp(-abs(l)*15.)*rim*.54;
    col=mix(col,earth,1.-smoothstep(.995,1.004,r));
  }
  gl_FragColor=vec4(col,1.);
 }`;
 let uniforms={};
 function init(){
  if(initialized)return;initialized=true;
  try {
   gl=canvas.getContext('webgl',{alpha:false,antialias:false,powerPreference:'low-power'});if(!gl)return;
   const sh=(type,code)=>{const s=gl.createShader(type);gl.shaderSource(s,code);gl.compileShader(s);if(!gl.getShaderParameter(s,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(s));return s};
   program=gl.createProgram();gl.attachShader(program,sh(gl.VERTEX_SHADER,vertex));gl.attachShader(program,sh(gl.FRAGMENT_SHADER,fragment));gl.linkProgram(program);
   if(!gl.getProgramParameter(program,gl.LINK_STATUS))throw Error(gl.getProgramInfoLog(program));
   gl.useProgram(program);buffer=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,buffer);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,-1,1,1,-1,1,1]),gl.STATIC_DRAW);
   const a=gl.getAttribLocation(program,'a');gl.enableVertexAttribArray(a);gl.vertexAttribPointer(a,2,gl.FLOAT,false,0,0);
   for(const u of ['uRes','uEarth','uSun','uDrift','uT','uEr','uSr'])uniforms[u]=gl.getUniformLocation(program,u);
   const texture=(name,idx,source)=>{
    const t=gl.createTexture();
    function apply(img){gl.activeTexture(gl.TEXTURE0+idx);gl.bindTexture(gl.TEXTURE_2D,t);if(img)gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,img);else gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,1,1,0,gl.RGBA,gl.UNSIGNED_BYTE,new Uint8Array([0,0,0,255]));
     gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.LINEAR);
     gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);
    }
    apply(source instanceof HTMLCanvasElement?source:null);gl.uniform1i(gl.getUniformLocation(program,name),idx);
    if(typeof source==='string'){const img=new Image();img.decoding='async';img.onload=()=>{apply(img);if(name==='uMap'){loaded=1;ready=true;host.classList.add('is-ready');layout();sync()}else draw()};img.src=source}
   };
   texture('uMap',0,'/assets/experience/about-earth/earth.jpg');texture('uCloud',1,'/assets/experience/about-earth/clouds.png');
   const lights=document.createElement('canvas');lights.width=1024;lights.height=512;const ctx=lights.getContext('2d');
   const areas=[[-74,40,1],[-118,34,1],[-96,32,.8],[-87,41,.8],[-79,43,.75],[-99,19,.65],[-46,-23,.65],[-58,-34,.58],[-70,-34,.52],[-77,-12,.44],[-3,41,.8],[2,49,1],[-.2,51,1],[7,51,1],[12,47,.8],[30,50,.65],[37,55,.65],[29,41,.65],[31,30,.82],[4,7,.5],[28,-26,.5],[52,25,.74],[72,19,1],[77,29,1],[90,24,.8],[114,23,1],[121,31,1],[116,40,.72],[127,37,.95],[139,36,1],[135,35,.84],[121,14,.5],[106,-6,.58],[151,-34,.75],[145,-38,.55]];
   ctx.fillStyle='#000';ctx.fillRect(0,0,1024,512);
   let seed=14;const rng=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296};
   ctx.globalCompositeOperation='lighter';
   for(const [lon,lat,i] of areas){const ox=(lon+180)/360*1024,oy=(90-lat)/180*512;for(let j=0;j<33;j++){const a=rng()*6.283, r=rng()**1.6*17, z=.32+rng()*.85;ctx.fillStyle='rgba(215,215,215,'+(i*(.23+rng()*.5))+')';ctx.beginPath();ctx.arc(ox+Math.cos(a)*r,oy+Math.sin(a)*r*.72,z,0,Math.PI*2);ctx.fill()}}
   texture('uNight',2,lights);
   layout();
  }catch(err){console.warn('About motion uses the static scene.',err);ready=false;label()}
 }
 function layout(){if(!gl||!program)return;const w=visual.clientWidth,h=visual.clientHeight;if(!w||!h)return;const dp=Math.min(devicePixelRatio||1,1.3,1000/w);canvas.width=Math.max(1,Math.round(w*dp));canvas.height=Math.max(1,Math.round(h*dp));size=[w,h];gl.viewport(0,0,canvas.width,canvas.height);draw();}
 function draw(){
  if(!gl||!ready)return;
  const [w,h]=size;const aspect=w/h,m=small.matches;
  const globe={x:m?.62:.63,y:m?.36:.35,r:Math.min(m?.25:.33,aspect*(m?.23:.20))};
  const sun={x:m?.86:.87,y:m?1.17:1.12,r:m?.57:.72};
  const vx=(f)=>(2*f-1)*aspect, vy=f=>1-2*f;
  const set2=(u,x,y)=>gl.uniform2f(uniforms[u],x,y);
  gl.useProgram(program);set2('uRes',canvas.width,canvas.height);set2('uEarth',vx(globe.x),vy(globe.y));set2('uSun',vx(sun.x),vy(sun.y));set2('uDrift',x,y);
  gl.uniform1f(uniforms.uT,elapsed);gl.uniform1f(uniforms.uEr,globe.r);gl.uniform1f(uniforms.uSr,sun.r);gl.drawArrays(gl.TRIANGLES,0,6);
  const kx=m?.67:.69, dx=(vx(kx)-vx(sun.x)-x*.009);
  const ky=sun.y-(Math.sqrt(Math.max(0,sun.r*sun.r-dx*dx))+y*.009)/2;
  visual.style.setProperty('--keeper-x',(kx*100)+'%');visual.style.setProperty('--keeper-y',(ky*100)+'%');
 }
 function run(t){frame=0;if(!allowed())return;const dt=prev?Math.min(.062,(t-prev)/1000):0;prev=t;elapsed=(elapsed+dt)%1500;x+=(tx-x)*.055;y+=(ty-y)*.055;draw();frame=requestAnimationFrame(run)}
 function sync(){if(frame)cancelAnimationFrame(frame);frame=0;prev=0;label();const go=allowed();host.classList.toggle('is-playing',go);if(go)frame=requestAnimationFrame(run);else draw()}
 btn.addEventListener('click',()=>{userPaused=!userPaused;sync()});
 visual.addEventListener('pointermove',evt=>{if(evt.pointerType!=='mouse'||!allowed())return;const r=visual.getBoundingClientRect();tx=((evt.clientX-r.left)/r.width-.5)*2;ty=(.5-(evt.clientY-r.top)/r.height)*2},{passive:true});
 visual.addEventListener('pointerleave',()=>{tx=ty=0});
 new IntersectionObserver(e=>{visible=e[0].isIntersecting;if(visible)init();sync()},{threshold:.03}).observe(host);
 new ResizeObserver(layout).observe(visual);
 document.addEventListener('visibilitychange',sync);media.addEventListener('change',sync);small.addEventListener('change',layout);window.addEventListener('anthrise:language-ready',label);
 canvas.addEventListener('webglcontextlost',evt=>{evt.preventDefault();ready=false;host.classList.remove('is-ready');sync()});
 Object.defineProperty(host,'motionState',{get:()=>({ready:!!loaded&&ready,playing:allowed(),time:elapsed})});
})();
