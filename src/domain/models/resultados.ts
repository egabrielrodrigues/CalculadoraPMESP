import type { CivilDate, ServiceDuration } from "./civil-date";

export interface RequisitoInatividade {
  id: "tempo-total" | "atividade-militar";
  descricao: string;
  necessarioDias: number;
  atualDias: number;
  dataAtingimento: CivilDate;
}

export interface ResultadoInatividade {
  status: "ESTIMATIVA" | "VALIDACAO_NECESSARIA";
  regraId: string;
  regraNome: string;
  dataEstimada?: CivilDate;
  requisitoLimitante?: RequisitoInatividade["id"];
  requisitos: readonly RequisitoInatividade[];
  explicacao: readonly string[];
  avisos: readonly string[];
  memoriaTransicao?: {
    tempoEmMarcoDias: number;
    faltanteDias: number;
    pedagioDias: number;
    requisitoMilitarAtual: { anos: number; meses: number };
    dataTempo: CivilDate;
    dataMilitar: CivilDate;
  };
}

export interface Quinquenio { numero: number; dataAquisicao: CivilDate; status: "ADQUIRIDO" | "PROXIMO"; percentual?: number; }
export interface LicencaPremio { numeroBloco: number; periodoInicio: CivilDate; periodoFim: CivilDate; diasAdquiridos: 90; diasConvertidos: number; diasUsufruidos: number; saldo: number; status: "ADQUIRIDA" | "EM_ANDAMENTO" | "INTERROMPIDA"; }
export interface ResumoTempo { total: ServiceDuration; militar: ServiceDuration; }
