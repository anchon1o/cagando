/* ---------- figuras da xente: o mesmo debuxante do Belén, con pezas escollidas ----------
   peza = [pel, peiteado, corPelo, roupa, corRoupa, corAdorno, estampado, barba, ollos, boca, gorro, corGorro, obxecto]
   A orde das listas NON se cambia nunca: na base de datos gárdase o número. Pódese engadir ao final. */
const PEL=['#FBE0C4','#F1C08E','#D9A066','#B87443','#8A5430','#5C3620'],PELO=['#2A1A14','#5B3820','#A8642C','#D9A441','#F2D56B','#C2401A','#CFC9BE','#E8588E','#3AA0D8','#4FB56A'],
 COR=['#E0312B','#F07F2E','#F5C93A','#4FA648','#1F8A7A','#2F6FE0','#6A3FA8','#E8588E','#8A5A34','#F7EFD9','#7D8790','#2B2433'],
 PEI=['curto','longo','rizo','bob','mono','trenzas','coleta','calvo'],ROU=['calzas','tunica','saia','capa'],BAR=['','curta','longa','puntas'],OLL=['redondo','amable','medio','riso','pechado'],BOC=['sorriso','aberta','lado','dentes','o','seria'];
const pel=(x,y,k=1)=>`<g transform="translate(${x} ${y}) scale(${k})">${F('M-19 1Q-25 -9 -13 -11Q-17 -20 -6 -22Q-5 -30 5 -35Q5 -27 8 -22Q17 -18 13 -11Q25 -9 19 1Q0 6 -19 1Z','#F5C93A',4.6)}${L('M-10 -5q-3 -3 2 -5M-3 -17q-1 -3 3 -4',2.6,'#FFF6CC')}</g>`;
const GOR=[()=>'',c=>`<path d="M-38 -139Q0 -126 38 -139Q30 -148 20 -148L18 -176Q0 -183 -18 -176L-20 -148Q-30 -148 -38 -139Z" fill="${c}" ${S(5)}/><path d="M-20 -148Q0 -140 20 -148L19.5 -157Q0 -149 -19.5 -157Z" fill="${lum(c)>120?'#2B2433':'#F5D23A'}"/>`,
 c=>`<path d="M-27 -128Q-36 -172 6 -186Q12 -174 24 -156Q32 -140 27 -128Q0 -146 -27 -128Z" fill="${c}" ${S(5)}/>${L('M-20 -148Q-14 -168 2 -176',4,'#fff','opacity=".35"')}`,
 c=>`<path d="M-24 -132Q-26 -160 0 -161Q26 -160 24 -132Q0 -142 -24 -132Z" fill="${c}" ${S(5)}/><path d="M6 -140Q34 -146 44 -132Q24 -134 8 -132Z" fill="${c}" ${S(5)}/>`,
 c=>`<path d="M-30 -136Q-40 -160 0 -162Q38 -158 28 -136Q0 -148 -30 -136Z" fill="${c}" ${S(5)}/>${L('M2 -162l3 -7',4)}${L('M-24 -146Q-14 -156 0 -156',3.4,'#fff','opacity=".35"')}`,
 ()=>F('M-24 -146L-30 -178L-14 -162L0 -184L14 -162L30 -178L24 -146Q0 -154 -24 -146Z','#F5C93A',5)+O(0,-160,3.6,'#E0312B',2.4)+O(-17,-157,2.8,'#2F6FE0',2.2)+O(17,-157,2.8,'#2F6FE0',2.2),
 c=>F('M-27 -140Q-26 -178 8 -186Q34 -184 38 -158Q28 -166 20 -164Q26 -150 27 -140Z',c,5)+`<path d="M-31 -143Q0 -154 31 -143L30 -131Q0 -142 -30 -131Z" fill="#fff" ${S(4.6)}/>`+O(38,-154,7.5,'#fff',4.4),
 ()=>L('M-12 -150Q-16 -172 -30 -180M-18 -166L-34 -164M12 -150Q16 -172 30 -180M18 -166L34 -164',9)+L('M-12 -150Q-16 -172 -30 -180M-18 -166L-34 -164M12 -150Q16 -172 30 -180M18 -166L34 -164',4.6,'#A8703C'),
 ()=>pel(0,-147,1.05),
 ()=>[-22,-11,0,11,22].map((x,i)=>O(x,-146-Math.cos(x/18)*6,6.6,['#E0312B','#fff','#E8588E','#fff','#E0312B'][i],3.4)+O(x,-146-Math.cos(x/18)*6,2.2,'#F5C93A',0.1)).join(''),
 ()=>`<ellipse cx="0" cy="-176" rx="24" ry="7" fill="none" stroke="${T}" stroke-width="8"/><ellipse cx="0" cy="-176" rx="24" ry="7" fill="none" stroke="#F5D23A" stroke-width="4.4"/>`,
 null /* pano pola cabeza */];
