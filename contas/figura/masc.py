import sys,io,re,base64,json,zlib;sys.path.insert(0,'/home/claude/bl9');import os;os.chdir('/home/claude/bl9')
import coce;from playwright.sync_api import sync_playwright;from PIL import Image,ImageChops,ImageFilter
import numpy as np
with sync_playwright() as p:
    b,pg,r=coce.abre(p,1620,1125);coce.vista(pg,0,0,1620/4860)
    A=Image.open(io.BytesIO(pg.screenshot())).convert('RGB')
    L=pg.evaluate("()=>DEBUXO.escena({dia:1,adv:window.ADVI}).itens.map(i=>i.z)")
    pg.evaluate("L=>L.forEach((z,i)=>{if(z!==0){const e=q.querySelector('#it>[data-i=\"'+i+'\"]');if(e)e.style.display='none'}})",L)
    B=Image.open(io.BytesIO(pg.screenshot())).convert('RGB');b.close()
A.save('/tmp/mA.png');B.save('/tmp/mB.png')
a=np.asarray(A).astype(int);c=np.asarray(B).astype(int)
oc=(abs(a-c).max(2)>16)
R,G,Bl=c[...,0],c[...,1],c[...,2];auga=(Bl>G+6)&(Bl>R+14)
m=oc|auga
im=Image.fromarray((m*255).astype('uint8')).filter(ImageFilter.MedianFilter(3)).filter(ImageFilter.MaxFilter(5))
C=20;w,h=4860//C,3375//C;q=np.asarray(im.resize((w,h),Image.BOX))>70
q[:1400//C+1]=True;q[3290//C:]=True;q[:,:2]=True;q[:,-2:]=True
livre=~q
np.save('/home/claude/fig/livre.npy',livre)
bits=np.packbits(livre.reshape(-1));print(w,h,livre.mean(),len(zlib.compress(bits.tobytes(),9)))
o=A.copy();ov=Image.fromarray((livre*110).astype('uint8')).resize(A.size,Image.NEAREST);o.paste((255,0,255),(0,0),ov);o.save('/tmp/masc.png')
open('/home/claude/fig/masc.txt','w').write(base64.b64encode(bits.tobytes()).decode())
