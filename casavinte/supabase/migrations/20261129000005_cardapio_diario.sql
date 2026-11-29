create table public.cardapio_diario (
  dia date primary key,
  proteinas text[] not null check (cardinality(proteinas) > 0),
  acompanhamentos text[] not null
);
alter table public.cardapio_diario enable row level security;
revoke all on public.cardapio_diario from anon, public;
grant select, insert, update on public.cardapio_diario to authenticated;
create policy diario_ler on public.cardapio_diario for select to authenticated using (sou_equipe());
create policy diario_inserir on public.cardapio_diario for insert to authenticated with check (tenho_papel('dono','gerente'));
create policy diario_editar on public.cardapio_diario for update to authenticated using (tenho_papel('dono','gerente')) with check (tenho_papel('dono','gerente'));
do $$ begin
  if exists (select 1 from pg_publication where pubname = 'supabase_realtime') then
    alter publication supabase_realtime add table public.cardapio_diario;
  end if;
end $$;
