import { notFound } from "next/navigation";
import { stages } from "./stages";

/** Une adresse par leçon : « fatha/1 » à « kasra/5 ». */
export const lessonParams = () =>
  stages.flatMap(({ id, lessons }) =>
    lessons.map((_, index) => ({ stage: id, lesson: String(index + 1) })),
  );

export async function findStage(params: Promise<{ stage: string }>) {
  const { stage: id } = await params;
  return stages.find((stage) => stage.id === id) ?? notFound();
}

export async function findLesson(
  params: Promise<{ stage: string; lesson: string }>,
) {
  const stage = await findStage(params);
  const number = Number((await params).lesson);
  const lesson = stage.lessons[number - 1] ?? notFound();
  const isLast = number === stage.lessons.length;
  const following = stages[stages.indexOf(stage) + 1];

  /** Après la dernière leçon, l'étape suivante, ou le parcours s'il n'y en a pas. */
  const nextPath = isLast
    ? following
      ? `/${following.id}`
      : ""
    : `/${stage.id}/${number + 1}`;

  return {
    stage,
    lesson,
    number,
    isLast,
    nextPath,
    id: `${stage.id}-${number}`,
  };
}
