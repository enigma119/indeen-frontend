/** La progression reste dans le navigateur, en attendant les comptes. */
export type Progress = {
  /** Leçons finies, par exemple « fatha-3 ». */
  done: string[];
  /** Combinaisons et mots ratés, les plus récents d'abord. */
  missed: string[];
};

const KEY = "brother-in-deen:lecture";
const MAX_MISSED = 30;
const listeners = new Set<() => void>();

/** Le texte brut, stable tant que rien ne change. */
export function rawProgress() {
  try {
    return localStorage.getItem(KEY) ?? "";
  } catch {
    return "";
  }
}

export function parseProgress(raw: string): Progress {
  try {
    const { done, missed } = JSON.parse(raw);
    return {
      done: Array.isArray(done) ? done : [],
      missed: Array.isArray(missed) ? missed : [],
    };
  } catch {
    return { done: [], missed: [] };
  }
}

export const getProgress = () => parseProgress(rawProgress());

function save(progress: Progress) {
  try {
    localStorage.setItem(KEY, JSON.stringify(progress));
  } catch {
    // Navigation privée ou stockage plein : la leçon continue sans mémoire.
  }
  listeners.forEach((listener) => listener());
}

/** Une réponse juste du premier coup sort de la liste, une erreur y entre. */
export function recordAnswer(text: string, firstTry: boolean) {
  const { done, missed } = getProgress();
  const others = missed.filter((item) => item !== text);
  save({
    done,
    missed: firstTry ? others : [text, ...others].slice(0, MAX_MISSED),
  });
}

export function finishLesson(id: string) {
  const { done, missed } = getProgress();
  save({ done: [...new Set([...done, id])], missed });
}

export function onProgress(listener: () => void) {
  listeners.add(listener);
  return () => void listeners.delete(listener);
}
