import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { LessonPlayer } from "@/components/lesson/lesson-player";
import { getLesson, lessons } from "@/content/lessons";
import { audiences, isAudience } from "@/content/lessons/types";
import { getDictionary, getLocale } from "@/i18n/dictionaries";
import { format } from "@/i18n/format";

type Props = PageProps<"/[lang]/lesson/[slug]/[audience]">;

export const generateStaticParams = () =>
  lessons.flatMap(({ slug }) =>
    audiences.map((audience) => ({ slug, audience })),
  );

async function findLesson(params: Props["params"]) {
  const { slug, audience } = await params;
  const lesson = getLesson(slug);
  if (!lesson || !isAudience(audience)) notFound();
  return { lesson, audience };
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const [{ lesson }, dictionary] = await Promise.all([
    findLesson(params),
    getDictionary(),
  ]);
  const title = format(dictionary.lesson.title, { word: lesson.reading });
  return { title: `${title} | ${dictionary.meta.title}` };
}

export default async function LessonPage({ params }: Props) {
  const [{ lesson, audience }, locale, dictionary] = await Promise.all([
    findLesson(params),
    getLocale(),
    getDictionary(),
  ]);
  const messages = dictionary.lesson;

  return (
    <LessonPlayer
      lesson={lesson}
      audience={audience}
      locale={locale}
      messages={messages}
      quit={
        <Link
          href={`/${locale}`}
          aria-label={messages.quit}
          className="grid size-11 place-items-center rounded-full hover:bg-ink/5"
        >
          <svg viewBox="0 0 24 24" className="size-6" aria-hidden="true">
            <path
              d="M5 5L19 19M19 5L5 19"
              stroke="currentColor"
              strokeWidth="2.8"
              strokeLinecap="round"
            />
          </svg>
        </Link>
      }
      finish={
        <Link
          href={`/${locale}`}
          className="grid min-h-14 place-items-center rounded-full bg-night px-6 text-lg whitespace-nowrap font-bold text-white hover:bg-night-deep"
        >
          {messages.home}
        </Link>
      }
    />
  );
}
