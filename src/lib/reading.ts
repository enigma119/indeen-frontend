import type { LetterId } from "@/content/alphabet/letters";
import { fathaLessons, type ReadingWord } from "@/content/reading/fatha";
import { lettersIn, readingOf, textOf } from "@/content/reading/helpers";
import type { Localized } from "@/i18n/config";

export type Question = {
  text: string;
  letters: LetterId[];
  /** Présent quand c'est un vrai mot. */
  word?: ReadingWord;
  answer: Localized;
  options: Localized[];
};

export type Combinations = {
  kind: "new" | "known" | "pairs";
  columns: number;
  items: LetterId[][];
};

/** Tout ce qu'on lit dans une leçon, sur une seule page. */
export type LessonPage = {
  letters: LetterId[];
  combinations: Combinations[];
  /** Construits en ligne : deux lettres, assemblées, puis la suivante. */
  build: ReadingWord[];
  /** Lus en entier, côte à côte. */
  read: ReadingWord[];
};

/** Combien de mots, au moins, on lit à la fin d'une page. */
const READ_SIZE = 12;

/** Combien de mots au plus sont demandés dans un test. */
const TEST_WORDS = 8;

/** Combien de réponses anciennes on relit à la fin d'un test. */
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
    text: textOf(ids),
    letters: ids,
    word,
    answer,
    options: wrong.toSpliced(place, 0, answer),
  };
}

const at = (list: LetterId[], index: number) => list[index % list.length];

/** Chaque nouvelle lettre, suivie des autres : une ligne par lettre. */
function together(fresh: LetterId[]): Combinations {
  const columns = Math.min(4, fresh.length - 1);
  return {
    kind: "new",
    columns,
    items: fresh.flatMap((first, row) =>
      Array.from({ length: columns }, (_, column) => [
        first,
        at(fresh, row + column + 1),
      ]),
    ),
  };
}

/** Chaque nouvelle lettre avec des anciennes, tantôt devant, tantôt derrière. */
function withKnown(fresh: LetterId[], known: LetterId[]): Combinations {
  const perLetter = fresh.length > 4 ? 4 : 8;
  return {
    kind: "known",
    columns: 4,
    items: fresh.flatMap((letter, row) =>
      Array.from({ length: perLetter }, (_, column) => {
        const pair = [letter, at(known, row * perLetter + column)];
        return column % 2 === 0 ? pair : pair.reverse();
      }),
    ),
  };
}

const olderWords = (index: number) =>
  fathaLessons
    .slice(0, index)
    .flatMap(({ words }) => words)
    .toReversed();

/** Dans un autre ordre que la construction, pour ne pas réciter. */
const shuffled = (words: ReadingWord[]) => [
  ...words.slice(2),
  ...words.slice(0, 2),
];

export function buildPage(index: number): LessonPage {
  const { newLetters, pairs, words, rereadings } = fathaLessons[index];
  const known = knownBefore(index);
  const combinations: Combinations[] = [];

  if (newLetters.length > 0) combinations.push(together(newLetters));
  if (newLetters.length > 0 && known.length > 0) {
    combinations.push(withKnown(newLetters, known));
  }
  if (pairs.length > 0) {
    combinations.push({
      kind: "pairs",
      columns: 4,
      items: pairs.flatMap(([light, other]) => [
        [light],
        [other],
        [light, other],
        [other, light],
      ]),
    });
  }

  const own = [...shuffled(words), ...rereadings];
  const missing = Math.max(0, READ_SIZE - own.length);
  const older = olderWords(index).filter((word) => !own.includes(word));
  return {
    letters: newLetters,
    combinations,
    build: words.filter(({ letters }) => letters.length > 2),
    read: [...own, ...older.slice(0, missing)],
  };
}

/** Le test d'une leçon, sans la révision qui dépend de l'élève. */
export function buildTest(index: number): Question[] {
  const { newLetters, pairs, words, rereadings } = fathaLessons[index];
  const known = knownBefore(index);
  const pool = [...newLetters, ...known];
  const fresh = newLetters.length > 0 ? together(newLetters).items : [];
  const mixed =
    newLetters.length > 0 && known.length > 0
      ? withKnown(newLetters, known).items
      : [];
  // Une combinaison sur cinq : les lettres et les places varient.
  const sample = (items: LetterId[][], size: number) =>
    items.filter((_, position) => position % 5 === 0).slice(0, size);

  return [
    ...[...sample(fresh, 3), ...sample(mixed, 3)].map((ids) =>
      makeQuestion(ids, pool),
    ),
    ...pairs.map((pair) => makeQuestion(pair, pair)),
    ...[...shuffled(words), ...rereadings]
      .slice(0, TEST_WORDS)
      .map((word) => makeQuestion(word.letters, pool, word)),
  ];
}

/** D'abord ce que l'élève a raté, puis des mots des leçons d'avant. */
export function buildReview(index: number, missed: string[]): Question[] {
  if (index === 0) return [];
  const known = knownBefore(index);
  const current = new Set(buildTest(index).map(({ text }) => text));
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
        words.find((word) => word.text === text),
      ),
    );
}
