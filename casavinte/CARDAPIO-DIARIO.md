# Executivo da Casa — atualização
1. Aplique a migração `supabase/migrations/20261129000005_cardapio_diario.sql` no Supabase existente. Não execute novamente o schema inicial em produção.
2. Preserve as variáveis de ambiente. Rode `npm ci`, `npm run typecheck`, `npm run lint` e `npm run build` antes de publicar.
3. Como dono ou gerente, abra Cardápio > Cardápio do dia, escolha a data, carregue, revise e publique as opções.
4. Abra uma comanda e clique no Executivo da Casa (EXE01). Escolha 1–2 proteínas e até 4 acompanhamentos. São inclusos no preço atual. Para pratos diferentes, adicione separadamente. As escolhas ficam na observação do item e aparecem na cozinha.
5. Sem publicação ou se a consulta falhar, somente o executivo fica bloqueado. Os demais produtos usam a consulta original, independente da nova tabela.
6. Teste ausência de proteínas, terceira proteína, quinto acompanhamento, repetição, mudança de dia, persistência entre aparelhos, visualização na cozinha, e venda normal de outros produtos.
7. Os limites são validados na interface; a RPC original não foi alterada. A data segue o fuso local do aparelho. Não foi executado build completo nem teste com banco real nesta revisão.
