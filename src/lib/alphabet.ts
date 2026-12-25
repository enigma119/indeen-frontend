import type { Letter } from "@/content/alphabet/letters";

/** Le tatouïl prolonge la ligne : il montre de quel côté la lettre s'attache. */
const TATWEEL = "ـ";

export type Position = "start" | "middle" | "end";

export function formOf({ char, joinsNext }: Letter, position: Position) {
  const before = position === "start" ? "" : TATWEEL;
  const after = position === "end" || !joinsNext ? "" : TATWEEL;
  return before + char + after;
}

/** L'Alif s'écrit aussi avec une hamza : on compare la lettre de base. */
const baseLetter = (char: string) => char.normalize("NFD")[0];

/** Place de la lettre étudiée dans son mot d'exemple. */
export const indexInWord = ({ char, word }: Letter) =>
  word.glyph.signs.find(
    (sign) => sign.kind === "letter" && baseLetter(sign.char) === char,
  )?.letterIndex;

export type Question = {
  letter: Letter;
  /** Reconnaître la lettre à son nom, ou sa forme à l'intérieur d'un mot. */
  kind: "name" | "form";
  options: string[];
};

/** Chaque lettre du groupe deux fois : d'abord seule, puis au milieu d'un mot. */
export function buildQuestions(group: Letter[]): Question[] {
  const chars = group.map(({ char }) => char);
  return (["name", "form"] as const).flatMap((kind, round) =>
    group.map((_, index) => {
      const shift = (index + round) % chars.length;
      return {
        // Pas l'ordre des fiches, mais toujours le même d'une partie à l'autre.
        letter: group[(index + 2) % group.length],
        kind,
        options: [...chars.slice(shift), ...chars.slice(0, shift)],
      };
    }),
  );
}
