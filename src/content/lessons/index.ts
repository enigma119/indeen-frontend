import { katabaLesson } from "./kataba";

export const lessons = [katabaLesson];

export const getLesson = (slug: string) =>
  lessons.find((lesson) => lesson.slug === slug);
