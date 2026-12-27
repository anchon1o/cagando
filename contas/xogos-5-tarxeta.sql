-- avatar propio (cara) e cargo editable do carné. Aplicado como migración cag_cara_cargo
alter table public.cag_contas add column if not exists cara smallint[], add column if not exists cargo text check (length(cargo) between 1 and 30);
-- funcións: cag_eu (engade cargo, alta e cara), cag_cara(int[]), cag_cargo(text)
-- logros: aplicado como migración cag_logros. Columnas feitos (jsonb: a apps, d días, u último día) e convidou (uuid);
-- funcións cag_feitos(text[],int), cag_convidado(text), cag_seguinte(); cag_eu devolve xogos, dias e convidados
