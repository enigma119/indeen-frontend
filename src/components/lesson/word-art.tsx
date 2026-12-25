import type { GlyphSign, GlyphWord } from "@/content/lessons/types";

export type Tone = "ink" | "letter" | "vowel" | "faded";

const fills: Record<Tone, string> = {
  ink: "fill-ink",
  letter: "fill-lagoon",
  vowel: "fill-coral",
  faded: "fill-faded",
};

type Props = {
  word: GlyphWord;
  className?: string;
  tone?: (sign: GlyphSign) => Tone;
  /** La lettre mise en avant grandit légèrement, avec ses voisines en place. */
  activeLetter?: number | null;
  onLetter?: (letterIndex: number) => void;
};

/**
 * Un mot arabe dont chaque lettre s'anime sans rompre les liaisons.
 * Le mot reste un vrai texte pour les lecteurs d'écran.
 */
export function WordArt({
  word,
  className,
  tone = () => "ink",
  activeLetter = null,
  onLetter,
}: Props) {
  const letterCount = 1 + Math.max(...word.signs.map((s) => s.letterIndex));

  return (
    <div className={className}>
      <span className="sr-only" lang="ar" dir="rtl">
        {word.text}
      </span>
      <svg
        viewBox={word.viewBox.join(" ")}
        aria-hidden="true"
        className="h-full w-full overflow-visible"
      >
        {Array.from({ length: letterCount }, (_, letterIndex) => {
          const signs = word.signs.filter((s) => s.letterIndex === letterIndex);
          const [x, y] = signs[0].center;
          return (
            <g
              key={letterIndex}
              data-letter={letterIndex}
              data-active={activeLetter === letterIndex || undefined}
              className={
                onLetter ? "word-letter cursor-pointer" : "word-letter"
              }
              style={{ transformOrigin: `${x}px ${y}px` }}
              onPointerEnter={
                onLetter &&
                ((event) => {
                  if (event.pointerType === "mouse") onLetter(letterIndex);
                })
              }
              onClick={onLetter && (() => onLetter(letterIndex))}
            >
              {signs.map((sign) => (
                <path
                  key={`${sign.kind}-${sign.char}`}
                  d={sign.d}
                  className={`${fills[tone(sign)]} transition-[fill] duration-300`}
                />
              ))}
            </g>
          );
        })}
      </svg>
    </div>
  );
}
