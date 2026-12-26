import type { Metadata } from "next";
import Link from "next/link";
import {
  ExerciseLayout,
  nextLinkStyle,
} from "@/components/reading/exercise-layout";
import { LessonTest } from "@/components/reading/lesson-test";
import { findLesson, lessonParams } from "@/content/reading/stage-params";
import { getDictionary, getLocale } from "@/i18n/dictionaries";
import { format } from "@/i18n/format";
import { buildTest } from "@/lib/reading";

type Props = PageProps<"/[lang]/reading/[stage]/[lesson]/practice">;

export const generateStaticParams = lessonParams;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const [{ number }, { reading, meta }] = await Promise.all([
    findLesson(params),
    getDictionary(),
  ]);
  const title = format(reading.page.testTitle, { number });
  return { title: `${title} | ${meta.title}` };
}

export default async function ReadingTestPage({ params }: Props) {
  const [found, locale, { reading, lesson }] = await Promise.all([
    findLesson(params),
    getLocale(),
    getDictionary(),
  ]);
  const { id, stage, number, isLast, nextPath } = found;
  const path = `/${locale}/reading`;

  return (
    <ExerciseLayout
      wide
      title={format(reading.page.testTitle, { number })}
      back={{
        href: `${path}/${stage.id}/${number}`,
        label: reading.page.backToLesson,
      }}
    >
      <p className="mb-4 text-lg">{reading.page.testHint}</p>
      <LessonTest
        id={id}
        questions={buildTest(id)}
        locale={locale}
        messages={{
          ...reading,
          ...lesson,
          review: reading.page.review,
          well: isLast ? stage.done[locale] : reading.well,
        }}
      >
        <Link
          href={isLast ? path : `${path}/fatha/${number + 1}`}
          className={nextLinkStyle}
        >
          {!isLast
            ? reading.nextLesson
            : nextPath
              ? reading.nextStage
              : reading.back}
        </Link>
      </LessonTest>
    </ExerciseLayout>
  );
}
