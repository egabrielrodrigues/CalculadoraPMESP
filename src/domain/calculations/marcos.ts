import { addYears, compareDates } from "./civil-date";
import type { CivilDate } from "@/domain/models/civil-date";
import type { EventoContagem } from "@/domain/models/policial";
import type { LicencaPremio, Quinquenio } from "@/domain/models/resultados";

export const calcularQuinquenios = (inicio: CivilDate, referencia: CivilDate): readonly Quinquenio[] => {
  const result: Quinquenio[] = [];
  for (let numero = 1; ; numero++) {
    const dataAquisicao = addYears(inicio, numero * 5);
    result.push({ numero, dataAquisicao, status: compareDates(dataAquisicao, referencia) <= 0 ? "ADQUIRIDO" : "PROXIMO" });
    if (compareDates(dataAquisicao, referencia) > 0) return result;
  }
};

/**
 * V1 intentionally issues only uninterrupted blocks. LC 1.020/2007 has
 * suspension/interruption exceptions; events are modelled but their complete
 * legal processing remains pending validation.
 */
export const calcularLicencasPremio = (inicio: CivilDate, referencia: CivilDate, eventos: readonly EventoContagem[]): readonly LicencaPremio[] => {
  if (eventos.length) return [];
  const blocks: LicencaPremio[] = [];
  for (let numero = 1; ; numero++) {
    const periodoInicio = addYears(inicio, (numero - 1) * 5);
    const periodoFim = addYears(inicio, numero * 5);
    if (compareDates(periodoInicio, referencia) > 0) return blocks;
    if (compareDates(periodoFim, referencia) > 0) {
      blocks.push({ numeroBloco: numero, periodoInicio, periodoFim, diasAdquiridos: 90, diasConvertidos: 0, diasUsufruidos: 0, saldo: 0, status: "EM_ANDAMENTO" });
      return blocks;
    }
    blocks.push({ numeroBloco: numero, periodoInicio, periodoFim, diasAdquiridos: 90, diasConvertidos: 0, diasUsufruidos: 0, saldo: 90, status: "ADQUIRIDA" });
  }
};
