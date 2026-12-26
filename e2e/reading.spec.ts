import { expect, test, type Page } from "@playwright/test";
import { fathaLessons } from "../src/content/reading/fatha";
import { textOf } from "../src/content/reading/helpers";
import { signQuestions } from "../src/content/reading/lessons";
import { buildReview, buildScreens, type Screen } from "../src/lib/reading";

const next = (page: Page) =>
  page.getByRole("button", { name: /^(Continuer|Terminer)$/ });

/** Répond à chaque écran, comme un élève qui sait déjà lire. */
async function play(page: Page, screens: Screen[]) {
  for (const screen of screens) {
    if (screen.kind === "build") {
      for (let added = 1; added < screen.word.letters.length; added += 1) {
        await page
          .getByRole("button", { name: "Ajouter la lettre suivante" })
          .click();
      }
    }
    if (screen.kind === "find") {
      await page
        .getByRole("button", { name: textOf([screen.letter]), exact: true })
        .click();
    }
    if (screen.kind === "question") {
      await expect(next(page)).toBeDisabled();
      await page
        .getByRole("button", { name: screen.answer.fr, exact: true })
        .click();
    }
    await next(page).click();
  }
}

test("un débutant découvre les signes, puis la fatha", async ({ page }) => {
  await page.goto("/fr/reading");
  await page.getByRole("link", { name: "Apprendre", exact: true }).click();
  await page.getByRole("link", { name: "S'entraîner" }).click();
  for (const { answer } of signQuestions) {
    await page.getByRole("button", { name: answer, exact: true }).click();
    await next(page).click();
  }
  await page.getByRole("link", { name: "Commencer la fatha" }).click();
  await expect(
    page.getByRole("region", { name: "La fatha" }).getByRole("button"),
  ).toHaveCount(28);
  await page.getByRole("link", { name: "Commencer la leçon 1" }).click();
  await expect(page).toHaveURL("/fr/reading/fatha/1");
});

for (const index of fathaLessons.keys()) {
  test(`la leçon ${index + 1} de la fatha se lit jusqu'au bout`, async ({
    page,
  }) => {
    await page.goto(`/fr/reading/fatha/${index + 1}`);
    await play(page, [...buildScreens(index), ...buildReview(index, [])]);
    await expect(page.getByText(/du premier coup\. Bravo/)).toBeVisible();

    await page.getByRole("link", { name: "Le parcours" }).first().click();
    await expect(
      page
        .getByRole("link", { name: `Leçon ${index + 1} ` })
        .getByRole("img", { name: "Leçon terminée" }),
    ).toBeVisible();
  });
}

test("une réponse ratée revient à la leçon suivante", async ({ page }) => {
  await page.goto("/fr/reading/fatha/1");
  const screens = buildScreens(0);
  const first = screens.findIndex(({ kind }) => kind === "question");
  await play(page, screens.slice(0, first));

  const missed = screens[first];
  if (missed.kind !== "question") throw new Error("question attendue");
  const wrong = missed.options.find(({ fr }) => fr !== missed.answer.fr)!;
  await page.getByRole("button", { name: wrong.fr, exact: true }).click();
  await play(page, screens.slice(first));

  await page.getByRole("link", { name: "Leçon suivante" }).click();
  await play(page, buildScreens(1));
  await expect(page.getByRole("heading", { name: "Révise" })).toBeVisible();
  await expect(page.getByText(missed.text, { exact: true })).toBeVisible();
});

test("sans voix arabe, l'explication reste à l'écran", async ({ page }) => {
  await page.goto("/en/reading/fatha");
  await page.getByRole("button", { name: "ya", exact: false }).last().click();
  await expect(page.getByRole("status")).toContainText("no Arabic voice");
  await expect(page.getByRole("status")).toBeInViewport();
});

test("la lecture tient sur un petit téléphone", async ({ page }) => {
  await page.setViewportSize({ width: 360, height: 640 });
  for (const path of ["", "/signs", "/fatha", "/fatha/4", "/fatha/7"]) {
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
