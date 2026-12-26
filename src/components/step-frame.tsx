import type { ReactNode } from "react";

export type FrameMessages = {
  next: string;
  finish: string;
  done: string;
  again: string;
};

type Props = {
  /** Égale au total quand tout est fini. */
  position: number;
  total: number;
  /** Peut-on passer à la suite ? */
  ready: boolean;
  messages: FrameMessages;
  onMove: (position: number) => void;
  /** Ce qu'on propose à la fin. */
  next: ReactNode;
  children: ReactNode;
};

/** Le cadre d'une suite d'écrans : progression, bouton pour avancer et fin. */
export function StepFrame({
  position,
  total,
  ready,
  messages,
  onMove,
  next,
  children,
}: Props) {
  if (position >= total) {
    return (
      <div className="flex flex-1 flex-col items-center justify-center gap-8 text-center">
        <p className="font-title text-3xl leading-tight font-bold text-balance">
          {messages.done}
        </p>
        <div className="flex flex-wrap justify-center gap-3">
          <button
            type="button"
            onClick={() => onMove(0)}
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
          style={{ width: `${((position + 1) / total) * 100}%` }}
        />
      </div>
      <div className="flex flex-1 flex-col justify-center gap-6 py-6">
        {children}
      </div>
      <button
        type="button"
        disabled={!ready}
        onClick={() => onMove(position + 1)}
        className="min-h-14 self-end rounded-full bg-night px-9 text-lg font-bold text-white hover:bg-night-deep disabled:bg-ink/12 disabled:text-ink/55"
      >
        {position === total - 1 ? messages.finish : messages.next}
      </button>
    </div>
  );
}
