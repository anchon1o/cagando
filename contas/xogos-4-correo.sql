-- correo opcional do carné, só para recuperar a conta
alter table public.cag_contas add column if not exists correo text;
create table public.cag_correo_cod (
  conta uuid not null references public.cag_contas(id) on delete cascade, para text not null check (para in ('pon','cambia')),
  correo text not null, hash text not null, caduca timestamptz not null, intentos int not null default 0, primary key (conta, para));
alter table public.cag_correo_cod enable row level security;
revoke all on public.cag_correo_cod from anon, authenticated;
grant all on public.cag_correo_cod to service_role;

create function public.cag_correo_novo(p_conta uuid, p_para text, p_correo text, p_hash text) returns void language sql security definer set search_path to 'public' as $$
  insert into cag_correo_cod(conta, para, correo, hash, caduca) values (p_conta, p_para, p_correo, p_hash, now() + interval '15 minutes')
  on conflict (conta, para) do update set correo = excluded.correo, hash = excluded.hash, caduca = excluded.caduca, intentos = 0 $$;

-- gasta un intento; se o código é bo, bórrao e devolve o correo. Cinco fallos e hai que pedir outro
create function public.cag_correo_usa(p_conta uuid, p_para text, p_hash text) returns text language plpgsql security definer set search_path to 'public' as $$
declare r cag_correo_cod;
begin
  update cag_correo_cod set intentos = intentos + 1 where conta = p_conta and para = p_para and caduca > now() and intentos < 5 returning * into r;
  if not found or r.hash <> p_hash then return null; end if;
  delete from cag_correo_cod where conta = p_conta and para = p_para;
  if p_para = 'pon' then update cag_contas set correo = r.correo where id = p_conta; end if;
  return r.correo;
end $$;
revoke execute on function public.cag_correo_novo(uuid,text,text,text), public.cag_correo_usa(uuid,text,text) from public, anon, authenticated;
grant execute on function public.cag_correo_novo(uuid,text,text,text), public.cag_correo_usa(uuid,text,text) to service_role;

create or replace function public.cag_eu() returns jsonb language sql stable security definer set search_path to 'public' as $$
  select coalesce((select jsonb_build_object('usuario', c.usuario, 'num', c.num, 'avatar', c.avatar, 'recuperacion', c.recup_hash is not null,
    'correo', left(c.correo, 1) || '···@' || split_part(c.correo, '@', 2),
    'larpeiras', (select l.nome from cag_larp v join larp_contas l using(nome_k) where v.conta = c.id and not v.auto),
    'figura', (select jsonb_build_object('peza', f.peza, 'frases', f.frases, 'x', f.x, 'y', f.y) from cag_figuras f where f.conta = c.id))
    from cag_contas c where c.id = auth.uid()), '{}'::jsonb) $$;
