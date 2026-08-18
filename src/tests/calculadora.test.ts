import { describe, expect, it } from "vitest";
import { calcularSituacao } from "@/domain/calculations/calculadora";
import { regraGeralAtual, selecionarRegra } from "@/domain/rules/regras-inatividade";
import type { Policial } from "@/domain/models/policial";

const policial = (ingresso: string, extras: Policial["periodosServico"] = []): Policial => ({
  dataNascimento: "1985-01-01", dataIngressoPmesp: ingresso, dataInicioExercicio: ingresso, eventos: [],
  periodosServico: [{ id: "pmesp", tipo: "PMESP", inicio: ingresso, contaTempoTotal: "INCLUIR", contaAtividadeMilitar: "INCLUIR", origem: "INGRESSO" }, ...extras]
});

describe("motor de cálculo PMESP", () => {
  it("calcula a regra geral sem tempo anterior", () => {
    const result = regraGeralAtual.calcular(policial("2020-01-01"), "2026-01-01");
    expect(result.regraId).toBe("pmesp-geral-lc-1438-2026");
    expect(result.requisitoLimitante).toBe("tempo-total");
  });

  it("não confunde averbação de RGPS com atividade militar", () => {
    const anterior = { id: "rgps", tipo: "RGPS" as const, inicio: "2010-01-01", fim: "2020-01-01", contaTempoTotal: "INCLUIR" as const, contaAtividadeMilitar: "EXCLUIR" as const, origem: "AVERBACAO" as const };
    const result = regraGeralAtual.calcular(policial("2020-01-01", [anterior]), "2026-01-01");
    expect(result.requisitos[0].atualDias).toBeGreaterThan(result.requisitos[1].atualDias);
    expect(result.requisitoLimitante).toBe("atividade-militar");
  });

  it("separa regra de transição da regra geral", () => {
    expect(selecionarRegra(policial("2019-12-17")).id).toContain("transicao");
    expect(selecionarRegra(policial("2019-12-18")).id).toBe("pmesp-geral-lc-1438-2026");
  });

  it("marca o resultado de transição como pendente do anexo, sem inventar a tabela", () => {
    const result = calcularSituacao(policial("2010-01-01"), "2026-01-01");
    expect(result.inatividade.avisos.some(aviso => aviso.includes("TODO: VALIDAR REGRA JURÍDICA"))).toBe(true);
  });

  it("emite quinquênios e blocos de licença-prêmio de modo independente", () => {
    const result = calcularSituacao(policial("2010-01-01"), "2021-01-02");
    expect(result.quinquenios.filter(item => item.status === "ADQUIRIDO")).toHaveLength(2);
    expect(result.licencasPremio.filter(item => item.status === "ADQUIRIDA")).toHaveLength(2);
  });

  it("não calcula licença-prêmio definitiva na presença de eventos funcionais", () => {
    const input = policial("2010-01-01");
    const result = calcularSituacao({ ...input, eventos: [{ id: "evento", inicio: "2012-01-01", fim: "2012-01-02", categoria: "LICENCA", efeito: "SUSPENDE_LICENCA_PREMIO" }] }, "2021-01-02");
    expect(result.licencasPremio).toHaveLength(0);
  });
});
