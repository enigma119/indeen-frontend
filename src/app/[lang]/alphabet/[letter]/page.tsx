import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ListenButton } from "@/components/alphabet/listen-button";
import { MouthDiagram } from "@/components/alphabet/mouth-diagram";
import { WordArt } from "@/components/lesson/word-art";
import { getLetter, groups, letters } from "@/content/alphabet/letters";
import { recordedLetters, recordingOf } from "@/content/alphabet/recordings";
import { getDictionary, getLocale } from "@/i18n/dictionaries";
import { format, typeset } from "@/i18n/format";
import { formOf, indexInWord } from "@/lib/alphabet";

type Props = PageProps<"/[lang]/alphabet/[letter]">;

export const generateStaticParams = () =>
  letters.map(({ id }) => ({ letter: id }));

async function findLetter(params: Props["params"]) {
  const letter = getLetter((await params).letter);
  if (!letter) notFound();
  return letter;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const [letter, locale, { meta }] = await Promise.all([
    findLetter(params),
    getLocale(),
    getDictionary(),
  ]);
  return { title: `${letter.name[locale]} ${letter.char} | ${meta.title}` };
}

export default async function LetterPage({ params }: Props) {
  const [letter, locale, { alphabet }] = await Promise.all([
    findLetter(params),
    getLocale(),
    getDictionary(),
  ]);
  const name = letter.name[locale];
  const zone = alphabet.zones[letter.zone];
  const highlighted = indexInWord(letter);
  const position = letters.indexOf(letter);
  const previous = letters.at(position - 1);
  const next = letters.at(position + 1);
  const group = groups.findIndex((ids) => ids.includes(letter.id)) + 1;
  const endsGroup = groups[group - 1].at(-1) === letter.id;

  return (
    <main className="flex flex-1 flex-col bg-mist">
      <div className="bg-night text-white">
        <div className="mx-auto max-w-4xl px-5 pb-8">
          <Link
            href={`/${locale}/alphabet`}
            className="-ml-4 inline-grid min-h-11 place-items-center rounded-full px-4 font-semibold hover:bg-white/10"
          >
            {alphabet.back}
          </Link>
          <div className="mt-2 grid items-center gap-x-10 gap-y-4 sm:grid-cols-[auto_1fr]">
            <p
              lang="ar"
              className="text-center font-arabic text-[9rem] leading-[1.45] text-sun sm:min-w-56 sm:text-[11rem]"
            >
              {letter.char}
            </p>
            <div>
              <h1 className="font-title text-5xl leading-none font-bold">
                {name}
              </h1>
              {letter.heavy && (
                <p className="mt-3 inline-block rounded-full bg-coral px-3 py-1 font-semibold">
                  {alphabet.heavy}
                </p>
              )}
              <p className="mt-3 text-xl leading-snug text-pretty">
                {typeset(letter.sound[locale], locale)}
              </p>
              <div className="mt-5">
                <ListenButton
                  key={letter.id}
                  recording={recordingOf(letter.id)}
                  label={format(alphabet.listen, { name })}
                  note={
                    recordedLetters.includes(letter.id)
                      ? undefined
                      : alphabet.voice.recorded
                  }
                  failed={alphabet.voice.failed}
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="mx-auto grid w-full max-w-4xl flex-1 gap-5 px-5 py-6 md:grid-cols-2">
        <section className="rounded-3xl bg-white p-5">
          <h2 className="font-title text-2xl font-bold">{alphabet.where}</h2>
          <p className="text-lg first-letter:uppercase">{zone}</p>
          <MouthDiagram
            zone={letter.zone}
            label={format(alphabet.diagram, { zone })}
            className="mx-auto mt-3 w-full max-w-72"
          />
        </section>

        <div className="grid gap-5">
          <section className="rounded-3xl bg-white p-5">
            <h2 className="font-title text-2xl font-bold">{alphabet.write}</h2>
            <dl dir="rtl" className="mt-3 grid grid-cols-3 gap-2 text-center">
              {(["start", "middle", "end"] as const).map((where) => (
                <div
                  key={where}
                  className="flex flex-col-reverse rounded-2xl bg-lagoon-soft px-1 pb-2"
                >
                  <dt dir="ltr" className="font-semibold">
                    {alphabet[where]}
                  </dt>
                  <dd
                    lang="ar"
                    className="font-arabic text-5xl leading-[5.5rem]"
                  >
                    {formOf(letter, where)}
                  </dd>
                </div>
              ))}
            </dl>
            {!letter.joinsNext && <p className="mt-3">{alphabet.noJoin}</p>}
          </section>

          <section className="rounded-3xl bg-sun-soft p-5">
            <h2 className="font-title text-2xl font-bold">{alphabet.inWord}</h2>
            <div className="mt-2 flex items-center justify-between gap-4">
              <p>
                <span className="block font-title text-2xl font-bold">
                  {letter.word.reading[locale]}
                </span>
                {letter.word.translation[locale]}
              </p>
              <WordArt
                word={letter.word.glyph}
                tone={({ kind, letterIndex }) =>
                  kind === "letter" && letterIndex === highlighted
                    ? "vowel"
                    : "ink"
                }
                className="h-28 w-44"
              />
            </div>
          </section>
        </div>
      </div>

      <nav className="mx-auto flex w-full max-w-4xl items-center justify-between gap-3 px-5 pb-6">
        {previous && position > 0 ? (
          <Link
            href={`/${locale}/alphabet/${previous.id}`}
            className="grid min-h-14 place-items-center rounded-full px-5 font-semibold hover:bg-ink/5"
          >
            {alphabet.previous}
          </Link>
        ) : (
          <span />
        )}
        <Link
          href={
            endsGroup
              ? `/${locale}/alphabet/game/${group}`
              : `/${locale}/alphabet/${next?.id}`
          }
          className="grid min-h-14 place-items-center rounded-full bg-night px-7 text-lg font-bold text-white hover:bg-night-deep"
        >
          {endsGroup ? alphabet.play : alphabet.next}
        </Link>
      </nav>
    </main>
  );
}
