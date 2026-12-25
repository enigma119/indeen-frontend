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
    <svg viewBox="-90 -246 180 210" className={className} aria-hidden="true">
      <Person look={cast[name]} />
    </svg>
  );
}
