import { addDays, addYears, daysBetween, maxDate } from "@/domain/calculations/civil-date";
import { dataParaAtingirDias, tempoMilitarDias, tempoTotalDias } from "@/domain/calculations/service-time";
import type { CivilDate } from "@/domain/models/civil-date";
import type { Policial } from "@/domain/models/policial";
import type { ResultadoInatividade } from "@/domain/models/resultados";
import type { RegraInatividade } from "./types";

const FONTES = [{ norma: "LC estadual 1.438/2026", artigo: "art. 1º (art. 17 do DL 260/1970)", url: "https://www.al.sp.gov.br/repositorio/legislacao/lei.complementar/2026/lei.complementar-1438-06.01.2026.html", consultadaEm: "2026-08-18" as CivilDate }];
const diasDeAnosNaReferencia = (reference: CivilDate, years: number) => daysBetween(reference, addYears(reference, years));

const resultado = (args: { regraId: string; regraNome: string; totalNecessario: number; militarNecessario: number; policial: Policial; referencia: CivilDate; avisos?: string[] }): ResultadoInatividade => {
  const totalAtual = tempoTotalDias(args.policial, args.referencia);
  const militarAtual = tempoMilitarDias(args.policial, args.referencia);
  const totalData = dataParaAtingirDias(totalAtual, args.totalNecessario, args.referencia);
  const militarData = dataParaAtingirDias(militarAtual, args.militarNecessario, args.referencia);
  const dataEstimada = maxDate(totalData, militarData);
  const limitante = totalData >= militarData ? "tempo-total" : "atividade-militar";
  return { status: "ESTIMATIVA",
    regraId: args.regraId, regraNome: args.regraNome, dataEstimada, requisitoLimitante: limitante,
    requisitos: [
      { id: "tempo-total", descricao: "Tempo total de serviço", necessarioDias: args.totalNecessario, atualDias: totalAtual, dataAtingimento: totalData },
      { id: "atividade-militar", descricao: "Exercício de atividade de natureza militar", necessarioDias: args.militarNecessario, atualDias: militarAtual, dataAtingimento: militarData }
    ],
    explicacao: ["Foram somados apenas períodos com reconhecimento explícito para cada modalidade de tempo.", `O requisito limitante é ${limitante === "tempo-total" ? "o tempo total" : "a atividade militar"}.`],
    avisos: args.avisos ?? []
  };
};

export const regraGeralAtual: RegraInatividade = {
  id: "pmesp-geral-lc-1438-2026", nome: "Regra geral — LC 1.438/2026", vigenciaInicio: "2026-01-06", fontes: FONTES,
  podeSerAplicada: () => true,
  calcular: (policial, referencia) => resultado({
    regraId: "pmesp-geral-lc-1438-2026", regraNome: "Regra geral — LC 1.438/2026", policial, referencia,
    totalNecessario: diasDeAnosNaReferencia(referencia, 35), militarNecessario: diasDeAnosNaReferencia(referencia, 30),
    avisos: ["Estimativa em dias civis. A Administração deve confirmar averbações, acréscimos legais e a contagem oficial."]
  })
};

/**
 * The 17% component is computable, but the LC 1.438/2026 annex is an image
 * containing the mandatory military-time progression. Do not select it until
 * its rows are transcribed and independently checked against the DOE.
 */
export const regraTransicaoPendente: RegraInatividade = {
  id: "pmesp-transicao-lc-1438-2026-pendente-anexo", nome: "Transição — validação do anexo pendente", vigenciaInicio: "2026-01-06", fontes: FONTES,
  podeSerAplicada: policial => policial.dataIngressoPmesp <= "2019-12-17" && tempoTotalDias(policial, "2020-12-31") < diasDeAnosNaReferencia("2020-12-31", 30),
  calcular: (policial, referencia) => {
    const base = resultado({ regraId: "pmesp-transicao-lc-1438-2026-pendente-anexo", regraNome: "Transição — validação do anexo pendente", policial, referencia,
      totalNecessario: diasDeAnosNaReferencia("2021-01-01", 30), militarNecessario: diasDeAnosNaReferencia(referencia, 25),
      avisos: ["TODO: VALIDAR REGRA JURÍDICA — a tabela do Anexo da LC 1.438/2026 ainda não foi transcrita e validada.", "Este resultado não pode ser usado como estimativa de transição; a data exibida usa apenas o piso de 25 anos militares e não aplica o acréscimo do Anexo."]
    });
    const totalEm2021 = tempoTotalDias(policial, "2021-01-01");
    const faltante = Math.max(0, base.requisitos[0].necessarioDias - totalEm2021);
    const pedagio = Math.ceil(faltante * 0.17);
    return { ...base, status: "VALIDACAO_NECESSARIA", dataEstimada: undefined, requisitoLimitante: undefined, explicacao: [...base.explicacao, `Em 01/01/2021 foram apurados ${faltante} dias faltantes; o acréscimo de 17% corresponde a ${pedagio} dias. Não aplicado à data final enquanto o Anexo não for validado.`] };
  }
};

export const regraDireitoAdquiridoPendente: RegraInatividade = {
  id: "pmesp-direito-adquirido-pendente-validacao", nome: "Direito adquirido — validação necessária", vigenciaInicio: "2026-01-06", fontes: FONTES,
  podeSerAplicada: policial => policial.dataIngressoPmesp <= "2019-12-17" && tempoTotalDias(policial, "2020-12-31") >= diasDeAnosNaReferencia("2020-12-31", 30),
  calcular: (policial, referencia) => {
    const base = regraGeralAtual.calcular(policial, referencia);
    return { ...base, status: "VALIDACAO_NECESSARIA", dataEstimada: undefined, requisitoLimitante: undefined, regraId: "pmesp-direito-adquirido-pendente-validacao", regraNome: "Direito adquirido — validação necessária", avisos: ["TODO: VALIDAR REGRA JURÍDICA — há possível direito adquirido se os requisitos vigentes até 31/12/2019 foram preenchidos. A V1 não substitui esses critérios pela regra geral de 35/30."] };
  }
};

export const selecionarRegra = (policial: Policial): RegraInatividade => {
  if (regraDireitoAdquiridoPendente.podeSerAplicada(policial)) return regraDireitoAdquiridoPendente;
  if (regraTransicaoPendente.podeSerAplicada(policial)) return regraTransicaoPendente;
  return regraGeralAtual;
};
