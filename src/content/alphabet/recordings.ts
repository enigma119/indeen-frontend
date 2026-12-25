import type { LetterId } from "./letters";

/**
 * Lettres dont la voix du maître est prête, dans public/audio/letters/<id>.mp3.
 * La liste reste vide tant qu'il n'a pas enregistré et donné son accord écrit.
 */
export const recordedLetters: LetterId[] = [];

export const recordingOf = (id: LetterId) =>
  recordedLetters.includes(id) ? `/audio/letters/${id}.mp3` : null;
