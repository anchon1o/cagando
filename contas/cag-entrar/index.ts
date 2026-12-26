// cag-entrar (proxecto cousas): entrar coa conta de Cagando, ou enlazar con ela unha conta que xa había.
import { createClient } from 'npm:@supabase/supabase-js@2';
const CORS = { 'Access-Control-Allow-Origin': '*', 'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type', 'Access-Control-Allow-Methods': 'POST, OPTIONS' };
const r = (c: unknown, s = 200) => new Response(JSON.stringify(c), { status: s, headers: { ...CORS, 'Content-Type': 'application/json', 'Cache-Control': 'no-store' } });
const URL_ = Deno.env.get('SUPABASE_URL')!, op = { auth: { persistSession: false, autoRefreshToken: false } };
const admin = createClient(URL_, Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!, op);
const publico = () => createClient(URL_, Deno.env.get('SUPABASE_ANON_KEY')!, op);
const CONTA = 'https://pmvbllviitutbnoqpnrs.supabase.co/functions/v1/cag-conta';
const espera = (ms: number) => new Promise((f) => setTimeout(f, ms));
// ás veces Supabase rexeita un instante a súa propia chave («JWT issued at future»): non chegou a executarse nada, así que se repite
// deno-lint-ignore no-explicit-any
async function bd(f: () => PromiseLike<{ data: any; error: any }>) {
  for (let i = 0; ; i++) { const { data, error } = await f(); if (!error) return data; if (i < 3 && /issued at future/i.test(error.message || '')) { await espera(700 * (i + 1)); continue; } throw error; }
}
const rpc = (f: string, a: Record<string, unknown>) => bd(() => admin.rpc(f, a));

async function sesion(email: string) {
  const { data, error } = await admin.auth.admin.generateLink({ type: 'magiclink', email });
  if (error) throw error;
  const v = await publico().auth.verifyOtp({ type: 'magiclink', token_hash: data.properties.hashed_token });
  if (v.error || !v.data.session) throw v.error || new Error('sesion');
  await espera(1200); // que a sesión xa valla cando chegue á app
  return { access_token: v.data.session.access_token, refresh_token: v.data.session.refresh_token };
}

Deno.serve(async (req) => {
  if (req.method === 'OPTIONS') return new Response('ok', { headers: CORS });
  if (req.method !== 'POST') return r({ erro: 'metodo' }, 405);
  try {
    const b = await req.json().catch(() => ({})), app = String(b.app || '');
    if (b.accion !== 'entrar' && b.accion !== 'vincular') return r({ erro: 'accion' }, 400);
    // quen é: dío xogos, gastando o código dun só uso
    const c = await (await fetch(CONTA, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ accion: 'canxear', codigo: b.codigo, app, verificador: b.verificador }) })).json();
    if (!c?.ok || !c.conta) return r({ erro: c?.erro === 'codigo' ? 'codigo' : 'servidor' });

    if (b.accion === 'vincular') {
      if (!await rpc('cag_limite', { p_tipo: 'vincular', p_quen: c.conta, p_max: 10, p_min: 60 })) return r({ erro: 'moitos' });
      const email = await rpc('cag_correo', { p_app: app, p_usuario: String(b.usuario || '').slice(0, 120) });
      if (!email) return r({ erro: 'credenciais' });
      const pub = publico();
      const { data, error } = await pub.auth.signInWithPassword({ email, password: String(b.contrasinal || '') });
      if (error || !data.user) return r({ erro: /rate|many/i.test(error?.message || '') ? 'moitos' : 'credenciais' });
      const id = data.user.id;
      await pub.auth.signOut({ scope: 'local' });
      if (!await rpc('cag_de_app', { p_user: id, p_app: app })) return r({ erro: 'nonapp' });
      const v = await rpc('cag_vincular', { p_conta: c.conta, p_app: app, p_user: id });
      return r(v === 'ok' ? { ok: true } : { erro: v });
    }

    let d = await rpc('cag_destino', { p_conta: c.conta, p_app: app });
    if (!d) {
      const email = `c-${c.conta}@contas.cagar.vercel.app`;
      const n = await admin.auth.admin.createUser({ email, email_confirm: true, password: crypto.randomUUID() + crypto.randomUUID().slice(0, 30), user_metadata: { nome: c.usuario } });
      let id = n.data.user?.id;
      // xa existía sen enlazar (un intento anterior quedou a medias): recupérase
      if (n.error) { if (!/registered|exists/i.test(n.error.message)) throw n.error; const g = await admin.auth.admin.generateLink({ type: 'magiclink', email }); if (g.error) throw g.error; id = g.data.user.id; }
      const v = await rpc('cag_vincular', { p_conta: c.conta, p_app: '*', p_user: id });
      if (v !== 'ok') throw new Error('vincular ' + v);
      d = { id, email, antiga: false };
    }
    if (!d.antiga) {
      const { data, error } = await admin.auth.admin.getUserById(d.id);
      if (error) throw error;
      const apps: string[] = data.user.app_metadata?.apps || [];
      if (!apps.includes(app)) { const m = await admin.auth.admin.updateUserById(d.id, { app_metadata: { ...data.user.app_metadata, apps: [...apps, app] } }); if (m.error) throw m.error; }
      await rpc('cag_perfil_app', { p_user: d.id, p_app: app, p_usuario: c.usuario });
    }
    return r({ ok: true, usuario: c.usuario, antiga: d.antiga, ...(await sesion(d.email)) });
  } catch (e) { console.error('cag-entrar', (e as Error)?.message || e); return r({ erro: 'servidor' }, 500); }
});
