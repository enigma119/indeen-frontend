import { expect, it } from "vitest";
import { stages } from "./reading/stages";
import { wordAudioOf } from "./reading/word-audio";
import { recordItems, voiceId } from "./record";

const words = stages.flatMap(({ lessons }) =>
  lessons.flatMap((lesson) => [...lesson.words, ...lesson.rereadings]),
);

it("chaque mot a une voix, prise dans le verset cité", () => {
  const pad = (value: number) => String(value).padStart(3, "0");
  for (const { text, surah, verse } of words) {
    expect(wordAudioOf(text), text).toContain(
      `/wbw/${pad(surah)}_${pad(verse)}_`,
    );
  }
});

it("le maître peut enregistrer les lettres, les syllabes et tous les mots", () => {
  const items = recordItems("fr");
  const [letters, syllables, recorded, combinations] = items;
  expect(letters.items).toHaveLength(28);
  expect(syllables.items).toHaveLength(56);
  expect(new Set(recorded.items.map(({ text }) => text))).toEqual(
    new Set(words.map(({ text }) => text)),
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
