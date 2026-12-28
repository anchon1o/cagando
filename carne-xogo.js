/* O carné de Cagando dentro dos xogos.
   No xogo só fai falta:  <script async src="https://cagar.vercel.app/carne-xogo.js"></script>
   Pon o nome do carné no ranking e garda a partida (o localStorage do xogo) para seguila noutro móbil.
   Se este script non carga, o xogo funciona igual. */
(function(){
'use strict';
if (window.__carne || window.top !== window) return; window.__carne = 1;
var SB = 'https://pmvbllviitutbnoqpnrs.supabase.co/rest/v1/rpc/', KEY = 'sb_publishable_TV9NN3ZpxWjBNnOTqs9-lw_jgS5EZff', CASA = 'https://cagar.vercel.app';
var APP = location.hostname.replace(/\.vercel\.app$/, '');
// onde garda cada xogo o nome de quen xoga: [clave, letras como moito, 1 se vai en JSON]
var NOMES = {achanta:['emeu.nome',12,1],'50cuentos':['contosNetName',14],acaramelados:['chis-name',16],badaladas:['bad_alcume',20,1],baralla:['mus-nome',18],moitobarullo:['barullo-name',16],chamuscon:['cham-name',16],concellosgz:['concellos:alias',20],converxencia:['cvx-alias',16],cubiletes:['cub-nome',16,2],divisionimposible:['dimp-nome',20,1],enbolas:['bol_who',16],especula:['pisito_alias',20,1],ferralla:['ferralla-alcume',16],futbolas:['futbolas_name',16],invasons:['zombinotas_name',20,1],laberintoff:['lbf_name',16],marcotrafico:['mt_alias',16],operatime:['opt_name',16],penaltito:['pt-name',16,1],comepipas:['pipas:name',16,1],queixo:['queixo-name',16,1],redflagsblackbombs:['rf_nome',16],satbchoir:['satb_name',16],tazos:['taz-nome',16],toupafc:['toupafc-nome',16],turbozorra:['tz-nome',12],xadrezcoalicions:['xc-nome',16],xaqueameta:['xaq_nome',16],inboccalupo:['aescena-tosca-v1',24,3]};
// anacos dun gardado que non viaxan (o PIN da nube propia do xogo)
var SEN = {inboccalupo:['aescena-tosca-v1','cloud']};
// apps que xa gardan na súa nube cunha clave: no carné só viaxa a clave. A app define window.CARNE_LIBRO = {listo:promesa, le:()=>clave, abre:async clave=>ok, crea:async ()=>ok}
var LIBRO = {folladnd:1};
// claves que non viaxan: sesións, salas en liña abertas e cousas propias do móbil
var FORA = /^(cag-|sb-|supabase|lswt-|firebase|_vercel)|-?(sala|room|token)$|satb_online|barullo-(id|dev)|mus-servidor|mt_mp$|emeu\.salas$|cham-last/i;
var TX = {
 gl:{gr:'Esta partida é grande de máis para gardala no carné.',c:'Carné',t:'Xoga co teu carné',p:'Sae nos rankings co teu nome e garda a partida para seguila en calquera móbil. Sen carné, queda só neste navegador.',e:'Entrar co carné',ola:'Xogas como',g:'A partida gárdase no teu carné.',ago:'Gardando…',nc:'Sen conexión: gardarase máis tarde.',v:'Ver o carné',s:'Saír',x:'Pechar',d:'Tes dúas partidas',dp:'Con cal queres seguir? A outra substitúese.',dc:'A do carné',dm:'A deste móbil',er:'Non puidemos entrar. Próbao outra vez.',b:'Carné listo!'},
 es:{gr:'Esta partida es demasiado grande para guardarla en el carné.',c:'Carné',t:'Juega con tu carné',p:'Sal en los rankings con tu nombre y guarda la partida para seguirla en cualquier móvil. Sin carné, se queda solo en este navegador.',e:'Entrar con el carné',ola:'Juegas como',g:'La partida se guarda en tu carné.',ago:'Guardando…',nc:'Sin conexión: se guardará más tarde.',v:'Ver el carné',s:'Salir',x:'Cerrar',d:'Tienes dos partidas',dp:'¿Con cuál quieres seguir? La otra se sustituye.',dc:'La del carné',dm:'La de este móvil',er:'No hemos podido entrar. Prueba otra vez.',b:'¡Carné listo!'},
 ca:{gr:'Aquesta partida és massa gran per desar-la al carnet.',c:'Carnet',t:'Juga amb el teu carnet',p:'Surt als rànquings amb el teu nom i desa la partida per seguir-la en qualsevol mòbil. Sense carnet, queda només en aquest navegador.',e:'Entrar amb el carnet',ola:'Jugues com a',g:'La partida es desa al teu carnet.',ago:'Desant…',nc:'Sense connexió: es desarà més tard.',v:'Veure el carnet',s:'Sortir',x:'Tancar',d:'Tens dues partides',dp:'Amb quina vols continuar? L’altra se substitueix.',dc:'La del carnet',dm:'La d’aquest mòbil',er:'No hem pogut entrar. Torna-ho a provar.',b:'Carnet a punt!'},
 eu:{gr:'Partida hau handiegia da txartelean gordetzeko.',c:'Txartela',t:'Jokatu zure txartelarekin',p:'Agertu sailkapenetan zure izenarekin eta gorde partida edozein mugikorretan jarraitzeko. Txartelik gabe, nabigatzaile honetan bakarrik geratzen da.',e:'Sartu txartelarekin',ola:'Jokalaria:',g:'Partida zure txartelean gordetzen da.',ago:'Gordetzen…',nc:'Konexiorik gabe: geroago gordeko da.',v:'Ikusi txartela',s:'Irten',x:'Itxi',d:'Bi partida dituzu',dp:'Zeinekin jarraitu nahi duzu? Bestea ordezkatuko da.',dc:'Txartelekoa',dm:'Mugikor honetakoa',er:'Ezin izan dugu sartu. Saiatu berriro.',b:'Txartela prest!'}};
var LS; try { LS = window.localStorage; LS.getItem('x'); } catch(e){ return; }
var get = function(k){ try { return LS.getItem(k); } catch(e){ return null; } }, set = function(k,v){ try { LS.setItem(k,v); return true; } catch(e){ return false; } }, del = function(k){ try { LS.removeItem(k); } catch(e){} };
var lingua = function(){ var l = (document.documentElement.lang || 'gl').slice(0,2); return TX[l] || TX.gl; }, t = function(k){ return lingua()[k]; };
var esc = function(s){ return String(s).replace(/[&<>"']/g, function(c){ return '&#'+c.charCodeAt(0)+';'; }); };
var rpc = function(f, a, viva){ return fetch(SB+f, {method:'POST', keepalive:!!viva, headers:{'Content-Type':'application/json', apikey:KEY}, body:JSON.stringify(a)}).then(function(r){ if (!r.ok) throw new Error(r.status); return r.status === 204 ? {} : r.json(); }); };
var hex = function(b){ return Array.prototype.map.call(new Uint8Array(b), function(x){ return ('0'+x.toString(16)).slice(-2); }).join(''); };

// ---------- a partida: todo o localStorage do xogo ----------
var xogou = false, ANTES = []; try { ANTES = JSON.parse(LS.getItem('cag-antes')) || []; } catch(e){}
var limpo = function(k, v){ var q = SEN[APP]; if (!q || q[0] !== k) return v; try { var o = JSON.parse(v); delete o[q[1]]; return JSON.stringify(o); } catch(e){ return v; } };
var foto = function(){ if (LIBRO[APP]) return JSON.stringify({libro:window.CARNE_LIBRO ? CARNE_LIBRO.le() : '', antes:ANTES}); var o = {}, k, i, K = []; for (i = 0; i < LS.length; i++) { k = LS.key(i); if (!FORA.test(k)) K.push(k); } K.sort().forEach(function(k){ o[k] = limpo(k, LS.getItem(k)); }); return JSON.stringify(o); };
var suma = function(s){ var h = 5381, i = s.length; while (i) h = (h*33) ^ s.charCodeAt(--i); return (h>>>0).toString(36)+'.'+s.length; };
var pase = get('cag-pase'), eu = null; try { eu = JSON.parse(get('cag-quen')); } catch(e){}
var est = {v:+get('cag-v')||0, h:get('cag-h')||'', ocupado:false, parado:false, aviso:''};
function anota(v, h){ est.v = v; est.h = h; set('cag-v', v); set('cag-h', h); }
function aplica(datos, v){ // cambia a partida deste móbil pola do carné e volve cargar
  var o = JSON.parse(datos), K = [], i, k; est.parado = true;
  for (i = 0; i < LS.length; i++) { k = LS.key(i); if (!FORA.test(k)) K.push(k); }
  K.forEach(function(k){ if (!(k in o)) LS.removeItem(k); });
  for (k in o) if (!FORA.test(k)) LS.setItem(k, o[k]);
  ponNome(false);
  anota(v, suma(foto()));
  recarga();
}
function recarga(){ est.parado = true; try { Storage.prototype.setItem = Storage.prototype.removeItem = function(){}; } catch(e){} location.reload(); }
function garda(viva){
  if (!pase || est.parado || est.ocupado || !eu) return Promise.resolve();
  if (LIBRO[APP] && !(window.CARNE_LIBRO && CARNE_LIBRO.le())) return Promise.resolve();
  var s = foto(), h = suma(s); if (h === est.h) return Promise.resolve();
  est.ocupado = true; if (xogou) set('cag-pend', h); // ata que o servidor confirme; un reloxo que corre só non conta como partida
  return rpc('cag_pase_garda', {p_pase:pase, p_app:APP, p_v:est.v, p_datos:s}, viva && s.length < 60000).then(function(r){
    est.ocupado = false; if (r.ok) { anota(r.v, h); est.aviso = ''; if (get('cag-pend') === h) del('cag-pend'); } else if (r.erro === 'pase') sae(true); else if (r.erro === 'choque') est.choque = true; else if (r.erro === 'grande') { est.aviso = 'gr'; est.h = h; del('cag-pend'); }
  }, function(){ est.ocupado = false; est.aviso = 'nc'; });
}
function ponNome(forza){ var n = NOMES[APP]; if (!n || !eu) return false; if (n[2] === 3) { try { var q = JSON.parse(get(n[0])) || {}, c = q.cloud || {}; if (c.name && (c.pin || !forza)) return false; q.cloud = {name:eu.usuario.slice(0, n[1]), pin:c.pin || ''}; return set(n[0], JSON.stringify(q)); } catch(e){ return false; } }
  if (!forza && get(n[0])) return false; var v = eu.usuario.slice(0, n[1]); if (n[2] === 2) { var a = get(n[0]); v = a && a[0] !== '"' ? v : JSON.stringify(v); } else if (n[2]) v = JSON.stringify(v); set(n[0], v); return true; }
function le(novo){ // ao arrancar, e ao entrar por primeira vez
  return rpc('cag_pase_le', {p_pase:pase, p_app:APP, p_v:novo ? -1 : est.v}).then(function(r){
    if (r.erro) { sae(true); return; }
    eu = {usuario:r.usuario, num:r.num}; set('cag-quen', JSON.stringify(eu)); pinta();
    if (LIBRO[APP]) return libro(r, novo);
    // se o último gardado chegou pero non vimos a resposta (páxina pechada), é noso: non hai dúas partidas
    var pend = get('cag-pend'); if (pend && r.datos && suma(r.datos) === pend) { del('cag-pend'); anota(r.v, pend); pend = null; }
    // só hai algo que perder se quedou un gardado sen confirmar ou se xa se xogou desde que se abriu a páxina
    var meu = foto(), sucio = !!pend || xogou && suma(meu) !== est.h;
    if (r.datos && r.v !== est.v || novo && r.datos) {
      if (r.datos === meu) { anota(r.v, suma(meu)); return; }
      var pouco = novo ? meu.length < 420 : !sucio;
      if (pouco) return aplica(r.datos, r.v);
      return escolle(r);
    }
    if (novo) { ponNome(true); est.v = 0; est.h = ''; set('cag-v', 0); return garda().then(function(){ set('cag-benvida', '1'); recarga(); }); }
    ponNome(false); return garda();
  });
}
// libros con clave: nunca se escolle entre dous, xúntanse no do carné e as claves vellas quedan apuntadas
function libro(r, novo){
  if (!window.CARNE_LIBRO) return;
  return Promise.resolve(CARNE_LIBRO.listo).then(function(){
    var d = {}, meu = CARNE_LIBRO.le(), sucio = suma(foto()) !== est.h; try { d = JSON.parse(r.datos) || {}; } catch(e){}
    ANTES = (d.antes || []).concat(ANTES).filter(function(x, i, a){ return x && a.indexOf(x) === i; });
    var nota = function(k){ if (k && ANTES.indexOf(k) < 0) ANTES.push(k); set('cag-antes', JSON.stringify(ANTES)); };
    var fin = function(){ est.v = r.v; set('cag-v', r.v); return garda().then(function(){ if (novo) abre(); }); };
    if (d.libro && d.libro !== meu && (novo || !sucio || r.v !== est.v || !meu)) { nota(meu); est.ocupado = true; return CARNE_LIBRO.abre(d.libro).then(function(ok){ est.ocupado = false; if (ok) return fin(); est.aviso = 'nc'; }, function(){ est.ocupado = false; est.aviso = 'nc'; }); }
    if (d.libro !== meu) nota(d.libro);
    if (!meu) return CARNE_LIBRO.crea().then(function(ok){ if (ok) return fin(); est.aviso = 'nc'; });
    return fin();
  });
}
function sae(so){ if (!so) rpc('cag_pase_fin', {p_pase:pase}, true).catch(function(){}); pase = null; eu = null; ['cag-pase','cag-quen','cag-v','cag-h','cag-antes','cag-pend'].forEach(del); ANTES = []; est.v = 0; est.h = ''; pecha(); pinta(); }

// ---------- entrar ----------
function entra(){
  var v = hex(crypto.getRandomValues(new Uint8Array(32))), s = hex(crypto.getRandomValues(new Uint8Array(12)));
  return crypto.subtle.digest('SHA-256', new TextEncoder().encode(v)).then(function(d){
    set('cag-ida', JSON.stringify({v:v, s:s, t:Date.now()}));
    location.href = CASA+'/conta.html?app='+encodeURIComponent(APP)+'&volta='+encodeURIComponent(location.origin+location.pathname)+'&desafio='+hex(d)+'&estado='+s;
  });
}
function volta(){
  var q = new URLSearchParams(location.hash.slice(1)), c = q.get('cag_codigo'), g = null; if (!c) return false;
  try { g = JSON.parse(get('cag-ida')); } catch(e){} del('cag-ida');
  window.history.replaceState(null, '', location.pathname+location.search);
  if (!g || g.s !== q.get('cag_estado') || Date.now()-g.t > 36e5) return false;
  rpc('cag_pase_novo', {p_codigo:c, p_app:APP, p_verificador:g.v}).then(function(r){ if (!r.ok) throw new Error(r.erro); pase = r.pase; set('cag-pase', pase); return le(true); }).catch(function(){ if (!pase) abre('er'); });
  return true;
}

// ---------- o que se ve: un carné pequeno, só mentres se ve a pantalla de inicio ----------
var caixa = document.createElement('div'), S = caixa.attachShadow({mode:'open'}), chip, folla;
caixa.style.cssText = 'all:initial;position:fixed;left:0;top:0;width:0;height:0;z-index:2147483600';
S.innerHTML = '<style>*{box-sizing:border-box;margin:0}button,a{font:inherit;color:inherit;cursor:pointer;-webkit-tap-highlight-color:transparent}.c{position:fixed;width:58px;height:44px;padding:0;border:0;background:none;touch-action:manipulation;transition:opacity .2s}.c[hidden]{display:none}.c svg{position:absolute;left:4px;top:5px;width:50px;height:32px;transform:rotate(-4deg);filter:drop-shadow(0 1px 2px #0008)}.c:focus-visible,button:focus-visible,a:focus-visible{outline:3px solid #F5D23A;outline-offset:2px}'
 +'.f{position:fixed;inset:0;background:#0009;display:flex;align-items:flex-end;justify-content:center;font:500 17px/1.35 system-ui,-apple-system,"Segoe UI",Roboto,sans-serif;color:#1B1B1A}.f[hidden]{display:none}.k{width:100%;max-width:440px;background:#DEDEDA;border-radius:16px 16px 0 0;overflow:hidden;padding-bottom:calc(16px + env(safe-area-inset-bottom))}.h{background:#A9242C;color:#FFFDF6;font-weight:800;font-size:19px;letter-spacing:-.01em;padding:12px 18px;display:flex;justify-content:space-between;align-items:center}.h button{border:0;background:none;font-size:26px;line-height:1;width:44px;height:36px;margin-right:-12px}.d{padding:16px 18px 0}.d h2{font-size:22px;line-height:1.15;letter-spacing:-.01em;margin-bottom:6px}.d b.u{display:block;font-size:30px;line-height:1.1;font-weight:800;letter-spacing:-.02em;overflow-wrap:anywhere}.d small{display:block;font-size:15px;color:#5E5C57}.d p{margin:6px 0 0}.b{display:flex;align-items:center;justify-content:center;width:100%;min-height:50px;margin-top:12px;padding:8px 14px;border:0;border-radius:8px;background:#1B1B1A;color:#FFFDF6;font-weight:700;text-decoration:none;text-align:center}.b.s{background:none;box-shadow:inset 0 0 0 2px #1B1B1A;color:#1B1B1A}.dous{display:grid;grid-template-columns:1fr 1fr;gap:10px}@media(min-width:600px){.f{align-items:center}.k{border-radius:16px}}</style><button class="c" type="button" hidden></button><div class="f" hidden></div>';
chip = S.querySelector('.c'); folla = S.querySelector('.f');
['pointerdown','pointerup','mousedown','mouseup','touchstart','touchend','touchmove','click','keydown','keyup'].forEach(function(e){ caixa.addEventListener(e, function(x){ x.stopPropagation(); }, {passive:true}); });
function pinta(){
  chip.setAttribute('aria-label', eu ? t('ola')+' '+eu.usuario : t('t'));
  chip.innerHTML = '<svg viewBox="0 0 54 34" aria-hidden="true"><rect x=".7" y=".7" width="52.600" height="32.600" rx="3.500" fill="#DEDEDA" stroke="#1B1B1A" stroke-width="1.400"/><path d="M1.400 8V4.200A2.800 2.800 0 0 1 4.200 1.400h45.600a2.800 2.800 0 0 1 2.800 2.800V8z" fill="#A9242C"/><rect x="4" y="11" width="15" height="19" rx="1" fill="'+(eu?'#BCD8E2':'#BFC0BB')+'"/>'+(eu?'<path d="M5.500 30q0-8 6-8t6 8z" fill="#43494D"/><circle cx="11.500" cy="18" r="4" fill="#43494D"/><circle cx="43" cy="24" r="6.500" fill="#2A8A4E"/><path d="M40 24l2.200 2.200 4-4.200" fill="none" stroke="#fff" stroke-width="1.800"/>':'<text x="11.500" y="26" text-anchor="middle" font-family="system-ui,sans-serif" font-size="15" font-weight="900" fill="#FFFDF6">?</text>')+'<path d="M23 15h25M23 20.500h'+(eu?11:18)+'M23 26h'+(eu?9:12)+'" stroke="#1B1B1A" stroke-width="2.200" opacity=".55"/></svg>';
}
function pecha(){ folla.hidden = true; folla.innerHTML = ''; if (!chip.hidden) sitio(); }
function abre(m, r){
  var h = '<div class="k" role="dialog" aria-modal="true"><div class="h"><span>C.A.G.A.N.D.O.</span>'+(m === 'd' ? '' : '<button type="button" data-a="x" aria-label="'+t('x')+'">×</button>')+'</div><div class="d">';
  if (m === 'd') { var q = Math.max(0, Date.now()-Date.parse(r.cando)), dt = ''; try { dt = new Date(r.cando).toLocaleString(document.documentElement.lang || 'gl', {day:'numeric', month:'short', hour:'2-digit', minute:'2-digit'}); } catch(e){}
    h += '<h2>'+t('d')+'</h2><p>'+t('dp')+'</p><button class="b" data-a="dc">'+t('dc')+(dt ? ' ('+esc(dt)+')' : '')+'</button><button class="b s" data-a="dm">'+t('dm')+'</button>'; }
  else if (eu) h += '<small>'+t('ola')+'</small><b class="u">'+esc(eu.usuario)+'</b><p>'+t(est.aviso || 'g')+'</p><div class="dous"><a class="b" href="'+CASA+'/conta.html" target="_blank" rel="noopener">'+t('v')+'</a><button class="b s" data-a="s">'+t('s')+'</button></div>';
  else h += '<h2>'+t('t')+'</h2><p>'+t(m === 'er' ? 'er' : 'p')+'</p><button class="b" data-a="e">'+t('e')+'</button>';
  folla.innerHTML = h+'</div></div>'; folla.hidden = false;
  folla.onclick = function(e){ var b = e.target.closest('[data-a]'), a = b && b.dataset.a; if (!b) { if (e.target === folla && m !== 'd') pecha(); return; }
    if (a === 'x') pecha(); if (a === 'e') { b.disabled = true; entra().catch(function(){ abre('er'); }); } if (a === 's') garda().then(function(){ sae(); });
    if (a === 'dc') aplica(r.datos, r.v); if (a === 'dm') { pecha(); est.v = r.v; est.h = ''; set('cag-v', r.v); garda().then(function(){ if (ponNome(true)) garda().then(recarga); }); } };
  var f = folla.querySelector('.b'); if (f) f.focus({preventScroll:true});
}
function escolle(r){ est.parado = false; est.ocupado = true; abre('d', r); est.ocupado = false; }
chip.onclick = function(){ abre(); };

// sitio: o recuncho onde menos estorba
var SITIOS = [], pos = null;
function sitio(){
  if (!folla.hidden) return;
  var W = innerWidth, H = innerHeight, w = 58, h = 44, mellor = null, i, x, y;
  SITIOS = [[6,6],[W-w-6,H-h-10],[6,H-h-10],[W-w-6,54],[6,54],[W-w-6,100],[6,100],[W/2-w/2,H-h-8]]; for (y = 150; y < H-h; y += 46) SITIOS.push([W-w-3,y],[3,y]); SITIOS.push([W-w-116,6],[W-w-160,6],[W-w-70,6]);
  chip.style.visibility = 'hidden';
  for (i = 0; i < SITIOS.length; i++) { var s = SITIOS[i], n = i*.12; [[3,3],[w/2,3],[w-3,3],[3,h/2],[w/2,h/2],[w-3,h/2],[3,h-3],[w/2,h-3],[w-3,h-3]].forEach(function(p){ var e = document.elementFromPoint(s[0]+p[0], s[1]+p[1]); if (!e) { n += 3; return; }
      if (e.closest('button,a,input,select,textarea,label,summary,[role=button],[role=tab],[onclick]')) n += 12; else if (/^(svg|path|img|image|text|tspan|g|use|circle|rect)$/i.test(e.tagName)) n += 2; else { for (var c = e.firstChild; c; c = c.nextSibling) if (c.nodeType === 3 && c.data.trim()) { var R = document.createRange(); R.selectNodeContents(c); var q = R.getClientRects(), z; for (z = 0; z < q.length; z++) if (q[z].left < s[0]+w && q[z].right > s[0] && q[z].top < s[1]+h && q[z].bottom > s[1]) { n += 5; break; } } } });
    if (!mellor || n < mellor[0]) mellor = [n, s]; }
  chip.style.visibility = ''; pos = mellor[1]; chip.style.left = pos[0]+'px'; chip.style.top = pos[1]+'px';
}
// a pantalla de inicio recoñécese polos seus botóns: en canto deixan de verse, o carné agóchase
var INI = null, vis = function(e){ if (e.checkVisibility && !e.checkVisibility({checkOpacity:true, checkVisibilityCSS:true, opacityProperty:true, visibilityProperty:true})) return false; var r = e.getBoundingClientRect(); return r.width > 8 && r.height > 8 && r.right > 0 && r.left < innerWidth && r.bottom > -innerHeight && r.top < innerHeight*2.5; };
var nome = function(e){ return e.id || (e.dataset && Object.keys(e.dataset).map(function(k){ return k+e.dataset[k]; }).join()) || (e.className && e.className.baseVal === undefined ? e.className : '')+'|'+(e.textContent || '').trim().slice(0,16); };
var botons = function(){ var o = {}, n = 0; document.querySelectorAll('button,a[href],[role=button]').forEach(function(e){ if (n < 60 && vis(e)) { o[nome(e)] = 1; n++; } }); return o; };
var tocado = false, MO = null;
var mostra = function(){ var o = [], x, y; for (x = 1; x < 4; x++) for (y = 1; y < 6; y++) { var e = document.elementsFromPoint(innerWidth*x/4, innerHeight*y/6).filter(function(e){ return e !== caixa; })[0]; o.push(e ? e.tagName+(e.id||'')+(typeof e.className === 'string' ? e.className : '') : ''); } return o; };
function mira(){
  if (document.hidden) return;
  var a = botons(), K, c;
  if (!INI) { INI = a; MO = mostra(); }
  K = Object.keys(INI); c = K.filter(function(k){ return a[k]; }).length;
  var on = K.length < 2 ? !tocado : c >= K.length*.5 && Object.keys(a).length <= K.length*2.2+6; if (document.querySelector('dialog[open]')) on = false;
  if (on && tocado && scrollY < 40) { var m = mostra(); if (m.filter(function(x,i){ return x === MO[i]; }).length < 7) on = false; }
  if (!folla.hidden) return;
  if (on && chip.hidden) { chip.hidden = false; sitio(); } else if (!on) chip.hidden = true;
  else if (pos) { var b = document.elementsFromPoint(pos[0]+29, pos[1]+22).filter(function(e){ return e !== caixa; })[0]; if (b && b.closest('button,a,input,select')) sitio(); }
  if (est.choque && !chip.hidden && folla.hidden) { est.choque = false; le().catch(function(){}); } // gardouse noutro móbil: pregúntase no menú, nunca a media partida
  if (eu) enche();
}
// caixas de «o teu nome» baleiras: énchense co nome do carné
var RN = /(o teu|tu|el teu|zure) (nome|nombre|nom|alias|alcume|izena)|^(alias|alcume|nome|nombre|nom|izena|sinatura|firma|signatura|sinadura)\b|zure izena/i, RX = /bol|bóla|robot|equip|circuit|sala|códig|codig|avi[oó]n|mascota|xogador \d|jugador \d/i, CH = {};
function enche(){
  var I = document.querySelectorAll('input:not([type]),input[type=text]'), i, e;
  for (i = 0; i < I.length; i++) { e = I[i]; var k = e.id || e.name || e.placeholder; if (e.value || e.readOnly || CH[k] || !vis(e)) continue;
    var l = e.id && window.CSS && document.querySelector('label[for="'+CSS.escape(e.id)+'"]'), s = [e.placeholder, e.getAttribute('aria-label'), l && l.textContent, e.closest('label') && e.closest('label').textContent].filter(Boolean).map(function(x){ return x.trim(); });
    if (!s.some(function(x){ return RN.test(x); }) || s.some(function(x){ return RX.test(x); })) continue;
    CH[k] = 1; e.value = eu.usuario.slice(0, e.maxLength > 0 ? e.maxLength : 20); e.dispatchEvent(new Event('input', {bubbles:true})); return; }
}
function arranca(){
  document.body.appendChild(caixa); pinta();
  addEventListener('pointerdown', function(e){ if (e.target !== caixa) tocado = true; }, {capture:true, passive:true});
  ['pointerdown','keydown'].forEach(function(n){ addEventListener(n, function(e){ if (e.target !== caixa) xogou = true; }, {capture:true, passive:true}); });
  addEventListener('resize', function(){ if (!chip.hidden) sitio(); });
  setTimeout(function(){ mira(); setInterval(mira, 600); setTimeout(function(){ INI = null; mira(); if (!chip.hidden) sitio(); }, 1500); }, 700);
  if (!volta() && pase) { le().catch(function(){ est.aviso = 'nc'; }); if (get('cag-benvida')) { del('cag-benvida'); abre(); } }
  setInterval(function(){ if (!document.hidden) garda(); }, 30000);
  document.addEventListener('visibilitychange', function(){ if (document.hidden) garda(true); });
  addEventListener('pagehide', function(){ garda(true); });
}
window.CarneXogo = {garda:garda, abre:abre, quen:function(){ return eu && eu.usuario; }};
if (document.body) arranca(); else addEventListener('DOMContentLoaded', arranca);
})();
