import { expect, test, type Page } from "@playwright/test";
import { fathaLessons } from "../src/content/reading/fatha";
import { signQuestions } from "../src/content/reading/lessons";
import { buildReview, buildTest, type Question } from "../src/lib/reading";

/** Répond à chaque question, comme un élève qui sait déjà lire. */
async function answerAll(page: Page, questions: Question[]) {
  for (const { text, answer } of questions) {
    await questionCard(page, text)
      .getByRole("button", { name: answer.fr, exact: true })
      .click();
  }
}

const questionCard = (page: Page, text: string) =>
  page
    .getByRole("listitem")
    .filter({ has: page.getByText(text, { exact: true }) });

test("un débutant découvre les signes, puis la fatha", async ({ page }) => {
  await page.goto("/fr/reading");
  await page.getByRole("link", { name: "Apprendre", exact: true }).click();
  await page.getByRole("link", { name: "S'entraîner" }).click();
  for (const { answer } of signQuestions) {
    await page.getByRole("button", { name: answer, exact: true }).click();
    await page.getByRole("button", { name: /^(Continuer|Terminer)$/ }).click();
  }
  await page.getByRole("link", { name: "Commencer la fatha" }).click();
  await expect(
    page.getByRole("region", { name: "La fatha" }).getByRole("button"),
  ).toHaveCount(28);
  await page.getByRole("link", { name: "Commencer la leçon 1" }).click();
  await expect(page).toHaveURL("/fr/reading/fatha/1");
});

for (const index of fathaLessons.keys()) {
  test(`le test ${index + 1} de la fatha se fait jusqu'au bout`, async ({
    page,
  }) => {
    await page.goto(`/fr/reading/fatha/${index + 1}`);
    await page.getByRole("link", { name: "Me tester" }).click();
    await answerAll(page, buildTest(index));
    await answerAll(page, buildReview(index, []));
    await expect(page.getByText(/du premier coup\. Bravo/)).toBeVisible();

    await page.goto("/fr/reading");
    await expect(
      page
        .getByRole("link", { name: `Leçon ${index + 1} ` })
        .getByRole("img", { name: "Leçon terminée" }),
    ).toBeVisible();
  });
}

test("une leçon se lit sur une page, avec un professeur", async ({ page }) => {
  await page.goto("/fr/reading/fatha/1");
  const words = page.getByRole("region", { name: "Lis les mots" });
  const kataba = words.getByRole("button", { name: "كَتَبَ" });
  await expect(kataba.getByText("kataba")).toBeVisible();

  await page.getByRole("switch", { name: "Lecture en dessous" }).click();
  await page.getByRole("switch", { name: "Voix de l'appareil" }).click();
  await expect(kataba.getByText("kataba")).toBeHidden();

  // La case touchée s'affiche en grand, avec son sens et son verset.
  await kataba.click();
  await expect(kataba.getByText("kataba")).toBeVisible();
  const status = page.getByRole("status");
  await expect(status).toBeInViewport();
  await expect(status).toContainText("il a écrit");
  await expect(status).toContainText("Sourate 2, verset 187");
  await expect(status).not.toContainText("voix");

  await page.getByRole("link", { name: "Leçon suivante" }).click();
  await expect(page).toHaveURL("/fr/reading/fatha/2");
  await page.getByRole("link", { name: "Le parcours" }).click();
  await expect(page.getByRole("img", { name: "Leçon terminée" })).toHaveCount(
    1,
  );
});

test("une réponse ratée revient au test suivant", async ({ page }) => {
  await page.goto("/fr/reading/fatha/1/practice");
  const questions = buildTest(0);
  const [missed] = questions;
  const wrong = missed.options.find(({ fr }) => fr !== missed.answer.fr)!;
  await questionCard(page, missed.text)
    .getByRole("button", { name: wrong.fr, exact: true })
    .click();
  await answerAll(page, questions);

  await page.getByRole("link", { name: "Leçon suivante" }).click();
  await page.getByRole("link", { name: "Me tester" }).click();
  await answerAll(page, buildTest(1));
  await expect(
    page
      .getByRole("region", { name: "Révision" })
      .getByText(missed.text, { exact: true }),
  ).toBeVisible();
});

test("les lettres recouvrent exactement le mot en couleur", async ({
  page,
}) => {
  for (const lesson of [2, 8, 9]) {
    await page.goto(`/fr/reading/fatha/${lesson}`);
    await page.evaluate(() => document.fonts.ready);
    const shifted = await page.locator("[data-letters]").evaluateAll((spans) =>
      spans.flatMap((span) => {
        const word = span.previousElementSibling as HTMLElement;
        const probe = word.cloneNode() as HTMLElement;
        probe.textContent = span.getAttribute("data-letters");
        // Hors du texte : sinon ses lettres s'attachent à celles du mot.
        probe.style.position = "absolute";
        word.after(probe);
        const gap =
          probe.getBoundingClientRect().width -
          word.getBoundingClientRect().width;
        probe.remove();
        return Math.abs(gap) > 0.5 ? [word.textContent] : [];
      }),
    );
    expect(shifted).toEqual([]);
  }
});

test("sans voix arabe, l'explication reste à l'écran", async ({ page }) => {
  await page.goto("/en/reading/fatha");
  await page.getByRole("button", { name: "ya", exact: false }).last().click();
  await expect(page.getByRole("status")).toContainText("no Arabic voice");
  await expect(page.getByRole("status")).toBeInViewport();
});

test("la lecture tient sur un petit téléphone", async ({ page }) => {
  await page.setViewportSize({ width: 360, height: 640 });
  for (const path of [
    "",
    "/signs",
    "/fatha",
    "/fatha/1",
    "/fatha/9",
    "/fatha/9/practice",
  ]) {
    await page.goto(`/en/reading${path}`);
    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth - window.innerWidth,
    );
    expect(overflow, path).toBeLessThanOrEqual(0);
  }
});

test("une leçon inconnue est introuvable", async ({ page }) => {
  for (const path of ["fatha/0", "fatha/10"]) {
    await page.goto(`/fr/reading/${path}`);
    await expect(page.getByText("Cette page n'existe pas.")).toBeVisible();
  }
});
