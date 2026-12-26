import re
b=open('/home/claude/bl9/a_base.js',encoding='utf8').read().split('\n')
q=[l for l in b]; t='\n'.join(q)
ini=t.index("const T='#1A1016'"); fim=t.index('const palma='); base=t[ini:fim]
i=base.index('const pedras='); j=base.index('const has='); base=base[:i]+base[j:]
s='/* Feito por fig/monta.py: non editar á man */\n(()=>{\n'+base+open('fonte.js',encoding='utf8').read().replace('__MASC__',open('masc.txt').read())
s=re.sub(r'(\d\.\d)00\b',r'\1',s)
open('/home/claude/cagando/figura.js','w',encoding='utf8').write(s);print(len(s))
