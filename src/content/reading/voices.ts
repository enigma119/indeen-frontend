import awaited from "./awaited.json";
import { letterOf, readingOf, syllablesOf } from "./helpers";

/** Un nom de fichier sans arabe : « كَتَبَ » devient « kaf-a_ta-a_ba-a ». */
export const voiceId = (text: string) =>
  syllablesOf(text)
    .map((part) => `${letterOf(part).id}-${readingOf(part).en.at(-1)}`)
    .join("_");

/**
 * Les lettres avec une voyelle courte ont un son enregistré, sauf ceux de
 * `awaited.json`, qui restent à créer : l'appareil les lit en attendant.
 */
export const voiceOf = (text: string) =>
  /^(?:.[\u064E-\u0650])+$/.test(text) && !awaited.includes(text)
    ? `/audio/reading/${voiceId(text)}.mp3`
    : null;
