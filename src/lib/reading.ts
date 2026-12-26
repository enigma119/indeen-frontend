import type { LetterId } from "@/content/alphabet/letters";
import {
  fathaLessons,
  type FathaLesson,
  type ReadingWord,
} from "@/content/reading/fatha";
import { lettersIn, readingOf, textOf } from "@/content/reading/helpers";
import type { Localized } from "@/i18n/config";

export type Phase = "listen" | "combine" | "build" | "read" | "review";

export type Question = {
  kind: "question";
  phase: Phase;
  text: string;
  letters: LetterId[];
  /** Présent quand c'est un vrai mot. */
  word?: ReadingWord;
  answer: Localized;
  options: Localized[];
};

export type Screen =
  | { kind: "listen"; phase: Phase; letters: LetterId[] }
  | { kind: "pairs"; phase: Phase; pairs: [LetterId, LetterId][] }
  | {
      kind: "grid";
      phase: Phase;
      known: boolean;
      firsts: LetterId[];
      seconds: LetterId[];
    }
  | {
      kind: "find";
      phase: Phase;
      letter: LetterId;
      reading: Localized;
      options: string[];
    }
  | { kind: "build"; phase: Phase; word: ReadingWord }
  | Question;

/** Combien de réponses anciennes on relit à la fin d'une leçon. */
export const REVIEW_SIZE = 3;

const all = fathaLessons.flatMap(({ newLetters }) => newLetters);

/** Les lettres connues avant une leçon. */
export const knownBefore = (index: number) =>
  fathaLessons.slice(0, index).flatMap(({ newLetters }) => newLetters);

const swapLast = (ids: LetterId[]) => [
  ...ids.slice(0, -2),
  ids.at(-1)!,
  ids.at(-2)!,
];

/**
 * Une lecture à retrouver parmi trois. Les mauvaises réponses inversent deux
 * lettres ou en changent une : il faut vraiment lire, dans le bon sens.
 */
export function makeQuestion(
  ids: LetterId[],
  pool: LetterId[],
  phase: Phase,
  word?: ReadingWord,
): Question {
  const answer = readingOf(ids);
  const start = pool.indexOf(ids.at(-1)!) + 1;
  const others = [...pool.slice(start), ...pool.slice(0, start)];
  const candidates = [
    swapLast(ids),
    ...others.map((other) => [...ids.slice(0, -1), other]),
  ];
  const wrong: Localized[] = [];
  for (const reading of candidates.map(readingOf)) {
    const taken = [answer, ...wrong];
    if (taken.every(({ fr, en }) => fr !== reading.fr && en !== reading.en)) {
      wrong.push(reading);
    }
    if (wrong.length === 2) break;
  }
  // La bonne réponse change de place, mais reste la même d'une partie à l'autre.
  const place = ids.reduce((sum, id) => sum + all.indexOf(id), 0) % 3;
  return {
    kind: "question",
    phase,
    text: textOf(ids),
    letters: ids,
    word,
    answer,
    options: wrong.toSpliced(place, 0, answer),
  };
}

/** Deux nouvelles lettres ensemble, puis une nouvelle avec une ancienne. */
function combinations(fresh: LetterId[], known: LetterId[]): LetterId[][] {
  const at = (list: LetterId[], index: number) => list[index % list.length];
  const together = [0, 1].map((index) => [
    at(fresh, index),
    at(fresh, index + 1),
  ]);
  const partners = known.length > 0 ? known : fresh.slice(2);
  const mixed = [0, 1, 2].map((index) => {
    const pair = [at(fresh, index + 2), at(partners, index * 2 + 1)];
    return index % 2 === 0 ? pair : pair.reverse();
  });
  return [...together, ...mixed];
}

/** Les écrans d'une leçon, sans la révision qui dépend de l'élève. */
export function buildScreens(index: number): Screen[] {
  const { newLetters, pairs, words, rereadings }: FathaLesson =
    fathaLessons[index];
  const known = knownBefore(index);
  const pool = [...newLetters, ...known];
  const screens: Screen[] = [];

  if (newLetters.length > 0) {
    screens.push(
      { kind: "listen", phase: "listen", letters: newLetters },
      {
        kind: "grid",
        phase: "combine",
        known: false,
        firsts: newLetters,
        seconds: newLetters,
      },
    );
    if (known.length > 0) {
      screens.push({
        kind: "grid",
        phase: "combine",
        known: true,
        firsts: newLetters,
        seconds: known,
      });
    }
    for (const ids of combinations(newLetters, known)) {
      screens.push(makeQuestion(ids, pool, "combine"));
    }
  }

  if (pairs.length > 0) {
    screens.push({ kind: "pairs", phase: "listen", pairs });
    pairs.forEach((couple, position) => {
      const letter = couple[position % 2 === 0 ? 1 : 0];
      screens.push({
        kind: "find",
        phase: "listen",
        letter,
        reading: readingOf([letter]),
        options: couple.map((id) => textOf([id])),
      });
    });
    for (const couple of pairs) {
      screens.push(makeQuestion(couple, couple, "combine"));
    }
  }

  for (const word of words) {
    screens.push({ kind: "build", phase: "build", word });
  }
  // Dans un autre ordre que la construction, pour ne pas réciter.
  const toRead = [...words.slice(2), ...words.slice(0, 2), ...rereadings];
  for (const word of toRead) {
    screens.push(makeQuestion(word.letters, pool, "read", word));
  }
  return screens;
}

/** D'abord ce que l'élève a raté, puis des mots des leçons d'avant. */
export function buildReview(index: number, missed: string[]): Question[] {
  if (index === 0) return [];
  const known = knownBefore(index);
  const current = new Set(
    buildScreens(index).flatMap((screen) =>
      screen.kind === "question" ? [screen.text] : [],
    ),
  );
  const words = fathaLessons.slice(0, index).flatMap((lesson) => lesson.words);
  const older = words
    .filter((_, position) => position % 4 === index % 4)
    .concat(words)
    .map(({ letters }) => textOf(letters));

  return [...new Set([...missed, ...older])]
    .filter((text) => !current.has(text))
    .map((text) => ({ text, letters: lettersIn(text) }))
    .filter(({ letters }) => letters.every((id) => known.includes(id)))
    .slice(0, REVIEW_SIZE)
    .map(({ text, letters }) =>
      makeQuestion(
        letters,
        known,
        "review",
        words.find((word) => word.glyph.text === text),
      ),
    );
}
