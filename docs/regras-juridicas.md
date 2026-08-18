# Regras jurídicas implementadas

## Ruleset `SP-LC-1438-2026`

Vigência registrada: 07/01/2026. A transição do art. 17 do Decreto-Lei estadual 260/1970 é selecionada quando o ingresso na PMESP ocorreu até 17/12/2019 e o usuário não tinha 30 anos de serviço em 31/12/2020.

O motor mantém dois contadores independentes: em 01/01/2021 apura o tempo de serviço, os dias faltantes para 30 anos e o acréscimo de 17%; para atividade militar procura a primeira data em que o tempo alcança o requisito anual, crescente de 25 anos e 4 meses em 2022 até 30 anos em 2036. O resultado é a maior das duas datas. Períodos concomitantes são unificados antes da soma.

No cenário oficial entram somente períodos confirmados. O cenário simulado também inclui os não confirmados e é marcado como hipótese. Períodos não averbados não são incluídos automaticamente. CLT/RGPS e RPPS confirmados podem compor tempo de serviço, mas não são automaticamente classificados como atividade de natureza militar. Os §§ 3º e 4º vetados da LC 1.438/2026 não são usados.

`calculateTransitionToll17Percent` usa arredondamento para cima, isolado e testado. A decisão deve ser validada com fonte jurídica definitiva antes de uso institucional. Não se aplicou qualquer arredondamento do art. 52 do DL 260 à reserva a pedido.

Fontes prioritárias: ALESP (DL 260/1970 compilado e LC 1.438/2026) e Planalto (DL 667/1969 e Lei 13.954/2019).
