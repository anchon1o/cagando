-- Conta única de Cagando · proxecto xogos. Só engade obxectos cag_*; non modifica ningunha táboa nin función que xa houbese.
create table public.cag_contas(
  id uuid primary key references auth.users(id) on delete cascade,
  usuario text not null unique check (usuario ~ '^[a-z0-9]+([_.-][a-z0-9]+)*$' and length(usuario) between 3 and 20),
  recup_hash text, creado timestamptz not null default now());
create table public.cag_apps(id text primary key, nome text not null, orixe text not null, proxecto text not null check (proxecto in ('xogos','cousas')));
create table public.cag_codigos(
  hash text primary key, conta uuid not null references public.cag_contas(id) on delete cascade,
  app text not null references public.cag_apps(id), desafio text not null, caduca timestamptz not null default now() + interval '2 minutes');
create table public.cag_larp(
  conta uuid primary key references public.cag_contas(id) on delete cascade,
  nome_k text not null unique references public.larp_contas(nome_k) on delete cascade, auto boolean not null default false);
create table public.cag_intentos(tipo text not null, quen text not null, cando timestamptz not null default now());
create index cag_intentos_i on public.cag_intentos(tipo, quen, cando);
alter table public.cag_contas enable row level security;
alter table public.cag_apps enable row level security;
alter table public.cag_codigos enable row level security;
alter table public.cag_larp enable row level security;
alter table public.cag_intentos enable row level security;
revoke all on public.cag_contas, public.cag_apps, public.cag_codigos, public.cag_larp, public.cag_intentos from anon, authenticated;

insert into public.cag_apps values
 ('larpeiras','Larpeiras','https://larpeiras.vercel.app','xogos'),
 ('omeucaos','O meu caos','https://omeucaos.vercel.app','xogos'),
 ('folladnd','Libro de heroes','https://folladnd.vercel.app','xogos'),
 ('matamiolos','Matamiolos','https://matamiolos.vercel.app','xogos'),
 ('especula','Especula','https://especula.vercel.app','xogos'),
 ('improapp','ImproApp','https://improapp.vercel.app','cousas'),
 ('prevenidas','¡Prevenidas!','https://prevenidas.vercel.app','cousas'),
 ('sondoxou','Son do show','https://sondoxou.vercel.app','cousas'),
 ('xogun','Xōgun','https://xogun.vercel.app','cousas'),
 ('particol','Particol','https://particol.vercel.app','cousas'),
 ('forxa','Forxa','https://forxa.vercel.app','cousas');

create function public.cag_eu() returns jsonb language sql stable security definer set search_path to 'public' as $$
  select coalesce((select jsonb_build_object('usuario', c.usuario, 'recuperacion', c.recup_hash is not null,
    'larpeiras', (select l.nome from cag_larp v join larp_contas l using(nome_k) where v.conta = c.id and not v.auto))
    from cag_contas c where c.id = auth.uid()), '{}'::jsonb) $$;

-- escoller nome de usuario (contas novas e as que xa había en xogos)
create function public.cag_alta(p_usuario text) returns jsonb language plpgsql security definer set search_path to 'public' as $$
declare u text := lower(btrim(coalesce(p_usuario,''))); uid uuid := auth.uid();
begin
  if uid is null then return jsonb_build_object('erro','sesion'); end if;
  if exists(select 1 from cag_contas where id = uid) then return cag_eu(); end if;
  if u !~ '^[a-z0-9]+([_.-][a-z0-9]+)*$' or length(u) not between 3 and 20 then return jsonb_build_object('erro','formato'); end if;
  if exists(select 1 from auth.users where email = u || '@contas.cagar.vercel.app' and id <> uid) then return jsonb_build_object('erro','ocupado'); end if;
  begin insert into cag_contas(id, usuario) values (uid, u);
  exception when unique_violation then return jsonb_build_object('erro','ocupado'); end;
  return cag_eu();
end $$;

-- código de recuperación: amósase unha soa vez; só se garda a pegada
create function public.cag_novo_recup() returns text language plpgsql security definer set search_path to 'public','extensions' as $$
declare a text := 'ABCDEFGHJKMNPQRSTUVWXYZ23456789'; b bytea := gen_random_bytes(48); s text := ''; i int := 0;
begin
  if not exists(select 1 from cag_contas where id = auth.uid()) then return null; end if;
  while length(s) < 12 and i < 48 loop
    if get_byte(b,i) < 248 then s := s || substr(a, get_byte(b,i) % 31 + 1, 1); end if; i := i + 1;
  end loop;
  update cag_contas set recup_hash = encode(digest(s,'sha256'),'hex') where id = auth.uid();
  return substr(s,1,4) || '-' || substr(s,5,4) || '-' || substr(s,9,4);
end $$;

