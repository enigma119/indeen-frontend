import { expect, test, type Page } from "@playwright/test";

async function finishLesson(page: Page, next: string, ready: RegExp) {
  const proceed = page.getByRole("button", { name: next });
  const tile = (text: string) =>
    page.getByRole("button", { name: text, exact: true });

  // Les trois lettres, puis les voyelles.
  for (let step = 0; step < 4; step += 1) await proceed.click();

  // Une erreur ne bloque pas : on réessaie.
  await expect(proceed).toBeDisabled();
  await tile("نَ").click();
  await expect(proceed).toBeDisabled();
  await tile("تَ").click();
  await proceed.click();

  await tile("بَ").click();
  await expect(proceed).toBeDisabled();
  for (const syllable of ["كَ", "تَ", "بَ"]) await tile(syllable).click();
  await proceed.click();

  await page.getByRole("button", { name: ready }).click();
  await expect(page.getByText("kataba", { exact: true })).toBeVisible();
  await proceed.click();

  await tile("bataka").click();
  await proceed.click();
}

test("un adulte francophone termine la leçon", async ({ page }) => {
  await page.goto("/fr");
  await page.getByRole("link", { name: "Je suis ado ou adulte" }).click();
  await expect(page.getByText("Es-tu capable de le lire ?")).toBeVisible();
  await page.getByRole("button", { name: "Commencer" }).click();

  await finishLesson(page, "Continuer", /trois secondes/);
  await expect(page.getByText("sourate Al-Hashr, verset 3")).toBeVisible();
  await page.getByRole("button", { name: "Continuer" }).click();
  await page.getByRole("link", { name: "Retour à l'accueil" }).click();
  await expect(page).toHaveURL("/fr");
});

test("un enfant anglophone termine la leçon", async ({ page }) => {
  await page.goto("/en/lesson/kataba/kids");
  await page.getByRole("button", { name: "Start" }).click();
  await finishLesson(page, "Continue", /three seconds/);
  await page.getByRole("button", { name: "Continue" }).click();
  await expect(page.getByText("Well done!")).toBeVisible();
});

test("la lettre expliquée ou touchée est mise en avant", async ({ page }) => {
  await page.goto("/fr/lesson/kataba/adults");
  await page.getByRole("button", { name: "Commencer" }).click();
  const letter = (index: number) => page.locator(`[data-letter="${index}"]`);
  await expect(letter(0)).toHaveAttribute("data-active", "true");

  for (let step = 0; step < 3; step += 1) {
    await page.getByRole("button", { name: "Continuer" }).click();
  }
  await page.getByRole("button", { name: "Tâ, se lit ta" }).click();
  await expect(letter(1)).toHaveAttribute("data-active", "true");
  await expect(letter(0)).not.toHaveAttribute("data-active", "true");
});

test("la leçon tient dans la largeur d'un petit téléphone", async ({
  page,
}) => {
  await page.setViewportSize({ width: 360, height: 640 });
  await page.goto("/fr/lesson/kataba/kids");
  const overflow = await page.evaluate(
    () => document.documentElement.scrollWidth - window.innerWidth,
  );
  expect(overflow).toBeLessThanOrEqual(0);
});

test("une leçon ou une version inconnue est introuvable", async ({ page }) => {
  for (const path of ["/fr/lesson/inconnu/kids", "/fr/lesson/kataba/robots"]) {
    await page.goto(path);
    await expect(page.getByText("Cette page n'existe pas.")).toBeVisible();
  }
});
