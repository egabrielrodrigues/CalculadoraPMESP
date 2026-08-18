import { describe, expect, it } from "vitest";
import { calcularTransicao2026, calculateTransitionToll17Percent, elegivelTransicao, requisitoAtividadeMilitar } from "@/domain/rules/sao-paulo/transition-2026";
import { classificarPeriodo } from "@/domain/rules/classificacao-periodos";
import { detectarSobreposicoes, tempoTotalDias } from "@/domain/calculations/service-time";
import type { PeriodoServico, Policial } from "@/domain/models/policial";

const periodo = (dados: Partial<PeriodoServico>): PeriodoServico => ({ id: crypto.randomUUID(), tipo: "CLT_RGPS", instituicao: "Empresa", inicio: "2010-01-01", fim: "2010-12-31", averbacao: "CONFIRMADO", ...dados });
const policial = (ingresso: string, extras: PeriodoServico[] = []): Policial => ({ dataNascimento: "1980-01-01", dataIngressoPmesp: ingresso as never, dataInicioExercicio: ingresso as never, eventos: [], periodosServico: [periodo({ id: "pmesp", tipo: "PMESP", instituicao: "PMESP", inicio: ingresso as never, fim: undefined, averbacao: "CONFIRMADO" }), ...extras] });

describe("transição do art. 17", () => {
  it("aceita ingresso exatamente em 17/12/2019 e rejeita 18/12/2019", () => { expect(elegivelTransicao(policial("2019-12-17"), "OFICIAL")).toBe(true); expect(elegivelTransicao(policial("2019-12-18"), "OFICIAL")).toBe(false); });
  it("distingue quem completou e quem não completou 30 anos até 31/12/2020", () => { expect(elegivelTransicao(policial("1990-12-31"), "OFICIAL")).toBe(false); expect(elegivelTransicao(policial("1991-01-01"), "OFICIAL")).toBe(true); });
  it("isola o arredondamento do pedágio de 17%", () => { expect(calculateTransitionToll17Percent(100)).toBe(17); expect(calculateTransitionToll17Percent(101)).toBe(18); });
  it("representa a tabela anual de 2022 a 2036", () => { expect(requisitoAtividadeMilitar(2022)).toEqual({ anos: 25, meses: 4 }); expect(requisitoAtividadeMilitar(2023)).toEqual({ anos: 25, meses: 8 }); expect(requisitoAtividadeMilitar(2024)).toEqual({ anos: 26, meses: 0 }); expect(requisitoAtividadeMilitar(2025)).toEqual({ anos: 26, meses: 4 }); expect(requisitoAtividadeMilitar(2026)).toEqual({ anos: 26, meses: 8 }); expect(requisitoAtividadeMilitar(2027)).toEqual({ anos: 27, meses: 0 }); expect(requisitoAtividadeMilitar(2036)).toEqual({ anos: 30, meses: 0 }); });
  it("aplica o marco de 01/01/2021 e encontra requisito militar futuro", () => { const resultado = calcularTransicao2026(policial("2010-01-01", [periodo({ tipo: "OUTRA_INSTITUICAO_MILITAR", inicio: "1980-01-01", fim: "2009-12-31" })]), "2026-08-18", "OFICIAL"); expect(resultado.memoriaTransicao?.tempoEmMarcoDias).toBeGreaterThan(0); expect(resultado.requisitos[1].dataAtingimento >= "2026-08-18").toBe(true); });
});

describe("períodos e cenários", () => {
  it("não converte CLT/RPPS em atividade militar", () => { expect(classificarPeriodo(periodo({ tipo: "CLT_RGPS" }), "OFICIAL").contaAtividadeMilitar).toBe(false); expect(classificarPeriodo(periodo({ tipo: "SERVICO_PUBLICO_RPPS" }), "OFICIAL").contaTempoServico).toBe(true); });
  it("considera outra instituição militar como atividade", () => expect(classificarPeriodo(periodo({ tipo: "OUTRA_INSTITUICAO_MILITAR" }), "OFICIAL").contaAtividadeMilitar).toBe(true));
  it("separa confirmado, não confirmado e não averbado", () => { expect(classificarPeriodo(periodo({ averbacao: "NAO_CONFIRMADO" }), "OFICIAL").contaTempoServico).toBe(false); expect(classificarPeriodo(periodo({ averbacao: "NAO_CONFIRMADO" }), "SIMULADO").contaTempoServico).toBe(true); expect(classificarPeriodo(periodo({ averbacao: "NAO_AVERBADO" }), "SIMULADO").contaTempoServico).toBe(false); });
  it("detecta e não duplica períodos concomitantes", () => { const a = periodo({ id: "a", inicio: "2010-01-01", fim: "2013-12-31" }); const b = periodo({ id: "b", inicio: "2012-01-01", fim: "2015-12-31" }); expect(detectarSobreposicoes([a, b])).toHaveLength(1); expect(tempoTotalDias({ ...policial("2020-01-01", [a, b]), periodosServico: [a, b] }, "2016-01-01")).toBe(2191); });
  it("aceita períodos consecutivos sem sobreposição", () => { const a = periodo({ id: "a", fim: "2010-12-31" }); const b = periodo({ id: "b", inicio: "2011-01-01" }); expect(detectarSobreposicoes([a, b])).toHaveLength(0); });
  it("trata nenhum tempo anterior e múltiplas empresas", () => { expect(tempoTotalDias(policial("2020-01-01"), "2021-01-01")).toBeGreaterThan(0); const a = periodo({ id: "a", inicio: "2008-01-01", fim: "2008-12-31" }); const b = periodo({ id: "b", inicio: "2009-01-01", fim: "2009-12-31" }); expect(tempoTotalDias({ ...policial("2020-01-01"), periodosServico: [a, b] }, "2010-01-01")).toBe(731); });
});
