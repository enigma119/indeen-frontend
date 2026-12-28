import { expect, it } from "vitest";
import { inkParts, isHeavy } from "./helpers";

it("le ر est épais avec la fatha et la damma, fin avec la kasra", () => {
  expect(["رَ", "رُ", "رِ"].map(isHeavy)).toEqual([true, true, false]);
  expect(["خِ", "بَ"].map(isHeavy)).toEqual([true, false]);
});

it("seul le ر épais se détache du mot, sans perdre sa forme attachée", () => {
  expect(inkParts("كَفَرَ")).toEqual([
    { letters: "كف\u200D", thick: false },
    { letters: "\u200Dر", thick: true },
  ]);
  expect(inkParts("وَرَقِ").map(({ letters }) => letters)).toEqual([
    "و",
    "ر",
    "ق",
  ]);
  expect(inkParts("نَرِثُ")).toEqual([{ letters: "نرث", thick: false }]);
});
