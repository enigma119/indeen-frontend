"use client";

import { useEffect, useState } from "react";

type Props = {
  readyLabel: string;
  answerLabel: string;
  answer: string;
  onRevealed: () => void;
};

/** Trois secondes pour lire seul, puis la réponse apparaît. */
export function Countdown({
  readyLabel,
  answerLabel,
  answer,
  onRevealed,
}: Props) {
  const [seconds, setSeconds] = useState<number | null>(null);

  useEffect(() => {
    if (seconds === null || seconds === 0) return;
    const timer = setTimeout(() => {
      setSeconds(seconds - 1);
      if (seconds === 1) onRevealed();
    }, 1000);
    return () => clearTimeout(timer);
  }, [seconds, onRevealed]);

  if (seconds === null) {
    return (
      <div className="flex justify-center">
        <button
          type="button"
          onClick={() => setSeconds(3)}
          className="min-h-14 rounded-full bg-sun px-8 text-lg font-bold shadow-[0_4px_0_#d99a1c] active:translate-y-1 active:shadow-none"
        >
          {readyLabel}
        </button>
      </div>
    );
  }

  return (
    <p role="status" className="text-center">
      {seconds > 0 ? (
        <span
          key={seconds}
          className="block animate-drop font-title text-7xl font-bold text-coral"
        >
          {seconds}
        </span>
      ) : (
        <>
          <span className="block text-lg">{answerLabel}</span>
          <span className="block font-title text-6xl font-bold text-lagoon">
            {answer}
          </span>
        </>
      )}
    </p>
  );
}
