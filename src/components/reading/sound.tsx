"use client";

import { useEffect, useState, type ReactNode } from "react";
import type { Example } from "@/content/reading/lessons";
import { syllablesOf } from "@/content/reading/helpers";
import type { Locale } from "@/i18n/config";
import { speakArabic } from "@/lib/speech";

export type VoiceMessages = {
  temporary: string;
  noVoice: string;
  soon: string;
};

/** Ce qu'on explique sous le son : voix de l'appareil, aucune, ou pas encore. */
export type VoiceSource = keyof VoiceMessages;

/**
 * L'appareil avale souvent la dernière voyelle : « katab » pour « kataba ».
 * Il ne lit donc que les syllabes seules. Le reste attend la voix du maître.
 */
export function useVoice() {
  const [source, setSource] = useState<VoiceSource>("temporary");

  // Chrome ne charge ses voix qu'après un premier appel.
  useEffect(() => {
    window.speechSynthesis?.getVoices();
    return stop;
  }, []);

  const say = (text: string) => {
    stop();
    if (syllablesOf(text).length > 1) setSource("soon");
    else setSource(speakArabic(text) ? "temporary" : "noVoice");
  };

  return { source, say, stop };
}

const stop = () => window.speechSynthesis?.cancel();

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
