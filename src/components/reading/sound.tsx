"use client";

import { useEffect, useState, type ReactNode } from "react";
import type { Example } from "@/content/reading/lessons";
import type { Locale } from "@/i18n/config";
import { speakArabic } from "@/lib/speech";

export type VoiceMessages = { temporary: string; noVoice: string };

export function useVoice() {
  const [missing, setMissing] = useState(false);

  // Chrome ne charge ses voix qu'après un premier appel.
  useEffect(() => {
    window.speechSynthesis?.getVoices();
    return () => window.speechSynthesis?.cancel();
  }, []);

  return { missing, say: (text: string) => setMissing(!speakArabic(text)) };
}

/** Sans voix arabe, l'explication reste visible même en bas de la page. */
export function VoiceNote({
  missing,
  messages,
  children,
}: {
  missing: boolean;
  messages: VoiceMessages;
  children: ReactNode;
}) {
  return (
    <p
      role="status"
      className={
        missing
          ? "sticky top-2 z-10 mt-2 rounded-2xl bg-ink p-4 text-lg text-white"
          : "mt-2 text-lg"
      }
    >
      {missing ? (
        messages.noVoice
      ) : (
        <>
          {children} {messages.temporary}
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
