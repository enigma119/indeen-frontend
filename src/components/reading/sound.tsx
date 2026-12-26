"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import type { Example } from "@/content/reading/lessons";
import { wordAudioOf } from "@/content/reading/word-audio";
import type { Locale } from "@/i18n/config";
import { speakArabic } from "@/lib/speech";

export type VoiceMessages = {
  temporary: string;
  noVoice: string;
  recorded: string;
};

/** La voix entendue en dernier : enregistrée, celle de l'appareil, ou aucune. */
export type VoiceSource = "recorded" | "temporary" | "noVoice";

/** Lit un mot avec sa voix enregistrée, et le reste avec l'appareil. */
export function useVoice() {
  const [source, setSource] = useState<VoiceSource>("temporary");
  const playing = useRef<HTMLAudioElement | null>(null);

  const stop = () => {
    playing.current?.pause();
    playing.current = null;
    window.speechSynthesis?.cancel();
  };

  // Chrome ne charge ses voix qu'après un premier appel.
  useEffect(() => {
    window.speechSynthesis?.getVoices();
    return stop;
  }, []);

  const speak = (text: string) =>
    setSource(speakArabic(text) ? "temporary" : "noVoice");

  const say = (text: string) => {
    stop();
    const url = wordAudioOf(text);
    if (!url) return speak(text);

    const audio = new Audio(url);
    playing.current = audio;
    setSource("recorded");
    audio.play().catch(() => {
      // Un autre son a pu être demandé pendant le chargement.
      if (playing.current === audio) speak(text);
    });
  };

  return { source, say, stop };
}

/** Sans voix arabe, l'explication reste visible même en bas de la page. */
export function VoiceNote({
  source,
  messages,
  children,
}: {
  source: VoiceSource;
  messages: VoiceMessages;
  children: ReactNode;
}) {
  return (
    <p
      role="status"
      className={
        source === "noVoice"
          ? "sticky top-2 z-10 mt-2 rounded-2xl bg-ink p-4 text-lg text-white"
          : "mt-2 text-lg"
      }
    >
      {source === "noVoice" ? (
        messages.noVoice
      ) : (
        <>
          {children} {messages[source]}
        </>
      )}
    </p>
  );
}

/** Une case à toucher pour entendre ce qui est écrit. */
export function SoundTile({
  example: { text, reading, heavy },
  locale,
  onPlay,
}: {
  example: Example;
  locale: Locale;
  onPlay: (text: string) => void;
}) {
  return (
    <button
      type="button"
      onClick={() => onPlay(text)}
      className={`flex w-full min-w-[4.5rem] flex-col items-center rounded-2xl pb-2 transition-colors hover:bg-lagoon hover:text-white ${
        heavy ? "bg-coral-soft" : "bg-lagoon-soft"
      }`}
    >
      <span
        lang="ar"
        dir="rtl"
        className="h-20 pt-1.5 font-arabic text-4xl leading-[4.4rem] font-normal"
      >
        {text}
      </span>
      <span
        dir="ltr"
        className="mt-2 font-title text-xl leading-none font-bold"
      >
        {reading[locale]}
      </span>
    </button>
  );
}
