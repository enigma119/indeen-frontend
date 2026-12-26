import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ExerciseLayout,
  nextLinkStyle,
} from "@/components/reading/exercise-layout";
import { FathaPlayer } from "@/components/reading/fatha-player";
import { fathaLessons } from "@/content/reading/fatha";
import { getDictionary, getLocale } from "@/i18n/dictionaries";
import { format } from "@/i18n/format";
import { buildScreens } from "@/lib/reading";

type Props = PageProps<"/[lang]/reading/fatha/[lesson]">;

export const generateStaticParams = () =>
  fathaLessons.map((_, index) => ({ lesson: String(index + 1) }));

async function findIndex(params: Props["params"]) {
  const index = Number((await params).lesson) - 1;
  if (!fathaLessons[index]) notFound();
  return index;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const [index, locale, { meta }] = await Promise.all([
    findIndex(params),
    getLocale(),
    getDictionary(),
  ]);
  return { title: `${fathaLessons[index].title[locale]} | ${meta.title}` };
}

export default async function FathaLessonPage({ params }: Props) {
  const [index, locale, { reading, lesson, alphabet }] = await Promise.all([
    findIndex(params),
    getLocale(),
    getDictionary(),
  ]);
  const number = index + 1;
  const isLast = number === fathaLessons.length;

  return (
    <ExerciseLayout
      title={`${format(reading.lesson, { number })} · ${fathaLessons[index].title[locale]}`}
      back={{ href: `/${locale}/reading`, label: reading.back }}
    >
      <FathaPlayer
        index={index}
        screens={buildScreens(index)}
        locale={locale}
        messages={{
          ...reading,
          well: isLast ? reading.stageDone : reading.well,
          right: lesson.right,
          wrong: lesson.wrong,
          voice: alphabet.voice,
        }}
        next={
          <Link
            href={`/${locale}/reading${isLast ? "" : `/fatha/${number + 1}`}`}
            className={nextLinkStyle}
          >
            {isLast ? reading.back : reading.nextLesson}
          </Link>
        }
      />
    </ExerciseLayout>
  );
}