/* obxectos: [debuxo, brazos] · saudo leva a man arriba en (50,-118) */
const OBX=[['',''],
 [`<g transform="translate(1 -56)"><path d="M-20 -13V13Q0 21 20 13V-13Z" fill="#fff" ${S(4.6)}/><path d="M12 14V32Q19 30 20 13Z" fill="#fff" ${S(3.6)}/><ellipse cy="-13" rx="20" ry="7.5" fill="#fff" ${S(4)}/><ellipse cy="-13" rx="7" ry="2.8" fill="#C9A06A" ${S(2.6)}/>${L('M-14 0Q0 6 14 0',1.8,'#8A93A8','stroke-dasharray="3 4"')}</g>`],
 [L('M51 -96V-158',9)+L('M51 -96V-158',4.8,'#C98F4A')+F('M34 -158Q34 -178 51 -178Q68 -178 68 -158Q51 -152 34 -158Z','#E0312B',4.6)+L('M41 -164Q42 -172 49 -173',3,'#fff','opacity=".5"'),'saudo'],
 [`<g transform="translate(14 -66) rotate(8)"><rect x="-10" y="-17" width="20" height="33" rx="4" fill="#17121A" ${S(3)}/><rect x="-7" y="-13" width="14" height="23" rx="1.5" fill="#F5D23A"/><g transform="translate(0 4) scale(.24)">${pel(0,0).replace(/#F5C93A/,'#8A5A34')}</g></g>`],
 [`<g transform="translate(2 -36) scale(.62)">${ovella().replace(/<ellipse[^>]*opacity=".34"\/>/,'')}</g>`],
 [`<g transform="translate(2 -48)">${F('M-26 -6H26L20 18H-20Z','#C98F4A',4.6)}${[[-13,-9,'#E9B872'],[2,-12,'#D99A4A'],[15,-9,'#E9B872']].map(([x,y,c])=>`<ellipse cx="${x}" cy="${y}" rx="10" ry="7.5" fill="${c}" ${S(3.4)}/>`).join('')}${L('M-23 2H23M-21 10H21',2.2,'#7A4A24')}</g>`],
 [F('M-26 -40Q-24 -62 -5 -70Q2 -80 6 -70Q26 -62 28 -40Q1 -32 -26 -40Z','#F5C93A',4.8)+L('M-14 -48Q-12 -58 -3 -64',4,'#FFF3BE')],
 [L('M50 -124V-140',5)+`<circle cx="50" cy="-152" r="23" fill="#FFE27A" opacity=".35"/>`+F('M40 -140H60L62 -164H38Z','#FFE27A',4.4)+F('M36 -164H64L50 -178Z','#3A343E',4)+L('M50 -146v-10',4.4,'#F07F2E'),'saudo'],
 [L('M50 -118Q58 -134 50 -150',2.6)+F('M50 -150Q24 -168 28 -186Q32 -202 50 -190Q68 -202 72 -186Q76 -168 50 -150Z','#E8588E',4.6)+L('M36 -178Q34 -190 42 -190',3.4,'#fff','opacity=".7"'),'saudo'],
 [`<g transform="translate(2 -56)"><circle r="21" fill="#F7EFD9" ${S(4.8)}/><circle r="21" fill="none" stroke="#C2301F" stroke-width="4" /><circle r="13" fill="#fff" opacity=".6"/>${[0,1,2,3,4,5].map(i=>`<circle cx="${f(21*Math.cos(i*1.047))}" cy="${f(21*Math.sin(i*1.047))}" r="3.6" fill="#F5C93A" ${S(2)}/>`).join('')}</g>`],
 [`<g transform="translate(2 -48)"><rect x="-19" y="-16" width="38" height="32" rx="3" fill="#2F6FE0" ${S(4.8)}/><path d="M-4 -16h8v32h-8ZM-19 -4h38v7h-38Z" fill="#F5D23A"/>${F('M0 -17Q-18 -34 -14 -18ZM0 -17Q18 -34 14 -18Z','#F5D23A',3.4)}</g>`],
 [`<g transform="translate(2 -58) rotate(-6)">${F('M-25 -17Q-12 -22 0 -16Q12 -22 25 -17V15Q12 10 0 16Q-12 10 -25 15Z','#FFF8E6',4.4)}${L('M0 -16V16',2.4)}${L('M-19 -9h13M-19 -3h13M-19 3h10M6 -9h13M6 -3h13M6 3h10',1.8,'#8A7A9A')}</g>`],
 [`<g transform="translate(2 -52) rotate(-14)">${F('M-26 0Q-10 -17 14 -4L27 -14V14L14 4Q-10 17 -26 0Z','#5CC6F0',4.6)}<circle cx="-15" cy="-3" r="2.4" fill="${T}"/>${L('M-6 -7q5 7 0 14M2 -7q4 7 0 14',2,'#2C86B8')}</g>`],
];
const N=[PEL.length,PEI.length,PELO.length,ROU.length,COR.length,COR.length,4,BAR.length,OLL.length,BOC.length,GOR.length,COR.length,OBX.length];
const arranxa=z=>N.map((n,i)=>{const v=Math.round(+(z||[])[i]||0);return v>=0&&v<n?v:0});
/* corpo en <g>, pés en (0,0), uns 170 de alto */
function corpo(z){const[a,b,c,d,e,h2,l,ba,ol,bo,go,cg,ob]=arranxa(z),capa=ROU[d]==='capa',pano=GOR[go]===null,X=OBX[ob];
 return p({s:PEL[a],h:PELO[c],pe:PEI[b],co:capa?'calzas':ROU[d],r:COR[e],c2:COR[h2],l,barba:ba?PELO[c]:undefined,vb:BAR[ba]||undefined,ol:OLL[ol],bo:BOC[bo],mi:0,m:capa?COR[h2]:undefined,gorro:pano?'':GOR[go](COR[cg]),pano:pano?COR[cg]:undefined,prop:X[0],pose:X[1]||(ob?'xuntas':'soltos')})}
