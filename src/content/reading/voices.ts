import { letterOf, readingOf, syllablesOf } from "./helpers";

/** Un nom de fichier sans arabe : « كَتَبَ » devient « kaf-a_ta-a_ba-a ». */
export const voiceId = (text: string) =>
  syllablesOf(text)
    .map((part) => `${letterOf(part).id}-${readingOf(part).en.at(-1)}`)
    .join("_");

/** Seules les lettres avec fatha ou kasra ont un son enregistré. */
export const voiceOf = (text: string) =>
  /^(?:.[\u064E\u0650])+$/.test(text)
    ? `/audio/reading/${voiceId(text)}.mp3`
    : null;
