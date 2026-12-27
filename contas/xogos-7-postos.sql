create or replace function public.cag_postos(p_conta uuid) returns jsonb language sql stable security definer set search_path to 'public' as $$
with c as (select lower(usuario) u, (creado at time zone 'Europe/Madrid')::date d from cag_contas where id=p_conta),
r as (
  select 'atas' j, date '2026-12-25' + dia - 1 dia, nome, puntos::float8 v from atas_ranking
  union all select 'avp', dia, nome, case when modalidade='aim' then -valor else valor end from avp_reto
  union all select 'chis', dia, nome, puntos from chis_scores
  union all select 'chv'||coalesce(variante,''), dia, nome, tantos from chv_reto
  union all select 'con', data, alias, puntos*1e8 - coalesce(tempo_ms,0) from con_ranking_diario
  union all select 'dimp', dia, nome, puntos from dimp_ranking
  union all select 'eb'||track_key, day, name, -time from eb_results where kind='daily'
  union all select 'epos', dia, nome, botes*1e4 + coalesce(distancia,0) from epos_ranking where modo='dia'
  union all select 'fer', dia, alcume, puntos from fer_reto
  union all select 'fut', dia, nome, puntos from futbolas_reto
  union all select 'inv', day, name, score from inv_scores where variant='reto'
  union all select 'lbf', dia, nome, -tempo_ms from lbf_diario
  union all select 'pip', dia, nome, puntos from pip_ranking where modo='dia'
  union all select 'pt', dia, nome, puntos from pt_reto
  union all select 'qx', dia, nome, -tempo from qx_reto
  union all select 'ruc', dia, nome, puntos from ruc_reto
  union all select 'toupa', dia, nome, puntos from toupa_reto
  union all select 'xaq', dia, nome, -puntos from xaq_reto
  union all select 'mm', dia, nome, -tempo from mm_reto
  union all select 'cal'||s.n, (s.created_at at time zone 'Europe/Madrid')::date, p.name, s.score from cal_results s join cal_players p using(uid)
  union all select 'imp'||s.reto, (s.created_at at time zone 'Europe/Madrid')::date, p.alias, s.points from imp_scores s join imp_players p using(device)),
b as (select r.j, r.dia, lower(btrim(r.nome)) n, max(r.v) v from r, c where r.dia >= c.d and r.nome is not null group by 1,2,3),
k as (select b.*, rank() over (partition by j,dia order by v desc) p, count(*) over (partition by j,dia) t from b),
m as (select k.* from k, c where k.n=c.u or (length(k.n)>=8 and starts_with(c.u,k.n)))
select jsonb_build_object('retos', count(*), 'primeiros', count(*) filter (where p=1 and t>1 and dia < (now() at time zone 'Europe/Madrid')::date)) from m $$;
revoke execute on function public.cag_postos(uuid) from public, anon, authenticated;
