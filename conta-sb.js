/* Sesión da conta de Cagando, compartida por conta.html e o Belén */
(function(){
  var SB = 'https://pmvbllviitutbnoqpnrs.supabase.co', KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InBtdmJsbHZpaXR1dGJub3FwbnJzIiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODk4MTE3NTAsImV4cCI6MjEwNTM4Nzc1MH0.5WMnLv9oY3PXXLjCrxukt6qu2xkNwOvrkbcxYqUrdgo';
  var ls = function(k, v){ try { return v === undefined ? localStorage.getItem(k) : v === null ? localStorage.removeItem(k) : localStorage.setItem(k, v); } catch(_){ return null; } };
  var le = function(){ try { return JSON.parse(ls('cag-conta')); } catch(_){ return null; } };
  async function post(u, b, tk, met){ const r = await fetch(u, {method: met || 'POST', headers:{'Content-Type':'application/json', apikey:KEY, Authorization:'Bearer '+(tk || KEY)}, body:JSON.stringify(b)}); let j = null; try { j = await r.json(); } catch(_){} return {s:r.status, j}; }
  function garda(s){ ls('cag-conta', s ? JSON.stringify({a:s.access_token, r:s.refresh_token, c:Date.now()+(s.expires_in || 3600)*1000}) : null); if (!s) ls('cag-eu', null); }
  let pide = null;
  async function token(){ const S = le(); if (!S) return null; if (S.c-Date.now() > 60e3) return S.a;
    pide = pide || post(SB+'/auth/v1/token?grant_type=refresh_token', {refresh_token:S.r}).then(({s,j}) => { pide = null; if (s === 200){ garda(j); return j.access_token; } if (s >= 400 && s < 500 && s !== 429) garda(null); return null; }, () => { pide = null; return null; }); return pide; }
  async function rpc(f, a){ const k = await token(); if (!k) return {erro: le() ? 'rede' : 'sesion'}; for (let i = 0; i < 4; i++){ const {s,j} = await post(SB+'/rest/v1/rpc/'+f, a || {}, k); if (s < 300) return j; if (s !== 401) break; await new Promise(r => setTimeout(r, 800)); } return {erro:'rede'}; }
  window.CAGSB = {SB, ls, post, garda, token, rpc, ten: () => !!le()};
})();
