import type { Locale } from "@/i18n/config";
import { buildPage } from "@/lib/reading";
import { letters } from "./alphabet/letters";
import {
  longSyllable,
  readingOf,
  syllable,
  tanwinSyllable,
} from "./reading/helpers";
import { stages } from "./reading/stages";
import { voiceId } from "./reading/voices";

/** Tout ce que le maître peut enregistrer. La liste suit les leçons. */
export function recordItems(locale: Locale) {
  const syllables = [syllable, longSyllable, tanwinSyllable].flatMap((write) =>
    (["a", "i", "u"] as const).flatMap((vowel) =>
      letters.map(({ id }) => write(id, vowel)),
    ),
  );
  const words = stages.flatMap(({ lessons }) =>
    lessons.flatMap((lesson) => [
      ...lesson.words,
      ...lesson.rereadings,
      ...lesson.contrasts.flat(),
    ]),
  );
  const pages = stages.flatMap(({ id, lessons }) =>
    lessons.map((_, index) => buildPage(`${id}-${index + 1}`)),
  );
  const combinations = pages.flatMap((page) => [
    ...page.combinations.flatMap(({ items }) => items),
    ...page.build.flatMap(({ parts }) => parts.map(({ text }) => text)),
  ]);

  // Un son déjà demandé plus haut n'est pas redemandé.
  const seen = new Set<string>();
  const itemsOf = (texts: string[]) =>
    texts
      .map((text) => ({
        id: voiceId(text),
        text,
        name: readingOf(text)[locale],
      }))
      .filter(({ id }) => !seen.has(id) && seen.add(id));

  return [
    {
      id: "letters" as const,
      items: letters.map(({ id, char, name }) => ({
        id: id as string,
        text: char,
        name: name[locale],
      })),
    },
    { id: "syllables" as const, items: itemsOf(syllables) },
    { id: "words" as const, items: itemsOf(words.map(({ text }) => text)) },
    { id: "combinations" as const, items: itemsOf(combinations) },
  ];
}
