// cag-conta (proxecto xogos): crear conta de Cagando, recuperala e cambiar un código dun só uso por unha sesión.
import { createClient } from 'npm:@supabase/supabase-js@2';
const CORS = { 'Access-Control-Allow-Origin': '*', 'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type', 'Access-Control-Allow-Methods': 'POST, OPTIONS' };
const r = (c: unknown, s = 200) => new Response(JSON.stringify(c), { status: s, headers: { ...CORS, 'Content-Type': 'application/json', 'Cache-Control': 'no-store' } });
const URL_ = Deno.env.get('SUPABASE_URL')!, op = { auth: { persistSession: false, autoRefreshToken: false } };
const admin = createClient(URL_, Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!, op);
const DOM = '@contas.cagar.vercel.app';

async function sesion(email: string) {
  const { data, error } = await admin.auth.admin.generateLink({ type: 'magiclink', email });
  if (error) throw error;
  const pub = createClient(URL_, Deno.env.get('SUPABASE_ANON_KEY')!, op);
  const v = await pub.auth.verifyOtp({ type: 'magiclink', token_hash: data.properties.hashed_token });
  if (v.error || !v.data.session) throw v.error || new Error('sesion');
  await espera(1200); // que a sesión xa valla cando chegue á app
  return { access_token: v.data.session.access_token, refresh_token: v.data.session.refresh_token };
}
const espera = (ms: number) => new Promise((f) => setTimeout(f, ms));
// ás veces Supabase rexeita un instante a súa propia chave («JWT issued at future»): non chegou a executarse nada, así que se repite
// deno-lint-ignore no-explicit-any
async function bd(f: () => PromiseLike<{ data: any; error: any }>) {
  for (let i = 0; ; i++) { const { data, error } = await f(); if (!error) return data; if (i < 3 && /issued at future/i.test(error.message || '')) { await espera(700 * (i + 1)); continue; } throw error; }
}
const rpc = (f: string, a: Record<string, unknown>) => bd(() => admin.rpc(f, a));

Deno.serve(async (req) => {
  if (req.method === 'OPTIONS') return new Response('ok', { headers: CORS });
  if (req.method !== 'POST') return r({ erro: 'metodo' }, 405);
  try {
    const b = await req.json().catch(() => ({}));
    const ip = (req.headers.get('x-forwarded-for') || '').split(',')[0].trim() || 'sen-ip';
    if (b.accion === 'crear') {
      const u = String(b.usuario || '').trim().toLowerCase(), p = String(b.contrasinal || '');
      if (!/^[a-z0-9]+([_.-][a-z0-9]+)*$/.test(u) || u.length < 3 || u.length > 20) return r({ erro: 'formato' });
      if (p.length < 8 || p.length > 72) return r({ erro: 'curto' });
      if (!await rpc('cag_limite', { p_tipo: 'crear', p_quen: ip, p_max: 20, p_min: 60 })) return r({ erro: 'moitos' });
      const xa = await bd(() => admin.from('cag_contas').select('id').eq('usuario', u).maybeSingle());
      if (xa) return r({ erro: 'ocupado' });
      const { data, error } = await admin.auth.admin.createUser({ email: u + DOM, password: p, email_confirm: true });
      if (error) { if (/registered|exists/i.test(error.message)) return r({ erro: 'ocupado' }); throw error; }
      // se falla, só se desfai a conta que acabamos de crear nesta mesma chamada
      try { await bd(() => admin.from('cag_contas').insert({ id: data.user.id, usuario: u })); }
      catch { await admin.auth.admin.deleteUser(data.user.id); return r({ erro: 'ocupado' }); }
      return r({ ok: true });
    }
    // contas que xa tiñan correo de verdade: entrar tamén co nome de usuario (o correo non sae nunca de aquí)
    if (b.accion === 'entrar') {
      const u = String(b.usuario || '').trim().toLowerCase().slice(0, 40);
      if (!await rpc('cag_limite', { p_tipo: 'entrar-ip', p_quen: ip, p_max: 30, p_min: 15 }) || !await rpc('cag_limite', { p_tipo: 'entrar', p_quen: u, p_max: 8, p_min: 15 })) return r({ erro: 'moitos' });
      const c = await bd(() => admin.from('cag_contas').select('id').eq('usuario', u).maybeSingle());
      if (!c) return r({ erro: 'credenciais' });
      const { data, error } = await admin.auth.admin.getUserById(c.id);
      if (error) throw error;
      const v = await createClient(URL_, Deno.env.get('SUPABASE_ANON_KEY')!, op).auth.signInWithPassword({ email: data.user.email!, password: String(b.contrasinal || '').slice(0, 100) });
      if (v.error || !v.data.session) return r({ erro: /rate|many/i.test(v.error?.message || '') ? 'moitos' : 'credenciais' });
      await espera(1200);
      return r({ ok: true, access_token: v.data.session.access_token, refresh_token: v.data.session.refresh_token });
    }
    // pór ou cambiar o contrasinal propio, coa sesión aberta
    if (b.accion === 'contrasinal') {
      const p = String(b.contrasinal || '');
      if (p.length < 8 || p.length > 72) return r({ erro: 'curto' });
      const g = await admin.auth.getUser((req.headers.get('authorization') || '').replace(/^Bearer /i, ''));
      if (g.error || !g.data.user) return r({ erro: 'sesion' });
      const u = g.data.user;
      if (!await bd(() => admin.from('cag_contas').select('id').eq('id', u.id).maybeSingle())) return r({ erro: 'sesion' });
      if (!await rpc('cag_limite', { p_tipo: 'contrasinal', p_quen: u.id, p_max: 10, p_min: 60 })) return r({ erro: 'moitos' });
      const { error } = await admin.auth.admin.updateUserById(u.id, { password: p });
      if (error) throw error;
      return r({ ok: true, ...(await sesion(u.email!)) });
    }
    if (b.accion === 'recuperar') {
      const u = String(b.usuario || '').trim().toLowerCase(), p = String(b.contrasinal || '');
      if (p.length < 8 || p.length > 72) return r({ erro: 'curto' });
      if (!await rpc('cag_limite', { p_tipo: 'recup-ip', p_quen: ip, p_max: 20, p_min: 60 }) || !await rpc('cag_limite', { p_tipo: 'recup', p_quen: u.slice(0, 40), p_max: 8, p_min: 60 })) return r({ erro: 'moitos' });
      const id = await rpc('cag_recup_ok', { p_usuario: u, p_codigo: String(b.codigo || '').slice(0, 40) });
      if (!id) return r({ erro: 'recup' });
      const { data, error } = await admin.auth.admin.updateUserById(id, { password: p });
      if (error) throw error;
      return r({ ok: true, ...(await sesion(data.user.email!)) });
    }
    if (b.accion === 'canxear') {
      const c = await rpc('cag_canxear', { p_codigo: String(b.codigo || ''), p_app: String(b.app || ''), p_verificador: String(b.verificador || '') });
      if (!c) return r({ erro: 'codigo' });
      if (c.proxecto !== 'xogos') return r({ ok: true, conta: c.conta, usuario: c.usuario });
      if (b.app === 'larpeiras') return r({ ok: true, usuario: c.usuario, larpeiras: await rpc('cag_larp_sesion', { p_conta: c.conta }) });
      const { data, error } = await admin.auth.admin.getUserById(c.conta);
      if (error) throw error;
      return r({ ok: true, usuario: c.usuario, ...(await sesion(data.user.email!)) });
    }
    return r({ erro: 'accion' }, 400);
  } catch (e) { console.error('cag-conta', (e as Error)?.message || e); return r({ erro: 'servidor' }, 500); }
});
