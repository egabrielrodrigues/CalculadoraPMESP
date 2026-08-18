import type { CivilDate } from "./civil-date";

export type TipoTempoServico = "PMESP" | "OUTRA_INSTITUICAO_MILITAR" | "SERVICO_PUBLICO" | "RGPS" | "OUTRO";
export type EfeitoContagem = "INCLUIR" | "EXCLUIR" | "PENDENTE_VALIDACAO";

export interface PeriodoServico {
  id: string;
  tipo: TipoTempoServico;
  inicio: CivilDate;
  fim?: CivilDate;
  /** Determinação administrativa já reconhecida para este período. */
  contaTempoTotal: EfeitoContagem;
  contaAtividadeMilitar: EfeitoContagem;
  origem: "INGRESSO" | "AVERBACAO";
}

export interface EventoContagem {
  id: string;
  inicio: CivilDate;
  fim: CivilDate;
  categoria: "AFASTAMENTO" | "LICENCA" | "FALTA" | "SANCAO" | "OUTRO";
  efeito: "SEM_EFEITO_CONFIGURADO" | "SUSPENDE_LICENCA_PREMIO" | "INTERROMPE_LICENCA_PREMIO";
  fundamento?: string;
}

export interface Policial {
  dataNascimento: CivilDate;
  dataIngressoPmesp: CivilDate;
  dataInicioExercicio: CivilDate;
  periodosServico: readonly PeriodoServico[];
  eventos: readonly EventoContagem[];
}
