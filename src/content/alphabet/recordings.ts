import { syllable } from "../reading/helpers";
import { voiceOf } from "../reading/voices";
import type { LetterId } from "./letters";

/**
 * Lettres dont la voix du maître est prête, dans public/audio/letters/<id>.mp3.
 * La liste reste vide tant qu'il n'a pas enregistré et donné son accord écrit.
 */
export const recordedLetters: LetterId[] = [];

/** La voix du maître si elle existe, sinon le son des leçons, avec une fatha. */
export const recordingOf = (id: LetterId) =>
  recordedLetters.includes(id)
    ? `/audio/letters/${id}.mp3`
    : voiceOf(syllable(id, "a"))!;
