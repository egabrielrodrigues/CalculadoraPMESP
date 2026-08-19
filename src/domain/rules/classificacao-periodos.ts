import type { PeriodoServico } from "@/domain/models/policial";

export type CenarioCalculo = "ATUAL" | "POTENCIAL";
export interface ClassificacaoPeriodo { contaTempoServico: boolean; contaAtividadeMilitar: boolean; motivo: string; }

/** Vetoed §§ 3º and 4º of LC 1.438/2026 are intentionally not applied. */
export const classificarPeriodo = (periodo: PeriodoServico, cenario: CenarioCalculo): ClassificacaoPeriodo => {
  if (cenario === "ATUAL" && periodo.averbacao === "PENDENTE") return { contaTempoServico: false, contaAtividadeMilitar: false, motivo: "Ainda não está averbado: não integra o cenário atual." };
  if (periodo.tipo === "PMESP") return { contaTempoServico: true, contaAtividadeMilitar: true, motivo: "Exercício na PMESP." };
  if (periodo.tipo === "OUTRA_INSTITUICAO_MILITAR") return { contaTempoServico: true, contaAtividadeMilitar: true, motivo: "Atividade em outra instituição militar, considerada nesta regra." };
  if (periodo.tipo === "CLT_RGPS" || periodo.tipo === "SERVICO_PUBLICO_RPPS") return { contaTempoServico: true, contaAtividadeMilitar: false, motivo: "Conta somente como tempo de serviço neste cenário; não é atividade militar." };
  return { contaTempoServico: false, contaAtividadeMilitar: false, motivo: "Tipo sem efeito automático nesta versão; validar juridicamente." };
};
