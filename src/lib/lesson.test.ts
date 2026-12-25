import { describe, expect, it } from "vitest";
import { lessons } from "@/content/lessons";
import type { GlyphWord, Lesson, Line } from "@/content/lessons/types";
import { buildScenes, isNextLetter, shuffledOrder } from "./lesson";

const letterChars = (word: GlyphWord) =>
  word.signs.filter(({ kind }) => kind === "letter").map(({ char }) => char);

const allLines = (lesson: Lesson): Line[] => [
  lesson.challenge,
  ...lesson.letters.map(({ line }) => line),
  lesson.vowels,
  lesson.find.line,
  lesson.assemble,
  lesson.read,
  lesson.mix.line,
  lesson.meaning.line,
  lesson.done,
];

describe.each(lessons)("la leçon $slug", (lesson) => {
  it("présente les lettres dans l'ordre du mot, puis les voyelles", () => {
    expect(lesson.letters.map(({ char }) => char)).toEqual(
      letterChars(lesson.word),
    );
    const kinds = buildScenes(lesson).map(({ kind }) => kind);
    expect(kinds.lastIndexOf("letter")).toBeLessThan(kinds.indexOf("vowels"));
    expect(kinds.at(-1)).toBe("done");
  });

  it("dessine chaque signe du texte, sans en ajouter ni en perdre", () => {
    for (const word of [
      lesson.word,
      lesson.mix.word,
      lesson.meaning.relative.word,
    ]) {
      expect(word.signs.map(({ char }) => char).join("")).toBe(word.text);
      expect(word.signs.every(({ d }) => d.startsWith("M"))).toBe(true);
    }
  });

  it("forme le mot avec ses syllabes", () => {
    const { letters, word, reading } = lesson;
    expect(letters.map(({ syllable }) => syllable).join("")).toBe(word.text);
    expect(letters.map((letter) => letter.reading).join("")).toBe(reading);
  });

  it("propose toujours la bonne réponse, une seule fois", () => {
    for (const { answer, options } of [lesson.find, lesson.mix]) {
      expect(options.filter((option) => option === answer)).toHaveLength(1);
      expect(new Set(options).size).toBe(options.length);
    }
  });

  it("n'utilise que des lettres apprises dans le mot mélangé", () => {
    expect(letterChars(lesson.mix.word).toSorted()).toEqual(
      letterChars(lesson.word).toSorted(),
    );
    expect(lesson.mix.word.text).not.toBe(lesson.word.text);
  });

  it("est écrite pour les enfants et les adultes, dans les deux langues", () => {
    for (const line of allLines(lesson)) {
      for (const text of [
        line.kids.fr,
        line.kids.en,
        line.adults.fr,
        line.adults.en,
      ]) {
        expect(text.trim()).not.toBe("");
      }
      expect(line.kids.fr.length).toBeLessThan(line.adults.fr.length);
    }
  });
});

describe("reconstruire le mot", () => {
  it("n'accepte que la prochaine lettre à lire", () => {
    expect(isNextLetter(0, 0)).toBe(true);
    expect(isNextLetter(0, 2)).toBe(false);
    expect(isNextLetter(1, 1)).toBe(true);
  });

  it("mélange les lettres sans en perdre", () => {
    expect(shuffledOrder(3)).not.toEqual([0, 1, 2]);
    expect(shuffledOrder(3).toSorted()).toEqual([0, 1, 2]);
  });
});
