# Regras jurídicas implementadas

## Base normativa

O ruleset `SP-LC-1438-2026` segue a LC estadual 1.438/2026 e o art. 17 do Decreto-Lei estadual 260/1970, em texto compilado. A regra geral exige 35 anos de serviço e, no mínimo, 30 anos de exercício de atividade de natureza militar. Os §§ 3º e 4º vetados não são usados, e não há limite artificial de dez anos para RGPS/RPPS.

Para ingresso até 17/12/2019 que não completou 30 anos de serviço até 31/12/2020, o motor seleciona a transição. Em 01/01/2021 apura o tempo de serviço reconhecível, calcula os dias faltantes até 30 anos e aplica 17% somente sobre esse saldo. O arredondamento adotado é para cima (`Math.ceil`), isolado em `calculateTransitionToll17Percent`; esse detalhe requer validação jurídica humana antes de uso institucional.

O requisito de atividade militar da transição é isolado na tabela oficial: 25 anos e 4 meses em 2022, mais quatro meses por ano até 29 anos e 8 meses em 2035, e 30 anos a partir de 2036. A primeira data válida é a maior entre a data de tempo de serviço e a de atividade militar; essa regra é apresentada como requisito limitante.

## Períodos anteriores e averbação

Cada vínculo possui instituição, tipo, data inicial, data final e situação `RECONHECIDO` ou `PENDENTE`. RGPS/RPPS reconhecido pode compor tempo de serviço conforme o art. 51, mas não é automaticamente atividade de natureza militar.

A tela também oferece consulta rápida por anos, meses e dias. Ela cria apenas uma representação técnica de período civil anterior ao ingresso para alimentar a mesma simulação; não substitui documentos e não permite inferir atividade militar. O cadastro detalhado deve ser preferido quando houver datas dos vínculos.

- **Cenário atual:** usa PMESP e períodos reconhecidos/averbados.
- **Cenário potencial:** também usa os períodos pendentes; é explicitamente uma simulação condicionada à averbação, nunca direito adquirido ou data definitiva.

Os intervalos são tratados como datas civis ISO, com calendário real e anos bissextos. Intervalos sobrepostos são unidos antes da soma, portanto seus dias nunca são contados duas vezes; a interface também aponta a sobreposição ao usuário.

Fontes prioritárias: ALESP — [LC 1.438/2026](https://www.al.sp.gov.br/repositorio/legislacao/lei.complementar/2026/lei.complementar-1438-06.01.2026.html) e [DL 260/1970 compilado](https://www.al.sp.gov.br/repositorio/legislacao/decreto.lei/1970/compilacao-decreto.lei-260-29.05.1970.html).

Nota de vigência: a fonte oficial da LC 1.438/2026 registra os §§ 3º e 4º como vetados. Consequentemente, o motor não aplica o limite de dez anos descrito em versões legislativas anteriores nem usa esses dispositivos como regra vigente.
