import { notFound } from "next/navigation";
import { fathaLessons } from "./fatha";

/** Les adresses des leçons vont de 1 à 9. */
export const fathaParams = () =>
  fathaLessons.map((_, index) => ({ lesson: String(index + 1) }));

export async function findFathaIndex(params: Promise<{ lesson: string }>) {
  const index = Number((await params).lesson) - 1;
  if (!fathaLessons[index]) notFound();
  return index;
}
