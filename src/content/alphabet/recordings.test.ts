import { existsSync } from "node:fs";
import { expect, it } from "vitest";
import { recordedLetters, recordingOf } from "./recordings";

it("chaque voix annoncée existe vraiment", () => {
  for (const id of recordedLetters) {
    expect(existsSync(`public${recordingOf(id)}`), id).toBe(true);
  }
});
