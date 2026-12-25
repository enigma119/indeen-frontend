"use client";

import { useRef } from "react";

export function ListenButton({ src, label }: { src: string; label: string }) {
  const audio = useRef<HTMLAudioElement>(null);

  const play = () => {
    if (!audio.current) return;
    audio.current.currentTime = 0;
    void audio.current.play();
  };

  return (
    <>
      <audio ref={audio} src={src} preload="auto" />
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
    </>
  );
}
