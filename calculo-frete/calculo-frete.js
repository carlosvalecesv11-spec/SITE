/* =====================================================================
   Cálculo de frete do Ateliê Criativa (fica na Cloudflare, de graça)

   O site manda o CEP da cliente e o tamanho dos pacotes. Este programa
   pergunta ao Melhor Envio quanto custa e quanto tempo leva, e devolve
   as opções (PAC, SEDEX, Jadlog...).

   A chave do Melhor Envio fica guardada SÓ na Cloudflare, nunca no site.

   Na Cloudflare, em Settings > Variables and Secrets, cadastre:
     MELHOR_ENVIO_CHAVE  (tipo Secret) → a chave gerada no Melhor Envio
     EMAIL_CONTATO       (tipo Text)   → o e-mail da conta do Melhor Envio
   Passo a passo completo: COMO-EDITAR.md, parte "Frete calculado".
   ===================================================================== */

// Sites que podem usar este cálculo
const SITES_PERMITIDOS = [
  'https://carlosvalecesv11-spec.github.io',
  'http://localhost:8765',
];

const ENDERECO_MELHOR_ENVIO = 'https://melhorenvio.com.br/api/v2/me/shipment/calculate';

function cabecalhos(origem) {
  return {
    'Access-Control-Allow-Origin': SITES_PERMITIDOS.includes(origem) ? origem : SITES_PERMITIDOS[0],
    'Access-Control-Allow-Methods': 'POST, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type',
    'Access-Control-Max-Age': '86400',
    'Vary': 'Origin',
    'Content-Type': 'application/json; charset=utf-8',
  };
}

function responder(dados, status, origem) {
  return new Response(JSON.stringify(dados), { status: status, headers: cabecalhos(origem) });
}

function soNumeros(texto) {
  return String(texto || '').replace(/\D/g, '');
}

// Número dentro de um limite (evita valores estranhos)
function limitar(valor, minimo, maximo, padrao) {
  const n = Number(valor);
  if (!isFinite(n) || n <= 0) return padrao;
  return Math.min(maximo, Math.max(minimo, n));
}

export default {
  async fetch(pedido, ambiente) {
    const origem = pedido.headers.get('Origin') || '';

    if (pedido.method === 'OPTIONS') return new Response(null, { status: 204, headers: cabecalhos(origem) });
    if (pedido.method !== 'POST') return responder({ erro: 'Use POST.' }, 405, origem);
    if (!SITES_PERMITIDOS.includes(origem)) return responder({ erro: 'Site não permitido.' }, 403, origem);
    if (!ambiente.MELHOR_ENVIO_CHAVE) return responder({ erro: 'Falta cadastrar a chave do Melhor Envio na Cloudflare.' }, 500, origem);

    let dados;
    try { dados = await pedido.json(); } catch (e) { return responder({ erro: 'Pedido inválido.' }, 400, origem); }

    const de = soNumeros(dados.de);
    const para = soNumeros(dados.para);
    if (de.length !== 8 || para.length !== 8) return responder({ erro: 'CEP inválido.' }, 400, origem);

    const itens = Array.isArray(dados.itens) ? dados.itens.slice(0, 30) : [];
    if (!itens.length) return responder({ erro: 'Sacola vazia.' }, 400, origem);

    // Medidas em centímetros, peso em gramas (o Melhor Envio usa quilos)
    const produtos = itens.map(function (item, i) {
      return {
        id: String(i + 1),
        width: limitar(item.largura, 11, 100, 15),
        height: limitar(item.altura, 2, 100, 6),
        length: limitar(item.comprimento, 16, 100, 20),
        weight: limitar(item.peso, 10, 30000, 300) / 1000,
        insurance_value: limitar(item.valor, 0, 10000, 0),
        quantity: Math.round(limitar(item.quantidade, 1, 99, 1)),
      };
    });

    let resposta;
    try {
      resposta = await fetch(ENDERECO_MELHOR_ENVIO, {
        method: 'POST',
        headers: {
          'Accept': 'application/json',
          'Content-Type': 'application/json',
          'Authorization': 'Bearer ' + ambiente.MELHOR_ENVIO_CHAVE,
          'User-Agent': 'Atelie Criativa (' + (ambiente.EMAIL_CONTATO || 'site') + ')',
        },
        body: JSON.stringify({
          from: { postal_code: de },
          to: { postal_code: para },
          products: produtos,
          options: { receipt: false, own_hand: false },
        }),
      });
    } catch (e) {
      return responder({ erro: 'Não consegui falar com o Melhor Envio.' }, 502, origem);
    }

    if (!resposta.ok) {
      const motivo = resposta.status === 401 ? 'A chave do Melhor Envio está errada ou venceu.' : 'O Melhor Envio não respondeu (' + resposta.status + ').';
      return responder({ erro: motivo }, 502, origem);
    }

    const lista = await resposta.json();
    const opcoes = (Array.isArray(lista) ? lista : [])
      .filter(function (s) { return s && !s.error && (s.custom_price || s.price); })
      .map(function (s) {
        return {
          servico: String(s.name || '').replace(/^\./, ''),
          empresa: s.company && s.company.name ? s.company.name : '',
          valor: Number(s.custom_price || s.price),
          dias: Number(s.custom_delivery_time || s.delivery_time) || null,
        };
      })
      .filter(function (o) { return isFinite(o.valor) && o.valor >= 0; })
      .sort(function (a, b) { return a.valor - b.valor; });

    return responder({ opcoes: opcoes }, 200, origem);
  },
};
