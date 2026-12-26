import test from "node:test";
import assert from "node:assert/strict";
import { createRequire } from "node:module";

const require = createRequire(import.meta.url);
const { DESAFIOS } = require("../desafios.js");
const {
  estadoPiloto,
  dataEmSaoPaulo,
  criarRodada,
  responder,
  textoCompartilhar,
} = require("../app.js");

test("antes da estreia não libera desafio e conta os dias", () => {
  const estado = estadoPiloto("2026-12-26");
  assert.equal(estado.fase, "antes");
  assert.equal(estado.diasParaEstreia, 9);
  assert.equal(estado.liberados, 0);
});

test("04/01/2027 é o desafio #001", () => {
  const estado = estadoPiloto("2027-01-04");
  assert.equal(estado.fase, "durante");
  assert.equal(estado.indiceDoDia, 0);
  assert.equal(estado.liberados, 1);
});

test("17/01/2027 é o desafio #014 com todos liberados", () => {
  const estado = estadoPiloto("2027-01-17");
  assert.equal(estado.fase, "durante");
  assert.equal(estado.indiceDoDia, 13);
  assert.equal(estado.liberados, 14);
});

test("depois do piloto vira arquivo com os 14 liberados", () => {
  const estado = estadoPiloto("2027-01-18");
  assert.equal(estado.fase, "depois");
  assert.equal(estado.liberados, 14);
});

test("data usa o fuso de São Paulo", () => {
  // 2027-01-04T02:30Z ainda é 03/01 em São Paulo (UTC-3).
  assert.equal(dataEmSaoPaulo(new Date("2027-01-04T02:30:00Z")), "2027-01-03");
  assert.equal(dataEmSaoPaulo(new Date("2027-01-04T03:30:00Z")), "2027-01-04");
});

test("são 14 fichas íntegras, cada uma com uma opção correta", () => {
  assert.equal(DESAFIOS.length, 14);
  DESAFIOS.forEach((desafio, i) => {
    assert.equal(desafio.id, i + 1);
    assert.ok(desafio.erro.length > 0, `erro #${desafio.id}`);
    assert.equal(desafio.opcoes.length, 3, `opções #${desafio.id}`);
    assert.equal(
      desafio.opcoes.filter((opcao) => opcao.correta).length,
      1,
      `uma correta #${desafio.id}`,
    );
    assert.ok(desafio.pista.length > 0, `pista #${desafio.id}`);
    assert.ok(desafio.prova.length > 0, `prova #${desafio.id}`);
    assert.ok(desafio.regra.length > 0, `regra #${desafio.id}`);
  });
});

test("acerto de primeira encerra vencendo", () => {
  const desafio = DESAFIOS[0];
  const correta = desafio.opcoes.findIndex((opcao) => opcao.correta);
  const rodada = responder(criarRodada(desafio), correta);
  assert.equal(rodada.encerrada, true);
  assert.equal(rodada.venceu, true);
  assert.deepEqual(rodada.tentativas, [true]);
});

test("erro mostra pista e acerto na segunda vence", () => {
  const desafio = DESAFIOS[0];
  const correta = desafio.opcoes.findIndex((opcao) => opcao.correta);
  const errada = desafio.opcoes.findIndex((opcao) => !opcao.correta);
  let rodada = responder(criarRodada(desafio), errada);
  assert.equal(rodada.encerrada, false);
  assert.equal(rodada.pistaVisivel, true);
  rodada = responder(rodada, correta);
  assert.equal(rodada.encerrada, true);
  assert.equal(rodada.venceu, true);
  assert.deepEqual(rodada.tentativas, [false, true]);
});

test("dois erros encerram sem vencer e repetir opção não consome tentativa", () => {
  const desafio = DESAFIOS[0];
  const erradas = desafio.opcoes
    .map((opcao, i) => (opcao.correta ? null : i))
    .filter((i) => i !== null);
  let rodada = responder(criarRodada(desafio), erradas[0]);
  rodada = responder(rodada, erradas[0]);
  assert.deepEqual(rodada.tentativas, [false]);
  rodada = responder(rodada, erradas[1]);
  assert.equal(rodada.encerrada, true);
  assert.equal(rodada.venceu, false);
  const depois = responder(rodada, 0);
  assert.deepEqual(depois.tentativas, [false, false]);
});

test("compartilhar nunca entrega a resposta", () => {
  for (const desafio of DESAFIOS) {
    for (const tentativas of [[true], [false, true], [false, false]]) {
      const texto = textoCompartilhar(desafio, tentativas);
      assert.ok(texto.includes("desafio.mathlabeducação.com.br"));
      assert.ok(
        !texto.includes(desafio.respostaOculta),
        `spoiler no #${desafio.id}: ${texto}`,
      );
    }
  }
});

test("compartilhar tem o formato combinado", () => {
  assert.equal(
    textoCompartilhar(DESAFIOS[0], [false, true]),
    "Erro do Dia MathLab #001\n🟥🟩\nAcertei na 2ª. E você?\ndesafio.mathlabeducação.com.br",
  );
  assert.equal(
    textoCompartilhar(DESAFIOS[13], [false, false]),
    "Erro do Dia MathLab #014\n🟥🟥\nHoje o erro me pegou. E você?\ndesafio.mathlabeducação.com.br",
  );
});
