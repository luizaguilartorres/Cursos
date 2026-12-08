import test from "node:test";
import assert from "node:assert/strict";
import { adicionar, inicial, lerColecao, marcar } from "./cartoes.ts";

test("cria um cartão com novo ID e mantém a coleção de origem", () => {
  const nova = adicionar(inicial, " React ", " Componentes ");
  assert.equal(inicial.cartoes.length, 3);
  assert.deepEqual(nova.cartoes.at(-1), { id: 4, pergunta: "React", resposta: "Componentes" });
});

test("rejeita texto vazio e títulos acima do limite", () => {
  assert.throws(() => adicionar(inicial, " ", "resposta"));
  assert.throws(() => adicionar(inicial, "a".repeat(121), "resposta"));
});

test("marca uma única vez e ignora IDs ausentes", () => {
  const revisada = marcar(inicial, 2);
  assert.deepEqual(revisada.revisados, [2]);
  assert.equal(marcar(revisada, 999), revisada);
  assert.equal(marcar(revisada, 2), revisada);
});

test("restaura a coleção gravada e detecta registros inválidos", () => {
  const revisada = marcar(inicial, 1);
  assert.deepEqual(lerColecao(JSON.stringify(revisada)), revisada);
  assert.throws(() => lerColecao('{"cartoes":[],"revisados":[]}'));
  assert.equal(lerColecao(null), inicial);
});
