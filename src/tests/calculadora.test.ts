import { describe, expect, it } from "vitest";
import { calcularCenarios } from "@/domain/calculations/calculadora";
import { criarPeriodoComDias, detectarSobreposicoes, tempoTotalDias } from "@/domain/calculations/service-time";
import { calculateTransitionToll17Percent, elegivelTransicao, requisitoAtividadeMilitar } from "@/domain/rules/sao-paulo/transition-2026";
import { classificarPeriodo } from "@/domain/rules/classificacao-periodos";
import type { PeriodoServico, Policial } from "@/domain/models/policial";

const periodo = (dados: Partial<PeriodoServico> = {}): PeriodoServico => ({ id: crypto.randomUUID(), tipo: "CLT_RGPS", instituicao: "Empresa", inicio: "2010-01-01", fim: "2010-12-31", averbacao: "RECONHECIDO", ...dados });
const policial = (ingresso: string, extras: PeriodoServico[] = []): Policial => ({ dataNascimento: "1980-01-01", dataIngressoPmesp: ingresso as never, dataInicioExercicio: ingresso as never, eventos: [], periodosServico: [periodo({ id: "pmesp", tipo: "PMESP", instituicao: "PMESP", inicio: ingresso as never, fim: undefined }), ...extras] });

describe("períodos, averbação e cenários", () => {
  it("não converte CLT/RGPS em atividade militar", () => expect(classificarPeriodo(periodo(), "ATUAL")).toMatchObject({ contaTempoServico: true, contaAtividadeMilitar: false }));
  it("ignora pendente no atual e inclui no potencial", () => { const p = policial("2015-01-01", [periodo({ inicio: "2010-01-01", fim: "2014-12-31", averbacao: "PENDENTE" })]); const r = calcularCenarios(p, "2026-08-18"); expect(r.potencial.tempo.total.days).toBeGreaterThan(r.atual.tempo.total.days); expect(r.potencial.tempo.militar.days).toBe(r.atual.tempo.militar.days); });
  it("mantém resultados iguais sem pendências", () => { const r = calcularCenarios(policial("2015-01-01", [periodo()]), "2026-08-18"); expect(r.atual.inatividade.dataEstimada).toBe(r.potencial.inatividade.dataEstimada); });
  it("unifica sobrepostos e mantém consecutivos", () => { const a = periodo({ id: "a", inicio: "2010-01-01", fim: "2013-12-31" }); const b = periodo({ id: "b", inicio: "2012-01-01", fim: "2015-12-31" }); const c = periodo({ id: "c", inicio: "2016-01-01", fim: "2016-12-31" }); expect(detectarSobreposicoes([a, b, c])).toHaveLength(1); expect(tempoTotalDias({ ...policial("2020-01-01"), periodosServico: [a, b] }, "2016-01-01")).toBe(2191); });
  it("conta período de um dia", () => expect(tempoTotalDias({ ...policial("2020-01-01"), periodosServico: [periodo({ inicio: "2010-01-01", fim: "2010-01-01" })] }, "2010-01-02")).toBe(1));
  it("conta cada período rápido diretamente pelos dias, sem reconstruir datas", () => { const rapido = criarPeriodoComDias({ id: "rapido", dias: 730, tipo: "CLT_RGPS", averbacao: "PENDENTE" }); const r = calcularCenarios(policial("2015-01-01", [rapido]), "2026-08-18"); expect(rapido.inicio).toBeUndefined(); expect(rapido.fim).toBeUndefined(); expect(r.potencial.tempo.total.days - r.atual.tempo.total.days).toBe(730); expect(r.potencial.tempo.militar.days).toBe(r.atual.tempo.militar.days); });
});

describe("transição do art. 17", () => {
  it("seleciona a transição para ingresso até 17/12/2019", () => { expect(elegivelTransicao(policial("2019-12-17"), "ATUAL")).toBe(true); expect(elegivelTransicao(policial("2019-12-18"), "ATUAL")).toBe(false); });
  it("calcula o adicional de 17% por dias, arredondando para cima", () => { expect(calculateTransitionToll17Percent(100)).toBe(17); expect(calculateTransitionToll17Percent(101)).toBe(18); });
  it("implementa a tabela oficial de 2022 até 2036", () => { expect(requisitoAtividadeMilitar(2022)).toEqual({ anos: 25, meses: 4 }); expect(requisitoAtividadeMilitar(2023)).toEqual({ anos: 25, meses: 8 }); expect(requisitoAtividadeMilitar(2024)).toEqual({ anos: 26, meses: 0 }); expect(requisitoAtividadeMilitar(2025)).toEqual({ anos: 26, meses: 4 }); expect(requisitoAtividadeMilitar(2026)).toEqual({ anos: 26, meses: 8 }); expect(requisitoAtividadeMilitar(2030)).toEqual({ anos: 28, meses: 0 }); expect(requisitoAtividadeMilitar(2035)).toEqual({ anos: 29, meses: 8 }); expect(requisitoAtividadeMilitar(2036)).toEqual({ anos: 30, meses: 0 }); });
});
