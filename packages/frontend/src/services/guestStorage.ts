import type { CaseStudyProgress } from "@pm-academy/shared";

const PROGRESS_KEY = "pm-academy-guest-progress";
const CASE_STUDY_KEY = "pm-academy-guest-case-studies";

interface GuestProgress {
  [lessonId: string]: {
    completed: boolean;
    quizScore?: number;
    quizTotal?: number;
  };
}

export function getGuestProgress(): GuestProgress {
  try {
    const stored = localStorage.getItem(PROGRESS_KEY);
    return stored ? JSON.parse(stored) : {};
  } catch {
    return {};
  }
}

function saveGuestProgress(progress: GuestProgress): void {
  localStorage.setItem(PROGRESS_KEY, JSON.stringify(progress));
}

export function setGuestLessonComplete(lessonId: string): {
  completed: boolean;
  quizScore?: number;
  quizTotal?: number;
} {
  const progress = getGuestProgress();
  const entry = {
    ...progress[lessonId],
    completed: true,
  };
  progress[lessonId] = entry;
  saveGuestProgress(progress);
  return entry;
}

export function setGuestQuizScore(
  lessonId: string,
  quizScore: number,
  quizTotal: number,
): { completed: boolean; quizScore: number; quizTotal: number } {
  const progress = getGuestProgress();
  const entry = {
    ...progress[lessonId],
    completed: progress[lessonId]?.completed ?? false,
    quizScore,
    quizTotal,
  };
  progress[lessonId] = entry;
  saveGuestProgress(progress);
  return entry;
}

export function getGuestCaseStudyProgress(): CaseStudyProgress[] {
  try {
    const stored = localStorage.getItem(CASE_STUDY_KEY);
    return stored ? JSON.parse(stored) : [];
  } catch {
    return [];
  }
}

export function setGuestCaseStudyComplete(
  scenarioId: string,
  tierId: string,
  competencies: string[],
): void {
  const progress = getGuestCaseStudyProgress();
  const filtered = progress.filter((p) => p.scenarioId !== scenarioId);
  filtered.push({
    scenarioId,
    tierId: tierId as CaseStudyProgress["tierId"],
    completed: true,
    competenciesDemonstrated: competencies,
  });
  localStorage.setItem(CASE_STUDY_KEY, JSON.stringify(filtered));
}

export function clearGuestProgress(): void {
  localStorage.removeItem(PROGRESS_KEY);
  localStorage.removeItem(CASE_STUDY_KEY);
}
