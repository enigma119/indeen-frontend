import { describe, expect, it } from "vitest";
import { matchLocale } from "./config";

describe("matchLocale", () => {
  it("reconnaît le français et l'anglais du Canada", () => {
    expect(matchLocale("fr-CA,fr;q=0.9,en;q=0.8")).toBe("fr");
    expect(matchLocale("en-CA,en;q=0.9,fr;q=0.8")).toBe("en");
  });

  it("suit la préférence, pas l'ordre d'écriture", () => {
    expect(matchLocale("fr;q=0.4,en;q=0.9")).toBe("en");
  });

  it("ignore une langue refusée", () => {
    expect(matchLocale("en;q=0,fr;q=0.5")).toBe("fr");
  });

  it("revient au français quand rien ne correspond", () => {
    expect(matchLocale("wo,ar;q=0.8")).toBe("fr");
    expect(matchLocale(null)).toBe("fr");
  });
});
