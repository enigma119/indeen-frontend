"use client";

import { useRef, useState } from "react";

type Props = {
  recording: string;
  label: string;
  /** Dit d'où vient la voix. Absent quand c'est celle du maître. */
  note?: string;
  failed: string;
};

export function ListenButton({ recording, label, note, failed }: Props) {
  const audio = useRef<HTMLAudioElement>(null);
  const [broken, setBroken] = useState(false);

  const play = () => {
    const player = audio.current!;
    setBroken(false);
    // Après une panne, il faut redemander le fichier.
    if (player.error) player.load();
    player.currentTime = 0;
    player.play().catch((error: DOMException) => {
      if (error.name !== "AbortError") setBroken(true);
    });
  };

  return (
    <div>
      <audio ref={audio} src={recording} preload="auto" />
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
      {(broken || note) && (
        <p role="status" className="mt-2">
          {broken ? failed : note}
        </p>
      )}
    </div>
  );
}
