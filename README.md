# Calculadora de Inatividade PMESP

> Atualização: a transição da LC 1.438/2026 passou a ter motor versionado (`SP-LC-1438-2026`), dois cenários (oficial e simulado), cadastro por vínculo e proteção contra dupla contagem de períodos concomitantes. Veja [as regras jurídicas](docs/regras-juridicas.md), inclusive a limitação sobre o arredondamento do pedágio de 17%.

Aplicação web sem banco de dados para estimar marcos funcionais de policiais militares do Estado de São Paulo. É uma ferramenta informativa: não substitui a contagem oficial da Administração Pública nem orientação jurídica individualizada.

## Estado da V1

O núcleo implementa a separação entre tempo total de serviço e atividade de natureza militar, a regra geral de reserva a pedido, quinquênios e blocos de licença-prêmio sem eventos funcionais. O formulário não persiste nenhum dado pessoal.

### Regras implementadas

- **Regra geral, vigente desde 06/01/2026:** 35 anos de serviço, dos quais 30 de exercício de atividade de natureza militar, conforme o art. 17 do Decreto-Lei estadual 260/1970, com redação da LC estadual 1.438/2026.
- **Quinquênio:** marcos de cinco anos, sem assumir percentual de ATS.
- **Licença-prêmio:** blocos individualizados de cinco anos e 90 dias; a V1 não informa direito financeiro. Quando há evento funcional, não fecha blocos automaticamente.

### Pontos deliberadamente não automatizados

- **Transição da LC 1.438/2026:** a regra é identificada para quem ingressou até 17/12/2019, mas seu resultado é marcado como pendente. O Anexo com a progressão do tempo de atividade militar é uma tabela publicada como imagem e ainda não foi transcrito e validado linha a linha contra o DOE. Não há interpolação ou suposição no código.
- Acréscimos legais, conversão de licença-prêmio em pecúnia, contagem de afastamentos, faltas, sanções, sobreposição de períodos e requisitos de cursos.
- Efeitos da LC 173/2020 e da LC 191/2022: há estrutura de eventos para uma camada histórica, mas não há regra automática sem validação jurídica específica para a PMESP.

## Fontes oficiais consultadas em 18/08/2026

- [LC estadual 1.438/2026 — ALESP](https://www.al.sp.gov.br/repositorio/legislacao/lei.complementar/2026/lei.complementar-1438-06.01.2026.html)
- [Decreto-Lei estadual 260/1970 compilado — ALESP](https://www.al.sp.gov.br/repositorio/legislacao/decreto.lei/1970/compilacao-decreto.lei-260-29.05.1970.html)
- [Lei federal 13.954/2019 — Planalto](https://www.planalto.gov.br/ccivil_03/_ato2019-2022/2019/lei/l13954.htm)
- [LC estadual 1.020/2007 — ALESP](https://www.al.sp.gov.br/repositorio/legislacao/lei.complementar/2007/lei.complementar-1020-23.10.2007.html)

## Arquitetura

```text
src/
  app/                    # apresentação Next.js
  domain/
    models/               # tipos do domínio
    calculations/         # funções puras de datas e marcos
    rules/                # regras versionadas e fontes legais
  tests/                  # testes unitários do motor
```

Datas são strings ISO civis (`YYYY-MM-DD`) e os cálculos usam UTC apenas como mecanismo de calendário, nunca timestamps de eventos. Não há conversão de meses em 30 dias ou de anos em 365 dias.

## Executar

Requer Node.js 22 ou superior.

```bash
npm install
npm run dev
```

```bash
npm run lint
npm test
npm run build
```

O projeto é estático e compatível com deploy na Vercel após a instalação das dependências. Antes de publicar, a tabela anexa da regra de transição e toda regra histórica pendente devem ser conferidas por fonte oficial e revisão jurídica.
