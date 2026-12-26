import type { Metadata } from "next";
import { LessonPage } from "@/components/reading/lesson-page";
import { fathaIntro } from "@/content/reading/lessons";
import { getDictionary } from "@/i18n/dictionaries";

export async function generateMetadata(): Promise<Metadata> {
  const { reading, meta } = await getDictionary();
  return { title: `${reading.discover} | ${meta.title}` };
}

export default async function FathaPage() {
  const { reading } = await getDictionary();

  return (
    <LessonPage
      title={reading.discover}
      sections={fathaIntro}
      next={{ path: "fatha/1", label: reading.firstLesson }}
    />
  );
}
