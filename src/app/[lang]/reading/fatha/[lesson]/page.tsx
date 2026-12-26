import type { Metadata } from "next";
import { ExerciseLayout } from "@/components/reading/exercise-layout";
import { LessonPageView } from "@/components/reading/lesson-page-view";
import { fathaLessons } from "@/content/reading/fatha";
import { fathaParams, findFathaIndex } from "@/content/reading/fatha-params";
import { getDictionary, getLocale } from "@/i18n/dictionaries";
import { format } from "@/i18n/format";
import { buildPage } from "@/lib/reading";

type Props = PageProps<"/[lang]/reading/fatha/[lesson]">;

export const generateStaticParams = fathaParams;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const [index, locale, { meta }] = await Promise.all([
    findFathaIndex(params),
    getLocale(),
    getDictionary(),
  ]);
  return { title: `${fathaLessons[index].title[locale]} | ${meta.title}` };
}

export default async function FathaLessonPage({ params }: Props) {
  const [index, locale, { reading, alphabet }] = await Promise.all([
    findFathaIndex(params),
    getLocale(),
    getDictionary(),
  ]);
  const number = index + 1;
  const isLast = number === fathaLessons.length;
  const path = `/${locale}/reading`;

  return (
    <ExerciseLayout
      wide
      title={`${format(reading.lesson, { number })} · ${fathaLessons[index].title[locale]}`}
      back={{ href: path, label: reading.back }}
    >
      <LessonPageView
        id={`fatha-${number}`}
        page={buildPage(index)}
        locale={locale}
        messages={{ ...reading.page, voice: alphabet.voice }}
        testHref={`${path}/fatha/${number}/practice`}
        next={
          isLast
            ? { href: path, label: reading.back }
            : {
                href: `${path}/fatha/${number + 1}`,
                label: reading.nextLesson,
              }
        }
      />
    </ExerciseLayout>
  );
}
