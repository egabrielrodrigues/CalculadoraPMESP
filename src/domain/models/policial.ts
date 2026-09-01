import type { CivilDate } from "./civil-date";

/** Facts supplied by the user. Legal effects are defined by the rules layer. */
export type TipoPeriodoServico = "PMESP" | "OUTRA_INSTITUICAO_MILITAR" | "INSTITUICAO_POLICIAL" | "CLT_RGPS" | "SERVICO_PUBLICO_RPPS" | "OUTRO";
/** A period only becomes part of the official count after recognition/averbação. */
export type SituacaoAverbacao = "RECONHECIDO" | "PENDENTE";

export interface PeriodoServico {
  id: string;
  tipo: TipoPeriodoServico;
  instituicao: string;
  /** Datas são informadas somente no cadastro detalhado. */
  inicio?: CivilDate;
  fim?: CivilDate;
  /** Quantidade já conhecida, informada no cadastro rápido. Não representa datas. */
  dias?: number;
  /** Determinação administrativa já reconhecida para este período. */
  averbacao: SituacaoAverbacao;
  /** Optional note supplied for a detailed prior-service record. */
  observacao?: string;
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
