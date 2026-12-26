import type { Phase } from "@/lib/reading";
import type { VoiceMessages } from "./sound";

/** Les textes d'une leçon de lecture, dans la langue choisie. */
export type ReadingMessages = {
  phases: Record<Phase, string>;
  listenHint: string;
  pairsHint: string;
  firstLetter: string;
  withNew: string;
  withKnown: string;
  addLetter: string;
  readAloud: string;
  find: string;
  split: string;
  listen: string;
  source: string;
  score: string;
  well: string;
  retry: string;
  next: string;
  finish: string;
  again: string;
  right: string;
  wrong: string;
  voice: VoiceMessages;
};
