// cag-correo (proxecto xogos): correo opcional do carné. Só serve para pór un contrasinal novo.
import { createClient } from 'npm:@supabase/supabase-js@2';
import nodemailer from 'npm:nodemailer@6.9.16';
const CORS = { 'Access-Control-Allow-Origin': '*', 'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type', 'Access-Control-Allow-Methods': 'POST, OPTIONS' };
const r = (c: unknown, s = 200) => new Response(JSON.stringify(c), { status: s, headers: { ...CORS, 'Content-Type': 'application/json', 'Cache-Control': 'no-store' } });
const URL_ = Deno.env.get('SUPABASE_URL')!, op = { auth: { persistSession: false, autoRefreshToken: false } };
const admin = createClient(URL_, Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!, op);
const DE = 'cagandoapps@gmail.com', IMX = 'https://cagar.vercel.app/correo/';
const espera = (ms: number) => new Promise((f) => setTimeout(f, ms));
// deno-lint-ignore no-explicit-any
async function bd(f: () => PromiseLike<{ data: any; error: any }>) {
  for (let i = 0; ; i++) { const { data, error } = await f(); if (!error) return data; if (i < 3 && /issued at future/i.test(error.message || '')) { await espera(700 * (i + 1)); continue; } throw error; }
}
const rpc = (f: string, a: Record<string, unknown>) => bd(() => admin.rpc(f, a));
const lim = (t: string, q: string, m: number, min: number) => rpc('cag_limite', { p_tipo: t, p_quen: q, p_max: m, p_min: min });
const hash = async (id: string, c: string) => [...new Uint8Array(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(id + ':' + c)))].map((x) => x.toString(16).padStart(2, '0')).join('');
const codigo = () => { const a = new Uint32Array(1); do crypto.getRandomValues(a); while (a[0] >= 4294000000); return String(a[0] % 1000000).padStart(6, '0'); };

const T: Record<string, Record<string, string[]>> = {
  pon: { gl: ['O teu código', 'Para gardar este correo no carné de', 'escribe este código:', 'Vale 15 minutos. Se non o pediches ti, non fagas nada.'], es: ['Tu código', 'Para guardar este correo en el carné de', 'escribe este código:', 'Vale 15 minutos. Si no lo has pedido tú, no hagas nada.'], ca: ['El teu codi', 'Per desar aquest correu al carnet de', 'escriu aquest codi:', 'Val 15 minuts. Si no l’has demanat tu, no facis res.'], eu: ['Zure kodea', 'Helbide hau txartelean gordetzeko, erabiltzailea', 'idatzi kode hau:', '15 minutuz balio du. Zuk eskatu ez baduzu, ez egin ezer.'] },
  cambia: { gl: ['O teu código', 'Para pór un contrasinal novo no carné de', 'escribe este código:', 'Vale 15 minutos. Se non o pediches ti, non fagas nada: o contrasinal segue igual.'], es: ['Tu código', 'Para poner una contraseña nueva en el carné de', 'escribe este código:', 'Vale 15 minutos. Si no lo has pedido tú, no hagas nada: la contraseña sigue igual.'], ca: ['El teu codi', 'Per posar una contrasenya nova al carnet de', 'escriu aquest codi:', 'Val 15 minuts. Si no l’has demanat tu, no facis res: la contrasenya continua igual.'], eu: ['Zure kodea', 'Txartelean pasahitz berria jartzeko, erabiltzailea', 'idatzi kode hau:', '15 minutuz balio du. Zuk eskatu ez baduzu, ez egin ezer: pasahitza ez da aldatu.'] },
};
async function envia(a: string, para: string, l: string, usuario: string, c: string) {
  const [t, p1, p2, p3] = T[para][l] || T[para].gl, clave = (Deno.env.get('CAGANDO_CORREO') || '').replace(/\s/g, '');
  if (!clave) throw new Error('falta CAGANDO_CORREO');
  const m = nodemailer.createTransport({ host: 'smtp.gmail.com', port: 465, secure: true, auth: { user: DE, pass: clave }, connectionTimeout: 12000 });
  await m.sendMail({ from: { name: 'C.A.G.A.N.D.O.', address: DE }, to: a, subject: `${c} · ${t}`, text: `${p1} ${usuario}, ${p2}\n\n${c}\n\n${p3}\n\nC.A.G.A.N.D.O.\nhttps://cagar.vercel.app`,
    html: `<div style="background:#d3ddd2;padding:20px 10px"><table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:480px;margin:0 auto;border-collapse:collapse;font-family:'Bricolage Grotesque','Trebuchet MS',Arial,sans-serif;color:#141a17">
<tr><td style="background:#1e4238;border-bottom:5px solid #f5d23a;padding:12px 16px"><table role="presentation" cellpadding="0" cellspacing="0"><tr><td style="padding-right:12px"><img src="${IMX}logo.png" width="64" height="64" alt="" style="display:block"></td><td style="color:#ffffff;font-size:27px;line-height:1;font-weight:bold;letter-spacing:-.5px">C.A.G.A.N.D.O.<div style="font-size:13px;line-height:1.25;font-weight:normal;letter-spacing:0;color:#d5e3da;padding-top:5px">Centro Avanzado Global de Absurdas Necesidades e Dinámicas Ociosas</div></td></tr></table></td></tr>
<tr><td style="background:#fffdf6;padding:22px 20px 8px;font-size:17px;line-height:1.4"><table role="presentation" width="100%" cellpadding="0" cellspacing="0"><tr><td style="font-size:17px;line-height:1.4;vertical-align:middle">${p1} <b>${usuario}</b>, ${p2}</td><td width="136" align="right" style="padding-left:10px"><img src="${IMX}selo.png" width="136" height="136" alt="" style="display:block"></td></tr></table></td></tr>
<tr><td style="background:#fffdf6;padding:10px 20px 22px"><div style="background:#f5d23a;border:3px solid #141a17;border-radius:6px;font-size:40px;line-height:1;font-weight:bold;letter-spacing:9px;text-align:center;padding:20px 0 20px 9px">${c}</div><div style="font-size:15px;line-height:1.4;color:#55605a;padding-top:16px">${p3}</div></td></tr>
<tr><td style="background:#ebcf93;border-top:2px dashed #b38f45;padding:12px 20px;font-size:14px;font-weight:bold"><a href="https://cagar.vercel.app" style="color:#141a17">cagar.vercel.app</a></td></tr></table></div>` });
}

