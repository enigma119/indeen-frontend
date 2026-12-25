"use client";

import { useEffect, useRef, useState } from "react";
import { speakArabic } from "@/lib/speech";

type Props = {
  /** La voix du maître, ou null tant qu'elle n'est pas enregistrée. */
  recording: string | null;
  /** Ce que lit la voix de l'appareil en attendant. */
  spoken: string;
  label: string;
  messages: { temporary: string; noVoice: string };
};

export function ListenButton({ recording, spoken, label, messages }: Props) {
  const audio = useRef<HTMLAudioElement>(null);
  const [missing, setMissing] = useState(false);

  // Chrome ne charge ses voix qu'après un premier appel.
  useEffect(() => {
    if (recording || !window.speechSynthesis) return;
    window.speechSynthesis.getVoices();
    return () => window.speechSynthesis.cancel();
  }, [recording]);

  const play = () => {
    if (!audio.current) {
      setMissing(!speakArabic(spoken));
      return;
    }
    audio.current.currentTime = 0;
    void audio.current.play();
  };

  return (
    <div>
      {recording && <audio ref={audio} src={recording} preload="auto" />}
      <button
        type="button"
        onClick={play}
        className="inline-flex min-h-14 items-center gap-3 rounded-full bg-sun px-6 text-lg font-bold text-ink hover:bg-white"
      >
        <svg viewBox="0 0 24 24" className="size-6" aria-hidden="true">
          <path d="M3 9V15H7L13 20V4L7 9Z" fill="currentColor" />
          <path
            d="M16 8.5Q18.5 12 16 15.5M18.5 5.5Q23 12 18.5 18.5"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
          />
        </svg>
        {label}
      </button>
      {!recording && (
        <p role="status" className="mt-2">
          {missing ? messages.noVoice : messages.temporary}
        </p>
      )}
    </div>
  );
}
