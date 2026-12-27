import re
t=open('/home/claude/bl9/a_base.js',encoding='utf8').read()
ini=t.index("const T='#1A1016'"); fim=t.index('const palma='); base=t[ini:fim]
i=base.index('const pedras='); j=base.index('const has='); base=base[:i]+base[j:]
i=base.index('const brazo='); j=base.index('const ovella='); base=base[:i]+base[j:]
fin=open('fin.js',encoding='utf8').read().replace('__MASC__',open('masc.txt').read())
s='/* Feito por contas/figura/monta.py: non editar á man */\n(()=>{\n'+base+open('gor.js',encoding='utf8').read()+open('corpo.js',encoding='utf8').read()+open('obx.js',encoding='utf8').read()+open('novos.js',encoding='utf8').read()+fin+"window.FIGURA={FRASES,N,PEL,PELO,COR,GOR,EST,VB,svg,corpo,chou,arranxa,livre,sc:y=>sc(y)*.78};\n})();\n"
s=re.sub(r'(\d\.\d)00\b',r'\1',s)
open('/home/claude/cagando/figura.js','w',encoding='utf8').write(s);print(len(s))
