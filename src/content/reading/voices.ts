import awaited from "./awaited.json";
import {
  hasTanwin,
  isStretched,
  letterOf,
  syllablesOf,
  vowelOf,
} from "./helpers";

/**
 * Un nom de fichier sans arabe : « كَتَبَ » devient « kaf-a_ta-a_ba-a », et une
 * voyelle longue est doublée, comme « kaf-aa_nun-a » pour « كَانَ ». Un tanwin
 * ajoute « n », comme « nun-aa_ra-un » pour « نَارٌ ».
 */
export const voiceId = (text: string) =>
  syllablesOf(text)
    .map((part) => {
      const vowel = vowelOf(part);
      const end = isStretched(part) ? vowel : hasTanwin(part) ? "n" : "";
      return `${letterOf(part).id}-${vowel}${end}`;
    })
    .join("_");

/** Les voyelles courtes, longues et le tanwin ont un son enregistré, sauf ceux qu'on attend. */
export function voiceOf(text: string) {
  if (syllablesOf(text).join("") !== text) return null;
  const id = voiceId(text);
  return (awaited as string[]).includes(id) ? null : `/audio/reading/${id}.mp3`;
}
