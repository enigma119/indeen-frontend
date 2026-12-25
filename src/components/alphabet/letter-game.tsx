"use client";

import { useState, type ReactNode } from "react";
import { Choices } from "@/components/lesson/choices";
import { StepFrame, type FrameMessages } from "@/components/step-frame";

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
  messages: FrameMessages & { right: string; wrong: string };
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

  return (
    <StepFrame
      position={position}
      total={steps.length}
      ready={solved}
      messages={messages}
      onMove={goTo}
      next={next}
    >
      {step && (
        <>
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
        </>
      )}
    </StepFrame>
  );
}
