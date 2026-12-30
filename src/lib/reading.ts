import {
  isStretched,
  plain,
  readingOf,
  shorten,
  startOf,
  syllablesOf,
} from "@/content/reading/helpers";
import type { ReadingWord } from "@/content/reading/stage";
import { stages } from "@/content/reading/stages";
import type { Localized } from "@/i18n/config";

export type Question = {
  text: string;
  /** Présent quand c'est un vrai mot. */
  word?: ReadingWord;
  answer: Localized;
  options: Localized[];
};

export type Combinations = {
  kind: "new" | "known" | "pairs" | "mixed" | "lengths";
  columns: number;
  items: string[];
};

/** Ce qui est écrit, et le même texte sans le trait qui annonce la suite. */
export type BuildPart = { shown: string; text: string };

/** Tout ce qu'on lit dans une leçon, sur une seule page. */
export type LessonPage = {
  note?: Localized;
  newSyllables: string[];
  combinations: Combinations[];
  /** Le mot qui grandit, une lettre de plus à chaque case. */
  build: { word: ReadingWord; parts: BuildPart[] }[];
  /** Deux mots proches, l'un à côté de l'autre. */
  contrasts: [ReadingWord, ReadingWord][];
  /** Lus en entier, côte à côte. */
  read: ReadingWord[];
};

/** Combien de mots, au moins, on lit à la fin d'une page. */
const READ_SIZE = 12;

/** Combien de mots au plus sont demandés dans un test. */
const TEST_WORDS = 8;

/** Combien de réponses anciennes on relit à la fin d'un test. */
export const REVIEW_SIZE = 3;

/** Toutes les leçons à la suite, d'une étape à l'autre. */
const course = stages.flatMap(({ id, lessons }) =>
  lessons.map((lesson, index) => ({ ...lesson, id: `${id}-${index + 1}` })),
);
/** Ce qu'une leçon apprend : de nouvelles lettres, ou leur voyelle longue. */
const taughtIn = ({ newSyllables, lengths }: (typeof course)[number]) => [
  ...newSyllables,
  ...lengths.map(([, long]) => long),
];
const everySyllable = course.flatMap(taughtIn);

const positionOf = (id: string) =>
  course.findIndex((lesson) => lesson.id === id);

/** Les lettres, avec leur voyelle, connues avant une leçon. */
export const knownBefore = (id: string) =>
  course.slice(0, positionOf(id)).flatMap(taughtIn);

/** Ce qu'on sait lire pendant une leçon : le nouveau d'abord. */
export const knownDuring = (id: string) => [
  ...taughtIn(course[positionOf(id)]),
  ...knownBefore(id),
];

const VOWELS = "\u064E\u0650\u064F";

/** Les lectures qu'on fait quand on ne regarde pas bien le mot. */
function misreadings(parts: string[], pool: string[]) {
  // Une lettre seule : le piège, c'est l'autre longueur ou un autre signe.
  if (parts.length === 1) {
    const [part] = parts;
    const twins = pool.filter((other) => other[0] === part[0]);
    const sameLength = twins.filter(
      (other) => isStretched(other) === isStretched(part),
    );
    return [
      ...twins.filter(
        (other) => other !== part && shorten(other) === shorten(part),
      ),
      ...sameLength,
      ...[...VOWELS].map((vowel) => part[0] + vowel),
    ];
  }
  const last = parts.length - 1;
  const start = pool.indexOf(plain(parts[last])) + 1;
  const others = [...pool.slice(start), ...pool.slice(0, start)];
  return [
    // Une voyelle longue lue trop vite.
    ...parts.flatMap((part, index) =>
      isStretched(part) ? [parts.with(index, shorten(part))] : [],
    ),
    // La fatha à la place de la vraie voyelle.
    ...parts.flatMap((part, index) =>
      part[1] === "\u064E" ? [] : [parts.with(index, `${part[0]}\u064E`)],
    ),
    // Les deux dernières lettres dans le mauvais sens.
    [...parts.slice(0, -2), parts[last], parts[last - 1]],
    // Une autre lettre à la fin.
    ...others.map((other) => parts.with(last, other)),
  ].map((wrong) => wrong.join(""));
}

/** Une lecture à retrouver parmi trois. */
export function makeQuestion(
  text: string,
  pool: string[],
  word?: ReadingWord,
): Question {
  const answer = readingOf(text);
  const parts = syllablesOf(text);
  const wrong: Localized[] = [];
  for (const reading of misreadings(parts, pool).map(readingOf)) {
    const taken = [answer, ...wrong];
    if (taken.every(({ fr, en }) => fr !== reading.fr && en !== reading.en)) {
      wrong.push(reading);
    }
    if (wrong.length === 2) break;
  }
  // La bonne réponse change de place, mais reste la même d'une partie à l'autre.
  const place =
    parts.reduce((sum, part) => sum + everySyllable.indexOf(plain(part)), 0) %
    3;
  return { text, word, answer, options: wrong.toSpliced(place, 0, answer) };
}

const at = (list: string[], index: number) => list[index % list.length];

