import { inkParts } from "@/content/reading/helpers";

type Props = { text: string; className?: string };

/**
 * Un texte arabe dont les voyelles sont en couleur. Le texte complet est en
 * couleur, et les mêmes lettres sans voyelles le recouvrent à l'encre : le
 * navigateur garde ainsi les lettres attachées. Sans crénage, car la police
 * rapproche certaines lettres selon leur voyelle et décalerait les deux couches.
 * Le ر épais a sa propre couleur, comme dans les livres de tajwid.
 */
export function ArabicText({ text, className = "" }: Props) {
  return (
    <span
      lang="ar"
      dir="rtl"
      className={`relative inline-block font-arabic whitespace-nowrap [font-kerning:none] ${className}`}
    >
      <span className="text-coral">{text}</span>
      <span aria-hidden data-ink className="absolute inset-0 text-ink">
        {inkParts(text).map(({ letters, thick }, index) => (
          <span
            key={index}
            data-letters={letters}
            className={`before:content-[attr(data-letters)] ${thick ? "text-thick" : ""}`}
          />
        ))}
      </span>
    </span>
  );
}
