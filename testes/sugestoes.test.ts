import { test } from "node:test";
import assert from "node:assert/strict";
import { DADOS } from "../data/dados.ts";
import {
  comecePorAqui,
  gerarSugestoes,
  rotuloDemanda,
  textoDoPlano,
} from "../lib/sugestoes.ts";

const idsDemandas = new Set(DADOS.demandas.map((d) => d.id));

test("toda atividade aponta para demandas que existem", () => {
  for (const atividade of DADOS.atividades) {
    for (const id of atividade.demandas) {
      assert.ok(idsDemandas.has(id), `${atividade.id} usa demanda desconhecida: ${id}`);
    }
  }
});

test("ids de atividades e demandas não se repetem", () => {
  const atividades = DADOS.atividades.map((a) => a.id);
  assert.equal(new Set(atividades).size, atividades.length);
  const demandas = DADOS.demandas.map((d) => d.id);
  assert.equal(new Set(demandas).size, demandas.length);
});

test("toda atividade e toda demanda trazem pelo menos uma dica", () => {
  for (const item of [...DADOS.atividades, ...DADOS.demandas]) {
    const total = (item.dicas.energia?.length ?? 0) + (item.dicas.adaptacao?.length ?? 0);
    assert.ok(total > 0, `${item.id} sem dica`);
  }
});

test("o mapa enxerga o corpo e também o emocional e o social", () => {
  for (const id of ["medo_piorar", "dormi_mal", "sem_ajuda", "vergonha_ajuda"]) {
    assert.ok(idsDemandas.has(id), `falta a demanda ${id}`);
  }
});

test("sugestões juntam atividade e demandas sem repetir", () => {
  const sugestoes = gerarSugestoes("banho", ["em_pe_prolongado", "abaixar_agachar"]);
  for (const pilar of ["energia", "adaptacao"] as const) {
    assert.equal(new Set(sugestoes[pilar]).size, sugestoes[pilar].length);
    assert.ok(sugestoes[pilar].length > 0);
  }
  assert.ok(sugestoes.adaptacao.some((s) => s.includes("cadeira ou banco de banho")));
});

test("atividade personalizada usa só as demandas marcadas", () => {
  const sugestoes = gerarSugestoes("personalizada", ["carregar_peso"]);
  assert.ok(sugestoes.energia.length > 0);
  assert.ok(sugestoes.adaptacao.some((s) => s.includes("carrinho")));
});

test("sem atividade e sem demanda não há sugestão", () => {
  const sugestoes = gerarSugestoes(null, []);
  assert.deepEqual(sugestoes, { energia: [], adaptacao: [] });
});

test("demanda desconhecida não quebra o motor", () => {
  const sugestoes = gerarSugestoes(null, ["nao_existe"]);
  assert.deepEqual(sugestoes, { energia: [], adaptacao: [] });
  assert.equal(rotuloDemanda("nao_existe"), "nao_existe");
});

test("rótulo da demanda sai em português", () => {
  assert.equal(rotuloDemanda("em_pe_prolongado"), "Ficar muito tempo em pé");
});

test("comece por aqui traz no máximo três, sem repetir", () => {
  const sugestoes = gerarSugestoes("limpar_casa", [
    "abaixar_agachar",
    "movimentos_repetitivos",
    "fadiga_rapida",
  ]);
  const tres = comecePorAqui(sugestoes);
  assert.equal(tres.length, 3);
  assert.equal(new Set(tres).size, 3);
});

test("comece por aqui devolve o que houver quando há menos de três", () => {
  assert.deepEqual(comecePorAqui({ energia: ["a"], adaptacao: [] }), ["a"]);
  assert.deepEqual(comecePorAqui({ energia: [], adaptacao: [] }), []);
});

test("texto do plano traz atividade, demandas, sinais de alerta e aviso", () => {
  const texto = textoDoPlano([
    {
      nome: "Tomar banho",
      demandas: ["Ficar muito tempo em pé"],
      sugestoes: gerarSugestoes("banho", ["em_pe_prolongado"]),
    },
  ]);
  assert.ok(texto.includes("MEU PLANO DO DIA"));
  assert.ok(texto.includes("TOMAR BANHO"));
  assert.ok(texto.includes("O que pesa: Ficar muito tempo em pé"));
  for (const sinal of DADOS.atencaoClinica.sinaisDeAlerta) {
    assert.ok(texto.includes(sinal), `faltou o sinal de alerta: ${sinal}`);
  }
  assert.ok(texto.includes(DADOS.atencaoClinica.aviso));
});

test("toda referência tem o que sustenta, citação e link", () => {
  assert.ok(DADOS.referencias.length >= 5);
  for (const referencia of DADOS.referencias) {
    assert.ok(referencia.sustenta.length > 40);
    assert.ok(referencia.citacao.length > 20);
    assert.ok(referencia.url.startsWith("https://"));
  }
  assert.ok(DADOS.limiteEvidencia.includes("não substitui"));
});