/** Combien de cases par lettre : moins quand beaucoup de lettres arrivent. */
const share = (count: number, few: number) =>
  count > 7 ? 2 : count > 4 ? 4 : few;

/** Chaque nouvelle lettre, suivie des autres. */
function together(fresh: string[]): Combinations {
  const each = share(fresh.length, fresh.length - 1);
  return {
    kind: "new",
    columns: Math.min(4, fresh.length - 1),
    items: fresh.flatMap((first, row) =>
      Array.from(
        { length: each },
        (_, step) => first + at(fresh, row + step + 1),
      ),
    ),
  };
}

/** Chaque nouvelle lettre avec des anciennes, tantôt devant, tantôt derrière. */
function withKnown(fresh: string[], known: string[]): Combinations {
  const each = share(fresh.length, 8);
  return {
    kind: "known",
    columns: 4,
    items: fresh.flatMap((letter, row) =>
      Array.from({ length: each }, (_, step) => {
        const other = at(known, row * each + step);
        return step % 2 === 0 ? letter + other : other + letter;
      }),
    ),
  };
}

function combinationsOf(id: string): Combinations[] {
  const { newSyllables: fresh, pairs, mixed, lengths } = course[positionOf(id)];
  const known = knownBefore(id);
  const combinations: Combinations[] = [];

  if (mixed.length > 0) {
    combinations.push({ kind: "mixed", columns: 6, items: mixed });
  }
  if (lengths.length > 0) {
    combinations.push({ kind: "lengths", columns: 4, items: lengths.flat() });
  }
  if (pairs.length > 0) {
    combinations.push({
      kind: "pairs",
      columns: 4,
      items: pairs.flatMap(([one, other]) => [
        one,
        other,
        one + other,
        other + one,
      ]),
    });
  }
  if (fresh.length > 0) combinations.push(together(fresh));
  // Les paires mélangent déjà les nouvelles lettres avec les anciennes.
  if (fresh.length > 0 && known.length > 0 && pairs.length === 0) {
    combinations.push(withKnown(fresh, known));
  }
  return combinations;
}

/** Dans un autre ordre que la construction, pour ne pas réciter. */
const shuffled = (words: ReadingWord[]) => [
  ...words.slice(2),
  ...words.slice(0, 2),
];

const wordsBefore = (id: string) =>
  course.slice(0, positionOf(id)).flatMap(({ words }) => words);

export function buildPage(id: string): LessonPage {
  const { note, newSyllables, contrasts, words, rereadings } =
    course[positionOf(id)];
  // Un mot déjà comparé à son voisin n'est pas relu plus bas.
  const compared = new Set(contrasts.flat().map(({ text }) => text));
  const own = [...shuffled(words), ...rereadings].filter(
    ({ text }) => !compared.has(text),
  );
  const missing = Math.max(0, READ_SIZE - own.length);
  const older = wordsBefore(id)
    .toReversed()
    .filter((word) => !own.includes(word) && !compared.has(word.text));

  return {
    note,
    newSyllables,
    combinations: combinationsOf(id),
    build: words
      .map((word) => ({ word, syllables: syllablesOf(word.text) }))
      .filter(({ syllables }) => syllables.length > 2)
      .map(({ word, syllables }) => ({
        word,
        parts: syllables.slice(0, -1).map((_, index) => {
          const start = syllables.slice(0, index + 1);
          return { shown: startOf(start), text: start.join("") };
        }),
      })),
    contrasts,
    read: [...own, ...older.slice(0, missing)],
  };
}

/** Le test d'une leçon, sans la révision qui dépend de l'élève. */
export function buildTest(id: string): Question[] {
  const { pairs, words, rereadings } = course[positionOf(id)];
  const pool = knownDuring(id);

  return [
    ...pairs.map((pair) => makeQuestion(pair.join(""), pair)),
    ...combinationsOf(id)
      .filter(({ kind }) => kind !== "pairs")
      // Une combinaison sur cinq : les lettres et les places varient.
      .flatMap(({ items }) =>
        items.filter((_, position) => position % 5 === 0).slice(0, 3),
      )
      .map((text) => makeQuestion(text, pool)),
    ...[...shuffled(words), ...rereadings]
      .slice(0, TEST_WORDS)
      .map((word) => makeQuestion(word.text, pool, word)),
  ];
}

/** D'abord ce que l'élève a raté, puis des mots des leçons d'avant. */
export function buildReview(id: string, missed: string[]): Question[] {
  const known = knownBefore(id);
  const current = new Set(buildTest(id).map(({ text }) => text));
  const words = wordsBefore(id);
  const older = words
    .filter((_, index) => index % 4 === positionOf(id) % 4)
    .concat(words)
    .map(({ text }) => text);

  return [...new Set([...missed, ...older])]
    .filter((text) => !current.has(text))
    .filter((text) =>
      syllablesOf(text).every((part) => known.includes(plain(part))),
    )
    .slice(0, REVIEW_SIZE)
    .map((text) =>
      makeQuestion(
        text,
        known,
        words.find((word) => word.text === text),
      ),
    );
}
