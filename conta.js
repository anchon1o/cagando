/* Conta única de Cagando para as demais apps.
   Uso:  Cagando.volta('app', r => …)   ao arrancar, se a dirección trae #cag_codigo
         Cagando.entrar('app')          no botón «Entrar con Cagando»
         Cagando.visible('app')         hai que amosar o botón? */
(function(){
  // apps co botón aberto a todo o mundo; as demais só o ven abrindo a app con ?cagando=1
  var ABERTAS = ['larpeiras','improapp','prevenidas','xogun','particol','forxa','sondoxou','omeucaos'];
  var X = 'https://pmvbllviitutbnoqpnrs.supabase.co/functions/v1/cag-conta', C = 'https://ofupwqrzbtzykvnyocue.supabase.co/functions/v1/cag-entrar';
  var XOGOS = ['larpeiras','omeucaos','folladnd','matamiolos','especula'], K = 'cag-volta';
  var hex = function(b){ return Array.prototype.map.call(new Uint8Array(b), function(x){ return ('0'+x.toString(16)).slice(-2); }).join(''); };
  try { if (/[?&]cagando=1/.test(location.search)) localStorage.setItem('cag-proba','1'); } catch(e){}
  window.Cagando = {
    // nome do carné, para amosalo en lugar do correo interno
    nome: function(correo){ var n = null; try { n = localStorage.getItem('cag-nome'); } catch(e){} return /@contas\.cagar\.vercel\.app$/.test(correo || '') ? n || 'Cagando' : correo; },
    visible: function(app){ try { return ABERTAS.indexOf(app) >= 0 || localStorage.getItem('cag-proba') === '1'; } catch(e){ return false; } },
    entrar: function(app){
      var v = hex(crypto.getRandomValues(new Uint8Array(32))), s = hex(crypto.getRandomValues(new Uint8Array(12)));
      return crypto.subtle.digest('SHA-256', new TextEncoder().encode(v)).then(function(d){
        localStorage.setItem(K, JSON.stringify({v:v, s:s, app:app, t:Date.now(), q:location.search}));
        location.href = 'https://cagar.vercel.app/conta.html?app=' + app + '&volta=' + encodeURIComponent(location.origin + location.pathname) + '&desafio=' + hex(d) + '&estado=' + s;
      });
    },
    // chama a fin(resposta) só se se volve da páxina de conta; resposta.ok ou resposta.erro
    volta: function(app, fin){
      var h = new URLSearchParams(location.hash.slice(1)), c = h.get('cag_codigo'), g = null;
      if (!c) return false;
      try { g = JSON.parse(localStorage.getItem(K)); localStorage.removeItem(K); } catch(e){}
      window.history.replaceState(null, '', location.pathname + (location.search || g && g.app === app && g.q || ''));
      if (!g || g.app !== app || g.s !== h.get('cag_estado') || Date.now() - g.t > 36e5) { fin({erro:'estado'}); return true; }
      var xogo = XOGOS.indexOf(app) >= 0;
      fetch(xogo ? X : C, {method:'POST', headers:{'Content-Type':'application/json'}, body:JSON.stringify({accion: xogo ? 'canxear' : 'entrar', app:app, codigo:c, verificador:g.v})})
        .then(function(r){ return r.json(); }).then(function(r){ if (r && r.ok && r.usuario) try { localStorage.setItem('cag-nome', r.usuario); } catch(e){} fin(r); }, function(){ fin({erro:'rede'}); });
      return true;
    }
  };
})();