const svg=(z,vb='-75 -212 150 226')=>`<svg xmlns="http://www.w3.org/2000/svg" viewBox="${vb}">${corpo(z)}</svg>`;
const chou=()=>{const r=n=>Math.floor(Math.random()*n);return N.map((n,i)=>i===7&&Math.random()<.6?0:i===1&&Math.random()<.8?r(7):r(n))};
/* por onde se pode pisar: cadros de 20 */
const MW=243,MB=Uint8Array.from(atob('__MASC__'),c=>c.charCodeAt(0)),livre=(x,y)=>{const i=Math.floor(x/20),j=Math.floor(y/20);if(i<0||j<0||i>=MW||j>=168)return false;const k=j*MW+i;return !!(MB[k>>3]&(128>>(k&7)))};
const FRASES=['Veño só a mirar.','Hai papel?','Cinco minutiños e saio.','Ocupado!','Eu xa estaba aquí antes ca o boi.','Trouxen o que puiden.','Bo Nadal, persoal!','Quen é o último?','Perdinme buscando o baño.','A min mandoume o Centro.','Non me movo ata Reis.','Alguén viu unha ovella?','O do tambor podía parar.','Estou de servizo.','Isto non é o que parece.'];
window.FIGURA={FRASES,N,PEL,PELO,COR,GOR,svg,corpo,chou,arranxa,livre,sc:y=>sc(y)*.78};
})();
