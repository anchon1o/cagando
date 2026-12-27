-- Conta única de Cagando · proxecto cousas. Só engade obxectos cag_*; non toca auth.users nin as táboas das apps.
-- Cada conta de Cagando pode ter unha conta antiga enlazada por app; se non hai, usa unha propia ('*').
create table public.cag_vinculos(
  conta uuid not null, app text not null, user_id uuid not null references auth.users(id) on delete cascade,
  creado timestamptz not null default now(), primary key (conta, app), unique (app, user_id));
create index cag_vinculos_u on public.cag_vinculos(user_id);
create table public.cag_intentos(tipo text not null, quen text not null, cando timestamptz not null default now());
create index cag_intentos_i on public.cag_intentos(tipo, quen, cando);
alter table public.cag_vinculos enable row level security;
alter table public.cag_intentos enable row level security;
revoke all on public.cag_vinculos, public.cag_intentos from anon, authenticated;
grant all on public.cag_vinculos, public.cag_intentos to service_role;

create function public.cag_destino(p_conta uuid, p_app text) returns jsonb language sql stable security definer set search_path to 'public' as $$
  select jsonb_build_object('id', u.id, 'email', u.email, 'antiga', v.app <> '*') from cag_vinculos v join auth.users u on u.id = v.user_id
   where v.conta = p_conta and v.app in (p_app, '*') order by v.app = '*' limit 1 $$;

-- correo co que entra unha conta antiga
create function public.cag_correo(p_app text, p_usuario text) returns text language sql stable security definer set search_path to 'public' as $$
  select case when position('@' in p_usuario) > 0 then lower(btrim(p_usuario))
    when p_app = 'improapp' then (select email from perfis where usuario = lower(btrim(p_usuario)))
    when p_app in ('sondoxou','xogun') then lower(btrim(p_usuario)) || '@' || p_app || '.app' end $$;

-- esa conta é desa app?
create function public.cag_de_app(p_user uuid, p_app text) returns boolean language sql stable security definer set search_path to 'public' as $$
  select case p_app when 'improapp' then exists(select 1 from perfis where id = p_user)
    when 'xogun' then exists(select 1 from xogun.profiles where id = p_user)
    when 'sondoxou' then exists(select 1 from sdx_contas where id = p_user)
    when 'prevenidas' then exists(select 1 from prev_perfiles where id = p_user)
    when 'particol' then true when 'forxa' then true else false end $$;

create function public.cag_vincular(p_conta uuid, p_app text, p_user uuid) returns text language plpgsql security definer set search_path to 'public' as $$
declare v uuid;
begin
  perform pg_advisory_xact_lock(hashtext('cag_vinc' || p_user));
  if exists(select 1 from cag_vinculos where user_id = p_user and conta <> p_conta) then return 'doutra'; end if;
  select user_id into v from cag_vinculos where conta = p_conta and app = p_app;
  if v is not null and v <> p_user then return 'xahai'; end if;
  insert into cag_vinculos(conta, app, user_id) values (p_conta, p_app, p_user) on conflict do nothing;
  return 'ok';
end $$;

-- perfil de ImproApp para quen entra por primeira vez (queda sen aprobar, coma calquera rexistro)
create function public.cag_perfil_app(p_user uuid, p_app text, p_usuario text) returns void language plpgsql security definer set search_path to 'public' as $$
declare u text := p_usuario;
begin
  if p_app = 'improapp' and not exists(select 1 from perfis where id = p_user) then
    if exists(select 1 from perfis where usuario = u) then u := left(u, 18) || '-' || substr(md5(p_user::text), 1, 4); end if;
    insert into perfis(id, email, nome, usuario) select id, email, p_usuario, u from auth.users where id = p_user on conflict (id) do nothing;
  end if;
end $$;

-- límite de intentos. true = pode seguir
create function public.cag_limite(p_tipo text, p_quen text, p_max int, p_min int) returns boolean language plpgsql security definer set search_path to 'public' as $$
begin
  perform pg_advisory_xact_lock(hashtext(p_tipo || p_quen));
  delete from cag_intentos where cando < now() - interval '1 day';
  if (select count(*) from cag_intentos where tipo = p_tipo and quen = p_quen and cando > now() - make_interval(mins => p_min)) >= p_max then return false; end if;
  insert into cag_intentos(tipo, quen) values (p_tipo, p_quen); return true;
end $$;

-- permisos: SÓ destas funcións novas
revoke execute on function public.cag_destino(uuid,text), public.cag_correo(text,text), public.cag_de_app(uuid,text), public.cag_vincular(uuid,text,uuid), public.cag_perfil_app(uuid,text,text), public.cag_limite(text,text,int,int) from public, anon, authenticated;
grant execute on function public.cag_destino(uuid,text), public.cag_correo(text,text), public.cag_de_app(uuid,text), public.cag_vincular(uuid,text,uuid), public.cag_perfil_app(uuid,text,text), public.cag_limite(text,text,int,int) to service_role;

-- 28/12: cag_perfil_app crea tamén o perfil de Xōgun (sen permisos de administración) para quen entra por primeira vez
