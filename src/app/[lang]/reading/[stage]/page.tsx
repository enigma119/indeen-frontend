import type { Metadata } from "next";
import { LessonPage } from "@/components/reading/lesson-page";
import { findStage } from "@/content/reading/stage-params";
import { stages } from "@/content/reading/stages";
import { getDictionary, getLocale } from "@/i18n/dictionaries";

type Props = PageProps<"/[lang]/reading/[stage]">;

export const generateStaticParams = () =>
  stages.map(({ id }) => ({ stage: id }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const [{ discover }, locale, { meta }] = await Promise.all([
    findStage(params),
    getLocale(),
    getDictionary(),
  ]);
  return { title: `${discover[locale]} | ${meta.title}` };
}

export default async function StagePage({ params }: Props) {
  const [{ id, discover, intro }, locale, { reading }] = await Promise.all([
    findStage(params),
    getLocale(),
    getDictionary(),
  ]);

  return (
    <LessonPage
      title={discover[locale]}
      sections={intro}
      next={{ path: `${id}/1`, label: reading.firstLesson }}
    />
  );
}
