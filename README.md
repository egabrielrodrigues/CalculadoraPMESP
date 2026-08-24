# Calculadora de Inatividade PMESP

Aplicação informativa para estimar marcos de transferência para a reserva remunerada da PMESP. Não substitui a contagem oficial da Administração Pública nem orientação jurídica individualizada.

O motor `SP-LC-1438-2026` implementa a regra geral e a transição do art. 17 do Decreto-Lei 260/1970, conforme a LC 1.438/2026. Ele mantém separados o tempo de serviço e a atividade de natureza militar, cadastra vínculos anteriores por datas e evita dupla contagem de períodos concomitantes.

Há dois resultados:

- **Cenário atual:** somente vínculos reconhecidos/averbados.
- **Cenário potencial:** também inclui vínculos pendentes, sempre identificado como simulação condicionada à averbação.

O tempo anterior pode ser informado de duas formas: na **consulta rápida**, por anos, meses e dias aproximados; ou pelo **cadastro detalhado**, vínculo a vínculo com datas. A consulta rápida é convertida internamente em período civil anterior ao ingresso somente para a estimativa e nunca é classificada como atividade militar.

Consulte [as regras jurídicas](docs/regras-juridicas.md), inclusive a regra de arredondamento atualmente adotada para o adicional de 17%.

## Executar

Requer Node.js 22 ou superior.

```bash
npm install
npm run dev
```

```bash
npm test
npm run lint
npm run build
```
