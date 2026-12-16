import { ALL_QUESTIONS, getQuestionsByTopic, getQuestionsByUnit } from '../data/questionBank';
import { ABBAS_TOPICS } from '../data/abbasCurriculum';
import { UnitId, UserProgress } from '../types/immunology';

const STORAGE_KEY = 'inmunoabbas_progress_v1';
const THEME_KEY = 'inmunoabbas_theme_v1';

export const INITIAL_PROGRESS: UserProgress = {
  totalAttempts: 0,
  totalCorrect: 0,
  currentStreak: 0,
  bestStreak: 0,
  questionStatus: {},
  errorQueue: [],
  masteredIds: [],
};

export function loadProgress(): UserProgress {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return INITIAL_PROGRESS;
    const parsed = JSON.parse(raw) as Partial<UserProgress>;
    return {
      totalAttempts: typeof parsed.totalAttempts === 'number' ? parsed.totalAttempts : 0,
      totalCorrect: typeof parsed.totalCorrect === 'number' ? parsed.totalCorrect : 0,
      currentStreak: typeof parsed.currentStreak === 'number' ? parsed.currentStreak : 0,
      bestStreak: typeof parsed.bestStreak === 'number' ? parsed.bestStreak : 0,
      questionStatus: parsed.questionStatus && typeof parsed.questionStatus === 'object' ? parsed.questionStatus : {},
      errorQueue: Array.isArray(parsed.errorQueue) ? parsed.errorQueue : [],
      masteredIds: Array.isArray(parsed.masteredIds) ? parsed.masteredIds : [],
    };
  } catch {
    return INITIAL_PROGRESS;
  }
}

export function saveProgress(progress: UserProgress): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
  } catch {
    // Ignore storage quota errors silently
  }
}

export function loadTheme(): 'light' | 'dark' {
  try {
    const raw = localStorage.getItem(THEME_KEY);
    return raw === 'dark' ? 'dark' : 'light';
  } catch {
    return 'light';
  }
}

export function saveTheme(theme: 'light' | 'dark'): void {
  try {
    localStorage.setItem(THEME_KEY, theme);
  } catch {
    // Ignore
  }
}

export function recordAnswerInProgress(
  prev: UserProgress,
  questionId: string,
  isCorrect: boolean
): UserProgress {
  const nextStreak = isCorrect ? prev.currentStreak + 1 : 0;
  const nextBestStreak = Math.max(prev.bestStreak, nextStreak);
  const nextQuestionStatus = {
    ...prev.questionStatus,
    [questionId]: isCorrect,
  };

  let nextErrorQueue = [...prev.errorQueue];
  let nextMasteredIds = [...prev.masteredIds];

  if (isCorrect) {
    nextErrorQueue = nextErrorQueue.filter((id) => id !== questionId);
    if (!nextMasteredIds.includes(questionId)) {
      nextMasteredIds.push(questionId);
    }
  } else {
    if (!nextErrorQueue.includes(questionId)) {
      nextErrorQueue.push(questionId);
    }
    nextMasteredIds = nextMasteredIds.filter((id) => id !== questionId);
  }

  return {
    totalAttempts: prev.totalAttempts + 1,
    totalCorrect: prev.totalCorrect + (isCorrect ? 1 : 0),
    currentStreak: nextStreak,
    bestStreak: nextBestStreak,
    questionStatus: nextQuestionStatus,
    errorQueue: nextErrorQueue,
    masteredIds: nextMasteredIds,
  };
}

export interface TopicMasteryInfo {
  topicId: number;
  totalQuestions: number;
  masteredCount: number;
  pendingErrors: number;
  stars: 0 | 1 | 2 | 3;
}

export function getTopicMastery(progress: UserProgress, topicId: number): TopicMasteryInfo {
  const topicQuestions = getQuestionsByTopic(topicId);
  const totalQuestions = topicQuestions.length;
  const masteredCount = topicQuestions.filter((q) => progress.masteredIds.includes(q.id)).length;
  const pendingErrors = topicQuestions.filter((q) => progress.errorQueue.includes(q.id)).length;

  let stars: 0 | 1 | 2 | 3 = 0;
  if (totalQuestions > 0) {
    const ratio = masteredCount / totalQuestions;
    if (ratio >= 1 && pendingErrors === 0) {
      stars = 3;
    } else if (ratio >= 0.66) {
      stars = 2;
    } else if (ratio > 0) {
      stars = 1;
    }
  }

  return {
    topicId,
    totalQuestions,
    masteredCount,
    pendingErrors,
    stars,
  };
}

export function getUnitMastery(progress: UserProgress, unitId: UnitId) {
  const questions = getQuestionsByUnit(unitId);
  const mastered = questions.filter((q) => progress.masteredIds.includes(q.id)).length;
  const percent = questions.length > 0 ? Math.round((mastered / questions.length) * 100) : 0;
  return {
    total: questions.length,
    mastered,
    percent,
  };
}

export function getGlobalStarTotals(progress: UserProgress) {
  const maxStars = ABBAS_TOPICS.length * 3;
  const earnedStars = ABBAS_TOPICS.reduce(
    (sum, topic) => sum + getTopicMastery(progress, topic.id).stars,
    0
  );
  const masteredQuestions = progress.masteredIds.filter((id) =>
    ALL_QUESTIONS.some((q) => q.id === id)
  ).length;
  return {
    earnedStars,
    maxStars,
    masteredQuestions,
    totalQuestions: ALL_QUESTIONS.length,
  };
}
