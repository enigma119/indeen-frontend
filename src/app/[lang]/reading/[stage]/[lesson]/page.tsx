import type { Metadata } from "next";
import { ExerciseLayout } from "@/components/reading/exercise-layout";
import { LessonPageView } from "@/components/reading/lesson-page-view";
import { findLesson, lessonParams } from "@/content/reading/stage-params";
import { getDictionary, getLocale } from "@/i18n/dictionaries";
import { typeset } from "@/i18n/format";
import { buildPage } from "@/lib/reading";

type Props = PageProps<"/[lang]/reading/[stage]/[lesson]">;

export const generateStaticParams = lessonParams;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const [{ lesson }, locale, { meta }] = await Promise.all([
    findLesson(params),
    getLocale(),
    getDictionary(),
  ]);
  return { title: `${lesson.title[locale]} | ${meta.title}` };
}

export default async function ReadingLessonPage({ params }: Props) {
  const [found, locale, { reading, alphabet }] = await Promise.all([
    findLesson(params),
    getLocale(),
    getDictionary(),
  ]);
  const { id, stage, lesson, number, isLast, nextPath } = found;
  const path = `/${locale}/reading`;

  return (
    <ExerciseLayout
      wide
      title={`${stage.title[locale]} ${number} · ${typeset(lesson.title[locale], locale)}`}
      back={{ href: path, label: reading.back }}
    >
      <LessonPageView
        id={id}
        page={buildPage(id)}
        locale={locale}
        messages={{ ...reading.page, voice: alphabet.voice }}
        testHref={`${path}/${stage.id}/${number}/practice`}
        next={{
          href: `${path}${nextPath}`,
          label: !isLast
            ? reading.nextLesson
            : nextPath
              ? reading.nextStage
              : reading.back,
        }}
      />
    </ExerciseLayout>
  );
}
