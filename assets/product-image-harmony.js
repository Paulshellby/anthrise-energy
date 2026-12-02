/* Extend the studio photograph's edge colors into the gallery surface. */
(() => {
 const image = document.getElementById('mainImage');
 const stage = document.getElementById('pictureArea');
 if (!image || !stage) return;

 const size = 64;
 const canvas = document.createElement('canvas');
 canvas.width = canvas.height = size;
 const context = canvas.getContext('2d', {willReadFrequently:true});
 if (!context) return;

 const stops = [0, .16, .34, .5, .66, .84, 1];
 const color = rgb => 'rgb(' + rgb.join(' ') + ')';
 const median = values => values.sort((a,b) => a-b)[Math.floor(values.length/2)];
 const difference = (a,b) => Math.max(...a.map((value,i) => Math.abs(value-b[i])));

 function matchImageSurface() {
  if (!image.complete || !image.naturalWidth) return;
  stage.style.setProperty('--image-ratio', image.naturalWidth / image.naturalHeight);
  try {
   context.clearRect(0,0,size,size);
   context.drawImage(image,0,0,size,size);
   const {data} = context.getImageData(0,0,size,size);
   const pixel = (x,y) => data.subarray((y*size+x)*4,(y*size+x)*4+4);
   const edge = (vertical, far) => stops.map(stop => {
    const along = Math.round(stop*(size-1));
    const pixels = [-2,-1,0,1,2].map(offset => {
     const position = Math.max(1,Math.min(size-2,along+offset));
     const side = far ? size-2 : 1;
     return vertical ? pixel(side,position) : pixel(position,side);
    });
    return [0,1,2,3].map(channel => median(pixels.map(p => p[channel])));
   });
   const left = edge(true,false);
   const right = edge(true,true);
   const top = edge(false,false);
   const bottom = edge(false,true);
   const perimeter = [...left,...right,...top,...bottom];
   if (perimeter.some(rgba => rgba[3] < 245)) {
    stage.dataset.imageSurface = 'alpha';
    return;
   }
   // Feather only plain studio borders. Preserve the edges of scenic or tightly cropped photos.
   const plain = [left,right,top,bottom].every(side =>
    side.every((c,i) => !i || difference(c,side[i-1]) < 50) &&
    side.every(c => Math.max(...c.slice(0,3))-Math.min(...c.slice(0,3)) < 70));
   const gradient = (direction,palette) => 'linear-gradient('+direction+','+
    palette.map((rgba,i) => color(rgba.slice(0,3))+' '+Math.round(stops[i]*100)+'%').join(',')+')';
   stage.style.setProperty('--image-edge-left',gradient('180deg',left));
   stage.style.setProperty('--image-edge-right',gradient('180deg',right));
   stage.style.setProperty('--image-edge-top',color(top[3].slice(0,3)));
   stage.style.setProperty('--image-edge-bottom',color(bottom[3].slice(0,3)));
   stage.dataset.imageSurface = plain ? 'studio' : 'photo';
  } catch {
   delete stage.dataset.imageSurface;
  }
 }
 image.addEventListener('load',matchImageSurface);
 image.addEventListener('error',() => { delete stage.dataset.imageSurface; });
 matchImageSurface();
})();
