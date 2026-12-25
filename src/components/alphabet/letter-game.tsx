"use client";

import { useState, type ReactNode } from "react";
import { Choices } from "@/components/lesson/choices";

export type GameStep = {
  id: string;
  prompt: string;
  /** La forme attachée à reconnaître, quand la question porte sur l'écriture. */
  shape?: string;
  answer: string;
  options: string[];
};

type Props = {
  steps: GameStep[];
  messages: {
    right: string;
    wrong: string;
    next: string;
    finish: string;
    done: string;
    again: string;
  };
  /** Ce qu'on propose après le jeu. */
  next: ReactNode;
};

export function LetterGame({ steps, messages, next }: Props) {
  const [position, setPosition] = useState(0);
  const [solved, setSolved] = useState(false);
  const step = steps.at(position);

  const goTo = (target: number) => {
    setPosition(target);
    setSolved(false);
  };

  if (!step) {
    return (
      <div className="flex flex-1 flex-col items-center justify-center gap-8 text-center">
        <p className="font-title text-3xl leading-tight font-bold text-balance">
          {messages.done}
        </p>
        <div className="flex flex-wrap justify-center gap-3">
          <button
            type="button"
            onClick={() => goTo(0)}
            className="min-h-14 rounded-full px-6 text-lg font-bold hover:bg-ink/5"
          >
            {messages.again}
          </button>
          {next}
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-1 flex-col">
      <div
        className="h-2.5 overflow-hidden rounded-full bg-ink/12"
        aria-hidden="true"
      >
        <div
          className="h-full rounded-full bg-lagoon transition-[width] duration-300"
          style={{ width: `${((position + 1) / steps.length) * 100}%` }}
        />
      </div>
      <div className="flex flex-1 flex-col justify-center gap-6 py-6">
        <p className="text-center font-title text-3xl leading-tight font-bold text-balance">
          {step.prompt}
        </p>
        {step.shape && (
          <p
            lang="ar"
            dir="rtl"
            className="text-center font-arabic text-8xl leading-[1.7] text-lagoon"
          >
            {step.shape}
          </p>
        )}
        <Choices
          key={step.id}
          options={step.options}
          answer={step.answer}
          arabic
          messages={messages}
          onSolved={() => setSolved(true)}
        />
      </div>
      <button
        type="button"
        disabled={!solved}
        onClick={() => goTo(position + 1)}
        className="min-h-14 self-end rounded-full bg-night px-9 text-lg font-bold text-white hover:bg-night-deep disabled:bg-ink/12 disabled:text-ink/55"
      >
        {position === steps.length - 1 ? messages.finish : messages.next}
      </button>
    </div>
  );
}
