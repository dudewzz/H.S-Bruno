import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";
import { execFileSync } from "node:child_process";

const app = path.resolve("H.S Bruno");
const read = name => fs.readFileSync(path.join(app, name), "utf8");

test("grade contém exatamente 4 módulos e 13 aulas", () => {
  const source = read("data.js");
  const sandbox = { window: { supabase: { createClient: () => ({}) } } };
  const data = vm.runInNewContext(source + "\n;({ modulos, quizzesPorAula });", sandbox);
  assert.equal(data.modulos.length, 4);
  assert.deepEqual(Array.from(data.modulos, m => [m.id, m.aulas.length]), [
    ["hardware-1", 5], ["hardware-2", 4], ["software-1", 2], ["software-2", 2]
  ]);
  assert.equal(data.modulos.reduce((sum, m) => sum + m.aulas.length, 0), 13);
});

test("cada aula ativa tem exatamente um quiz de três questões e não há quizzes órfãos", () => {
  const source = read("data.js");
  const sandbox = { window: { supabase: { createClient: () => ({}) } } };
  const { modulos, quizzesPorAula } = vm.runInNewContext(source + "\n;({ modulos, quizzesPorAula });", sandbox);
  const active = new Set();
  for (const module of modulos) {
    module.aulas.forEach((_, index) => active.add(module.id + "-aula-" + (index + 1)));
  }
  assert.equal(Object.keys(quizzesPorAula).length, 13);
  for (const id of active) {
    assert.ok(Array.isArray(quizzesPorAula[id]), `Quiz ausente: ${id}`);
    assert.equal(quizzesPorAula[id].length, 3, `Quantidade incorreta: ${id}`);
    for (const [index, question] of quizzesPorAula[id].entries()) {
      assert.ok(question.pergunta, `Pergunta vazia: ${id} #${index + 1}`);
      assert.ok(Array.isArray(question.opcoes) && question.opcoes.length >= 2, `Opções inválidas: ${id}`);
      assert.ok(Number.isInteger(question.correta) && question.correta >= 0 && question.correta < question.opcoes.length, `Gabarito inválido: ${id}`);
      assert.ok(question.explicacao, `Explicação ausente: ${id}`);
    }
  }
  for (const id of Object.keys(quizzesPorAula)) assert.ok(active.has(id), `Quiz órfão: ${id}`);
});

test("painel administrativo usa a mesma grade de 13 aulas e quatro módulos", () => {
  const admin = read("admin.js");
  assert.match(admin, /TOTAL_LESSONS\s*=\s*13/);
  assert.match(admin, /hardware-1[\s\S]*?hardware-2[\s\S]*?software-1[\s\S]*?software-2/);
  assert.match(admin, /ACTIVE_LESSON_IDS/);
});

test("arquivos JavaScript do portal passam na verificação de sintaxe", () => {
  for (const file of ["data.js", "core.js", "learning.js", "account.js", "admin.js"]) {
    execFileSync(process.execPath, ["--check", path.join(app, file)], { stdio: "pipe" });
  }
});

test("HTML principal não tem IDs duplicados e os assets locais existem", () => {
  const html = read("index.html");
  const ids = Array.from(html.matchAll(/\bid="([^"]+)"/g), match => match[1]);
  assert.equal(new Set(ids).size, ids.length, "Há IDs HTML duplicados");
  for (const match of html.matchAll(/<script[^>]+src="([^"]+)"/g)) {
    const src = match[1];
    if (!src.startsWith("http") && !src.startsWith("data:")) {
      assert.ok(fs.existsSync(path.join(app, src)), `Script local ausente: ${src}`);
    }
  }
  for (const match of html.matchAll(/<link[^>]+href="([^"]+\.css)"/g)) {
    const href = match[1];
    if (!href.startsWith("http")) assert.ok(fs.existsSync(path.join(app, href)), `CSS local ausente: ${href}`);
  }
});

test("links internos de navegação apontam para páginas existentes", () => {
  const html = read("index.html");
  const pageIds = new Set(Array.from(html.matchAll(/class="page[^"]*"[^>]*id="([^"]+)"/g), match => match[1]));
  const targets = new Set(Array.from(html.matchAll(/data-page="([^"]+)"/g), match => match[1]));
  for (const target of targets) assert.ok(pageIds.has(target), `Página de navegação ausente: ${target}`);
});
