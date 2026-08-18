import { addYears, daysBetween, maxDate } from "@/domain/calculations/civil-date";
import { dataParaAtingirDias, tempoMilitarDias, tempoTotalDias } from "@/domain/calculations/service-time";
import { calcularTransicao2026, elegivelTransicao } from "./sao-paulo/transition-2026";
import type { CenarioCalculo } from "./classificacao-periodos";
import type { CivilDate } from "@/domain/models/civil-date";
import type { Policial } from "@/domain/models/policial";
import type { ResultadoInatividade } from "@/domain/models/resultados";
import type { RegraInatividade } from "./types";

const FONTES = [{ norma: "LC estadual 1.438/2026", artigo: "art. 1º (art. 17 do DL 260/1970)", url: "https://www.al.sp.gov.br/repositorio/legislacao/lei.complementar/2026/lei.complementar-1438-06.01.2026.html", consultadaEm: "2026-08-18" as CivilDate }];
const diasDeAnos = (referencia: CivilDate, anos: number) => daysBetween(referencia, addYears(referencia, anos));
const geral = (policial: Policial, referencia: CivilDate, cenario: CenarioCalculo): ResultadoInatividade => {
  const total = tempoTotalDias(policial, referencia, cenario); const militar = tempoMilitarDias(policial, referencia, cenario);
  const necessarioTotal = diasDeAnos(referencia, 35); const necessarioMilitar = diasDeAnos(referencia, 30);
  const dataTempo = dataParaAtingirDias(total, necessarioTotal, referencia); const dataMilitar = dataParaAtingirDias(militar, necessarioMilitar, referencia);
  const dataEstimada = maxDate(dataTempo, dataMilitar); const requisitoLimitante = dataTempo >= dataMilitar ? "tempo-total" : "atividade-militar";
  return { status: "ESTIMATIVA", regraId: "SP-LC-1438-2026-GERAL", regraNome: "Regra geral — LC 1.438/2026", dataEstimada, requisitoLimitante,
    requisitos: [{ id: "tempo-total", descricao: "Tempo de serviço", necessarioDias: necessarioTotal, atualDias: total, dataAtingimento: dataTempo }, { id: "atividade-militar", descricao: "Atividade de natureza militar", necessarioDias: necessarioMilitar, atualDias: militar, dataAtingimento: dataMilitar }],
    explicacao: ["Foram unificados períodos concomitantes para impedir dupla contagem.", "RGPS/RPPS reconhecido não é considerado automaticamente como atividade militar."], avisos: [] };
};
export const regraGeralAtual: RegraInatividade = { id: "SP-LC-1438-2026-GERAL", nome: "Regra geral — LC 1.438/2026", vigenciaInicio: "2026-01-07", fontes: FONTES, podeSerAplicada: () => true, calcular: (policial, referencia) => geral(policial, referencia, "OFICIAL") };
export const selecionarRegra = (policial: Policial, cenario: CenarioCalculo = "OFICIAL") => ({ calcular: (referencia: CivilDate) => elegivelTransicao(policial, cenario) ? calcularTransicao2026(policial, referencia, cenario) : geral(policial, referencia, cenario) });
