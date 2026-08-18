import type { Policial } from "@/domain/models/policial";
import type { ResultadoInatividade } from "@/domain/models/resultados";
import type { CivilDate } from "@/domain/models/civil-date";

export interface FonteLegal { norma: string; artigo: string; url: string; consultadaEm: CivilDate; }
export interface RegraInatividade { id: string; nome: string; vigenciaInicio: CivilDate; fontes: readonly FonteLegal[]; podeSerAplicada(policial: Policial): boolean; calcular(policial: Policial, referencia: CivilDate): ResultadoInatividade; }
