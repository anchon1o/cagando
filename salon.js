/* Salón de Nadal: escena en SVG (mesmas coordenadas ca nos vídeos: 1080 de ancho, chan en y=1395).
   ESTILO: cartoon con contorno escuro #1A1016 (7 fóra, 3 dentro) · luz da lareira e da árbore, cálida ·
   volume con degradado + sombra + brillo · papel verde #17683F, crema #F6E9CB, ouro #F5C93A, vermello #C8322B. */
(function(){
const T='#1A1016', rnd=(s=>()=>{s=(s*16807)%2147483647;return s/2147483647})(4242), R=(a,b)=>a+(b-a)*rnd();
const f=n=>Math.round(n*10)/10;
const cl=(t,a,b)=>Math.min(1,Math.max(0,(t-a)/(b-a))), ease=u=>u*u*(3-2*u);

/* ---------- árbore ---------- */
const CX=404, NIV=[[1375,338,330],[1240,298,300],[1112,254,270],[990,208,240],[876,162,210],[772,116,180],[684,74,150]]; // base, media anchura, alto
function rama(b,w,h,m){ // unha capa: copa con puntas caídas
  const top=b-h, L=[]; const n=m*2;
  let d=`M${CX} ${top}C${f(CX-w*.16)} ${f(top+h*.45)} ${f(CX-w*.6)} ${f(b-h*.2)} ${f(CX-w)} ${f(b+4)}`;
  for(let i=0;i<=n;i++){const u=-1+2*i/n, x=CX+w*u*.985, arc=(1-u*u)*34; const y=i%2? b+arc+R(8,20) : b+arc-R(12,20);
    if(i===0) continue; const px=CX+w*(-1+2*(i-1)/n)*.985; d+=`Q${f((px+x)/2+(i%2?-5:5))} ${f(y+(i%2?-3:8))} ${f(i===n?CX+w:x)} ${f(i===n?b+4:y)}`}
  return d+`C${f(CX+w*.6)} ${f(b-h*.2)} ${f(CX+w*.16)} ${f(top+h*.45)} ${CX} ${top}Z`;
}
function arbore(){
  let fora='',dentro='',defs='';
  NIV.forEach(([b,w,h],k)=>{const d=rama(b,w,h,Math.round(w/26)); fora+=d;
    defs+=`<clipPath id="ra${k}"><path d="${d}"/></clipPath>`;
    let a1='',a2='',a3='';
    for(let i=0;i<w*1.15;i++){const v=Math.pow(rnd(),.62), y=b-h+h*v*1.1, hw=w*Math.pow(v,1.25), u=R(-1,1), x=CX+hw*u, l=R(13,26), g=u*1.05+R(-.35,.35);
      const s=`M${f(x)} ${f(y)}l${f(Math.sin(g)*l)} ${f(Math.cos(g)*l)}`; const q=rnd()-u*.28-v*.12; if(q>.62)a1+=s;else if(q>.3)a2+=s;else a3+=s}
    dentro+=(k?`<path clip-path="url(#ra${k-1})" d="${d}" transform="translate(6 30)" fill="#06251A" opacity=".55"/>`:'');
    dentro+=`<path d="${d}" fill="url(#gar)" stroke="#0A3323" stroke-width="4" stroke-linejoin="round"/><g clip-path="url(#ra${k})" fill="none" stroke-linecap="round"><path d="${a3}" stroke="#0B3D28" stroke-width="5"/><path d="${a2}" stroke="#2C8B55" stroke-width="4.4"/><path d="${a1}" stroke="#63BC74" stroke-width="3.6"/></g>`;
  });
  // cesta do pé
  let ces=''; for(let r=0;r<5;r++)for(let c=0;c<11;c++)ces+=`<ellipse cx="${318+c*17.4+(r%2?8:0)}" cy="${1392+r*18}" rx="10.5" ry="8.5" fill="${(r+c)%2?'#C98B4A':'#A96C32'}" stroke="#5B3414" stroke-width="2.4"/>`;
  const pe=`<path d="M380 1330H428V1400H380Z" fill="#6B3F20" stroke="${T}" stroke-width="7"/><clipPath id="cesta"><path d="M306 1380H502L484 1468Q404 1482 324 1468Z"/></clipPath><path d="M306 1380H502L484 1468Q404 1482 324 1468Z" fill="#8A5524"/><g clip-path="url(#cesta)">${ces}</g><path d="M306 1380H502L484 1468Q404 1482 324 1468Z" fill="none" stroke="${T}" stroke-width="7" stroke-linejoin="round"/>`;
  // espumillón dourado
  let ord=''; LAZ.forEach(([x0,x1,y,s])=>{const n=Math.round((x1-x0)/15); let c='',p='';for(let i=0;i<=n;i++){const u=i/n,x=x0+(x1-x0)*u,yy=y+4*s*u*(1-u)-(u*18);p+=(i?'L':'M')+f(x)+' '+f(yy);c+=`<circle cx="${f(x)}" cy="${f(yy)}" r="6.6"/>`}
    ord+=`<path d="${p}" transform="translate(3 11)" stroke="#04190F" stroke-width="12" fill="none" opacity=".45"/><g fill="url(#gou)" stroke="#6E4A05" stroke-width="1.8">${c}</g>`});
  const bola=([x,y,r,c,m])=>{const g=`bo${c}`;let deco='';
    if(m==='r')deco=`<path d="M${x-r} ${y}Q${x} ${y+r*.35} ${x+r} ${y}M${x-r*.9} ${y-r*.42}Q${x} ${y-r*.1} ${x+r*.9} ${y-r*.42}" stroke="#FFF3CF" stroke-width="${r*.13}" fill="none" opacity=".9"/>`;
    if(m==='p')deco=[[-.45,.1],[.1,.4],[.45,-.1],[0,-.25],[-.2,.72],[.5,.5]].map(([a,b])=>`<circle cx="${f(x+a*r)}" cy="${f(y+b*r)}" r="${f(r*.11)}" fill="#FFF3CF"/>`).join('');
    if(m==='e')deco=estrela(x,y+r*.1,r*.52,.45,'#FFF3CF','none',0);
    return `<g><ellipse cx="${x+7}" cy="${y+13}" rx="${r}" ry="${r}" fill="#04190F" opacity=".4"/><path d="M${x} ${y-r-13}V${y-r}" stroke="${T}" stroke-width="3"/><circle cx="${x}" cy="${y}" r="${r}" fill="url(#${g})" stroke="${T}" stroke-width="5"/>${deco}<rect x="${x-7}" y="${y-r-7}" width="14" height="10" rx="3" fill="url(#gou)" stroke="${T}" stroke-width="3"/><ellipse cx="${x-r*.38}" cy="${y-r*.42}" rx="${r*.24}" ry="${r*.15}" transform="rotate(-38 ${x-r*.38} ${y-r*.42})" fill="#fff" opacity=".85"/><path d="M${f(x+r*.72)} ${f(y+r*.3)}A${r*.8} ${r*.8} 0 0 1 ${f(x+r*.2)} ${f(y+r*.76)}" stroke="#FFD9A0" stroke-width="${f(r*.1)}" fill="none" stroke-linecap="round" opacity=".6"/></g>`};
  const caramelo=(x,y,g)=>`<g transform="translate(${x} ${y}) rotate(${g})"><path d="M0 46V0Q0 -22 18 -22Q35 -22 35 -4" fill="none" stroke="${T}" stroke-width="21" stroke-linecap="round"/><path d="M0 46V0Q0 -22 18 -22Q35 -22 35 -4" fill="none" stroke="#FFF8EC" stroke-width="13" stroke-linecap="round"/><path d="M0 46V0Q0 -22 18 -22Q35 -22 35 -4" fill="none" stroke="#D9322B" stroke-width="13" stroke-dasharray="9 11"/></g>`;
  const cagarrita=(x,y)=>`<g transform="translate(${x} ${y})"><path d="M-30 26Q-36 8 -20 5Q-26 -10 -8 -12Q-8 -26 8 -34Q8 -22 14 -14Q26 -8 20 4Q36 8 30 26Q0 34 -30 26Z" fill="url(#gou)" stroke="${T}" stroke-width="5" stroke-linejoin="round"/><path d="M-19 7Q0 12 19 5M-7 -11Q4 -7 13 -13" stroke="#8A5A08" stroke-width="3.5" fill="none" stroke-linecap="round"/><circle cx="-8" cy="15" r="3.6" fill="${T}"/><circle cx="9" cy="15" r="3.6" fill="${T}"/><path d="M-5 22Q0 26 6 22" stroke="${T}" stroke-width="3" fill="none" stroke-linecap="round"/><ellipse cx="-19" cy="14" rx="4" ry="6" fill="#fff" opacity=".6"/></g>`;
  const galleta=(x,y,g)=>`<g transform="translate(${x} ${y}) rotate(${g})" stroke-linejoin="round"><path id="" d="M0 -38A15 15 0 0 1 12 -14L30 -10Q36 0 28 6L13 6L20 32Q14 42 4 36L0 22L-4 36Q-14 42 -20 32L-13 6L-28 6Q-36 0 -30 -10L-12 -14A15 15 0 0 1 0 -38Z" fill="#C57B36" stroke="${T}" stroke-width="5"/><path d="M-26 -2Q-22 2 -26 4M26 -2Q22 2 26 4M-15 28Q-10 24 -6 29M15 28Q10 24 6 29" stroke="#FFF3DC" stroke-width="3" fill="none"/><circle cx="-5" cy="-25" r="2.4" fill="${T}"/><circle cx="5" cy="-25" r="2.4" fill="${T}"/><path d="M-5 -18Q0 -14 5 -18" stroke="${T}" stroke-width="2.4" fill="none"/><circle cx="0" cy="-5" r="3" fill="#D9322B"/><circle cx="0" cy="6" r="3" fill="#D9322B"/></g>`;
  return `<defs>${defs}</defs>${pe}<path d="${fora}" fill="${T}" stroke="${T}" stroke-width="15" stroke-linejoin="round"/>${dentro}${ord}${BOL.map(bola).join('')}${caramelo(566,1090,12)}${caramelo(206,1098,-14)}${caramelo(330,1010,-8)}${galleta(478,980,10)}${galleta(150,1258,-12)}${cagarrita(436,1180)}
   <g transform="translate(404 536)"><g filter="none">${estrela(6,8,78,.46,'#04190F','none',0,.35)}${estrela(0,0,76,.46,'url(#gou)',T,8)}${[0,1,2,3,4].map(i=>{const a=-Math.PI/2+i*2*Math.PI/5,b=a+Math.PI/5;return `<path d="M0 0L${f(70*Math.cos(a))} ${f(70*Math.sin(a))}L${f(33*Math.cos(b))} ${f(33*Math.sin(b))}Z" fill="#B9790C" opacity=".5"/>`}).join('')}<path d="M-14 -20L0 -56" stroke="#FFFBE0" stroke-width="6" stroke-linecap="round" opacity=".9"/></g></g>`;
}
const LAZ=[[352,462,742,26],[304,512,850,34],[254,560,968,42],[204,614,1092,50],[154,664,1222,56],[108,712,1350,46]];
function estrela(x,y,r,q,fi,st,sw,op){let d='';for(let i=0;i<10;i++){const a=-Math.PI/2+i*Math.PI/5,k=i%2?r*q:r;d+=(i?'L':'M')+f(x+k*Math.cos(a))+' '+f(y+k*Math.sin(a))}return `<path d="${d}Z" fill="${fi}" stroke="${st}" stroke-width="${sw}" stroke-linejoin="round" ${op?`opacity="${op}"`:''}/>`}
const BOL=[[388,700,20,'r','r'],[446,762,21,'a','p'],[340,800,22,'o','e'],[486,880,25,'r','p'],[304,916,25,'m','r'],[404,872,20,'b','r'],[388,1010,28,'r','e'],[556,1006,25,'o','r'],[254,1046,25,'a','e'],[474,1112,27,'m','p'],[312,1160,28,'o','p'],[630,1146,26,'a','r'],[180,1186,26,'r','r'],[546,1236,29,'b','e'],[404,1246,28,'a','r'],[246,1290,29,'m','e'],[664,1286,28,'r','p'],[126,1330,25,'o','r']];
const PEZ=[[566,1090,46],[206,1098,46],[330,1010,46],[478,980,44],[150,1258,44],[436,1180,42]];
const meiaL=y=>{for(let k=NIV.length-1;k>=0;k--){const [b,w,h]=NIV[k];if(y<=b-6){const v=(y-(b-h))/h;return w*Math.pow(Math.max(0,v),1.15)}}return NIV[0][1]};
// luciñas: en zigzag entre as fitas
const LUZ=[]; [[356,470,712,16],[320,500,816,26],[272,548,930,32],[222,598,1052,38],[172,650,1182,44],[122,700,1312,36]].forEach(([a,b,y,s],r)=>{const n=Math.round((b-a)/40);for(let i=0;i<=n;i++){const u=i/n;const X=a+(b-a)*u,Y=y+4*s*u*(1-u)-10;if(Math.abs(X-CX)<meiaL(Y)-26&&BOL.every(([x,y2,q])=>Math.hypot(x-X,y2-Y)>q+17)&&PEZ.every(([x,y2,q])=>Math.hypot(x-X,y2-Y)>q))LUZ.push([X,Y,(i+r)%5])}});
const CL=['#FF5A4A','#FFD84A','#5AB4FF','#FF8AE0','#8CF07A'];

const defsG=`<defs>
 <linearGradient id="gar" gradientUnits="userSpaceOnUse" x1="90" x2="740" y1="700" y2="1000"><stop offset="0" stop-color="#2F9159"/><stop offset=".5" stop-color="#1B6E45"/><stop offset="1" stop-color="#0E4A33"/></linearGradient>
 <linearGradient id="gou" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#FFF0A0"/><stop offset=".45" stop-color="#F5C93A"/><stop offset="1" stop-color="#B9760F"/></linearGradient>
 ${[['r','#FF8A70','#D32F2A','#7C1220'],['a','#8AC6FF','#2F6FE0','#14307E'],['o','#FFF2A8','#F2BE2E','#A5660C'],['m','#CFA0F2','#8350B0','#43206E'],['b','#FFFFFF','#EDE6DA','#A79E9E']].map(([k,a,b,c])=>`<radialGradient id="bo${k}" cx=".36" cy=".32" r=".78"><stop offset="0" stop-color="${a}"/><stop offset=".5" stop-color="${b}"/><stop offset="1" stop-color="${c}"/></radialGradient>`).join('')}
 ${['#FF5A4A','#FFD84A','#5AB4FF','#FF8AE0','#8CF07A'].map((c,i)=>`<radialGradient id="hl${i}"><stop offset="0" stop-color="${c}" stop-opacity=".75"/><stop offset="1" stop-color="${c}" stop-opacity="0"/></radialGradient>`).join('')}
 <linearGradient id="gma" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#FFF6DF"/><stop offset="1" stop-color="#DFC9A0"/></linearGradient>
 <linearGradient id="gmh" x1="0" x2="1" y1="0" y2="0"><stop offset="0" stop-color="#FFF6DF"/><stop offset=".7" stop-color="#EAD7B0"/><stop offset="1" stop-color="#C6AC7C"/></linearGradient>
 <linearGradient id="gch" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#7A4322"/><stop offset="1" stop-color="#A9632F"/></linearGradient>
 <linearGradient id="gce" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#0B1138"/><stop offset=".7" stop-color="#26357C"/><stop offset="1" stop-color="#4A5AA8"/></linearGradient>
 <linearGradient id="gco" x1="0" x2="1" y1="0" y2="0"><stop offset="0" stop-color="#E0433A"/><stop offset=".5" stop-color="#B3262E"/><stop offset="1" stop-color="#7E1522"/></linearGradient>
 <radialGradient id="gfo" cx=".5" cy=".9" r=".9"><stop offset="0" stop-color="#C2501A"/><stop offset=".55" stop-color="#54200F"/><stop offset="1" stop-color="#1F0C0A"/></radialGradient>
 <radialGradient id="glu"><stop offset="0" stop-color="#FFE9A8" stop-opacity=".85"/><stop offset=".35" stop-color="#FFC24A" stop-opacity=".32"/><stop offset="1" stop-color="#FFB030" stop-opacity="0"/></radialGradient>
 <radialGradient id="gvi" gradientUnits="userSpaceOnUse" cx="540" cy="1000" r="900"><stop offset=".45" stop-color="#04140E" stop-opacity="0"/><stop offset="1" stop-color="#04140E" stop-opacity=".62"/></radialGradient>
 <pattern id="ppa" width="120" height="150" patternUnits="userSpaceOnUse"><rect width="60" height="150" fill="#1C7447"/><g fill="none" stroke="#2A8A58" stroke-width="4" stroke-linecap="round"><path d="M30 26V62M30 34Q16 32 14 18Q28 18 30 34Q32 18 46 18Q44 32 30 34M30 50Q18 50 14 40M30 50Q42 50 46 40"/></g><g fill="#2A8A58"><circle cx="30" cy="12" r="5"/><path d="M90 86L96 98L108 100L98 108L101 120L90 113L79 120L82 108L72 100L84 98Z" opacity=".55"/></g></pattern>
</defs>`;

/* ---------- Papá Noel (e o seu curmán malo, Papá Noxo) ---------- */
let nNoel=0;
function noel(malo){
  const i='pn'+(nNoel++), v=malo?{a:'#5A5A62',b:'#34343A',c:'#17171B',m:'#5B2A86',m2:'#3E1C68',n1:'#D8EE8E',n2:'#8FB04A',b1:'#E4E1D6',b2:'#B9B5A6'}:{a:'#FF6A5C',b:'#D9322B',c:'#8E1520',m:'#2FA765',m2:'#17683F',n1:'#FFB3A0',n2:'#E8705E',b1:'#FFFFFF',b2:'#D3DDEE'};
  const S=`stroke="${T}" stroke-linejoin="round" stroke-linecap="round"`;
  const g=(id,a,b,c,r)=>r?`<radialGradient id="${i+id}" cx=".38" cy=".3" r=".8"><stop offset="0" stop-color="${a}"/><stop offset=".55" stop-color="${b}"/><stop offset="1" stop-color="${c}"/></radialGradient>`:`<linearGradient id="${i+id}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${a}"/><stop offset=".5" stop-color="${b}"/><stop offset="1" stop-color="${c}"/></linearGradient>`;
  const u=id=>`url(#${i+id})`;
  const ollo=x=>`<g class="pn-ollo"><ellipse cx="${x}" cy="97" rx="6.4" ry="8.6" fill="${T}"/><circle cx="${x-2}" cy="93.5" r="2.7" fill="#fff"/><circle cx="${x+2.4}" cy="100.5" r="1.4" fill="#fff" opacity=".85"/></g>`;
  return `<svg viewBox="0 0 220 214" class="pers" xmlns="http://www.w3.org/2000/svg"><defs>${g('r',v.a,v.b,v.c)}${g('p','#FFE3C6','#F8C79E','#DE9468',1)}${g('n',v.n1,v.n2,malo?'#5F7A2A':'#B9443A',1)}${g('b',v.b1,v.b1,v.b2,1)}${g('m',malo?'#8350B0':'#5CD08F',v.m,v.m2,1)}</defs>
   <path d="M14 224Q14 166 62 156H158Q206 166 206 224Z" fill="${u('r')}" ${S} stroke-width="6"/><path d="M150 160Q190 170 196 224H172Q172 184 146 166Z" fill="${v.c}" opacity=".45"/>
   <g transform="translate(222 0) scale(-1 1)"><g class="pn-man"><path d="M170 222Q170 190 178 160L206 164Q210 196 206 222Z" fill="${u('r')}" ${S} stroke-width="6"/>
     <path d="M176 134Q166 128 164 116Q163 106 171 106Q178 107 180 116Q176 86 193 84Q212 83 212 108Q212 128 206 142Z" fill="${u('m')}" ${S} stroke-width="5.5"/><path d="M187 95Q193 90 200 94" stroke="#fff" stroke-width="4" fill="none" opacity=".6" stroke-linecap="round"/>
     <path d="M172 140Q170 130 180 133Q186 126 194 132Q204 128 208 137Q216 142 210 151Q208 160 198 156Q190 163 182 156Q170 156 172 140Z" fill="${u('b')}" ${S} stroke-width="5"/></g></g>
   <path d="M56 84Q44 100 47 118Q36 128 46 143Q42 160 60 166Q64 184 84 184Q94 200 110 203Q126 200 136 184Q156 184 160 166Q178 160 174 143Q184 128 173 118Q176 100 164 84Z" fill="${u('b')}" ${S} stroke-width="6"/>
   <path d="M62 138Q60 152 74 158M84 160Q84 176 98 180M158 138Q160 152 146 158M136 160Q136 176 122 180M110 168V188" stroke="${v.b2}" stroke-width="5" fill="none" stroke-linecap="round"/>
   <path d="M64 84Q60 128 82 138Q110 148 138 138Q160 128 156 84Z" fill="${u('p')}"/>
   <circle cx="76" cy="115" r="11" fill="${malo?'#A9C25A':'#FF7E70'}" opacity=".5"/><circle cx="144" cy="115" r="11" fill="${malo?'#A9C25A':'#FF7E70'}" opacity=".5"/>
   ${ollo(90)}${ollo(130)}
   ${malo?`<path d="M74 78L102 90M146 78L118 90" ${S} stroke-width="13"/><path d="M75 78L101 89M145 78L119 89" stroke="${v.b1}" stroke-width="7" stroke-linecap="round"/>`
         :`<path d="M76 82Q88 71 101 80M119 80Q132 71 144 82" ${S} stroke-width="13" fill="none"/><path d="M76 82Q88 71 101 80M119 80Q132 71 144 82" stroke="#fff" stroke-width="7" fill="none" stroke-linecap="round"/>`}
   ${malo?`<path d="M92 146Q110 132 128 146Q110 152 92 146Z" fill="#5A0F14" ${S} stroke-width="4.5"/><path d="M99 143L102 150L106 141ZM121 143L118 150L114 141Z" fill="#fff"/>`
         :`<path d="M90 134Q110 142 130 134Q129 159 110 160Q91 159 90 134Z" fill="#7A1420" ${S} stroke-width="4.5"/><path d="M98 151Q110 143 122 151Q118 158 110 158Q102 158 98 151Z" fill="#F2716B"/>`}
   <path d="M110 122Q96 114 84 122Q72 134 56 128Q62 148 84 146Q102 144 110 132Q118 144 136 146Q158 148 164 128Q148 134 136 122Q124 114 110 122Z" fill="${u('b')}" ${S} stroke-width="5"/>
   <path d="M70 137Q84 139 94 130M150 137Q136 139 126 130" stroke="${v.b2}" stroke-width="4" fill="none" stroke-linecap="round"/>
   <ellipse cx="110" cy="112" rx="13.5" ry="11.5" fill="${u('n')}" ${S} stroke-width="4.5"/><ellipse cx="105.5" cy="108" rx="4" ry="2.8" fill="#fff" opacity=".8"/>
   <path d="M58 64Q62 12 116 8Q160 8 178 44Q188 58 188 84L172 86Q170 66 156 58L162 68Z" fill="${u('r')}" ${S} stroke-width="6"/><path d="M128 20Q152 32 160 58M140 18Q166 30 175 62" stroke="${v.c}" stroke-width="5" fill="none" stroke-linecap="round" opacity=".6"/><path d="M76 46Q84 24 106 19" stroke="#fff" stroke-width="6" fill="none" stroke-linecap="round" opacity=".4"/>
   <path d="M52 76Q42 66 53 58Q58 46 72 52Q82 42 94 49Q106 40 118 48Q132 42 142 51Q156 46 162 57Q176 62 168 74Q164 86 150 80Q138 87 126 79Q112 86 100 79Q86 87 76 80Q60 88 52 76Z" fill="${u('b')}" ${S} stroke-width="5.5"/>
   <circle cx="181" cy="92" r="14" fill="${u('b')}" ${S} stroke-width="5"/>
  </svg>`;
}

/* ---------- capas ---------- */
let VB="-600 -600 2280 3200";
const svg=(id,c)=>`<svg id="${id}" class="sal-capa" viewBox="${VB}" xmlns="http://www.w3.org/2000/svg">${c}</svg>`;
const FI={x:52,y:462,w:250,h:350};
function detras(pn){ // o que se ve pola fiestra
  let est='';for(let i=0;i<16;i++)est+=`<circle cx="${f(R(60,296))}" cy="${f(R(470,640))}" r="${f(R(1.6,3.4))}" fill="#fff" opacity="${f(R(.4,1))}"/>`;
  return svg('sal-a',`<rect x="${FI.x-10}" y="${FI.y-10}" width="${FI.w+20}" height="${FI.h+20}" fill="url(#gce)"/>${est}<circle cx="246" cy="526" r="52" fill="#FFF3C4" opacity=".16"/><circle cx="246" cy="526" r="32" fill="#FFF3C4"/><circle cx="236" cy="518" r="6" fill="#E8D79A"/><circle cx="254" cy="536" r="4.5" fill="#E8D79A"/>
   <path d="M40 742L74 712L100 736V716H126V738L160 704L196 744V724L232 700L268 730L320 712V830H40Z" fill="#1A2560"/><g fill="#FFD24A"><rect x="70" y="738" width="9" height="11"/><rect x="152" y="730" width="10" height="12"/><rect x="226" y="728" width="10" height="12"/><rect x="246" y="744" width="9" height="11"/></g>
   <g id="sal-noel" transform="translate(0 400)">${(pn||noel(false)).replace('<svg','<svg x="0" y="0" width="188" height="183" style="overflow:visible"')}</g>
   <path d="M40 830V778Q96 748 170 774T320 760V830Z" fill="#E9F1FF"/><path d="M40 830V800Q120 776 200 796T320 790V830Z" fill="#fff"/><g id="sal-neve" fill="#fff">${'<circle r="3.6"/>'.repeat(30)}</g>`);
}
function habitacion(){
  const {x,y,w,h}=FI; let tab='',lad='',zoc='';
  for(let r=0;r<14;r++){const yy=1441+r*(26+r*9)-r*r*0; }
  let yy=1441,al=30;for(let r=0;r<11;r++){tab+=`<path d="M-600 ${yy}H1680" stroke="#5B2E13" stroke-width="5"/>`;for(let q=-600+((r*173)%300);q<1700;q+=420)tab+=`<path d="M${q} ${yy}V${yy+al}" stroke="#5B2E13" stroke-width="5"/><path d="M${q+40} ${f(yy+al*.4)}q90 ${f(al*.2)} 210 0M${q+200} ${f(yy+al*.7)}q60 -${f(al*.14)} 150 0" stroke="#C07A3E" stroke-width="3" fill="none" opacity=".7"/>`;yy+=al;al*=1.32}
  for(let q=-600;q<1700;q+=180)zoc+=`<rect x="${q+16}" y="1262" width="148" height="104" rx="5" fill="#125736" stroke="#0B3D26" stroke-width="4"/><path d="M${q+20} 1362V1266H${q+160}" stroke="#2E8F5C" stroke-width="4" fill="none"/>`;
  for(let r=0;r<9;r++)for(let c=-1;c<6;c++){const X=772+c*48+(r%2?24:0),Y=1128+r*31;lad+=`<rect x="${X}" y="${Y}" width="44" height="27" rx="4" fill="${['#8E3B22','#7A2F1C','#9C452A'][(r*2+c+6)%3]}"/>`}
  // papel con oco para a fiestra
  const parede=`<path fill-rule="evenodd" d="M-600 -600H1680V1400H-600ZM${x} ${y}V${y+h}H${x+w}V${y}Z"`;
  const corta=(s)=>`<path d="${s}" fill="url(#gco)" stroke="${T}" stroke-width="7" stroke-linejoin="round"/>`;
  const fiestra=`<g><rect x="${x}" y="${y}" width="${w}" height="${h}" fill="#8FB4FF" opacity=".08"/><path d="M${x+20} ${y+150}L${x+110} ${y+20}M${x+30} ${y+190}L${x+118} ${y+62}" stroke="#fff" stroke-width="9" opacity=".14" stroke-linecap="round"/>
    <path d="M${x+w/2} ${y}V${y+h*.42}M${x} ${y+h*.42}H${x+w}" stroke="${T}" stroke-width="24"/><path d="M${x+w/2} ${y}V${y+h*.42}M${x} ${y+h*.42}H${x+w}" stroke="#F3E4C2" stroke-width="12"/>
    <rect x="${x}" y="${y}" width="${w}" height="${h}" fill="none" stroke="${T}" stroke-width="34"/><rect x="${x}" y="${y}" width="${w}" height="${h}" fill="none" stroke="#F3E4C2" stroke-width="21"/><path d="M${x-9} ${y+h}V${y-9}H${x+w}" stroke="#fff" stroke-width="4" fill="none" opacity=".8"/>
    <path d="M${x+6} ${y+h-10}q30 -20 62 -6t58 2t60 -4t58 8Z" fill="#fff"/>
    <rect x="${x-34}" y="${y+h+8}" width="${w+68}" height="30" rx="7" fill="url(#gma)" stroke="${T}" stroke-width="7"/>
    ${corta(`M${x-46} ${y-46}H${x+66}Q${x+58} ${y+120} ${x-14} ${y+206}Q${x-10} ${y+300} ${x-2} ${y+h+34}H${x-46}Z`)}${corta(`M${x+w+46} ${y-46}H${x+w-66}Q${x+w-58} ${y+120} ${x+w+14} ${y+206}Q${x+w+10} ${y+300} ${x+w+2} ${y+h+34}H${x+w+46}Z`)}
    <g stroke="#6B101C" stroke-width="5" fill="none" stroke-linecap="round" opacity=".75"><path d="M${x-24} ${y-20}Q${x-18} ${y+110} ${x-34} ${y+190}M${x+14} ${y-20}Q${x+12} ${y+90} ${x-20} ${y+184}M${x-28} ${y+226}V${y+h+20}M${x-14} ${y+236}V${y+h+24}"/><path d="M${x+w+24} ${y-20}Q${x+w+18} ${y+110} ${x+w+34} ${y+190}M${x+w-14} ${y-20}Q${x+w-12} ${y+90} ${x+w+20} ${y+184}M${x+w+28} ${y+226}V${y+h+20}M${x+w+14} ${y+236}V${y+h+24}"/></g>
    <rect x="${x-50}" y="${y+192}" width="50" height="22" rx="10" fill="url(#gou)" stroke="${T}" stroke-width="6"/><rect x="${x+w}" y="${y+192}" width="50" height="22" rx="10" fill="url(#gou)" stroke="${T}" stroke-width="6"/>
    <path d="M${x-72} ${y-50}H${x+w+72}" stroke="${T}" stroke-width="26" stroke-linecap="round"/><path d="M${x-72} ${y-50}H${x+w+72}" stroke="url(#gou2)" stroke-width="13" stroke-linecap="round"/><path d="M${x-72} ${y-50}H${x+w+72}" stroke="#E3A925" stroke-width="13" stroke-linecap="round"/><circle cx="${x-76}" cy="${y-50}" r="16" fill="url(#gou)" stroke="${T}" stroke-width="6"/><circle cx="${x+w+76}" cy="${y-50}" r="16" fill="url(#gou)" stroke="${T}" stroke-width="6"/></g>`;
  // lareira
  let pin='',baga='';for(let i=0;i<150;i++){const u=i/149,X=716+328*u,Y=1076+Math.sin(u*Math.PI*3)**2*24+R(-6,6),a=R(-1.2,1.2);pin+=`M${f(X)} ${f(Y)}l${f(Math.sin(a)*R(18,30))} ${f(Math.cos(a)*R(10,28)*(rnd()>.4?1:-1))}`}
  for(let i=0;i<13;i++){const u=(i+.5)/13;baga+=`<circle cx="${f(716+328*u)}" cy="${f(1078+Math.sin(u*Math.PI*3)**2*24)}" r="8" fill="#D9322B" stroke="${T}" stroke-width="3"/>`}
  const media=(X,c,c2,g)=>`<g transform="translate(${X} 1098) rotate(${g})"><path d="M-24 0H24V74Q24 86 36 92Q58 100 52 118Q46 132 16 130Q-24 126 -24 92Z" fill="${c}" stroke="${T}" stroke-width="6.5" stroke-linejoin="round"/><path d="M24 74Q24 86 36 92Q58 100 52 118Q46 132 30 131Q38 110 20 96Z" fill="${c2}" opacity=".9"/><path d="M-24 40H24M-24 60H24" stroke="${c2}" stroke-width="7"/><path d="M-14 14V100" stroke="#fff" stroke-width="5" opacity=".25" stroke-linecap="round"/><rect x="-31" y="-14" width="62" height="28" rx="12" fill="#FFF8EC" stroke="${T}" stroke-width="6"/></g>`;
  const vela=(X,h)=>`<rect x="${X-10}" y="${1040-h}" width="20" height="${h}" rx="4" fill="#FFF3D6" stroke="${T}" stroke-width="5"/><path d="M${X-10} ${1046-h}q5 14 9 2t11 6" fill="#fff" stroke="none"/><path d="M${X-20} 1040H${X+20}L${X+13} 1050H${X-13}Z" fill="url(#gou)" stroke="${T}" stroke-width="4"/>`;
  const lareira=`<g><rect x="712" y="1096" width="352" height="306" fill="#04140E" opacity=".35"/>
    <rect x="704" y="1088" width="344" height="312" fill="url(#gmh)" stroke="${T}" stroke-width="8"/>
    <path d="M764 1400V1186Q764 1124 876 1124T988 1186V1400Z" fill="url(#gfo)" stroke="${T}" stroke-width="8"/><clipPath id="oca"><path d="M764 1400V1186Q764 1124 876 1124T988 1186V1400Z"/></clipPath><g clip-path="url(#oca)"><g opacity=".5">${lad}</g><path d="M764 1400V1186Q764 1124 876 1124T988 1186V1240Q960 1160 876 1160T792 1240V1400Z" fill="#120606" opacity=".55"/></g>
    <g fill="none" stroke="#B99C68" stroke-width="5"><rect x="718" y="1140" width="32" height="236" rx="4"/><rect x="1002" y="1140" width="32" height="236" rx="4"/></g>
    <g transform="translate(0 -82)"><path d="M806 1380V1470M946 1380V1470M790 1384H962" stroke="${T}" stroke-width="10"/><g stroke="${T}" stroke-width="6"><rect x="800" y="1352" width="152" height="24" rx="12" fill="#7A4322"/><rect x="822" y="1328" width="120" height="24" rx="12" fill="#925229" transform="rotate(-9 880 1340)"/></g><circle cx="812" cy="1364" r="8" fill="#D89A5A" stroke="${T}" stroke-width="3"/></g>
    ${media(738,'#C8322B','#8A1722',4)}${media(1014,'#2F6FE0','#1A3F96',-4)}
    <rect x="684" y="1050" width="384" height="42" rx="8" fill="url(#gma)" stroke="${T}" stroke-width="8"/><path d="M694 1060H1058" stroke="#fff" stroke-width="5" opacity=".8" stroke-linecap="round"/>
    <path d="${pin}" stroke="#0B3D28" stroke-width="8" stroke-linecap="round"/><path d="${pin}" transform="translate(-2 -4)" stroke="#3C9C5C" stroke-width="4.5" stroke-linecap="round"/>${baga}
    ${vela(728,62)}${vela(764,42)}${vela(1026,54)}
    <path d="M816 1050V1000Q816 946 879 946T942 1000V1050Z" fill="url(#gch)" stroke="${T}" stroke-width="7"/><path d="M826 1042V1000Q828 958 879 956" stroke="#D08A4C" stroke-width="5" fill="none" stroke-linecap="round"/><circle cx="879" cy="1000" r="42" fill="#FFF9E8" stroke="${T}" stroke-width="6"/><circle cx="879" cy="1000" r="47" fill="none" stroke="#E3A925" stroke-width="5"/>${Array.from({length:12},(_,k)=>`<circle cx="${f(879+33*Math.sin(k*Math.PI/6))}" cy="${f(1000-33*Math.cos(k*Math.PI/6))}" r="${k%3?2:3.6}" fill="${T}"/>`).join('')}</g>`;
  return svg('sal-b',defsG+`${parede} fill="#17683F"/>${parede} fill="url(#ppa)"/>
   <rect x="-600" y="1238" width="2280" height="160" fill="#17683F"/>${zoc}<rect x="-600" y="1222" width="2280" height="22" fill="#F0DFB8" stroke="${T}" stroke-width="6"/><rect x="-600" y="1384" width="2280" height="57" fill="url(#gma)" stroke="${T}" stroke-width="7"/><path d="M-600 1402H1680" stroke="#C9AE7C" stroke-width="4"/>
   <rect x="-600" y="1441" width="2280" height="1200" fill="url(#gch)"/>${tab}
   ${fiestra}${lareira}
   <path d="M879 386L764 442M879 386L994 442" stroke="${T}" stroke-width="7"/><circle cx="879" cy="386" r="11" fill="#E3A925" stroke="${T}" stroke-width="5"/>
   <ellipse cx="540" cy="1560" rx="640" ry="170" fill="#2A0E08" opacity=".35"/>${alfombra()}
   <ellipse cx="404" cy="1470" rx="300" ry="34" fill="#2A0508" opacity=".45"/>${arbore()}`);
}
function alfombra(){let fr='';for(let i=0;i<120;i++){const a=i/120*2*Math.PI;fr+=`M${f(540+614*Math.cos(a))} ${f(1550+150*Math.sin(a))}L${f(540+640*Math.cos(a))} ${f(1550+164*Math.sin(a))}`}
  let mo='';for(let i=0;i<26;i++){const a=i/26*2*Math.PI;mo+=`<g transform="translate(${f(540+510*Math.cos(a))} ${f(1550+113*Math.sin(a))}) scale(1 .5)">${i%2?`<path d="M0 -20L20 0L0 20L-20 0Z" fill="#F5C93A"/>`:`<circle r="13" fill="#FFF3D6"/>`}</g>`}
  return `<path d="${fr}" stroke="#F3E4C2" stroke-width="8" stroke-linecap="round"/><ellipse cx="540" cy="1550" rx="616" ry="150" fill="#A62230" stroke="${T}" stroke-width="7"/><ellipse cx="540" cy="1550" rx="566" ry="132" fill="#1A5A3A" stroke="#F5C93A" stroke-width="5"/>${mo}<ellipse cx="540" cy="1550" rx="450" ry="94" fill="#B92C36" stroke="#F5C93A" stroke-width="5"/>`}
function diante(){ // luces, lume, agullas
  return svg('sal-c',`<g id="sal-lume" stroke-linejoin="round"><g clip-path="url(#oca)"><path class="ch" fill="#E8481C"/><path class="ch" fill="#FF9A1F"/><path class="ch" fill="#FFE27A"/></g></g>
   <g id="sal-velas">${[[728,972],[764,992],[1026,980]].map(([x,y])=>`<g transform="translate(${x} ${y})"><circle r="46" fill="url(#glu)"/><path d="M0 -24Q11 -8 7 2Q0 9 -7 2Q-11 -8 0 -24Z" fill="#FFB52E" stroke="#C25A0C" stroke-width="2.5"/><path d="M0 -10Q4 -3 0 3Q-4 -3 0 -10Z" fill="#FFF7C8"/></g>`).join('')}</g>
   <g transform="translate(879 1000)" stroke="${T}" stroke-linecap="round"><path id="sal-hora" d="M0 5V-18" stroke-width="6.5"/><path id="sal-min" d="M0 6V-29" stroke-width="4.5"/><circle r="4.5" fill="#D9322B" stroke-width="2.5"/></g>
   ${[0,1,2,3,4].map(c=>`<g class="lzg">${LUZ.filter(l=>l[2]===c).map(([x,y])=>`<circle cx="${f(x)}" cy="${f(y)}" r="34" fill="url(#hl${c})"/><circle cx="${f(x)}" cy="${f(y)}" r="8" fill="${CL[c]}" stroke="${T}" stroke-width="3"/><circle cx="${f(x-2.4)}" cy="${f(y-2.6)}" r="2.8" fill="#fff"/>`).join('')}</g>`).join('')}
   <circle id="sal-est" cx="404" cy="536" r="170" fill="url(#glu)" opacity=".6"/>
   <circle id="sal-cal" cx="876" cy="1250" r="330" fill="url(#glu)" opacity=".4"/>
   <rect x="-600" y="-600" width="2280" height="3200" fill="url(#gvi)" style="pointer-events:none"/>`);
}
/* ---------- calendario colgado (900x1290 a escala .3) ---------- */
function calendario(adv,logos,abertas,pt){
  const GX=66,GY=244,SX=203,SY=170;
  return `<div id="cal"><div class="base"></div><h1 class="ol">cagando</h1><h2>Calendario de Advento</h2>${adv.map((n,i)=>{const a=abertas.has(i+1);
    return `<div class="cel" style="left:${GX+(i%4)*SX}px;top:${GY+Math.floor(i/4)*SY}px">${a||pt===i+1?`<div class="oco"><img src="${logos[n]}" alt=""><i></i></div>`:''}${a?`<svg class="lap" viewBox="0 0 36 170"><path d="M34 5L4 16V154L34 165Z" fill="#D9B11C" stroke="#000" stroke-width="5" stroke-linejoin="round"/></svg>`:`<div class="por" id="p${i+1}">${i+1}</div>`}</div>`}).join('')}</div>`;
}
/* ---------- agasallos ---------- */
const REG=[{x:26,w:186,h:128,y:1640,a:'#F0524A',b:'#C8322B',c:'#7F1420',l:'#FFF3D6',l2:'#D9BF8C',p:'copos'},{x:238,w:160,h:118,y:1640,a:'#6FB0FF',b:'#2F6FE0',c:'#173A94',l:'#F4F4F8',l2:'#A9B4D6',p:'raias'},{x:424,w:192,h:132,y:1640,a:'#FFE889',b:'#F2BE2E',c:'#B0700F',l:'#D9322B',l2:'#7F1420',p:'puntos'},{x:642,w:168,h:120,y:1640,a:'#B98AE0',b:'#7B47AC',c:'#3E1C68',l:'#F5C93A',l2:'#A5660C',p:'estrelas'},{x:836,w:206,h:130,y:1640,a:'#4CC47E',b:'#1E9A58',c:'#0C5530',l:'#D9322B',l2:'#7F1420',p:'cadros'},{x:134,w:168,h:118,y:1506,a:'#6FE0D8',b:'#1FA79E',c:'#0C5A5A',l:'#F5C93A',l2:'#A5660C',p:'raias'},{x:535,w:176,h:124,y:1508,a:'#FFA3C4',b:'#E8588E',c:'#8E2350',l:'#FFF3D6',l2:'#D9BF8C',p:'puntos2'},{x:745,w:176,h:116,y:1506,a:'#FFFFFF',b:'#EFE6D6',c:'#A99A84',l:'#C8322B',l2:'#7F1420',p:'copos2'}];
const BASE=1500;
function agasallo(k,o={}){ const g=REG[k],{w,h}=g,M=60,H=h+M+40,ll=Math.min(52,h*.27),id='rg'+k,ab=!!o.aberto; const y0=M+20,by=y0+ll,cx=w/2+20,x0=20;
  let pat='';const r2=((s)=>()=>{s=(s*16807)%2147483647;return s/2147483647})(77+k*13);
  if(g.p==='raias')for(let i=-6;i<16;i++)pat+=`<path d="M${i*34-60} ${H}L${i*34+H-60} 0" stroke="${g.a}" stroke-width="13" opacity=".75"/>`;
  if(g.p==='cadros'){for(let i=0;i<8;i++)pat+=`<path d="M${x0+i*36+12} 0V${H}M0 ${y0+i*36+10}H${w+40}" stroke="${g.c}" stroke-width="15" opacity=".5"/><path d="M${x0+i*36+30} 0V${H}M0 ${y0+i*36+28}H${w+40}" stroke="#F4D45A" stroke-width="3" opacity=".8"/>`}
  if(g.p.startsWith('puntos'))for(let r=0;r<8;r++)for(let c=0;c<9;c++)pat+=`<circle cx="${x0+c*30+(r%2?15:0)}" cy="${y0+8+r*27}" r="7" fill="${g.p==='puntos2'?'#FFF3D6':'#D9322B'}" opacity=".85"/>`;
  if(g.p.startsWith('copos')||g.p==='estrelas')for(let r=0;r<6;r++)for(let c=0;c<6;c++){const X=x0+8+c*44+(r%2?22:0),Y=y0+14+r*40;pat+=g.p.startsWith('copos')?`<g transform="translate(${X} ${Y}) rotate(${r2()*60|0})" stroke="${g.p==='copos2'?'#8FB4D8':'#FFE3DC'}" stroke-width="3" stroke-linecap="round">${[0,60,120].map(a=>`<path d="M0 -12V12M-4 -9L0 -5L4 -9M-4 9L0 5L4 9" fill="none" transform="rotate(${a})"/>`).join('')}</g>`:estrela(X,Y,r%2?9:13,.45,'#F5C93A','none',0)}
  const caixa=(x,y,ww,hh,q)=>`<clipPath id="${id+q}"><rect x="${x}" y="${y}" width="${ww}" height="${hh}" rx="8"/></clipPath><rect x="${x}" y="${y}" width="${ww}" height="${hh}" rx="8" fill="url(#${id}f)"/><g clip-path="url(#${id+q})">${pat}<rect x="${x+ww*.8}" y="${y}" width="${ww*.2}" height="${hh}" fill="${g.c}" opacity=".38"/><rect x="${cx-17}" y="${y}" width="34" height="${hh}" fill="${g.l}"/><rect x="${cx+6}" y="${y}" width="11" height="${hh}" fill="${g.l2}" opacity=".75"/><path d="M${cx-10} ${y}V${y+hh}" stroke="#fff" stroke-width="4" opacity=".55"/><path d="M${cx-17} ${y}V${y+hh}M${cx+17} ${y}V${y+hh}" stroke="${T}" stroke-width="3.4"/>${q==='b'?`<rect x="${x}" y="${y}" width="${ww}" height="20" fill="#000" opacity=".32"/>`:`<path d="M${x+10} ${y+9}H${x+ww-10}" stroke="#fff" stroke-width="5" opacity=".5" stroke-linecap="round"/>`}</g><rect x="${x}" y="${y}" width="${ww}" height="${hh}" rx="8" fill="none" stroke="${T}" stroke-width="7"/>`;
  const lz=(s)=>`<g transform="translate(${cx} ${y0-2}) scale(${s} 1)"><path d="M6 -4Q30 6 34 34L22 28L12 38Q12 14 0 4Z" fill="${g.l2}" stroke="${T}" stroke-width="5" stroke-linejoin="round"/><path d="M0 0C10 -52 58 -66 68 -42C78 -16 38 2 0 0Z" fill="${g.l}" stroke="${T}" stroke-width="6" stroke-linejoin="round"/><path d="M6 -5C24 -34 48 -44 54 -34C58 -20 32 -8 6 -5Z" fill="${g.l2}"/><path d="M14 -34Q32 -56 52 -53" stroke="#fff" stroke-width="5" fill="none" stroke-linecap="round" opacity=".7"/></g>`;
  const lazo=lz(-1)+lz(1)+`<rect x="${cx-15}" y="${y0-22}" width="30" height="28" rx="10" fill="${g.l}" stroke="${T}" stroke-width="6"/><path d="M${cx-6} ${y0-14}V${y0-4}" stroke="#fff" stroke-width="4" opacity=".6" stroke-linecap="round"/>`;
  const defs=`<defs><linearGradient id="${id}f" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${g.a}"/><stop offset=".45" stop-color="${g.b}"/><stop offset="1" stop-color="${g.c}"/></linearGradient></defs>`;
  const tapa=`<g class="tapa-r">${caixa(x0-10,y0,w+20,ll,'t')}${lazo}</g>`;
  return `<svg viewBox="0 0 ${w+40} ${H}" xmlns="http://www.w3.org/2000/svg">${defs}<ellipse cx="${cx+8}" cy="${y0+h}" rx="${w*.56}" ry="13" fill="#16040A" opacity=".5"/>${ab?`<path d="M${x0} ${by}L${x0-14} 0H${w+54}L${x0+w} ${by}Z" fill="#FFE27A" opacity=".28"/><rect x="${x0}" y="${by-14}" width="${w}" height="30" fill="${g.c}" stroke="${T}" stroke-width="6"/>`:''}${ab&&o.icona?`<image href="${o.icona}" x="${cx-w*.36}" y="${by-w*.62}" width="${w*.72}" height="${w*.72}" clip-path="inset(0 round 18px)"/><rect x="${cx-w*.36}" y="${by-w*.62}" width="${w*.72}" height="${w*.72}" rx="16" fill="none" stroke="${T}" stroke-width="6"/>`:''}${caixa(x0,by,w,h-ll,'b')}${ab?'':tapa}</svg>`;
}
const etiq=k=>k<5?-4:82; // altura da etiqueta sobre o bordo de abaixo: a fila de atrás lévaa no medio, para que non a tapen os lazos de diante
const regBox=k=>{const g=REG[k];return{l:g.x-20,t:(g.y||BASE)-g.h-80,w:g.w+40,h:g.h+100}};

/* ---------- o agasallo negro (o de Papá Noxo) ---------- */
function negro(){const L=`stroke="${T}" stroke-width="7" stroke-linejoin="round"`;return `<svg viewBox="0 0 200 210" xmlns="http://www.w3.org/2000/svg" style="overflow:visible;display:block;width:100%;height:100%"><ellipse cx="102" cy="200" rx="100" ry="13" fill="#12030A" opacity=".5"/><rect x="18" y="96" width="164" height="104" rx="8" fill="#34303C" ${L}/><path d="M18 128H182M50 96V200M150 96V200" stroke="#4A4556" stroke-width="6"/><rect x="146" y="100" width="33" height="96" fill="#15121A" opacity=".5"/><rect x="82" y="96" width="36" height="104" fill="#8350B0" ${L}/><rect x="8" y="66" width="184" height="40" rx="8" fill="#45404F" ${L}/><rect x="82" y="66" width="36" height="40" fill="#A06AD0" ${L}/>
 <path d="M100 66C86 14 30 8 26 34C24 58 70 68 100 66Z" fill="#8350B0" ${L}/><path d="M100 66C114 14 170 8 174 34C176 58 130 68 100 66Z" fill="#8350B0" ${L}/><rect x="84" y="46" width="32" height="28" rx="10" fill="#B9D36A" ${L}/>
 <g transform="translate(100 150)"><path d="M-17 -8V-24Q-17 -42 0 -42Q17 -42 17 -24V-8" fill="none" stroke="${T}" stroke-width="20" stroke-linecap="round"/><path d="M-17 -8V-24Q-17 -42 0 -42Q17 -42 17 -24V-8" fill="none" stroke="#D9DCE6" stroke-width="8" stroke-linecap="round"/><rect x="-33" y="-12" width="66" height="50" rx="10" fill="#F5C93A" ${L}/><circle cx="0" cy="9" r="7" fill="${T}"/><path d="M0 9V23" stroke="${T}" stroke-width="7" stroke-linecap="round"/></g></svg>`}

/* ---------- animación (determinista: serve para web e vídeo) ---------- */
const hs=n=>{const x=Math.sin(n*127.1+311.7)*43758.5453;return x-Math.floor(x)};
function chama(t,w,h,s){const X=876,Y=1282,n=5;let d=`M${X-w} ${Y}`;for(let i=0;i<n;i++){const u0=-1+2*i/n,u1=-1+2*(i+1)/n,m=(u0+u1)/2,al=h*(1-m*m*.75)*(.72+.28*Math.sin(t*(5+hs(i+s)*4)+i*2.1+s))+8,dx=9*Math.sin(t*4+i+s);d+=`Q${f(X+w*(u0*.8+m*.2)-4)} ${f(Y-al*.55)} ${f(X+w*m+dx)} ${f(Y-al)}Q${f(X+w*(u1*.75+m*.25)+4)} ${f(Y-al*.45)} ${f(X+w*u1)} ${f(Y-(i<n-1?h*.2:0))}`}return d+'Z'}
function anima(root,t,o={}){
  const q=root._q||(root._q={ch:[...root.querySelectorAll('.ch')],lz:[...root.querySelectorAll('.lzg')],ne:[...root.querySelectorAll('#sal-neve circle')],ve:[...root.querySelectorAll('#sal-velas path')],h:root.querySelector('#sal-hora'),m:root.querySelector('#sal-min'),n:root.querySelector('#sal-noel'),pm:root.querySelector('#sal-noel .pn-man'),po:[...root.querySelectorAll('#sal-noel .pn-ollo')],e:root.querySelector('#sal-est'),c:root.querySelector('#sal-cal')});
  q.ch[0].setAttribute('d',chama(t,78,118,1));q.ch[1].setAttribute('d',chama(t*1.1,60,86,4));q.ch[2].setAttribute('d',chama(t*1.2,38,52,8));
  q.lz.forEach((e,k)=>e.setAttribute('opacity',f(.35+.65*ease(cl(Math.sin(t*2.2+k*1.257),-.5,.5)))));
  q.ne.forEach((e,k)=>{e.setAttribute('cx',f(50+hs(k)*256+Math.sin(t+k)*8));e.setAttribute('cy',f(456+((hs(k*5)*360+t*(34+hs(k*3)*36))%360)))});
  q.ve.forEach((e,k)=>e.setAttribute('transform',`scale(${f(1+.1*Math.sin(t*9+k))} ${(1+.12*Math.sin(t*7+k*1.7)).toFixed(2)})`));
  q.e.setAttribute('opacity',(.5+.18*Math.sin(t*1.8)).toFixed(2));q.c.setAttribute('opacity',(.36+.06*Math.sin(t*6)+.05*Math.sin(t*9.7)).toFixed(2));
  if(o.min!=null){q.m.setAttribute('transform',`rotate(${f(o.min*6)})`);q.h.setAttribute('transform',`rotate(${f(o.min*.5)})`)}
  const so=o.noel==null?(()=>{const p=t%14;return ease(cl(p,2,3))-ease(cl(p,11.5,12.3))})():o.noel;
  q.n.setAttribute('transform',`translate(${f(90+Math.sin(t*1.1)*4)} ${f(850-224*so)}) rotate(${f(Math.sin(t*1.6)*2)} 94 183)`);
  if(q.pm)q.pm.setAttribute('transform',`rotate(${f(so>.9?6+13*Math.sin(t*7):4)} 190 214)`);
  const pp=(t+.6)%3.4,ch=pp<.16?1-.92*Math.sin(pp/.16*Math.PI):1; q.po.forEach(e=>e.setAttribute('transform',`translate(0 ${f(97*(1-ch))}) scale(1 ${ch.toFixed(2)})`));
}
window.SALON={negro,REG,BASE,regBox,etiq,noel,agasallo,calendario,anima,
  capas:(pn,vb)=>{if(vb)VB=vb;return detras(pn)+habitacion()+diante()},
  css:`.sal-capa{position:absolute;left:-600px;top:-600px;width:2280px;height:3200px;pointer-events:none}
#cal{position:absolute;left:744px;top:432px;width:900px;height:1290px;transform-origin:0 0;transform:scale(.3);text-align:center;color:#fff}#cal *{box-sizing:border-box}
#cal .base{position:absolute;inset:0;background:linear-gradient(135deg,#FFE470,#F5D23A 45%,#EDC224);border:10px solid #000;border-radius:34px;box-shadow:inset -14px -14px 0 #D9B11C,inset 10px 10px 0 #FFEFA0,26px 26px 0 rgba(0,0,0,.35)}
#cal h1{position:absolute;left:0;right:0;top:36px;margin:0;font-size:112px;line-height:1;font-weight:800;letter-spacing:0;paint-order:stroke fill;-webkit-text-stroke:18px #000;text-shadow:none}
#cal h2{position:absolute;left:0;right:0;top:160px;margin:0;font-size:50px;line-height:1;color:#111;font-weight:800;text-shadow:none}
#cal .cel{position:absolute;width:160px;height:160px}#cal .oco{position:absolute;inset:0;border-radius:14px;overflow:hidden;border:5px solid #000;background:#222;box-shadow:none}#cal .oco::after{display:none}
#cal .oco img{width:100%;height:100%;display:block;object-fit:cover}#cal .oco i{position:absolute;inset:0;box-shadow:inset 9px 9px 12px rgba(0,0,0,.55)}
#cal .por{position:absolute;inset:0;border-radius:14px;background:#F5D23A;border:5px dashed #8F6F00;display:flex;align-items:center;justify-content:center;font-size:84px;font-weight:800;color:#111;transform-origin:0 50%}
#cal .lap{position:absolute;left:-33px;top:-5px;width:36px;height:170px}`};
})();
