import type { PeriodoServico } from "@/domain/models/policial";

export type CenarioCalculo = "OFICIAL" | "SIMULADO";
export interface ClassificacaoPeriodo { contaTempoServico: boolean; contaAtividadeMilitar: boolean; motivo: string; }

/** Vetoed §§ 3º and 4º of LC 1.438/2026 are intentionally not applied. */
export const classificarPeriodo = (periodo: PeriodoServico, cenario: CenarioCalculo): ClassificacaoPeriodo => {
  if (periodo.averbacao === "NAO_AVERBADO") return { contaTempoServico: false, contaAtividadeMilitar: false, motivo: "Período ainda não averbado: não integra este cálculo." };
  if (cenario === "OFICIAL" && periodo.averbacao !== "CONFIRMADO") return { contaTempoServico: false, contaAtividadeMilitar: false, motivo: "Período não confirmado: excluído do cenário oficial." };
  if (periodo.tipo === "PMESP") return { contaTempoServico: true, contaAtividadeMilitar: true, motivo: "Exercício na PMESP." };
  if (periodo.tipo === "OUTRA_INSTITUICAO_MILITAR") return { contaTempoServico: true, contaAtividadeMilitar: true, motivo: "Atividade em outra instituição militar, considerada nesta regra." };
  if (periodo.tipo === "CLT_RGPS" || periodo.tipo === "SERVICO_PUBLICO_RPPS") return { contaTempoServico: true, contaAtividadeMilitar: false, motivo: "Pode contar como tempo de serviço se reconhecido; não é atividade militar automaticamente." };
  return { contaTempoServico: false, contaAtividadeMilitar: false, motivo: "Tipo sem efeito automático nesta versão; validar juridicamente." };
};
