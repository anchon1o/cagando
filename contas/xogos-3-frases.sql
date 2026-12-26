-- Ata tres frases propias por figura, e o carné n.º 1 reservado. Só toca obxectos cag_*.
alter table public.cag_figuras add column frases text[] not null default '{}';

-- texto que se pode amosar a todo o mundo: sen insultos, enderezos nin teléfonos
create function public.cag_texto_ok(t text) returns boolean language sql immutable set search_path to 'public' as $$
  select t !~ '[[:cntrl:]<>]' and t !~* '(https?:|www\.|@|\.(com|es|gal|net|org|app|io)\M)' and regexp_replace(t, '[ .()+-]', '', 'g') !~ '[0-9]{7}'
   and translate(lower(t), 'áéíóúàèòüï', 'aeiouaeoui') !~ '\m(nazis?|hitler|put[ao]s?|putas?|fill[oa]s? de puta|hij[oa]s? de puta|maricon(es)?|maricas?|violar(te)?|violador(es)?|pederastas?|pedofilos?|negratas?|sudacas?|subnormal(es)?|retrasad[oa]s?|pollas?|porno?|follar(te)?|nigg(er|a)s?|fuck(ing)?|cunts?|bitch(es)?|suicidate|matate)\M' $$;

drop function public.cag_figura_pon(int[],int,int,int);
create function public.cag_figura_pon(p_peza int[], p_frases text[], p_x int, p_y int) returns jsonb language plpgsql security definer set search_path to 'public' as $$
declare uid uuid := auth.uid(); s numeric := .17 + (p_y - 1330) / 1970.0 * 1.25; fr text[];
begin
  if not exists(select 1 from cag_contas where id = uid) then return jsonb_build_object('erro','sesion'); end if;
  if p_peza is null or array_ndims(p_peza) <> 1 or cardinality(p_peza) not between 13 and 20 or exists(select 1 from unnest(p_peza) v where v is null or v not between 0 and 40)
     or p_x is null or p_y is null or p_x not between 40 and 4820 or p_y not between 1420 and 3290 or coalesce(cardinality(p_frases), 0) > 3 then return jsonb_build_object('erro','valores'); end if;
  select coalesce(array_agg(btrim(regexp_replace(v, '\s+', ' ', 'g')) order by i), '{}') into fr from unnest(coalesce(p_frases, '{}')) with ordinality q(v, i) where btrim(coalesce(v, '')) <> '';
  if exists(select 1 from unnest(fr) v where length(v) > 60) then return jsonb_build_object('erro','valores'); end if;
  if exists(select 1 from unnest(fr) v where not cag_texto_ok(v)) then return jsonb_build_object('erro','frase'); end if;
  perform pg_advisory_xact_lock(hashtext('cag_figuras'));
  if exists(select 1 from cag_figuras where conta <> uid and not oculta and abs(x - p_x) < 46 * s and abs(y - p_y) < 16 * s) then return jsonb_build_object('erro','ocupado'); end if;
  insert into cag_figuras(conta, peza, frases, x, y) values (uid, p_peza, fr, p_x, p_y)
    on conflict (conta) do update set peza = excluded.peza, frases = excluded.frases, x = excluded.x, y = excluded.y, actualizado = now();
  return jsonb_build_object('ok', true);
end $$;

create or replace function public.cag_figuras_ver() returns jsonb language sql stable security definer set search_path to 'public' as $$
  select coalesce(jsonb_agg(jsonb_build_array(u, a, p, f, x, y)), '[]'::jsonb) from (
    select c.usuario u, c.avatar a, g.peza p, to_jsonb(g.frases) f, g.x, g.y from cag_figuras g join cag_contas c on c.id = g.conta where not g.oculta order by g.actualizado desc limit 400) q $$;

-- o carné n.º 1 pode agochar unha figura (e volvela amosar)
create function public.cag_figura_agocha(p_usuario text, p_oculta boolean) returns jsonb language plpgsql security definer set search_path to 'public' as $$
begin
  if not exists(select 1 from cag_contas where id = auth.uid() and num = 1) then return jsonb_build_object('erro','permiso'); end if;
  update cag_figuras set oculta = coalesce(p_oculta, true) where conta = (select id from cag_contas where usuario = lower(p_usuario));
  return jsonb_build_object('ok', found);
end $$;

create or replace function public.cag_eu() returns jsonb language sql stable security definer set search_path to 'public' as $$
  select coalesce((select jsonb_build_object('usuario', c.usuario, 'num', c.num, 'avatar', c.avatar, 'recuperacion', c.recup_hash is not null,
    'larpeiras', (select l.nome from cag_larp v join larp_contas l using(nome_k) where v.conta = c.id and not v.auto),
    'figura', (select jsonb_build_object('peza', f.peza, 'frases', f.frases, 'x', f.x, 'y', f.y) from cag_figuras f where f.conta = c.id))
    from cag_contas c where c.id = auth.uid()), '{}'::jsonb) $$;

revoke execute on function public.cag_texto_ok(text), public.cag_figura_pon(int[],text[],int,int), public.cag_figura_agocha(text,boolean) from public, anon, authenticated;
grant execute on function public.cag_figura_pon(int[],text[],int,int), public.cag_figura_agocha(text,boolean) to authenticated;
