# 28-12: os 24 personaxes de Trangalladas (src/art.js) van diante; despois, os doutros xogos (celas 10-62 da folla anterior, 7x9).
# 7 por fila, 160px. Desde aquí a orde NON se cambia nunca (gárdase o número): o novo engádese ao final.
import io,sys,base64
from playwright.sync_api import sync_playwright
from PIL import Image
T='/home/claude/le/trangalladas/src/';V=sys.argv[1];O=sys.argv[2];S=160;N=[]
F='#fbe08a #bfe8f2 #ffdf9e #a8d8c0 #ffe9a8 #f6d2b8 #ffd9ea #cfe6b4 #cfe9c0 #d9b8ff #fff0b0 #e6d6ff #ffe3b8 #d5efcf #bfe6e0 #ffd6dc #cdeccb #f7dcb4 #ffe08a #ffd9c8 #ffeeb0 #ffe7c2 #ffd3e4 #d8ecc4'.split()
src='\n'.join(open(T+f+'.js').read() for f in('art','i18n','extras'))
with sync_playwright() as p:
    b=p.chromium.launch();pg=b.new_page(viewport={'width':400,'height':400});pg.on('pageerror',lambda e:print('ERR',e))
    pg.set_content('<canvas id=k width=640 height=640></canvas><script>{'+src.replace('</script>','')+'\n;window.n=CH.length;window.R=i=>{const c=k.getContext("2d");c.setTransform(1,0,0,1,0,0);c.clearRect(0,0,640,640);chr0(c,i,320,640,5.1,{t:i===2?2.3:1.05,mood:"",arms:"idle",shadow:0});return k.toDataURL()}}</script>')
    assert pg.evaluate('n')==24
    for i,c in enumerate(F):
        im=Image.open(io.BytesIO(base64.b64decode(pg.evaluate("i=>R(i)",i).split(',')[1]))).convert('RGBA').resize((S,S),Image.LANCZOS);f=Image.new('RGB',(S,S),c);f.paste(im,(0,0),im);N.append(f)
    b.close()
v=Image.open(V).convert('RGB');assert v.size==(7*S,9*S)
N+=[v.crop((i%7*S,i//7*S,i%7*S+S,i//7*S+S)) for i in range(10,63)]
assert len(N)==77
W=Image.new('RGB',(7*S,11*S))
for i,m in enumerate(N): W.paste(m,(i%7*S,i//7*S))
W.save(O,quality=88,method=6)
