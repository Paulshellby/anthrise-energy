/* Preserve the actual product image. Extend only the adjacent studio background
   into its display frame; genuine photographs remain full, unretouched photos. */
(() => {
  'use strict';
  if(window.ANTHRISE_PRODUCT_SURFACES)return;
  window.ANTHRISE_PRODUCT_SURFACES=true;
  const selector=[
    '.ar-product-features img.ar-feature-detail',
    '#ar-pd-gallery .ar-detail-gallery > figure img:not(.ar-feature-detail)',
    '#ar-pd-gallery .ar-detail-angles button img',
    '.ar-detail-related .ar-related-photo img',
    '.ac-card-image img',
    '.ac-showcase-photo img',
    '#ac-preview-detail img'
  ].join(',');
  const states=new WeakMap(), stages=new WeakMap(), queued=new Set();
  let raf=0, scanFrame=0;
  const sample=document.createElement('canvas');sample.width=sample.height=48;
  const ctx=sample.getContext('2d',{willReadFrequently:true});
  function kind(img){
    if(img.matches('.ar-feature-detail'))return 'feature';
    if(img.closest('.ar-detail-angles'))return 'thumb';
    if(img.closest('.ar-detail-gallery > figure'))return 'gallery';
    if(img.closest('.ar-related-photo'))return 'related';
    if(img.closest('.ac-card-image'))return 'catalogue';
    if(img.closest('.ac-showcase-photo'))return 'menu';
    return 'preview';
  }
  function setup(img){
    if(states.has(img))return;
    const role=kind(img);
    let stage=img.closest('.ar-image-surface');
    if(!stage){
      stage=img.closest('.ar-related-photo,.ac-card-image,.ac-showcase-photo');
      if(!stage){stage=document.createElement(role==='thumb'?'span':'div');img.before(stage);stage.append(img);}
      else if(img.parentElement!==stage){const shell=img.parentElement;stage.append(img);if(shell.matches('.ac-studio-cutout')&&!shell.childNodes.length)shell.remove();}
    }
    stage.classList.add('ar-image-surface','ar-image-'+role);
    let canvas=stage.querySelector(':scope > canvas.ar-image-matte');
    if(!canvas){canvas=document.createElement('canvas');canvas.className='ar-image-matte';canvas.setAttribute('aria-hidden','true');stage.prepend(canvas);}
    const st={img,stage,canvas,role,source:'',type:'pending'};
    states.set(img,st);stages.set(stage,st);
    img.addEventListener('load',()=>{st.source='';schedule(st);});
    img.addEventListener('error',()=>{stage.dataset.surfaceMode='unavailable';});
    if(resize)resize.observe(stage);
    if(observer)observer.observe(stage);
    schedule(st);
  }
  function classify(st){
    const {img}=st;
    if(!ctx)return 'photo';
    try{
      const n=sample.width;ctx.clearRect(0,0,n,n);ctx.drawImage(img,0,0,n,n);
      const px=ctx.getImageData(0,0,n,n).data;
      const at=(x,y)=>Array.from(px.subarray((y*n+x)*4,(y*n+x)*4+4));
      const edges=[[],[],[],[]];for(let i=0;i<n;i++){edges[0].push(at(i,0));edges[1].push(at(i,n-1));edges[2].push(at(0,i));edges[3].push(at(n-1,i));}
      const all=edges.flat();
      if(all.filter(x=>x[3]<245).length>12)return 'alpha';
      // Edges of the furnished Waypoint images are real scene content, not studio matte.
      if(st.role==='feature'&&/smart-tan-(?:3|left)-20261218/.test(img.currentSrc))return 'photo';
      const studio=edges.every(edge=>{
        const jumps=edge.slice(1).filter((p,i)=>Math.max(...p.slice(0,3).map((c,j)=>Math.abs(c-edge[i][j])))>26);
        return jumps.length<=3&&edge.filter(p=>Math.max(...p.slice(0,3))-Math.min(...p.slice(0,3))>90).length<5;
      });
      return studio?'studio':'photo';
    }catch{return 'photo';}
  }
  function paint(st){
    const {img,stage,canvas}=st;if(!img.isConnected||!img.complete||!img.naturalWidth)return;
    const src=img.currentSrc||img.src;
    if(st.source!==src){
      st.source=src;st.type=classify(st);stage.dataset.surfaceMode=st.type;
      stage.style.setProperty('--ar-source-ratio',String(img.naturalWidth/img.naturalHeight));
      stage.style.setProperty('--ar-source-max',String(Math.round(620*img.naturalWidth/img.naturalHeight))+'px');
    }
    if(st.type!=='studio'){canvas.hidden=true;return;}
    const r=stage.getBoundingClientRect();if(r.width<2||r.height<2)return;
    const scale=Math.min(devicePixelRatio||1,1000/Math.max(r.width,r.height));
    const w=Math.max(1,Math.round(r.width*scale)),h=Math.max(1,Math.round(r.height*scale));
    if(canvas.width!==w)canvas.width=w;if(canvas.height!==h)canvas.height=h;
    const g=canvas.getContext('2d');if(!g)return;
    const iw=img.naturalWidth,ih=img.naturalHeight,f=Math.min(w/iw,h/ih);
    const dw=iw*f,dh=ih*f,x=(w-dw)/2,y=(h-dh)/2,right=x+dw,bottom=y+dh;
    g.clearRect(0,0,w,h);
    // Copy just the outer edge into the letterbox. The original <img> remains
    // above this canvas: neither its product pixels nor its outline is changed.
    const strip=(sx,sy,sw,sh,dx,dy,dw,dh)=>{if(dw>0&&dh>0)g.drawImage(img,sx,sy,sw,sh,dx,dy,dw,dh);};
    strip(0,0,1,ih,0,y,x+1,dh);strip(iw-1,0,1,ih,right-1,y,w-right+1,dh);
    strip(0,0,iw,1,x,0,dw,y+1);strip(0,ih-1,iw,1,x,bottom-1,dw,h-bottom+1);
    strip(0,0,1,1,0,0,x+1,y+1);strip(iw-1,0,1,1,right-1,0,w-right+1,y+1);
    strip(0,ih-1,1,1,0,bottom-1,x+1,h-bottom+1);strip(iw-1,ih-1,1,1,right-1,bottom-1,w-right+1,h-bottom+1);
    canvas.hidden=false;
  }
  function schedule(st){
    if(!st)return;queued.add(st);
    if(!raf)raf=requestAnimationFrame(()=>{raf=0;for(const x of queued)paint(x);queued.clear();});
  }
  const resize=typeof ResizeObserver==='function'?new ResizeObserver(entries=>entries.forEach(e=>schedule(stages.get(e.target)))):null;
  const observer=typeof IntersectionObserver==='function'?new IntersectionObserver(entries=>entries.filter(e=>e.isIntersecting).forEach(e=>schedule(stages.get(e.target))),{rootMargin:'150px'}):null;
  function scan(){scanFrame=0;document.querySelectorAll(selector).forEach(setup);}
  function queueScan(){if(!scanFrame)scanFrame=requestAnimationFrame(scan);}
  new MutationObserver(queueScan).observe(document.body||document.documentElement,{subtree:true,childList:true});
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',scan,{once:true});else scan();
  window.addEventListener('resize',queueScan,{passive:true});
})();
