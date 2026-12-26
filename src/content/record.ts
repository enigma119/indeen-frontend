import type { Locale } from "@/i18n/config";
import { buildPage } from "@/lib/reading";
import { letters } from "./alphabet/letters";
import { letterOf, readingOf, syllable, syllablesOf } from "./reading/helpers";
import { stages } from "./reading/stages";

/** Un nom de fichier sans arabe : « كَتَبَ » devient « kaf-a_ta-a_ba-a ». */
export const voiceId = (text: string) =>
  syllablesOf(text)
    .map((part) => `${letterOf(part).id}-${readingOf(part).en.at(-1)}`)
    .join("_");

/** Tout ce que le maître peut enregistrer. La liste suit les leçons. */
export function recordItems(locale: Locale) {
  const syllables = (["a", "i"] as const).flatMap((vowel) =>
    letters.map(({ id }) => syllable(id, vowel)),
  );
  const words = stages.flatMap(({ lessons }) =>
    lessons.flatMap((lesson) => [...lesson.words, ...lesson.rereadings]),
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
      .filter((text) => !seen.has(text) && seen.add(text))
      .map((text) => ({
        id: voiceId(text),
        text,
        name: readingOf(text)[locale],
      }));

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
