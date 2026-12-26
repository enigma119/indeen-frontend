import { expect, test } from "@playwright/test";
import { readingSteps } from "../src/content/reading/steps";

for (const [index, step] of readingSteps.entries()) {
  test(`${step.id} : la leçon, puis l'entraînement`, async ({ page }) => {
    await page.goto("/fr/reading");
    await page
      .getByRole("region", { name: step.title.fr })
      .getByRole("link", { name: "Apprendre" })
      .click();
    await expect(page.getByRole("heading", { level: 1 })).toHaveText(
      step.title.fr,
    );
    await expect(page.getByRole("heading", { level: 2 })).toHaveCount(
      step.lesson.length,
    );
    await page.getByRole("link", { name: "S'entraîner" }).click();

    const next = page.getByRole("button", { name: /Continuer|Terminer/ });
    for (const { answer } of step.signs) {
      await page.getByRole("button", { name: answer, exact: true }).click();
      await next.click();
    }
    for (const { reading } of step.cards) {
      await expect(
        page.getByText(reading.fr, { exact: true }).first(),
      ).toBeVisible();
      await next.click();
    }
    for (const { answer } of step.questions) {
      await expect(next).toBeDisabled();
      await page.getByRole("button", { name: answer.fr, exact: true }).click();
      await next.click();
    }

    const last = index === readingSteps.length - 1;
    await page
      .getByRole("link", {
        name: last ? "Je suis un enfant" : "Leçon suivante",
      })
      .click();
    await expect(page).toHaveURL(
      last
        ? "/fr/lesson/kataba/kids"
        : `/fr/reading/${readingSteps[index + 1].id}`,
    );
  });
}

test("les 28 lettres sont montrées avec chaque voyelle", async ({ page }) => {
  await page.goto("/en/reading/vowels");
  for (const name of ["fatha", "kasra", "damma"]) {
    const section = page.getByRole("region", { name });
    await expect(section.getByRole("button")).toHaveCount(28);
  }

  // Chrome de test n'a pas de voix arabe : l'explication reste à l'écran.
  await page.getByRole("button", { name: "yu", exact: false }).last().click();
  await expect(page.getByRole("status")).toContainText("no Arabic voice");
  await expect(page.getByRole("status")).toBeInViewport();
});

test("la lecture tient sur un petit téléphone", async ({ page }) => {
  await page.setViewportSize({ width: 360, height: 640 });
  for (const path of [
    "",
    "/signs",
    "/vowels",
    "/two-letters",
    "/sukun/practice",
  ]) {
    await page.goto(`/en/reading${path}`);
    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth - window.innerWidth,
    );
    expect(overflow, path).toBeLessThanOrEqual(0);
  }
});

test("une étape inconnue est introuvable", async ({ page }) => {
  await page.goto("/fr/reading/autre");
  await expect(page.getByText("Cette page n'existe pas.")).toBeVisible();
});
