-- Carné (número e foto) e figuras do Belén. Só toca obxectos cag_* das contas de Cagando.
alter table public.cag_contas add column num int generated always as identity, add column avatar smallint check (avatar between 0 and 199);
create table public.cag_figuras(
  conta uuid primary key references public.cag_contas(id) on delete cascade,
  peza smallint[] not null, frase smallint not null default 0, x smallint not null, y smallint not null,
  oculta boolean not null default false, actualizado timestamptz not null default now());
create index cag_figuras_a on public.cag_figuras(actualizado desc);
alter table public.cag_figuras enable row level security;
revoke all on public.cag_figuras from anon, authenticated;
grant all on public.cag_figuras to service_role;

-- nomes que non se admiten (enteiros ou entre puntos, guións e números)
create function public.cag_nome_ok() returns trigger language plpgsql set search_path to 'public' as $$
begin
  if new.usuario ~ '(^|[_.0-9-])(admin|administrador|cagando|moderador|soporte|nazi|hitler|puta|puto|putas|maricon|marica|violador|pederasta|pedofilo|negrata|nigger|nigga|sudaca|subnormal|retrasado|polla|porn|porno|sexo|follar|fuck|cunt|bitch)([_.0-9-]|$)' then raise exception 'nome'; end if;
  return new;
end $$;
create trigger cag_nome_ok before insert or update of usuario on public.cag_contas for each row execute function public.cag_nome_ok();

create or replace function public.cag_eu() returns jsonb language sql stable security definer set search_path to 'public' as $$
  select coalesce((select jsonb_build_object('usuario', c.usuario, 'num', c.num, 'avatar', c.avatar, 'recuperacion', c.recup_hash is not null,
    'larpeiras', (select l.nome from cag_larp v join larp_contas l using(nome_k) where v.conta = c.id and not v.auto),
    'figura', (select jsonb_build_object('peza', f.peza, 'frase', f.frase, 'x', f.x, 'y', f.y) from cag_figuras f where f.conta = c.id))
    from cag_contas c where c.id = auth.uid()), '{}'::jsonb) $$;

create or replace function public.cag_alta(p_usuario text) returns jsonb language plpgsql security definer set search_path to 'public' as $$
declare u text := lower(btrim(coalesce(p_usuario,''))); uid uuid := auth.uid();
begin
  if uid is null then return jsonb_build_object('erro','sesion'); end if;
  if exists(select 1 from cag_contas where id = uid) then return cag_eu(); end if;
  if u !~ '^[a-z0-9]+([_.-][a-z0-9]+)*$' or length(u) not between 3 and 20 then return jsonb_build_object('erro','formato'); end if;
  if exists(select 1 from auth.users where email = u || '@contas.cagar.vercel.app' and id <> uid) then return jsonb_build_object('erro','ocupado'); end if;
  begin insert into cag_contas(id, usuario) values (uid, u);
  exception when unique_violation or raise_exception then return jsonb_build_object('erro','ocupado'); end;
  return cag_eu();
end $$;

create function public.cag_avatar(p_n int) returns jsonb language plpgsql security definer set search_path to 'public' as $$
begin
  if p_n is null or p_n not between 0 and 199 then return jsonb_build_object('erro','valores'); end if;
  update cag_contas set avatar = p_n where id = auth.uid();
  return cag_eu();
end $$;

-- pór ou mover a figura propia: unha por conta
create function public.cag_figura_pon(p_peza int[], p_frase int, p_x int, p_y int) returns jsonb language plpgsql security definer set search_path to 'public' as $$
declare uid uuid := auth.uid(); s numeric := .17 + (p_y - 1330) / 1970.0 * 1.25;
begin
  if not exists(select 1 from cag_contas where id = uid) then return jsonb_build_object('erro','sesion'); end if;
  if p_peza is null or array_ndims(p_peza) <> 1 or cardinality(p_peza) not between 13 and 20 or exists(select 1 from unnest(p_peza) v where v is null or v not between 0 and 40)
     or p_frase is null or p_frase not between 0 and 60 or p_x is null or p_y is null or p_x not between 40 and 4820 or p_y not between 1420 and 3290 then return jsonb_build_object('erro','valores'); end if;
  perform pg_advisory_xact_lock(hashtext('cag_figuras'));
  if exists(select 1 from cag_figuras where conta <> uid and not oculta and abs(x - p_x) < 46 * s and abs(y - p_y) < 16 * s) then return jsonb_build_object('erro','ocupado'); end if;
  insert into cag_figuras(conta, peza, frase, x, y) values (uid, p_peza, p_frase, p_x, p_y)
    on conflict (conta) do update set peza = excluded.peza, frase = excluded.frase, x = excluded.x, y = excluded.y, actualizado = now();
  return jsonb_build_object('ok', true);
end $$;

create function public.cag_figuras_ver() returns jsonb language sql stable security definer set search_path to 'public' as $$
  select coalesce(jsonb_agg(jsonb_build_array(u, a, p, f, x, y)), '[]'::jsonb) from (
    select c.usuario u, c.avatar a, g.peza p, g.frase f, g.x, g.y from cag_figuras g join cag_contas c on c.id = g.conta where not g.oculta order by g.actualizado desc limit 400) q $$;

revoke execute on function public.cag_nome_ok(), public.cag_avatar(int), public.cag_figura_pon(int[],int,int,int), public.cag_figuras_ver() from public, anon, authenticated;
grant execute on function public.cag_avatar(int), public.cag_figura_pon(int[],int,int,int) to authenticated;
grant execute on function public.cag_figuras_ver() to anon, authenticated;
