import { addDays, addMonths, addYears, daysBetween, maxDate } from "@/domain/calculations/civil-date";
import { duracaoComDias, tempoMilitarDias, tempoTotalDias, tempoTotalHistoricoDias } from "@/domain/calculations/service-time";
import type { CivilDate } from "@/domain/models/civil-date";
import type { Policial } from "@/domain/models/policial";
import type { ResultadoInatividade } from "@/domain/models/resultados";
import type { CenarioCalculo } from "../classificacao-periodos";

export const RULESET_TRANSICAO_2026 = { id: "SP-LC-1438-2026", effectiveDate: "2026-01-07" as CivilDate };
const MARCO_TRANSICAO = "2021-01-01" as CivilDate;
const ANOS_SERVICO = daysBetween(MARCO_TRANSICAO, addYears(MARCO_TRANSICAO, 30));

export const requisitoAtividadeMilitar = (ano: number) => {
  const meses = Math.min(60, Math.max(0, ano - 2021) * 4);
  return { anos: 25 + Math.floor(meses / 12), meses: meses % 12 };
};
/**
 * TODO: VALIDAR REGRA JURÍDICA. Until an authoritative rounding source is
 * incorporated, the toll is rounded upward: any fractional day preserves the
 * burden instead of using Math.round().
 */
export const calculateTransitionToll17Percent = (diasFaltantes: number): number => Math.ceil(diasFaltantes * 0.17);
const TRINTA_ANOS_EM_2020 = daysBetween("1990-12-31", "2020-12-31");
export const elegivelTransicao = (policial: Policial, cenario: CenarioCalculo) => policial.dataIngressoPmesp <= "2019-12-17" && tempoTotalHistoricoDias(policial, "2020-12-31", cenario) < TRINTA_ANOS_EM_2020;

const requisitoMilitarDiasNaData = (data: CivilDate) => {
  const { anos, meses } = requisitoAtividadeMilitar(Number(data.slice(0, 4)));
  const base = "2000-01-01" as CivilDate;
  return daysBetween(base, addMonths(addYears(base, anos), meses));
};
export const dataCumprimentoAtividadeMilitar = (policial: Policial, referencia: CivilDate, cenario: CenarioCalculo): CivilDate => {
  for (let data = referencia, dias = 0; dias < 50_000; data = addDays(data, 1), dias++) {
    if (tempoMilitarDias(policial, data, cenario) >= requisitoMilitarDiasNaData(data)) return data;
  }
  throw new Error("Não foi possível projetar o requisito militar em 50.000 dias.");
};
export const calcularTransicao2026 = (policial: Policial, referencia: CivilDate, cenario: CenarioCalculo): ResultadoInatividade => {
  const em2021 = tempoTotalHistoricoDias(policial, MARCO_TRANSICAO, cenario);
  const faltante = Math.max(0, ANOS_SERVICO - em2021);
  const pedagio = calculateTransitionToll17Percent(faltante);
  const dataTempo = addDays(MARCO_TRANSICAO, faltante + pedagio);
  const dataMilitar = dataCumprimentoAtividadeMilitar(policial, referencia, cenario);
  const dataEstimada = maxDate(dataTempo, dataMilitar);
  const limitante = dataTempo >= dataMilitar ? "tempo-total" : "atividade-militar";
  const atualReconhecido = tempoTotalDias(policial, referencia, "ATUAL");
  const atualSimulado = tempoTotalDias(policial, referencia, "POTENCIAL");
  const atualMilitar = tempoMilitarDias(policial, referencia, cenario);
  const requisitoAtual = requisitoAtividadeMilitar(Number(referencia.slice(0, 4)));
  return { status: "ESTIMATIVA", regraId: RULESET_TRANSICAO_2026.id, regraNome: "Regra de transição — art. 17 do DL 260/1970", dataEstimada, requisitoLimitante: limitante,
    requisitos: [
      { id: "tempo-total", descricao: "Tempo de serviço", necessarioDias: ANOS_SERVICO + pedagio, atualDias: tempoTotalDias(policial, referencia, cenario), dataAtingimento: dataTempo },
      { id: "atividade-militar", descricao: "Atividade de natureza militar", necessarioDias: requisitoMilitarDiasNaData(referencia), atualDias: atualMilitar, dataAtingimento: dataMilitar }
    ],
    memoriaTransicao: { tempoEmMarcoDias: em2021, tempoAdicionalSimuladoDias: Math.max(0, atualSimulado - atualReconhecido), tempoAtualReconhecidoDias: atualReconhecido, tempoAtualSimuladoDias: atualSimulado, faltanteDias: faltante, pedagioDias: pedagio, requisitoMilitarAtual: requisitoAtual, dataTempo, dataMilitar },
    explicacao: ["Os requisitos de tempo de serviço e atividade de natureza militar foram calculados separadamente.", `Em 01/01/2021 havia ${duracaoComDias(em2021).years} anos de tempo reconhecido; o acréscimo de 17% foi calculado sobre os dias faltantes.`],
    avisos: ["TODO: VALIDAR REGRA JURÍDICA — o arredondamento do acréscimo de 17% está isolado e usa arredondamento para cima provisoriamente."] };
};
