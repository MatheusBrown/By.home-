export type UnitId = 'unidad-1' | 'unidad-2' | 'unidad-3';

export interface Unit {
  id: UnitId;
  code: string;
  title: string;
  subtitle: string;
  abbasRef?: string;
}

export interface Topic {
  id: number;
  unitId: UnitId;
  title: string;
  abbasChapter: string;
  summary: string;
}

export interface Question {
  id: string;
  topicId: number;
  unitId: UnitId;
  focus: 'Caso clínico' | 'Laboratorio diagnóstico' | 'Mecanismo inmunológico';
  prompt: string;
  options: [string, string, string, string];
  correctIndex: 0 | 1 | 2 | 3;
  mechanismSummary: string;
  optionRationales: [string, string, string, string];
}

export type QuizMode = 'practice' | 'exam' | 'review';

export type QuizScope =
  | { type: 'general' }
  | { type: 'unit'; unitId: UnitId }
  | { type: 'topic'; topicId: number }
  | { type: 'errors' };

export interface UserProgress {
  totalAttempts: number;
  totalCorrect: number;
  currentStreak: number;
  bestStreak: number;
  /** Map from questionId to boolean (true = last answered correctly, false = last answered incorrectly) */
  questionStatus: Record<string, boolean>;
  /** Queue of questionIds currently pending in Error Review mode */
  errorQueue: string[];
  /** Number of times each question was answered correctly */
  masteredIds: string[];
}
