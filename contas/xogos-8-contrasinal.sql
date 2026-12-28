-- 28-12: fóra as chaves. A conta di se ten contrasinal posto (as contas nacen cun ao chou que ninguén coñece).
-- Aplicado como migración cag_contrasinal_posto: columna cag_contas.contrasinal, función cag_contrasinal_posto() e campo 'contrasinal' en cag_eu().
alter table public.cag_contas add column if not exists contrasinal boolean not null default false;
