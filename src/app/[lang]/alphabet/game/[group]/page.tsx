import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { LetterGame, type GameStep } from "@/components/alphabet/letter-game";
import { groups, lettersOf } from "@/content/alphabet/letters";
import { getDictionary, getLocale } from "@/i18n/dictionaries";
import { format, typeset } from "@/i18n/format";
import { buildQuestions, formOf } from "@/lib/alphabet";

type Props = PageProps<"/[lang]/alphabet/game/[group]">;

export const generateStaticParams = () =>
  groups.map((_, index) => ({ group: String(index + 1) }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const [{ group }, { alphabet, meta }] = await Promise.all([
    params,
    getDictionary(),
  ]);
  const title = format(alphabet.game.title, { number: group });
  return { title: `${title} | ${meta.title}` };
}

export default async function LetterGamePage({ params }: Props) {
  const [{ group }, locale, { alphabet, lesson }] = await Promise.all([
    params,
    getLocale(),
    getDictionary(),
  ]);
  const number = Number(group);
  const members = groups[number - 1];
  if (!members) notFound();

  const { game } = alphabet;
  const steps: GameStep[] = buildQuestions(lettersOf(members)).map(
    ({ letter, kind, options }) => ({
      id: `${kind}-${letter.id}`,
      prompt:
        kind === "name"
          ? format(game.name, { name: letter.name[locale] })
          : typeset(game.form, locale),
      shape: kind === "form" ? formOf(letter, "middle") : undefined,
      answer: letter.char,
      options,
    }),
  );
  const nextGroup = groups[number];

  return (
    <main className="flex flex-1 flex-col bg-lagoon-soft">
      <div className="mx-auto flex w-full max-w-2xl flex-1 flex-col px-5 pt-3 pb-6">
        <div className="mb-3 flex flex-wrap items-center justify-between gap-x-4">
          <h1 className="font-semibold">
            {format(game.title, { number: group })}
          </h1>
          <Link
            href={`/${locale}/alphabet`}
            className="grid min-h-11 place-items-center rounded-full px-4 font-semibold hover:bg-ink/5"
          >
            {alphabet.back}
          </Link>
        </div>
        <LetterGame
          steps={steps}
          messages={{ ...game, right: lesson.right, wrong: lesson.wrong }}
          next={
            <Link
              href={
                nextGroup
                  ? `/${locale}/alphabet/${nextGroup[0]}`
                  : `/${locale}/lesson/kataba/adults`
              }
              className="grid min-h-14 place-items-center rounded-full bg-night px-7 text-lg font-bold text-white hover:bg-night-deep"
            >
              {nextGroup ? game.nextGroup : game.lesson}
            </Link>
          }
        />
      </div>
    </main>
  );
}
