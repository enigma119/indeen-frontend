/**
 * Lit un texte avec la voix arabe de l'appareil.
 * Rend false s'il n'en a pas : une autre langue lirait les lettres de travers.
 */
export function speakArabic(text: string) {
  const synth = window.speechSynthesis;
  const voice = synth
    ?.getVoices()
    .find(({ lang }) => /^ar([-_]|$)/i.test(lang));
  if (!voice) return false;

  const speech = new SpeechSynthesisUtterance(text);
  speech.voice = voice;
  speech.lang = voice.lang;
  speech.rate = 0.75;
  synth.cancel();
  synth.speak(speech);
  return true;
}
