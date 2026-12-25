import { cast, type CharacterName } from "./cast";
import { Person } from "./person";

/** Portrait décoratif : le texte à côté porte toujours l'information. */
export function Portrait({
  name,
  className,
}: {
  name: CharacterName;
  className?: string;
}) {
  return (
    <svg viewBox="-110 -256 220 220" className={className} aria-hidden="true">
      <clipPath id={`portrait-${name}`}>
        <circle cy="-146" r="110" />
      </clipPath>
      <g clipPath={`url(#portrait-${name})`}>
        <circle cy="-146" r="110" fill="#2b9a90" />
        <Person look={cast[name]} />
      </g>
    </svg>
  );
}
