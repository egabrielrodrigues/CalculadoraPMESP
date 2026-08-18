import { calcularLicencasPremio, calcularQuinquenios } from "./marcos";
import { duracaoComDias, tempoMilitarDias, tempoTotalDias } from "./service-time";
import { selecionarRegra } from "@/domain/rules/regras-inatividade";
import type { CenarioCalculo } from "@/domain/rules/classificacao-periodos";
import type { CivilDate } from "@/domain/models/civil-date";
import type { Policial } from "@/domain/models/policial";

export const calcularSituacao = (policial: Policial, referencia: CivilDate, cenario: CenarioCalculo = "OFICIAL") => ({
  inatividade: selecionarRegra(policial, cenario).calcular(referencia),
  tempo: { total: duracaoComDias(tempoTotalDias(policial, referencia, cenario)), militar: duracaoComDias(tempoMilitarDias(policial, referencia, cenario)) },
  quinquenios: calcularQuinquenios(policial.dataInicioExercicio, referencia),
  licencasPremio: calcularLicencasPremio(policial.dataInicioExercicio, referencia, policial.eventos)
});
