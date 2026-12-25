import type { Lesson } from "@/content/lessons/types";

export type Scene =
  | { kind: "challenge" }
  | { kind: "letter"; index: number }
  | { kind: "vowels" }
  | { kind: "find" }
  | { kind: "assemble" }
  | { kind: "read" }
  | { kind: "mix" }
  | { kind: "meaning" }
  | { kind: "done" };

/** L'ordre fixe d'une leçon : les lettres, les voyelles, le mot, puis son sens. */
export function buildScenes(lesson: Lesson): Scene[] {
  return [
    { kind: "challenge" },
    ...lesson.letters.map((_, index) => ({ kind: "letter" as const, index })),
    { kind: "vowels" },
    { kind: "find" },
    { kind: "assemble" },
    { kind: "read" },
    { kind: "mix" },
    { kind: "meaning" },
    { kind: "done" },
  ];
}

/** Les scènes où l'élève doit agir avant de pouvoir continuer. */
export const needsAnswer = (scene: Scene) =>
  ["find", "assemble", "read", "mix"].includes(scene.kind);

/**
 * Mélange les lettres à replacer. L'ordre est fixe pour que le serveur et le
 * navigateur affichent la même chose, et il n'est jamais déjà le bon.
 */
export const shuffledOrder = (length: number) =>
  Array.from({ length }, (_, index) => (index + 1) % length);

/** Une lettre n'est acceptée que si c'est la prochaine à lire. */
export const isNextLetter = (placed: number, letterIndex: number) =>
  letterIndex === placed;
