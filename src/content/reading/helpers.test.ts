import { expect, it } from "vitest";
import { isHeavy } from "./helpers";

it("le ر est épais avec la fatha et la damma, fin avec la kasra", () => {
  expect(["رَ", "رُ", "رِ"].map(isHeavy)).toEqual([true, true, false]);
  expect(["خِ", "بَ"].map(isHeavy)).toEqual([true, false]);
});
