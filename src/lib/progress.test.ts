import { beforeEach, expect, it, vi } from "vitest";
import {
  finishLesson,
  getProgress,
  parseProgress,
  recordAnswer,
} from "./progress";

beforeEach(() => {
  const store = new Map<string, string>();
  vi.stubGlobal("localStorage", {
    getItem: (key: string) => store.get(key) ?? null,
    setItem: (key: string, value: string) => store.set(key, value),
  });
});

it("garde les erreurs récentes et oublie celles qui sont corrigées", () => {
  recordAnswer("بَتَ", false);
  recordAnswer("كَتَبَ", false);
  recordAnswer("بَتَ", false);
  expect(getProgress().missed).toEqual(["بَتَ", "كَتَبَ"]);
  recordAnswer("بَتَ", true);
  expect(getProgress().missed).toEqual(["كَتَبَ"]);
});

it("compte une leçon finie une seule fois", () => {
  finishLesson("fatha-1");
  finishLesson("fatha-1");
  expect(getProgress().done).toEqual(["fatha-1"]);
});

it("repart de zéro si le contenu est illisible", () => {
  expect(parseProgress("{")).toEqual({ done: [], missed: [] });
  expect(parseProgress('{"done":3}')).toEqual({ done: [], missed: [] });
});
