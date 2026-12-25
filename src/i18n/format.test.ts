import { describe, expect, it } from "vitest";
import { format, typeset } from "./format";

describe("format", () => {
  it("remplace les valeurs et garde celles qui manquent", () => {
    expect(
      format("Étape {current} sur {total}", { current: 2, total: 9 }),
    ).toBe("Étape 2 sur 9");
    expect(format("{name} ici", {})).toBe("{name} ici");
  });
});

describe("typeset", () => {
  it("attache la ponctuation française au mot voisin", () => {
    expect(typeset("Où est « ta » ?", "fr")).toBe(
      "Où est «\u00a0ta\u00a0»\u00a0?",
    );
  });

  it("laisse l'anglais tel quel", () => {
    expect(typeset("Which one : this ?", "en")).toBe("Which one : this ?");
  });
});
