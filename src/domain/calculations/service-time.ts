import { addDays, daysBetween, durationBetween } from "./civil-date";
import type { CivilDate } from "@/domain/models/civil-date";
import type { Policial, PeriodoServico } from "@/domain/models/policial";

const periodEnd = (period: PeriodoServico, reference: CivilDate) => period.fim && period.fim < reference ? period.fim : reference;
const count = (periods: readonly PeriodoServico[], reference: CivilDate, key: "contaTempoTotal" | "contaAtividadeMilitar") => periods.filter(p => p[key] === "INCLUIR").reduce((sum, p) => sum + Math.max(0, daysBetween(p.inicio, periodEnd(p, reference))), 0);
export const tempoTotalDias = (policial: Policial, reference: CivilDate) => count(policial.periodosServico, reference, "contaTempoTotal");
export const tempoMilitarDias = (policial: Policial, reference: CivilDate) => count(policial.periodosServico, reference, "contaAtividadeMilitar");
export const dataParaAtingirDias = (atualDias: number, necessarioDias: number, reference: CivilDate): CivilDate => addDays(reference, Math.max(0, necessarioDias - atualDias));
export const duracaoComDias = (dias: number) => durationBetween("2000-01-01", addDays("2000-01-01", dias));
