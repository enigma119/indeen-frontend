"use client";

import { useEffect, useState, type ReactNode } from "react";
import type { Example } from "@/content/reading/lessons";
import { voiceOf } from "@/content/reading/voices";
import type { Locale } from "@/i18n/config";
import { speakArabic } from "@/lib/speech";

export type VoiceMessages = {
  recorded: string;
  failed: string;
  temporary: string;
  noVoice: string;
};

/** Ce qu'on explique sous le son : enregistré, en panne, voix de l'appareil ou aucune. */
export type VoiceSource = keyof VoiceMessages;

/** Un seul lecteur : toucher une case coupe le son d'avant. */
let player: HTMLAudioElement | undefined;

const stop = () => {
  player?.pause();
  window.speechSynthesis?.cancel();
};

/** Joue le son enregistré. L'appareil lit les signes qui n'en ont pas encore. */
export function useVoice() {
  const [source, setSource] = useState<VoiceSource>("recorded");

  // Chrome ne charge ses voix qu'après un premier appel.
  useEffect(() => {
    window.speechSynthesis?.getVoices();
    return stop;
  }, []);

  const say = (text: string) => {
    stop();
    const recording = voiceOf(text);
    if (!recording) {
      setSource(speakArabic(text) ? "temporary" : "noVoice");
      return;
    }
    setSource("recorded");
    player ??= new Audio();
    player.src = recording;
    player.play().catch((error: DOMException) => {
      // Toucher une autre case interrompt ce son : ce n'est pas une panne.
      if (error.name !== "AbortError") setSource("failed");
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
        source === "noVoice" || source === "failed"
          ? "sticky top-2 z-10 mt-2 rounded-2xl bg-ink p-4 text-lg text-white"
          : "mt-2 text-lg"
      }
    >
      {source === "noVoice" || source === "failed" ? (
        messages[source]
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
