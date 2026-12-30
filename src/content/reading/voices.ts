import awaited from "./awaited.json";
import { isStretched, letterOf, syllablesOf, vowelOf } from "./helpers";

/**
 * Un nom de fichier sans arabe : « كَتَبَ » devient « kaf-a_ta-a_ba-a », et une
 * voyelle longue est doublée, comme « kaf-aa_nun-a » pour « كَانَ ».
 */
export const voiceId = (text: string) =>
  syllablesOf(text)
    .map((part) => {
      const vowel = vowelOf(part);
      return `${letterOf(part).id}-${isStretched(part) ? vowel + vowel : vowel}`;
    })
    .join("_");

/** Les voyelles courtes et longues ont un son enregistré, sauf ceux qu'on attend. */
export function voiceOf(text: string) {
  if (syllablesOf(text).join("") !== text) return null;
  const id = voiceId(text);
  return (awaited as string[]).includes(id) ? null : `/audio/reading/${id}.mp3`;
}
