import { describe, expect, it } from "vitest";
import { locales } from "@/i18n/config";
import { readingSteps } from "./steps";

const VOWELS: Record<string, string> = {
  "\u064E": "a",
  "\u0650": "i",
  "\u064F": "u",
  "\u0652": "",
};

describe.each(readingSteps)("étape $id", ({ id, cards, questions }) => {
  it("chaque morceau se lit avec la voyelle écrite", () => {
    for (const { glyph, parts, reading } of cards) {
      expect(parts.map(({ text }) => text).join("")).toBe(glyph.text);
      expect(parts).toHaveLength(id === "vowels" ? 1 : 2);
      for (const part of parts) {
        const [, written] = part.text;
        expect(part.reading.en.replace(/[^aiu]/g, "")).toBe(VOWELS[written]);
      }
      expect(parts.map((part) => part.reading.fr).join("")).toBe(reading.fr);
    }
  });

  it("chaque question a trois réponses différentes, dont la bonne", () => {
    for (const { glyph, answer, options } of questions) {
      const written = [...glyph.text]
        .map((char) => VOWELS[char] ?? "")
        .join("");
      expect(answer.en.replace(/[^aiu]/g, "")).toBe(written);
      for (const locale of locales) {
        const texts = options.map((option) => option[locale]);
        expect(new Set(texts).size).toBe(3);
        expect(texts).toContain(answer[locale]);
      }
    }
  });
});

it("chaque mot présenté est ensuite demandé", () => {
  for (const { cards, questions } of readingSteps.slice(1)) {
    expect(questions.map(({ id }) => id).sort()).toEqual(
      cards.map(({ id }) => id).sort(),
    );
  }
});
