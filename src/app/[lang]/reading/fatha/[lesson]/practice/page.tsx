import type { Metadata } from "next";
import Link from "next/link";
import {
  ExerciseLayout,
  nextLinkStyle,
} from "@/components/reading/exercise-layout";
import { LessonTest } from "@/components/reading/lesson-test";
import { fathaLessons } from "@/content/reading/fatha";
import { fathaParams, findFathaIndex } from "@/content/reading/fatha-params";
import { getDictionary, getLocale } from "@/i18n/dictionaries";
import { format } from "@/i18n/format";
import { buildTest } from "@/lib/reading";

type Props = PageProps<"/[lang]/reading/fatha/[lesson]/practice">;

export const generateStaticParams = fathaParams;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const [index, { reading, meta }] = await Promise.all([
    findFathaIndex(params),
    getDictionary(),
  ]);
  const title = format(reading.page.testTitle, { number: index + 1 });
  return { title: `${title} | ${meta.title}` };
}

export default async function FathaTestPage({ params }: Props) {
  const [index, locale, { reading, lesson }] = await Promise.all([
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
      title={format(reading.page.testTitle, { number })}
      back={{
        href: `${path}/fatha/${number}`,
        label: reading.page.backToLesson,
      }}
    >
      <p className="mb-4 text-lg">{reading.page.testHint}</p>
      <LessonTest
        index={index}
        questions={buildTest(index)}
        locale={locale}
        messages={{
          ...reading,
          ...lesson,
          review: reading.page.review,
          well: isLast ? reading.stageDone : reading.well,
        }}
      >
        <Link
          href={isLast ? path : `${path}/fatha/${number + 1}`}
          className={nextLinkStyle}
        >
          {isLast ? reading.back : reading.nextLesson}
        </Link>
      </LessonTest>
    </ExerciseLayout>
  );
}
