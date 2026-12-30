const MARKS = /[\u064B-\u0652\u0670]/g;

type Props = { text: string; className?: string };

/**
 * Un texte arabe dont les voyelles sont en couleur. Le texte complet est en
 * couleur, et les mêmes lettres sans voyelles le recouvrent à l'encre : le
 * navigateur garde ainsi les lettres attachées. Sans crénage, car la police
 * rapproche certaines lettres selon leur voyelle et décalerait les deux couches.
 */
export function ArabicText({ text, className = "" }: Props) {
  return (
    <span
      lang="ar"
      dir="rtl"
      className={`relative inline-block font-arabic whitespace-nowrap [font-kerning:none] ${className}`}
    >
      <span className="text-coral">{text}</span>
      <span
        aria-hidden
        data-letters={text.replace(MARKS, "")}
        className="absolute inset-0 text-ink before:content-[attr(data-letters)]"
      />
    </span>
  );
}
