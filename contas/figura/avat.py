# avatares.webp: 7 por fila, 160px. A orde NON se cambia nunca (gárdase o número)
from playwright.sync_api import sync_playwright
from PIL import Image
import io
A='/home/claude/inv/repos/';T='/home/claude/trangalladas/src/'
S=160;N=[]
def fondo(c): return Image.new('RGB',(S,S),c)
src='\n'.join(open(T+f+'.js').read() for f in('art','i18n','extras'))
tr=[('#fbe08a',0),('#bfe8f2',1),('#a8d8c0',3),('#ffe9a8',4),('#f6d2b8',5),('#ffd9ea',6),('#cfe9c0',8),('#fff0b0',10),('#e6d6ff',11),('#d9b8ff',9)]
with sync_playwright() as p:
    b=p.chromium.launch();pg=b.new_page(viewport={'width':400,'height':400});er=[];pg.on('pageerror',lambda e:er.append(str(e)[:200]))
    pg.set_content('<canvas id=k width=640 height=640></canvas><script>{'+src.replace('</script>','')+'\n;window.R=(i,m)=>{const c=k.getContext("2d");c.setTransform(1,0,0,1,0,0);c.clearRect(0,0,640,640);chr0(c,i,320,640,5.1,{t:1.05,mood:m,arms:"idle",shadow:0});return k.toDataURL()}}</script>')
    import base64
    for c,i in tr:
        d=pg.evaluate("i=>R(i,'')",i);im=Image.open(io.BytesIO(base64.b64decode(d.split(',')[1]))).convert('RGBA').resize((S,S),Image.LANCZOS);f=fondo(c);f.paste(im,(0,0),im);N.append(f)
    print(er);b.close()
def rec(f,caixa,c,ns=False):
    im=Image.open(f).convert('RGBA')
    if caixa is None:
        bb=im.getbbox();im=im.crop(bb);w,h=im.size;m=int(max(w,h)*1.1);q=Image.new('RGBA',(m,m));q.paste(im,((m-w)//2,(m-h)//2));im=q
    else: im=im.crop(caixa)
    im=im.resize((S,S),Image.NEAREST if ns else Image.LANCZOS);g=fondo(c);g.paste(im,(0,0),im);N.append(g)
ch=A+'chamuscon/assets/personaxes/'
def topo(f,c,k):  # retrato: cadrado desde a cabeza
    im=Image.open(f).convert('RGBA');x0,y0,x1,y1=im.getbbox();l=int((y1-y0)*k);cx=(x0+x1)//2;rec(f,(cx-l//2,y0-int(l*.06),cx-l//2+l,y0-int(l*.06)+l),c)
rec(ch+'dragon/quieto.webp',(170,18,330,178),'#f3dba4');topo(ch+'cabaleiro/quieto.webp','#cfe0ea',.62);topo(ch+'martelon/quieto.webp','#f0c9a8',.62);topo(ch+'aldean/quieto.webp','#dfe7b8',.62)
B=A+'esebichosoneu/bichos/sprites/'
for n,c in(('001','#bfe0b0'),('048','#f7e3c0'),('075','#d3e6c4'),('012','#e9e3f2')): rec(B+n+'.png',None,c,True)
rec(A+'rucurru/icon-512.png',(150,130,430,410),'#6b4a96');rec(A+'toupafc/toupafc.png',(85,165,425,505),'#3f9a3c');rec(A+'mandatox/icon.png',(130,20,382,272),'#1c2340',True)
rec(A+'tazos/tazos.png',(172,160,472,460),'#333');rec('/home/claude/anchon1o/musifraga/musifraga.png',(70,80,410,420),'#3d8a5a',True)
for n,c in zip('alcalde burro can coella enterrador grimalda oca oso pantasma principe raposo sapo'.split(),['#cfe0c8','#f3dba4','#bcd8ea','#f0c9b0','#d9c9a0','#e6d3ee','#a9cfe0','#e9d9a8','#4a4668','#c9e0d0','#f3e2b8','#f2cfd0']):
    im=Image.open(A+f'caldeiro/clientes/{n}.webp').convert('RGBA');x0,y0,x1,y1=im.getbbox();l=int((y1-y0)*.8);cx=(x0+x1)//2;rec(A+f'caldeiro/clientes/{n}.webp',(cx-l//2,y0-8,cx-l//2+l,y0-8+l),c)
W=Image.new('RGB',(7*S,((len(N)+6)//7)*S))
for i,m in enumerate(N): W.paste(m,(i%7*S,i//7*S))
W.save('/home/claude/cagando/avatares.webp',quality=86,method=6);W.save('/tmp/avs.png');print(len(N),W.size)

# ---- segunda quenda: máis personaxes dos xogos (as iconas da portada). Vai DESPOIS dos 35 primeiros ----
import re,base64
h=open('/home/claude/cagando/index.html',encoding='utf8').read()
LG=dict((n.encode().decode('unicode_escape') if '\\u' in n else n,b) for n,b in re.findall(r'^\s*"([^"]+)": "data:image/(?:webp|png|jpeg);base64,([^"]+)"',h,re.M))
def logo(n): k=[x for x in LG if x.replace('\xad','').startswith(n)][0]; return Image.open(io.BytesIO(base64.b64decode(LG[k])))
R=A
for f,(x,y,l) in [('*Xaque',(.44,.10,.55)),('*Xaque',(.02,.10,.46)),(R+'ferralla/icon-512.png',(.12,.10,.76)),(R+'pipas/pipas.png',(.12,.12,.76)),('*Calcet',(.17,.08,.80)),('*50 cuentos',(.06,.02,.88)),(R+'penaltito/icon-512.png',(.24,.24,.62)),('*Concellos',(.27,.30,.44)),('*Imperdible',(.13,.02,.86)),(R+'divisionimposible/icons/icon-512.png',(.06,.06,.88)),('*En b',(.26,.12,.62)),(R+'aviondepapel/icon-512.png',(.1,.08,.84)),('*Roles',(.06,.06,.88)),(R+'larpeiras/icon-512.png',(.48,.45,.52)),(R+'redflagsblackbombs/redflagsblackbombs.png',(.46,.34,.52)),('*Gachapaint',(.02,0,.98)),('*De quen',(.05,.05,.90)),('*Especula',(.14,.03,.84)),
 ('*Futbolas',(.02,.05,.88)),('*Queixo',(.10,.04,.90)),('*Invasons',(.02,.20,.72)),('*Invasons',(.52,.18,.48)),('*Chis',(.10,.02,.88)),('*Epostracismo',(.40,.18,.60)),('*Mito',(.10,.02,.80)),('*Sinapse',(.02,0,.68)),('*Harmonicreques',(.14,.02,.74)),('*Libro',(.10,.04,.90))]:
    im=(logo(f[1:]) if f[0]=='*' else Image.open(f)).convert('RGBA');w=im.size[0];b2=Image.new('RGBA',im.size,'#EBCF93');b2.alpha_composite(im);N.append(b2.crop((int(x*w),int(y*w),int((x+l)*w),int((y+l)*w))).resize((S,S),Image.LANCZOS).convert('RGB'))
assert len(N)==63,len(N)
W=Image.new('RGB',(7*S,9*S))
for i,m in enumerate(N): W.paste(m,(i%7*S,i//7*S))
W.save('/home/claude/cagando/avatares.webp',quality=84,method=6);W.save('/tmp/avs.png')
