import { test, expect } from "@playwright/test";

const supabaseMock = `
window.supabase = {
  createClient() {
    return {
      auth: {
        onAuthStateChange() { return { data: { subscription: { unsubscribe() {} } } }; },
        async getSession() { return { data: { session: null }, error: null }; },
        async getUser() { return { data: { user: null }, error: null }; },
        async signInWithPassword() { return { data: { session: null }, error: { message: "Teste sem autenticação" } }; },
        async signUp() { return { data: { session: null, user: null }, error: { message: "Teste sem autenticação" } }; },
        async signOut() { return { error: null }; }
      },
      from() {
        const query = {
          select() { return query; }, eq() { return query; }, order() { return query; },
          limit() { return query; }, maybeSingle: async () => ({ data: null, error: null }),
          single: async () => ({ data: null, error: null }), upsert: async () => ({ data: null, error: null })
        };
        return query;
      },
      functions: { invoke: async () => ({ data: null, error: { message: "Sem sessão no teste" } }) }
    };
  }
};
`;

test.beforeEach(async ({ page }) => {
  await page.route("**/supabase-js@2", route => route.fulfill({
    status: 200, contentType: "application/javascript", body: supabaseMock
  }));
});

test("portal inicia, monta quatro módulos e não gera exceções JavaScript", async ({ page }) => {
  const errors = [];
  page.on("pageerror", error => errors.push(error.message));
  await page.goto("/index.html");
  await expect(page.locator("#homeModules .home-module-card")).toHaveCount(4);
  await expect(page.locator("#homeDoneCount")).toHaveText("0");
  await expect(page.locator(".home-progress-count")).toContainText("13 aulas");
  expect(errors).toEqual([]);
});

test("navegação, filtros e pesquisa exibem os módulos corretos", async ({ page }) => {
  await page.goto("/index.html");
  await page.locator("#authOverlay").evaluate(el => el.classList.add("hidden"));
  await page.locator('button.nav-link[data-page="cursos"]').click();
  await expect(page.locator("#cursos")).toHaveClass(/active/);
  await expect(page.locator("#allModules .module-card")).toHaveCount(4);

  await page.locator('.filter[data-filter="Software"]').click();
  await expect(page.locator("#allModules .module-card")).toHaveCount(2);
  await page.locator('.filter[data-filter="Hardware"]').click();
  await expect(page.locator("#allModules .module-card")).toHaveCount(2);
  await page.locator('.filter[data-filter="Todos"]').click();
  await page.locator("#search").fill("processador");
  await expect(page.locator("#allModules .module-card")).toHaveCount(1);
  await page.locator("#search").fill("");
  await expect(page.locator("#allModules .module-card")).toHaveCount(4);
});

test("ementas respeitam 5, 4, 2 e 2 aulas, sem aulas extras", async ({ page }) => {
  await page.goto("/index.html");
  await page.locator("#authOverlay").evaluate(el => el.classList.add("hidden"));
  await page.locator('button.nav-link[data-page="cursos"]').click();
  const expected = [["hardware-1", 5], ["hardware-2", 4], ["software-1", 2], ["software-2", 2]];
  for (const [id, count] of expected) {
    const card = page.locator(`#allModules [data-module-id="${id}"]`);
    await card.locator("button.primary").click();
    await expect(page.locator("#moduleModal")).toHaveClass(/is-open/);
    await expect(page.locator("#moduleModal .module-modal-lesson")).toHaveCount(count);
    await page.getByRole("button", { name: "Concluir", exact: true }).click();
    await expect(page.locator("#moduleModal")).not.toHaveClass(/is-open/);
  }
});

test("quiz da aula valida três respostas, registra tentativa e habilita avanço", async ({ page }) => {
  await page.goto("/index.html");
  await page.locator("#authOverlay").evaluate(el => el.classList.add("hidden"));
  await page.locator('button.nav-link[data-page="cursos"]').click();
  await page.locator('#allModules [data-module-id="software-1"] button.primary').click();
  await page.locator("#moduleModal .module-modal-open-lesson").first().click();
  await expect(page.locator("#aula")).toHaveClass(/active/);
  await expect(page.locator("#lessonList .lesson-item")).toHaveCount(2);
  await expect(page.locator("#lessonQuizContainer fieldset")).toHaveCount(3);
  await expect(page.locator("#nextLessonButton")).toBeDisabled();

  await page.locator("#lessonQuizContainer button[type=submit]").click();
  await expect(page.locator("#toast")).toContainText("Responda as três perguntas");

  for (let i = 0; i < 3; i++) {
    await page.locator("#lessonQuizContainer fieldset").nth(i).locator('input[type="radio"]').first().check();
  }
  await page.locator("#lessonQuizContainer button[type=submit]").click();
  await expect(page.locator("#lessonQuizContainer .lesson-quiz-result")).toBeVisible();
  await expect(page.locator("#nextLessonButton")).toBeEnabled();
  const stored = await page.evaluate(() => JSON.parse(localStorage.getItem("hsbruno_quizzes_aulas_visitante") || "{}"));
  expect(stored["software-1-aula-1"]).toBeTruthy();
  expect(stored["software-1-aula-1"].respostas).toHaveLength(3);

  await page.locator("#lessonList .lesson-item").nth(1).click();
  await expect(page.locator("#lessonSelected")).toContainText("Arquivos, pastas");
  await expect(page.locator("#lessonQuizContainer fieldset")).toHaveCount(3);
});

test("áreas de quiz geral, desafios, progresso e histórico abrem sem quebrar", async ({ page }) => {
  await page.goto("/index.html");
  await page.locator("#authOverlay").evaluate(el => el.classList.add("hidden"));
  for (const [nav, section] of [["quiz", "quiz"], ["desafios", "desafios"], ["progresso", "progresso"], ["historico", "historico"], ["sobre", "sobre"]]) {
    await page.locator(`button[data-page="${nav}"]`).click();
    await expect(page.locator(`#${section}`)).toHaveClass(/active/);
  }
  await expect(page.locator("#challengeModules .challenge-card")).toHaveCount(4);
  await page.locator('button[data-page="historico"]').click();
  await expect(page.locator("#historyEvolutionChart")).toBeVisible();
});

test("painel administrativo bloqueia visitante sem sessão", async ({ page }) => {
  await page.goto("/admin.html");
  await expect(page.locator("#errorBox")).toBeVisible();
  await expect(page.locator("#errorBox")).toContainText("entrar na sua conta");
  await expect(page.locator("#dashboard")).toBeHidden();
});

test("layout móvel não cria rolagem horizontal na tela inicial", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/index.html");
  await page.locator("#authOverlay").evaluate(el => el.classList.add("hidden"));
  const dimensions = await page.evaluate(() => ({ width: document.documentElement.clientWidth, scroll: document.documentElement.scrollWidth }));
  expect(dimensions.scroll).toBeLessThanOrEqual(dimensions.width + 1);
});
