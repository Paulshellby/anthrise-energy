"""Render a short web motion study from the original ANTHRISE cabinet layer and a campus plate.
Dependencies: Pillow, NumPy, FFmpeg. The product geometry and printed details are not regenerated."""
import argparse
import base64
from io import BytesIO
import json
from math import sin, pi
from pathlib import Path
import re
import subprocess as sp

import numpy as np
from PIL import Image, ImageChops, ImageDraw, ImageFilter, ImageOps

root=Path(__file__).resolve().parents[1]
ap=argparse.ArgumentParser(description=__doc__)
ap.add_argument('plate',type=Path)
ap.add_argument('--out',type=Path,default=root/'assets/experience')
ap.add_argument('--variant',choices=['wide','phone','all'],default='all')
args=ap.parse_args()
args.out.mkdir(parents=True,exist_ok=True)
m=re.search(r'<script id="data" type="application/json">(.*?)</script>',(root/'index.html').read_text('utf-8'),re.S)
img=Image.open(BytesIO(base64.b64decode(json.loads(m[1])['art']['cabinet'].split(',',1)[1]))).convert('RGBA')
cab=img.crop(img.getbbox())
plate=Image.open(args.plate).convert('RGB')
fps=24; frames=168

def render(mode,w,h,mobile):
 bg=ImageOps.fit(plate,(w+int(w*.08),h+int(h*.06)),centering=(.63 if mobile else .5,.53),method=Image.Resampling.LANCZOS)
 cw=round(w*(.55 if mobile else .275));ch=round(cw*cab.height/cab.width)
 unit=cab.resize((cw,ch),Image.Resampling.LANCZOS)
 a=unit.getchannel('A')
 ref=ImageOps.flip(unit).resize((cw,round(ch*.33)),Image.Resampling.BICUBIC).filter(ImageFilter.GaussianBlur(3.7 if mobile else 5))
 cut=np.asarray(ref.getchannel('A'),dtype=np.float32)*np.linspace(.17,.0,ref.height)[:,None]**1.15
 ref.putalpha(Image.fromarray(np.round(cut).astype('uint8')))
 cx=w*(.5 if mobile else .615)
 fy=h*(.664 if mobile else .755)
 rgba_bg=bg.convert('RGBA')
 xx,yy=np.meshgrid(np.arange(w,dtype=np.float32)/w,np.arange(h,dtype=np.float32)/h)
 sky_mask=np.maximum(0,1-(yy/.68))**1.5
 refl_mask=np.exp(-((yy-(.75 if not mobile else .68))/.15)**2)*np.exp(-((xx-.75)/.33)**2)
 dest=args.out/f'ci-campus-{mode}'
 cmd=['ffmpeg','-loglevel','error','-y','-f','rawvideo','-pix_fmt','rgb24','-s',f'{w}x{h}','-r',str(fps),'-i','-','-c:v','libx264','-preset','slow','-crf','24' if not mobile else '25','-maxrate','1240k' if not mobile else '800k','-bufsize','2200k' if not mobile else '1400k','-pix_fmt','yuv420p','-profile:v','high','-movflags','+faststart','-an',str(dest)+'.mp4']
 with sp.Popen(cmd,stdin=sp.PIPE) as ff:
  for n in range(frames):
   t=n/(frames-1); q=t*t*(3-2*t)
   bx=int(w*(.017+.023*q));by=int(h*(.030+.006*sin(pi*t)))
   base=rgba_bg.crop((bx,by,bx+w,by+h))
   # Camera glide and a fractional soft sweep of the evening light; no generated hardware geometry.
   sweep=np.exp(-((xx-(.28+.44*q))/.31)**2)*sky_mask
   rgb=np.array(base.convert('RGB'),dtype=np.int16)
   offset=np.rint((1.6*sweep-.65*sky_mask+.9*refl_mask*sin(pi*t)))[...,None]
   base=Image.fromarray(np.uint8(np.clip(rgb+offset,0,255)),'RGB').convert('RGBA')
   px=round(cx-cw/2+(q-.5)*w*.010);py=round(fy-ch-sin(pi*t)*h*.002)
   shadow=Image.new('RGBA',(w,h));draw=ImageDraw.Draw(shadow)
   draw.ellipse((px-cw*.13,py+ch*.93,px+cw*1.10,py+ch*1.09),fill=(4,10,16,155))
   shadow=shadow.filter(ImageFilter.GaussianBlur(max(5,cw*.044)))
   base.alpha_composite(shadow)
   base.alpha_composite(ref,(px+round(2*sin(2*pi*t)),py+ch-3))
   base.alpha_composite(unit,(px,py))
   # Short contact shadow at the plinth rather than a floating shadow or bright outline.
   if n==0:base.convert('RGB').save(str(dest)+'.webp','WEBP',quality=85,method=4)
   ff.stdin.write(base.convert('RGB').tobytes())
  ff.stdin.close()
  if ff.wait():raise RuntimeError(f'FFmpeg failed for {mode}')

if args.variant in ('all','wide'):render('wide',1440,810,False)
if args.variant in ('all','phone'):render('phone',600,864,True)
