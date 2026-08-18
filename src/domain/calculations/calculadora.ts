import { calcularLicencasPremio, calcularQuinquenios } from "./marcos";
import { duracaoComDias, tempoMilitarDias, tempoTotalDias } from "./service-time";
import { selecionarRegra } from "@/domain/rules/regras-inatividade";
import type { CivilDate } from "@/domain/models/civil-date";
import type { Policial } from "@/domain/models/policial";

export const calcularSituacao = (policial: Policial, referencia: CivilDate) => ({
  inatividade: selecionarRegra(policial).calcular(policial, referencia),
  tempo: { total: duracaoComDias(tempoTotalDias(policial, referencia)), militar: duracaoComDias(tempoMilitarDias(policial, referencia)) },
  quinquenios: calcularQuinquenios(policial.dataInicioExercicio, referencia),
  licencasPremio: calcularLicencasPremio(policial.dataInicioExercicio, referencia, policial.eventos)
});
