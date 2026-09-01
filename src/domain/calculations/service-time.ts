import { addDays, compareDates, daysBetween, durationBetween } from "./civil-date";
import { classificarPeriodo, type CenarioCalculo } from "@/domain/rules/classificacao-periodos";
import type { CivilDate } from "@/domain/models/civil-date";
import type { PeriodoServico, Policial } from "@/domain/models/policial";

export interface Intervalo { inicio: CivilDate; fim: CivilDate; }
export interface Sobreposicao { primeiroId: string; segundoId: string; inicio: CivilDate; fim: CivilDate; }

const fimExclusivo = (periodo: PeriodoServico, referencia: CivilDate): CivilDate => !periodo.fim ? referencia : compareDates(periodo.fim, referencia) < 0 ? addDays(periodo.fim, 1) : referencia;
const intervalos = (periodos: readonly PeriodoServico[], referencia: CivilDate, cenario: CenarioCalculo, requisito: "tempoServico" | "atividadeMilitar") => periodos.flatMap(periodo => {
  if (!periodo.inicio) return [];
  const classificacao = classificarPeriodo(periodo, cenario);
  if (!(requisito === "tempoServico" ? classificacao.contaTempoServico : classificacao.contaAtividadeMilitar)) return [];
  const fim = fimExclusivo(periodo, referencia);
  return compareDates(fim, periodo.inicio) > 0 ? [{ inicio: periodo.inicio, fim }] : [];
});
export const unificarIntervalos = (itens: readonly Intervalo[]): readonly Intervalo[] => [...itens].sort((a, b) => compareDates(a.inicio, b.inicio)).reduce<Intervalo[]>((resultado, atual) => {
  const ultimo = resultado.at(-1);
  if (!ultimo || compareDates(atual.inicio, ultimo.fim) > 0) resultado.push({ ...atual });
  else if (compareDates(atual.fim, ultimo.fim) > 0) ultimo.fim = atual.fim;
  return resultado;
}, []);
export const detectarSobreposicoes = (periodos: readonly PeriodoServico[]): readonly Sobreposicao[] => {
  const resultado: Sobreposicao[] = [];
  for (let i = 0; i < periodos.length; i++) for (let j = i + 1; j < periodos.length; j++) {
    const a = periodos[i]; const b = periodos[j]; if (!a.inicio || !a.fim || !b.inicio || !b.fim) continue;
    const inicio = compareDates(a.inicio, b.inicio) > 0 ? a.inicio : b.inicio; const fim = compareDates(a.fim, b.fim) < 0 ? a.fim : b.fim;
    if (compareDates(inicio, fim) <= 0) resultado.push({ primeiroId: a.id, segundoId: b.id, inicio, fim });
  }
  return resultado;
};
const contar = (policial: Policial, referencia: CivilDate, cenario: CenarioCalculo, requisito: "tempoServico" | "atividadeMilitar") => {
  const porDatas = unificarIntervalos(intervalos(policial.periodosServico, referencia, cenario, requisito)).reduce((soma, item) => soma + daysBetween(item.inicio, item.fim), 0);
  const informados = policial.periodosServico.reduce((soma, periodo) => {
    if (periodo.inicio || !Number.isInteger(periodo.dias) || (periodo.dias ?? 0) < 0) return soma;
    const classificacao = classificarPeriodo(periodo, cenario);
    const conta = requisito === "tempoServico" ? classificacao.contaTempoServico : classificacao.contaAtividadeMilitar;
    return conta ? soma + (periodo.dias ?? 0) : soma;
  }, 0);
  return porDatas + informados;
};
export const tempoTotalDias = (policial: Policial, referencia: CivilDate, cenario: CenarioCalculo = "ATUAL") => contar(policial, referencia, cenario, "tempoServico");
export const tempoMilitarDias = (policial: Policial, referencia: CivilDate, cenario: CenarioCalculo = "ATUAL") => contar(policial, referencia, cenario, "atividadeMilitar");
/**
 * Counts only periods whose position in time is known. Quick-entry periods
 * contain a duration, not dates, so they cannot be projected into a past
 * legal milestone.
 */
const contarHistorico = (policial: Policial, referencia: CivilDate, cenario: CenarioCalculo, requisito: "tempoServico" | "atividadeMilitar") =>
  unificarIntervalos(intervalos(policial.periodosServico, referencia, cenario, requisito)).reduce((soma, item) => soma + daysBetween(item.inicio, item.fim), 0);
export const tempoTotalHistoricoDias = (policial: Policial, referencia: CivilDate, cenario: CenarioCalculo = "ATUAL") => contarHistorico(policial, referencia, cenario, "tempoServico");
export const tempoMilitarHistoricoDias = (policial: Policial, referencia: CivilDate, cenario: CenarioCalculo = "ATUAL") => contarHistorico(policial, referencia, cenario, "atividadeMilitar");
export const dataParaAtingirDias = (atualDias: number, necessarioDias: number, referencia: CivilDate): CivilDate => addDays(referencia, Math.max(0, necessarioDias - atualDias));
export const duracaoComDias = (dias: number) => durationBetween("2000-01-01", addDays("2000-01-01", dias));

/** Creates a quick-entry period without inventing a date range. */
export const criarPeriodoComDias = (dados: {
  id: string; dias: number; tipo: PeriodoServico["tipo"]; averbacao: PeriodoServico["averbacao"]; instituicao?: string;
}): PeriodoServico => ({
  id: dados.id,
  dias: dados.dias,
  tipo: dados.tipo,
  averbacao: dados.averbacao,
  instituicao: dados.instituicao ?? "Tempo anterior informado no cadastro rápido",
  observacao: "Cadastro rápido: quantidade de dias informada pelo usuário.",
});
