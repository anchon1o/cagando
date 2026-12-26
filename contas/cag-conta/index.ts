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
  return { access_token: v.data.session.access_token, refresh_token: v.data.session.refresh_token };
}
const rpc = async (f: string, a: Record<string, unknown>) => { const { data, error } = await admin.rpc(f, a); if (error) throw error; return data; };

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
      const { data: xa, error: e0 } = await admin.from('cag_contas').select('id').eq('usuario', u).maybeSingle();
      if (e0) throw e0;
      if (xa) return r({ erro: 'ocupado' });
      const { data, error } = await admin.auth.admin.createUser({ email: u + DOM, password: p, email_confirm: true });
      if (error) { if (/registered|exists/i.test(error.message)) return r({ erro: 'ocupado' }); throw error; }
      const { error: e1 } = await admin.from('cag_contas').insert({ id: data.user.id, usuario: u });
      // só se desfai a conta que acabamos de crear nesta mesma chamada
      if (e1) { await admin.auth.admin.deleteUser(data.user.id); return r({ erro: 'ocupado' }); }
      return r({ ok: true });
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
