import { dammaStage } from "./damma";
import { fathaStage } from "./fatha";
import { kasraStage } from "./kasra";
import { longStage } from "./long";
import { reviewStage } from "./review";
import type { Stage } from "./stage";

/** Les étapes ouvertes, dans l'ordre du parcours. */
export const stages: Stage[] = [
  fathaStage,
  kasraStage,
  dammaStage,
  reviewStage,
  longStage,
];
