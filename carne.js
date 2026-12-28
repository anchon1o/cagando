/* O carné: debuxa as dúas caras en canvas (1620x1020). Úsao conta.html */
(function(){
const W=1620,H=1020,P='#FFFDF6',T='#1B1B1A',S='#5E5C57',R='#B21E28';
const img=u=>new Promise((s,n)=>{const i=new Image();i.onload=()=>s(i);i.onerror=n;i.src=u}),memo={},fixa=u=>memo[u]=memo[u]||img(u).catch(e=>{delete memo[u];throw e});
let FT;const letras=()=>FT=FT||Promise.all([600,800].map(async w=>{const f=new FontFace('Tarx',`url(/tarxeta/bricolage-${w}.woff2)`,{weight:w});await f.load();document.fonts.add(f)})).catch(e=>{FT=null;throw e});
const script=(u,g)=>window[g]?Promise.resolve(window[g]):new Promise((s,n)=>{const e=document.createElement('script');e.src=u;e.onload=()=>s(window[g]);e.onerror=n;document.head.append(e)});
const figura=()=>script('/figura.js?v=3','FIGURA');
const num=n=>String(n||0).padStart(3,'0'),fondo=n=>['#BCD8E2','#C9DDB8','#E6C3BC','#CFC4E2','#B9DBD0'][(n||0)%5];
// a figura propia de fronte, da cintura para arriba; o encadre axústase ao alto do gorro ou do pelo
function retrato(z,ex=''){z=FIGURA.arranxa(z).slice();z[12]=z[13]=z[18]=0;const d=document.createElement('div');d.style.cssText='position:absolute;left:-999px;top:0;width:200px;visibility:hidden';d.innerHTML=FIGURA.svg(z,'-105 -236 210 250');document.body.append(d);let y=-158;try{y=d.firstChild.getBBox().y}catch(_){}d.remove();
  y=Math.max(-214,Math.min(-154,y))-9;const l=Math.max(112,-44-y);return FIGURA.svg(z,`${-l/2} ${y} ${l} ${l}`).replace('<svg ','<svg '+ex)}
const lenzo=()=>{const c=document.createElement('canvas');c.width=W;c.height=H;return c};
const pon=(x,s,X,Y,px,w,cor,al='left',max=0,fam='Tarx, sans-serif')=>{x.font=`${w} ${px}px ${fam}`;const a=x.measureText(s).width;if(max&&a>max)x.font=`${w} ${px*max/a}px ${fam}`;x.fillStyle=cor;x.textAlign=al;x.fillText(s,X,Y);return Math.min(a,max||a)};

async function fronte(E,t){
  const c=lenzo(),x=c.getContext('2d'),[b,selo]=await Promise.all([fixa('/tarxeta/fronte.webp?v=1'),fixa('/tarxeta/selo.webp?v=1'),letras()]);x.drawImage(b,0,0,W,H);
  // foto
  const FX=60,FY=240,FW=534,FH=666,m=18;x.fillStyle='#0002';x.beginPath();x.roundRect(FX,FY+9,FW,FH,15);x.fill();x.fillStyle=P;x.beginPath();x.roundRect(FX,FY,FW,FH,15);x.fill();
  const x0=FX+m,y0=FY+m,w=FW-2*m,h=FH-2*m;x.save();x.beginPath();x.rect(x0,y0,w,h);x.clip();
  if(E.baleiro){x.fillStyle='#C9CAC5';x.fillRect(x0,y0,w,h);pon(x,'?',x0+w/2,y0+h*.72,420,800,'#F3F1EA','center')}
  else if(E.avatar!=null){const a=await fixa('/avatares.webp?v=3'),l=a.width/7,q=l*w/h;x.drawImage(a,E.avatar%7*l+(l-q)/2,Math.floor(E.avatar/7)*l,q,l,x0,y0,w,h)}
  else{x.fillStyle=fondo(E.num);x.fillRect(x0,y0,w,h);if(E.cara){await figura();const i=await img('data:image/svg+xml;charset=utf-8,'+encodeURIComponent(retrato(E.cara,'width="1000" height="1000" '))),g=h*1.0;x.drawImage(i,x0+(w-g)/2,y0+h-g,g,g)}}
  x.restore();
  const L=660,D=1560;
  pon(x,t('usu2'),L,282,39,600,S);pon(x,E.usuario||'…',L,384,114,800,T,'left',D-L);
  pon(x,t('car'),L,474,39,600,S);pon(x,E.cargo||t('carg'),L,534,57,600,T,'left',D-L);
  pon(x,t('nca'),D,636,39,600,S,'right');pon(x,num(E.num),D,714,87,800,T,'right');
  pon(x,t('alt'),D,804,39,600,S,'right');pon(x,E.alta||'',D,861,54,600,T,'right');
  pon(x,`${t('val')}: ${t('nin').toLowerCase()}`,D,951,39,600,S,'right');
  if(!E.baleiro){x.globalCompositeOperation='multiply';x.drawImage(selo,486,556,446,446);x.globalCompositeOperation='source-over'}
  return c}

// logros: cada familia ocupa sempre un só oco e vai subindo de nivel
const FAM=[['xogos',[5,10,25,50,75],'r','#2B4C8C',-6],['dias',[3,7,30,100,365],'h','#3A3A39',5],['convidados',[1,3,10,25],'o',R,-10],['retos',[5,25,100,300,1000],'h','#2B4C8C',-4],['primeiros',[1,3,10,30,100],'o','#8A4B12',8]],OCO=[0,1,2,4,5];
const nivel=(v,N)=>N.filter(n=>v>=n).pop()||0,segue=(v,N)=>N.find(n=>v<n);
const nadal=E=>{const [d,m,a]=(E.alta||'').split('/').map(Number);return a===2026&&m===12||a===2027&&m===1&&d<7?2026:0};
function cuno(forma,cor,l1,l2,xiro,X,Y,sem){
  const c=document.createElement('canvas'),k=330;c.width=c.height=k;const x=c.getContext('2d');x.translate(k/2,k/2);x.rotate(xiro*Math.PI/180);x.scale(3.05,3.05);x.strokeStyle=x.fillStyle=cor;x.lineJoin='round';
  const tr=(f,w)=>{x.lineWidth=w;x.beginPath();f();x.closePath();x.stroke()};
  if(forma==='o'){tr(()=>x.arc(0,0,45,0,7),4);tr(()=>x.arc(0,0,39,0,7),1.4)}else if(forma==='r'){tr(()=>x.roundRect(-46,-30,92,60,4),4);tr(()=>x.roundRect(-41,-25,82,50,2),1.4)}
  else if(forma==='h'){const f=q=>()=>[[0,-46],[41,-23],[41,23],[0,46],[-41,23],[-41,-23]].forEach(([a,b],i)=>x[i?'lineTo':'moveTo'](a*q,b*q));tr(f(1),4);tr(f(.88),1.4)}
  else{const f=q=>()=>[[0,-49],[49,0],[0,49],[-49,0]].forEach(([a,b],i)=>x[i?'lineTo':'moveTo'](a*q,b*q));tr(f(1),4);tr(f(.88),1.4)}
  const mx={o:66,r:74,h:66,d:60}[forma];pon(x,l1,0,2,24,800,cor,'center',mx);pon(x,l2,0,19,13.5,800,cor,'center',forma==='d'?44:mx-6);
  // tinta desigual
  x.globalCompositeOperation='destination-out';let s=sem*7919+13;const r=()=>(s=(s*16807)%2147483647)/2147483647;for(let i=0;i<430;i++){x.globalAlpha=.35+r()*.6;x.beginPath();x.arc(r()*104-52,r()*104-52,.25+r()*r()*1.15,0,7);x.fill()}
  return [c,X-k/2,Y-k/2]}
async function reverso(E,t){
  const c=lenzo(),x=c.getContext('2d'),[b,QR]=await Promise.all([fixa('/tarxeta/reverso.webp?v=1'),script('/tarxeta/qr.js?v=1','qrcode'),letras()]);x.drawImage(b,0,0,W,H);
  pon(x,t('log'),60,108,66,800,T);
  const pos=i=>[60+165+(i%3)*345,150+160+(i/3|0)*325],oco=(i,s1,s2)=>{const [X,Y]=pos(i);x.strokeStyle='#1b1b1a44';x.lineWidth=6;x.setLineDash([16,18]);x.beginPath();x.arc(X,Y,132,0,7);x.stroke();x.setLineDash([]);if(s1){pon(x,s1,X,Y+4,60,800,'#1b1b1a88','center',200);pon(x,s2,X,Y+50,33,600,'#1b1b1a99','center',210)}};
  FAM.forEach(([k,N,f,cor,g],q)=>{const i=OCO[q];const v=E[k]||0,n=nivel(v,N);if(n){const [X,Y]=pos(i);x.globalCompositeOperation='multiply';x.drawImage(...cuno(f,cor,String(n),t(k+(n===1?'1':'')),g,X,Y,i+n));x.globalCompositeOperation='source-over'}else oco(i,String(N[0]),t(k+(N[0]===1?'1':'')))});
  if(nadal(E)){const [X,Y]=pos(3);x.globalCompositeOperation='multiply';x.drawImage(...cuno('d','#2A6A4B','2026',t('nadal'),6,X,Y,9));x.globalCompositeOperation='source-over'}else oco(3);
  // QR para convidar
  const q=QR(0,'M');q.addData('https://cagar.vercel.app/conta.html?de='+E.usuario);q.make();const n=q.getModuleCount(),QX=1176,QW=384,u=Math.floor((QW-48)/n),of=(QW-u*n)/2;x.fillStyle=P;x.beginPath();x.roundRect(QX,54,QW,QW,21);x.fill();x.fillStyle='#141A17';for(let i=0;i<n;i++)for(let j=0;j<n;j++)if(q.isDark(i,j))x.fillRect(QX+of+j*u,54+of+i*u,u,u);
  t('qrt').split('\n').forEach((l,i)=>pon(x,l,QX+QW/2,498+i*48,41,600,T,'center',QW+20));
  const mono='ui-monospace, Menlo, "DejaVu Sans Mono", "Roboto Mono", monospace',l1=`CAG<${num(E.num)}<${E.usuario.toUpperCase()}`.padEnd(34,'<'),l2=`${(E.alta||'').replace(/\D/g,'')}<NON<VALE<PARA<NADA`.padEnd(34,'<');
  [l1,l2].forEach((l,i)=>pon(x,l,60,895+i*74,90,700,T,'left',1500,mono));
  return c}
window.CARNE={fronte,reverso,figura,num,FAM,nivel,segue};
})();