-- código dun só uso para volver a unha app: 2 minutos, ligado á app e ao desafío
create function public.cag_codigo(p_app text, p_volta text, p_desafio text) returns jsonb language plpgsql security definer set search_path to 'public','extensions' as $$
declare a cag_apps; c text := encode(gen_random_bytes(32),'hex');
begin
  if not exists(select 1 from cag_contas where id = auth.uid()) then return jsonb_build_object('erro','sesion'); end if;
  select * into a from cag_apps where id = p_app;
  if not found then return jsonb_build_object('erro','app'); end if;
  if p_volta is not null and not (p_volta = a.orixe or starts_with(p_volta, a.orixe || '/')) then return jsonb_build_object('erro','volta'); end if;
  if coalesce(p_desafio,'') !~ '^[0-9a-f]{64}$' then return jsonb_build_object('erro','desafio'); end if;
  delete from cag_codigos where caduca < now();
  insert into cag_codigos(hash, conta, app, desafio) values (encode(digest(c,'sha256'),'hex'), auth.uid(), p_app, p_desafio);
  return jsonb_build_object('codigo', c, 'proxecto', a.proxecto);
end $$;

create function public.cag_app(p_app text) returns jsonb language sql stable security definer set search_path to 'public' as $$
  select jsonb_build_object('nome', nome, 'orixe', orixe, 'proxecto', proxecto) from cag_apps where id = p_app $$;

-- Larpeiras: enlazar unha conta que xa había (co seu contrasinal). Nunca se borra nin se move.
create function public.cag_vincular_larp(p_nome text, p_pin text) returns jsonb language plpgsql security definer set search_path to 'public','extensions' as $$
declare r jsonb; k text := lower(trim(p_nome)); uid uuid := auth.uid(); v cag_larp;
begin
  if not exists(select 1 from cag_contas where id = uid) then return jsonb_build_object('erro','sesion'); end if;
  r := larp_entrar(p_nome, p_pin);
  if not (r->>'ok')::boolean then return jsonb_build_object('erro', case when r->>'erro' = 'bloq' then 'moitos' else 'credenciais' end); end if;
  if exists(select 1 from cag_larp where nome_k = k and conta <> uid) then return jsonb_build_object('erro','doutra'); end if;
  select * into v from cag_larp where conta = uid;
  if v.conta is not null and not v.auto and v.nome_k <> k then return jsonb_build_object('erro','xahai'); end if;
  insert into cag_larp(conta, nome_k, auto) values (uid, k, false) on conflict (conta) do update set nome_k = excluded.nome_k, auto = false;
  return jsonb_build_object('ok', true, 'nome', r->>'nome');
end $$;

-- ── só servidor ──
create function public.cag_canxear(p_codigo text, p_app text, p_verificador text) returns jsonb language plpgsql security definer set search_path to 'public','extensions' as $$
declare r cag_codigos;
begin
  delete from cag_codigos where hash = encode(digest(coalesce(p_codigo,''),'sha256'),'hex') returning * into r;
  if r.hash is null or r.caduca < now() or r.app <> p_app or r.desafio <> encode(digest(coalesce(p_verificador,''),'sha256'),'hex') then return null; end if;
  return (select jsonb_build_object('conta', c.id, 'usuario', c.usuario, 'proxecto', a.proxecto) from cag_contas c, cag_apps a where c.id = r.conta and a.id = r.app);
end $$;

create function public.cag_recup_ok(p_usuario text, p_codigo text) returns uuid language sql security definer set search_path to 'public','extensions' as $$
  update cag_contas set recup_hash = null where usuario = lower(btrim(p_usuario))
   and recup_hash = encode(digest(regexp_replace(upper(coalesce(p_codigo,'')),'[^A-Z0-9]','','g'),'sha256'),'hex') returning id $$;

-- sesión de Larpeiras para unha conta (créaa se non tiña ningunha)
create function public.cag_larp_sesion(p_conta uuid) returns jsonb language plpgsql security definer set search_path to 'public','extensions' as $$
declare k text; u text; n text; i int := 1;
begin
  perform pg_advisory_xact_lock(hashtext('cag_larp' || p_conta));
  select nome_k into k from cag_larp where conta = p_conta;
  if k is null then
    select usuario into u from cag_contas where id = p_conta;
    if u is null then return null; end if;
    n := u;
    while exists(select 1 from larp_contas where nome_k = n) loop i := i + 1; n := left(u, 16) || '-' || i; end loop;
    insert into larp_contas(nome_k, nome, pin_hash, datos) values (n, n, crypt(encode(gen_random_bytes(24),'hex'), gen_salt('bf')), '{}'::jsonb);
    insert into cag_larp(conta, nome_k, auto) values (p_conta, n, true); k := n;
  end if;
  return (select jsonb_build_object('nome', nome, 'datos', datos, 'token', larp__nova_sesion(k)) from larp_contas where nome_k = k);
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
revoke execute on function public.cag_canxear(text,text,text), public.cag_recup_ok(text,text), public.cag_larp_sesion(uuid), public.cag_limite(text,text,int,int), public.cag_eu(), public.cag_alta(text), public.cag_novo_recup(), public.cag_codigo(text,text,text), public.cag_vincular_larp(text,text), public.cag_app(text) from public, anon, authenticated;
grant execute on function public.cag_canxear(text,text,text), public.cag_recup_ok(text,text), public.cag_larp_sesion(uuid), public.cag_limite(text,text,int,int) to service_role;
grant execute on function public.cag_eu(), public.cag_alta(text), public.cag_novo_recup(), public.cag_codigo(text,text,text), public.cag_vincular_larp(text,text) to authenticated;
grant execute on function public.cag_app(text) to anon, authenticated;
grant all on public.cag_contas, public.cag_apps, public.cag_codigos, public.cag_larp, public.cag_intentos to service_role;
