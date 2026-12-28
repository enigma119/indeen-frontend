import { existsSync } from "node:fs";
import { expect, it } from "vitest";
import { letters } from "./letters";
import { recordingOf } from "./recordings";

it("chaque lettre a son propre son", () => {
  const files = letters.map(({ id }) => recordingOf(id));
  expect(new Set(files).size).toBe(28);
  for (const file of files)
    expect(existsSync(`public${file}`), file).toBe(true);
});
