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

for (const lang of ["ar-SA", "fr-FR"]) {
  test(`la voix de l'appareil (${lang}) lit la lettre ou s'explique`, async ({
    page,
  }) => {
    await page.addInitScript((voiceLang) => {
      const spoken: string[] = [];
      Object.assign(window, {
        spoken,
        SpeechSynthesisUtterance: class {
          constructor(public text: string) {}
        },
      });
      Object.defineProperty(window, "speechSynthesis", {
        value: {
          getVoices: () => [{ lang: voiceLang }],
          cancel: () => {},
          speak: ({ text }: { text: string }) => spoken.push(text),
        },
      });
    }, lang);
    await page.goto("/fr/alphabet/ba");
    await page.getByRole("button", { name: "Écouter Bâ" }).click();

    const arabic = lang === "ar-SA";
    await expect(page.getByRole("status")).toContainText(
      arabic ? "Voix automatique" : "n'a pas de voix arabe",
    );
    expect(await page.evaluate("window.spoken")).toEqual(
      arabic ? ["بَاءْ، بَ"] : [],
    );
  });
}