Deno.serve(async (req) => {
  if (req.method === 'OPTIONS') return new Response('ok', { headers: CORS });
  if (req.method !== 'POST') return r({ erro: 'metodo' }, 405);
  try {
    const b = await req.json().catch(() => ({})), l = String(b.lingua || 'gl');
    const ip = (req.headers.get('x-forwarded-for') || '').split(',')[0].trim() || 'sen-ip';
    const cod = String(b.codigo || '').replace(/\D/g, '');
    if (b.accion === 'esquecin' || b.accion === 'cambia') {
      const u = String(b.usuario || '').trim().toLowerCase().slice(0, 40);
      const c = await bd(() => admin.from('cag_contas').select('id,usuario,correo').eq('usuario', u).maybeSingle());
      if (b.accion === 'esquecin') {
        if (!await lim('correo-ip', ip, 10, 60)) return r({ erro: 'moitos' });
        // responde sempre igual: non se di se o carné existe nin se ten correo
        const fai = async () => {
          if (!c?.correo || !await lim('correo', c.id, 4, 60) || !await lim('correo-total', 'todo', 300, 1440)) return;
          const k = codigo(); await rpc('cag_correo_novo', { p_conta: c.id, p_para: 'cambia', p_correo: c.correo, p_hash: await hash(c.id, k) });
          await envia(c.correo, 'cambia', l, c.usuario, k);
        };
        // deno-lint-ignore no-explicit-any
        (globalThis as any).EdgeRuntime.waitUntil(fai().catch((e) => console.error('cag-correo esquecin', e?.message || e)));
        return r({ ok: true });
      }
      const p = String(b.contrasinal || '');
      if (p.length < 8 || p.length > 72) return r({ erro: 'curto' });
      if (!await lim('correo-cod-ip', ip, 30, 60)) return r({ erro: 'moitos' });
      if (!c || !await rpc('cag_correo_usa', { p_conta: c.id, p_para: 'cambia', p_hash: await hash(c.id, cod) })) return r({ erro: 'codigo' });
      const { data, error } = await admin.auth.admin.updateUserById(c.id, { password: p });
      if (error) throw error;
      const v = await createClient(URL_, Deno.env.get('SUPABASE_ANON_KEY')!, op).auth.signInWithPassword({ email: data.user.email!, password: p });
      if (v.error || !v.data.session) throw v.error || new Error('sesion');
      await espera(1200);
      return r({ ok: true, access_token: v.data.session.access_token, refresh_token: v.data.session.refresh_token });
    }
    // o resto, coa sesión aberta
    const g = await admin.auth.getUser((req.headers.get('authorization') || '').replace(/^Bearer /i, ''));
    const c = g.data?.user && await bd(() => admin.from('cag_contas').select('id,usuario').eq('id', g.data.user!.id).maybeSingle());
    if (!c) return r({ erro: 'sesion' });
    if (b.accion === 'pon') {
      const m = String(b.correo || '').trim().toLowerCase();
      if (m.length > 120 || !/^[^\s@<>"(),;:\\]+@[a-z0-9-]+(\.[a-z0-9-]+)*\.[a-z]{2,}$/.test(m) || m.endsWith('@contas.cagar.vercel.app')) return r({ erro: 'correo' });
      if (!await lim('correo', c.id, 4, 60) || !await lim('correo-ip', ip, 10, 60) || !await lim('correo-a', m, 4, 1440) || !await lim('correo-total', 'todo', 300, 1440)) return r({ erro: 'moitos' });
      const k = codigo(); await rpc('cag_correo_novo', { p_conta: c.id, p_para: 'pon', p_correo: m, p_hash: await hash(c.id, k) });
      try { await envia(m, 'pon', l, c.usuario, k); } catch (e) { console.error('cag-correo envia', (e as Error)?.message || e); return r({ erro: 'envio' }); }
      return r({ ok: true });
    }
    if (b.accion === 'confirma') return r(await rpc('cag_correo_usa', { p_conta: c.id, p_para: 'pon', p_hash: await hash(c.id, cod) }) ? { ok: true } : { erro: 'codigo' });
    if (b.accion === 'quita') { await bd(() => admin.from('cag_contas').update({ correo: null }).eq('id', c.id)); return r({ ok: true }); }
    return r({ erro: 'accion' }, 400);
  } catch (e) { console.error('cag-correo', (e as Error)?.message || e); return r({ erro: 'servidor' }, 500); }
});
