import { expect, test } from "@playwright/test";
import { groups, lettersOf } from "../src/content/alphabet/letters";
import { buildQuestions } from "../src/lib/alphabet";

test("un débutant découvre une lettre avant de jouer", async ({ page }) => {
  await page.goto("/fr");
  await page.getByRole("link", { name: "Commencer par l'alphabet" }).click();
  await expect(page.getByRole("link", { name: /voir la fiche/ })).toHaveCount(
    28,
  );

  await page.getByRole("link", { name: "Ḥâ, voir la fiche" }).click();
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Ḥâ");
  await expect(
    page.getByRole("img", { name: /le milieu de la gorge/ }),
  ).toBeVisible();
  await expect(page.getByText("ـحـ", { exact: true })).toBeVisible();

  // Khâ termine le groupe : on passe alors au jeu.
  await page.getByRole("link", { name: "Lettre suivante" }).click();
  await page.getByRole("link", { name: "Jouer avec ce groupe" }).click();
  await expect(page).toHaveURL("/fr/alphabet/game/2");
});

test("le jeu se termine et mène au groupe suivant", async ({ page }) => {
  await page.goto("/en/alphabet/game/2");
  for (const { letter } of buildQuestions(lettersOf(groups[1]))) {
    await page.getByRole("button", { name: letter.char, exact: true }).click();
    await page.getByRole("button", { name: /Continue|Finish/ }).click();
  }
  await page.getByRole("link", { name: "Next group" }).click();
  await expect(page).toHaveURL("/en/alphabet/dal");
});

test("les pages tiennent sur un petit téléphone", async ({ page }) => {
  await page.setViewportSize({ width: 360, height: 640 });
  for (const path of ["", "/ya", "/game/7"]) {
    await page.goto(`/fr/alphabet${path}`);
    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth - window.innerWidth,
    );
    expect(overflow, path).toBeLessThanOrEqual(0);
  }
});

test("une lettre ou un jeu inconnu est introuvable", async ({ page }) => {
  for (const path of ["/fr/alphabet/oméga", "/fr/alphabet/game/99"]) {
    await page.goto(path);
    await expect(page.getByText("Cette page n'existe pas.")).toBeVisible();
  }
});

test("chaque fiche joue le son de sa lettre", async ({ page }) => {
  const requested = page.waitForResponse("**/audio/reading/ba-a.mp3");
  await page.goto("/fr/alphabet/ba");
  expect((await requested).ok()).toBe(true);
  await page.getByRole("button", { name: "Écouter Bâ" }).click();
  await expect(page.getByRole("status")).toContainText("Voix créée par IA");
  await expect
    .poll(() =>
      page.locator("audio").evaluate((a: HTMLAudioElement) => a.ended),
    )
    .toBe(true);

  await page.route("**/audio/reading/**", (route) => route.abort());
  await page.goto("/fr/alphabet/ta");
  await page.getByRole("button", { name: "Écouter Tâ" }).click();
  await expect(page.getByRole("status")).toContainText(
    "Le son n'a pas pu se charger",
  );
});
