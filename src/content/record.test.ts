import { existsSync } from "node:fs";
import { expect, it } from "vitest";
import { stages } from "./reading/stages";
import { voiceId, voiceOf } from "./reading/voices";
import { recordItems } from "./record";

const words = stages.flatMap(({ lessons }) =>
  lessons.flatMap((lesson) => [
    ...lesson.words,
    ...lesson.rereadings,
    ...lesson.contrasts.flat(),
  ]),
);

it("le maître peut enregistrer les lettres, les syllabes et tous les mots", () => {
  const items = recordItems("fr");
  const [letters, syllables, recorded, combinations] = items;
  expect(letters.items).toHaveLength(28);
  expect(syllables.items).toHaveLength(168);
  expect(new Set(recorded.items.map(({ id }) => id))).toEqual(
    new Set(words.map(({ text }) => voiceId(text))),
  );
  expect(combinations.items.length).toBeGreaterThan(0);
});

it("chaque son a son propre nom de fichier", () => {
  expect(voiceId("كَتَبَ")).toBe("kaf-a_ta-a_ba-a");
  const ids = recordItems("fr").flatMap(({ items }) =>
    items.map(({ id }) => id),
  );
  expect(new Set(ids).size).toBe(ids.length);
  for (const id of ids) expect(id).toMatch(/^[a-z_-]+$/);
});

it("chaque son des leçons a son fichier", () => {
  const texts = recordItems("fr")
    .filter(({ id }) => id !== "letters")
    .flatMap(({ items }) => items.map(({ text }) => text));
  // L'appareil lit les sons attendus, listés dans « awaited.json ».
  const missing = texts.filter((text) => {
    const file = voiceOf(text);
    return file && !existsSync(`public${file}`);
  });
  expect(missing).toEqual([]);
  // Sans son enregistré, l'appareil prend le relais.
  for (const text of ["بْ", "بًا", "بَّ"]) expect(voiceOf(text)).toBeNull();
});
