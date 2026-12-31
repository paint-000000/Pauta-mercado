/* GERADO POR scripts/atualizar.ts — NÃO EDITE À MÃO.

   Este arquivo é o retrato do mercado na última rodada do robô. Ele
   é versionado de propósito: o histórico do git vira o histórico do
   que o site mostrou, e dá para responder "o que estava na tela no
   dia X" sem guardar banco nenhum. */
import type { Manifesto } from "@/lib/fontes/tipos";

export const MERCADO: Manifesto = {
  "rodadoEm": "2026-12-31T01:51:40.973Z",
  "fontes": [
    {
      "nome": "Banco Central",
      "ok": true
    },
    {
      "nome": "B3 (brapi)",
      "ok": false,
      "erro": "BRAPI_TOKEN ausente — cotações de ações e do Ibovespa não foram atualizadas. Registre-se grátis em brapi.dev e adicione o token nos secrets do repositório."
    }
  ],
  "dados": {
    "selic": {
      "id": "selic",
      "valor": 13.75,
      "variacao": 0,
      "variacaoPct": 0,
      "apuradoEm": "2026-12-30T12:00:00-03:00",
      "fonte": {
        "nome": "Banco Central",
        "url": "https://www.bcb.gov.br",
        "publicadoEm": "2026-12-30T12:00:00-03:00"
      },
      "serie": [
        13.75,
        13.75,
        13.75,
        13.75,
        13.75,
        13.75,
        13.75,
        13.75,
        13.75,
        13.75,
        13.75,
        13.75,
        13.75,
        13.75,
        13.75,
        13.75,
        13.75,
        13.75,
        13.75,
        13.75,
        13.75,
        13.75,
        13.75,
        13.75,
        13.75,
        13.75,
        13.75,
        13.75,
        13.75,
        13.75
      ],
      "estado": "mantido"
    },
    "ipca": {
      "id": "ipca",
      "valor": 4.82,
      "variacao": 0.1900000000000004,
      "variacaoPct": 4.1036717062635075,
      "apuradoEm": "2026-11-01T12:00:00-03:00",
      "fonte": {
        "nome": "Banco Central",
        "url": "https://www.bcb.gov.br",
        "publicadoEm": "2026-11-01T12:00:00-03:00"
      },
      "serie": [
        4.76,
        4.87,
        4.83,
        4.56,
        5.06,
        5.48,
        5.53,
        5.32,
        5.35,
        5.23,
        5.13,
        5.17,
        4.68,
        4.46,
        4.26,
        4.44,
        3.81,
        4.14,
        4.39,
        4.72,
        4.64,
        4.44,
        4.22,
        4.58,
        4.63,
        4.82
      ],
      "estado": "mantido"
    },
    "dolar": {
      "id": "dolar",
      "valor": 5.6768,
      "variacao": -0.0029000000000003467,
      "variacaoPct": -0.051059034808182586,
      "apuradoEm": "2026-12-30T12:00:00-03:00",
      "fonte": {
        "nome": "Banco Central",
        "url": "https://www.bcb.gov.br",
        "publicadoEm": "2026-12-30T12:00:00-03:00"
      },
      "serie": [
        5.7851,
        5.8102,
        5.8889,
        5.9708,
        5.8573,
        5.8825,
        5.7446,
        5.543,
        5.5501,
        5.5686,
        5.5912,
        5.6065,
        5.6934,
        5.6706,
        5.7726,
        5.6853,
        5.7344,
        5.7407,
        5.7686,
        5.7868,
        5.7691,
        5.7256,
        5.6807,
        5.6759,
        5.6635,
        5.6568,
        5.6779,
        5.6691,
        5.6797,
        5.6768
      ],
      "estado": "novo"
    }
  }
};
