import { expect, test } from "@playwright/test";
import { readingSteps } from "../src/content/reading/steps";

for (const [index, step] of readingSteps.entries()) {
  test(`l'étape ${step.id} se lit jusqu'au bout`, async ({ page }) => {
    await page.goto("/fr/reading");
    await page.getByRole("link", { name: step.title.fr }).click();

    const next = page.getByRole("button", { name: /Continuer|Terminer/ });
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
        name: last ? "Je suis un enfant" : "Étape suivante",
      })
      .click();
    await expect(page).toHaveURL(
      last
        ? "/fr/lesson/kataba/kids"
        : `/fr/reading/${readingSteps[index + 1].id}`,
    );
  });
}

test("la lecture tient sur un petit téléphone", async ({ page }) => {
  await page.setViewportSize({ width: 360, height: 640 });
  for (const path of ["", "/vowels", "/two-letters", "/sukun"]) {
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
