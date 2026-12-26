"use client";

import { useState } from "react";

type Props = {
  options: string[];
  answer: string;
  arabic?: boolean;
  messages: { right: string; wrong: string };
  /** Appelé avec true si la première réponse était la bonne. */
  onSolved: (firstTry: boolean) => void;
};

/** Un choix sans pénalité : on réessaie jusqu'à trouver. */
export function Choices({
  options,
  answer,
  arabic,
  messages,
  onSolved,
}: Props) {
  const [tried, setTried] = useState<string[]>([]);
  const solved = tried.includes(answer);

  const choose = (option: string) => {
    setTried([...tried, option]);
    if (option === answer) onSolved(tried.length === 0);
  };

  return (
    <div>
      <div className="mx-auto flex max-w-md flex-wrap justify-center gap-3">
        {options.map((option) => {
          const wasTried = tried.includes(option);
          const state = !wasTried
            ? "border-ink/20 bg-white hover:border-lagoon"
            : option === answer
              ? "border-lagoon bg-lagoon text-white"
              : "animate-nudge border-ink/10 bg-white text-ink/35";
          return (
            <button
              key={option}
              type="button"
              lang={arabic ? "ar" : undefined}
              disabled={wasTried || solved}
              onClick={() => choose(option)}
              className={`min-h-20 rounded-2xl border-2 px-2 transition-colors ${state} ${
                arabic
                  ? "w-[4.75rem] pb-4 font-arabic text-5xl leading-[4.1rem]"
                  : "min-w-24 flex-1 font-title text-2xl font-bold"
              }`}
            >
              {option}
            </button>
          );
        })}
      </div>
      <Feedback
        text={solved ? messages.right : tried.length > 0 ? messages.wrong : ""}
        good={solved}
      />
    </div>
  );
}

export function Feedback({ text, good }: { text: string; good: boolean }) {
  return (
    <p
      role="status"
      className={`mt-4 min-h-7 text-center text-lg font-semibold ${good ? "text-lagoon" : "text-coral"}`}
    >
      {text}
    </p>
  );
}
