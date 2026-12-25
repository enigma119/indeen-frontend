import { expect, it } from "vitest";
import { letters } from "./letters";
import { spokenText } from "./spoken";

it("le nom de chaque lettre commence par cette lettre", () => {
  for (const letter of letters) {
    const [name, sound] = spokenText(letter).split("، ");
    const first = letter.id === "alif" ? "أ" : letter.char;
    expect(name[0], letter.id).toBe(first);
    expect(sound, letter.id).toBe(`${first}\u064E`);
  }
});
