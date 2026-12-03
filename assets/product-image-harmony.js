/* Continue the photograph's pixels into the gallery's letterboxed area. */
(() => {
 const image = document.getElementById('mainImage');
 const stage = document.getElementById('pictureArea');
 if (!image || !stage) return;

 const canvas = document.createElement('canvas');
 canvas.className = 'image-surround';
 canvas.setAttribute('aria-hidden','true');
 stage.prepend(canvas);
 const surface = canvas.getContext('2d');
 const sample = document.createElement('canvas');
 sample.width = sample.height = 48;
 const context = sample.getContext('2d', {willReadFrequently:true});
 if (!surface || !context) return;

 let frame, studio = false;
 function paint() {
  if (!studio || !image.complete || !image.naturalWidth) return;
  const outer = canvas.getBoundingClientRect();
  const picture = image.getBoundingClientRect();
  if (!outer.width || !outer.height || !picture.width || !picture.height) return;
  const scale = Math.min(devicePixelRatio || 1, 1100 / Math.max(outer.width,outer.height));
  canvas.width = Math.ceil(outer.width * scale);
  canvas.height = Math.ceil(outer.height * scale);
  const w = canvas.width;
  const h = canvas.height;
  const clamp = (value,limit) => Math.min(limit,Math.max(0,Math.round(value)));
  const x = clamp((picture.left - outer.left) * w / outer.width,w);
  const y = clamp((picture.top - outer.top) * h / outer.height,h);
  const right = clamp((picture.right - outer.left) * w / outer.width,w);
  const bottom = clamp((picture.bottom - outer.top) * h / outer.height,h);
  const iw = image.naturalWidth;
  const ih = image.naturalHeight;
  // Adjacent areas begin with exactly the same row or column as the original.
  const strip = (sx,sy,sw,sh,dx,dy,dw,dh) => {
   if (dw > 0 && dh > 0) surface.drawImage(image,sx,sy,sw,sh,dx,dy,dw,dh);
  };
  strip(0,0,iw,ih,x,y,right-x,bottom-y);
  strip(0,0,1,ih,0,y,x,bottom-y);
  strip(iw-1,0,1,ih,right,y,w-right,bottom-y);
  strip(0,0,iw,1,x,0,right-x,y);
  strip(0,ih-1,iw,1,x,bottom,right-x,h-bottom);
  strip(0,0,1,1,0,0,x,y);
  strip(iw-1,0,1,1,right,0,w-right,y);
  strip(0,ih-1,1,1,0,bottom,x,h-bottom);
  strip(iw-1,ih-1,1,1,right,bottom,w-right,h-bottom);

  // Let reflections fade out on the floor instead of stretching to the edge.
  const topFalloff = Math.max(9,Math.min(w,h) * .07);
  const floorFalloff = Math.max(4,Math.min(w,h) * .024);
  for (const [edge, far, colors, falloff] of [[y,0,studio.top,topFalloff],[bottom,h,studio.bottom,floorFalloff]]) {
   const finish = surface.createLinearGradient(x,0,Math.max(x+1,right),0);
   finish.addColorStop(0,colors[0]);
   finish.addColorStop(1,colors[1]);
   surface.fillStyle = finish;
   for (let row = Math.min(edge,far); row < Math.max(edge,far); row++) {
    const distance = Math.abs(row+.5-edge);
    surface.globalAlpha = 1-Math.exp(-Math.pow(distance/falloff,2));
    surface.fillRect(0,row,w,1);
   }
  }
  surface.globalAlpha = 1;
 }
 const schedule = () => {
  cancelAnimationFrame(frame);
  frame = requestAnimationFrame(paint);
 };

 function sync() {
  if (!image.complete || !image.naturalWidth) return;
  stage.style.setProperty('--image-ratio', image.naturalWidth / image.naturalHeight);
  try {
   const size = sample.width;
   context.clearRect(0,0,size,size);
   context.drawImage(image,0,0,size,size);
   const pixels = context.getImageData(0,0,size,size).data;
   const at = (x,y) => pixels.subarray((y*size+x)*4,(y*size+x)*4+4);
   const edges = [[],[],[],[]];
   for (let i=0;i<size;i++) {
    edges[0].push(at(i,0));
    edges[1].push(at(i,size-1));
    edges[2].push(at(0,i));
    edges[3].push(at(size-1,i));
   }
   const transparent = edges.some(edge => edge.some(p => p[3] < 245));
   // A patterned or tightly framed photograph keeps its original composition.
   const matched = !transparent && edges.every(edge => {
    const jumps = edge.slice(1).filter((p,i) =>
     Math.max(...p.subarray(0,3).map((value,j) => Math.abs(value-edge[i][j]))) > 28);
    return jumps.length <= 2 && edge.every(p => Math.max(...p.subarray(0,3))-Math.min(...p.subarray(0,3)) < 82);
   });
   const color = p => 'rgb('+[...p.subarray(0,3)].join(' ')+')';
   studio = matched && {top:[color(at(0,0)),color(at(size-1,0))],bottom:[color(at(0,size-1)),color(at(size-1,size-1))]};
   stage.dataset.imageSurface = transparent ? 'alpha' : studio ? 'studio' : 'photo';
   schedule();
  } catch {
   studio = false;
   delete stage.dataset.imageSurface;
  }
 }
 image.addEventListener('load',sync);
 image.addEventListener('error',() => {studio = false; delete stage.dataset.imageSurface;});
 const resize = new ResizeObserver(schedule);
 resize.observe(stage);
 resize.observe(image);
 sync();
})();
