export type Cartao = { id: number; pergunta: string; resposta: string };
export type Colecao = { cartoes: Cartao[]; revisados: number[] };

export const inicial: Colecao = {
  cartoes: [
    { id: 1, pergunta: "O que o CSS controla?", resposta: "A apresentação da interface, como cores, espaçamento e layout." },
    { id: 2, pergunta: "Qual é o papel de uma API?", resposta: "Ela define como partes de um sistema pedem e trocam dados." },
    { id: 3, pergunta: "O que SELECT faz no SQL?", resposta: "Consulta as linhas e colunas escolhidas no banco de dados." },
  ],
  revisados: [],
};

function validaTexto(valor: unknown, limite: number): valor is string {
  return typeof valor === "string" && valor.trim().length > 0 && valor.length <= limite;
}

function eCartao(valor: unknown): valor is Cartao {
  if (typeof valor !== "object" || valor === null) return false;
  const item = valor as Record<string, unknown>;
  return typeof item.id === "number" && Number.isSafeInteger(item.id) && item.id > 0
    && validaTexto(item.pergunta, 120) && validaTexto(item.resposta, 240);
}

export function lerColecao(texto: string | null): Colecao {
  if (texto === null) return inicial;
  const dados: unknown = JSON.parse(texto);
  if (typeof dados === "object" && dados !== null && "cartoes" in dados && "revisados" in dados &&
      Array.isArray(dados.cartoes) && dados.cartoes.length && dados.cartoes.every(eCartao) &&
      Array.isArray(dados.revisados)) {
    const cartoes = dados.cartoes as Cartao[];
    const ids = new Set(cartoes.map(item => item.id));
    if (ids.size !== cartoes.length) throw Error("IDs duplicados.");
    return {
      cartoes,
      revisados: [...new Set(dados.revisados.filter((id): id is number => typeof id === "number" && ids.has(id)))],
    };
  }
  throw Error("Coleção inválida.");
}

export function adicionar(colecao: Colecao, pergunta: string, resposta: string): Colecao {
  pergunta = pergunta.trim();
  resposta = resposta.trim();
  if (!validaTexto(pergunta, 120) || !validaTexto(resposta, 240)) {
    throw Error("Escreva uma pergunta de até 120 caracteres e uma resposta de até 240.");
  }
  const maior = colecao.cartoes.reduce((id, cartao) => Math.max(id, cartao.id), 0);
  if (maior === Number.MAX_SAFE_INTEGER) throw Error("Limite de cartões atingido.");
  return { ...colecao, cartoes: [...colecao.cartoes, { id: maior + 1, pergunta, resposta }] };
}

export function marcar(colecao: Colecao, id: number): Colecao {
  if (colecao.revisados.includes(id) || !colecao.cartoes.some(cartao => cartao.id === id)) return colecao;
  return { ...colecao, revisados: [...colecao.revisados, id] };
}
