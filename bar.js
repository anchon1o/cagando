/* O ESPELLISMO: o bar do deserto do Belén. No encerado, os retos do día e quen vai diante en cada xogo.
   BAR({apps, logo, abre, eu}) — apps: os xogos con reto diario que xa saíron. Os datos veñen de cag_taboa() (Supabase xogos). */
(()=>{
const J={atas:'Semaforitos',avp:'Avión de papel',chis:'Chis!',chv:'A chave',con:'Concellos',dimp:'División Imposible',eb:'En bólas!',epos:'Epostracismo',fer:'Ferralla',fut:'Futbolas',inv:'Invasons',lbf:'Laberintoff',pip:'Pipas!',pt:'Penaltito',qx:'Queixo Rodante',ruc:'Rucurrú!',toupa:'ToupaFC',xaq:'Xaque á meta',mm:'Matamiolos',mgf:'Minigolfo',cal:'Calcetín',imp:'Imperdible'};
const seg=v=>v>=60?Math.floor(v/60)+':'+String(Math.floor(v%60)).padStart(2,'0'):v.toFixed(1).replace('.',',')+' s';
const VAL={eb:seg,lbf:v=>seg(v/1000),epos:v=>v+' botes',mgf:v=>v+' golpes',avp:()=>'',qx:()=>'',mm:()=>'',xaq:()=>''},val=(j,v)=>VAL[j]?VAL[j](v):Math.round(v)+' p.';
const E=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c])),lim=s=>s.replace(/\u00AD/g,'');
const KEY='sb_publishable_TV9NN3ZpxWjBNnOTqs9-lw_jgS5EZff',URL_='https://pmvbllviitutbnoqpnrs.supabase.co/rest/v1/rpc/cag_taboa';
const COPA='<svg viewBox="0 0 48 48" aria-hidden="true"><g stroke="#111" stroke-width="3.4" stroke-linejoin="round" stroke-linecap="round"><path d="M14 10H5Q5 23 16 24M34 10H43Q43 23 32 24" fill="none"/><path d="M13 5H35V17Q35 30 24 30Q13 30 13 17Z" fill="#F5D23A"/><path d="M24 30V37M14 43Q14 37 24 37Q34 37 34 43Z" fill="#F5D23A"/></g></svg>';
document.head.insertAdjacentHTML('beforeend',`<style>
dialog.bar{width:min(100vw,520px);max-width:100vw;height:min(92dvh,820px);max-height:none;margin:auto auto 0;padding:0;border:4px solid #000;border-bottom:0;border-radius:24px 24px 0 0;background:#22382E;color:#FFF8E6;font:inherit;overflow:hidden;flex-direction:column}
@media(min-width:620px){dialog.bar{margin:auto;border-bottom:4px solid #000;border-radius:24px}}
dialog.bar[open]{display:flex}dialog.bar::backdrop{background:rgba(8,10,34,.6)}
.bar *{box-sizing:border-box}.bar button,.bar a{font:inherit;color:inherit;touch-action:manipulation}
.bar-cab{flex:none;display:flex;align-items:center;gap:10px;padding:12px 14px;background:#7A4A24;border-bottom:4px solid #000}.bar-cab h2{flex:1;margin:0;font-size:23px;font-weight:900;letter-spacing:-.3px;line-height:1.05;color:#FFF3CF}.bar-cab h2 small{display:block;margin-top:3px;font-size:13px;font-weight:650;letter-spacing:0;color:#F3DDB2}
.bar-x{flex:none;width:44px;height:44px;border:3px solid #000;border-radius:13px;background:#fff;color:#111!important;font-size:24px!important;font-weight:900!important;line-height:1}
.bar-co{flex:1;overflow-y:auto;overscroll-behavior:contain;padding:14px 14px calc(20px + env(safe-area-inset-bottom))}
.bar h3{display:flex;align-items:center;gap:8px;margin:4px 0 10px;font-size:18px;font-weight:850}.bar h3 svg{width:24px;height:24px}.bar h3+p{margin:-6px 0 12px;font-size:14px;line-height:1.35;color:#CFE0D2}
.bar-tres{display:grid;grid-template-columns:repeat(3,1fr);gap:10px;margin-bottom:22px}.bar-tres a{display:flex;flex-direction:column;align-items:center;gap:7px;min-width:0;padding:10px 6px;border:3px solid #000;border-radius:18px;background:#FFF8E6;color:#111;text-decoration:none;text-align:center;box-shadow:4px 4px 0 #000}
.bar-tres img{width:64px;height:64px;border:3px solid #000;border-radius:16px;object-fit:cover}.bar-tres b{font-size:13.5px;line-height:1.1;min-height:2.2em;display:grid;place-items:center;max-width:100%;overflow-wrap:anywhere}.bar-tres i{width:100%;padding:6px 0 7px;border:3px solid #000;border-radius:12px;background:#F5D23A;font-style:normal;font-weight:850;font-size:15px;line-height:1}.bar-tres .fe i{background:#BFE6C4}
.bar-f{border-top:2px dashed rgba(255,248,230,.28);padding:9px 0}.bar-l{display:flex;align-items:center;gap:10px}.bar-l>img{flex:none;width:46px;height:46px;border:3px solid #000;border-radius:12px;object-fit:cover}
.bar-l>div{flex:1;min-width:0}.bar-l strong{display:block;font-size:16px;line-height:1.15}.bar-l span{display:block;margin-top:2px;font-size:14px;line-height:1.25;color:#CFE0D2;overflow-wrap:anywhere}.bar-l span b{color:#FFE27A}
.bar-l a{flex:none;padding:10px 14px 11px;border:3px solid #000;border-radius:13px;background:#F5D23A;color:#111;font-weight:850;font-size:15px;line-height:1;text-decoration:none}
.bar ol{list-style:none;margin:8px 0 2px 56px;padding:0;font-size:15px}.bar li{display:flex;gap:8px;padding:3px 0}.bar li em{width:1.4em;font-style:normal;font-weight:850;color:#FFE27A}.bar li u{flex:1;min-width:0;text-decoration:none;overflow-wrap:anywhere}.bar li.eu u::after{content:' (ti)';color:#FFE27A;font-weight:800}.bar li s{text-decoration:none;font-variant-numeric:tabular-nums;color:#CFE0D2}
.bar :focus-visible{outline:3px solid #fff;outline-offset:2px}
</style>`);
let D=null,datos=null;
window.BAR=S=>{
 const hoxe=new Intl.DateTimeFormat('en-CA',{timeZone:'Europe/Madrid'}).format(new Date()),n0=Math.round(Date.parse(hoxe)/864e5);
 const por={};Object.entries(J).forEach(([j,n])=>por[n]=j);
 const A=S.apps.map(a=>({...a,n:lim(a.nome),j:por[lim(a.nome)]})),R=A.filter(a=>a.j);
 // tres por día, os mesmos para todo o mundo; nunha volta saen todos
 const tres=[0,1,2].map(i=>A[(n0*3+i)%A.length]).filter((a,i,L)=>a&&L.indexOf(a)===i);
 if(!D){D=document.createElement('dialog');D.className='bar';D.setAttribute('aria-labelledby','bar-t');document.body.append(D);D.addEventListener('click',e=>{if(e.target===D||e.target.closest('.bar-x'))return D.close();const a=e.target.closest('a[data-nome]');if(a)setTimeout(pinta,300)})}
 const lig=(a,t)=>`href="${E(a.url)}" data-nome="${E(a.nome)}" target="_blank" rel="noopener"${t?` aria-label="Xogar a ${E(a.n)}"`:''}`;
 const dia=d=>{const [,m,x]=d.split('-');return +x+' '+['xan','feb','mar','abr','mai','xuñ','xul','ago','set','out','nov','dec'][m-1]};
 const eu=(S.eu||'').toLowerCase();
 function fila(a){const q=datos&&datos[a.j],h=q&&q.hoxe;let t=datos===null?'…':datos===false?'Sen conexión co encerado':!q?'Sen marcas aínda. Estréao!':h?`Hoxe manda <b>${E(q.top[0].n)}</b>`:`Hoxe, ninguén. O último: <b>${E(q.top[0].n)}</b>, ${dia(q.dia)}`;
  return `<div class="bar-f"><div class="bar-l"><img src="${S.logo(a.nome)}" alt=""><div><strong>${E(a.n)}</strong><span>${t}</span></div><a ${lig(a,1)}>Xogar</a></div>${h?`<ol>${q.top.map((p,i)=>`<li class="${eu&&p.n.toLowerCase()===eu?'eu':''}"><em>${i+1}</em><u>${E(p.n)}</u><s>${val(a.j,p.v)}</s></li>`).join('')}</ol>`:''}</div>`}
 function pinta(){const f=S.feitos()||{},c=D.querySelector('.bar-co'),y=c?c.scrollTop:0,nf=tres.filter(a=>f[a.nome]===hoxe).length;const L=R.slice().sort((a,b)=>(datos&&datos[b.j]?.hoxe?1:0)-(datos&&datos[a.j]?.hoxe?1:0)||(datos&&datos[b.j]?.dia||'').localeCompare(datos&&datos[a.j]?.dia||''));
  D.innerHTML=`<div class="bar-cab"><h2 id="bar-t">O Espellismo<small>O bar do deserto. Se o ves, existe.</small></h2><button type="button" class="bar-x" aria-label="Pechar">×</button></div><div class="bar-co">
  <h3>Os retos de hoxe</h3><p>${nf===tres.length?'Xa pasaches polos tres. Mañá hai outros.':'Tres xogos, os mesmos para todo o mundo. Mañá, outros.'}</p>
  <div class="bar-tres">${tres.map(a=>{const x=f[a.nome]===hoxe;return `<a class="${x?'fe':''}" ${lig(a)}><img src="${S.logo(a.nome)}" alt=""><b>${E(a.n)}</b><i>${x?'Volver':'Xogar'}</i></a>`}).join('')}</div>
  <h3>${COPA} O encerado</h3><p>Quen vai diante hoxe en cada reto.</p>${L.map(fila).join('')}</div>`;D.querySelector('.bar-co').scrollTop=y}
 datos=datos||null;pinta();if(!D.open)D.showModal();
 fetch(URL_,{method:'POST',headers:{apikey:KEY,'Content-Type':'application/json'},body:'{}'}).then(r=>r.ok?r.json():Promise.reject()).then(x=>{datos=x;pinta()}).catch(()=>{if(!datos){datos=false;pinta();datos=null}});
};
})();
