/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState } from 'react';
import { ABBAS_TOPICS, ABBAS_UNITS } from './data/abbasCurriculum';
import { ALL_QUESTIONS, getQuestionsByTopic, getQuestionsByUnit } from './data/questionBank';
import { CurriculumDashboard } from './components/CurriculumDashboard';
import { ErrorReviewView } from './components/ErrorReviewView';
import { QuizSession } from './components/QuizSession';
import { ActiveNavSection, TopBar } from './components/TopBar';
import { Question, QuizMode, QuizScope, UserProgress } from './types/immunology';
import {
  INITIAL_PROGRESS,
  loadProgress,
  loadTheme,
  recordAnswerInProgress,
  saveProgress,
  saveTheme,
} from './utils/progress';

interface ActiveQuizConfig {
  sessionId: number;
  title: string;
  subtitle: string;
  scope: QuizScope;
  mode: QuizMode;
  questions: Question[];
}

function pickRandomSample(items: Question[], limit?: number): Question[] {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return limit ? copy.slice(0, limit) : copy;
}

export default function App() {
  const [progress, setProgress] = useState<UserProgress>(() => loadProgress());
  const [theme, setTheme] = useState<'light' | 'dark'>(() => loadTheme());
  const [view, setView] = useState<'dashboard' | 'errors' | 'quiz'>('dashboard');
  const [showSimulacroPanel, setShowSimulacroPanel] = useState(false);
  const [activeQuiz, setActiveQuiz] = useState<ActiveQuizConfig | null>(null);

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    saveTheme(theme);
  }, [theme]);

  useEffect(() => {
    saveProgress(progress);
  }, [progress]);

  const handleRecordAnswer = (questionId: string, isCorrect: boolean) => {
    setProgress((prev) => recordAnswerInProgress(prev, questionId, isCorrect));
  };

  const handleResetProgress = () => {
    setProgress(INITIAL_PROGRESS);
    saveProgress(INITIAL_PROGRESS);
  };

  const handleStartQuiz = (scope: QuizScope, mode: QuizMode, questionLimit?: number) => {
    let selectedQuestions: Question[] = [];
    let title = '';
    let subtitle = '';

    if (scope.type === 'general') {
      if (questionLimit === 15) {
        // 1 balanced question from each of the 15 topics
        selectedQuestions = ABBAS_TOPICS.map((topic) => {
          const pool = getQuestionsByTopic(topic.id);
          return pool[Math.floor(Math.random() * pool.length)];
        });
        selectedQuestions = pickRandomSample(selectedQuestions);
        title = 'Simulacro General (15 preguntas)';
        subtitle = '1 caso clínico-laboratorial por cada uno de los 15 temas del Abbas';
      } else {
        selectedQuestions = pickRandomSample(ALL_QUESTIONS, questionLimit);
        title = 'Simulacro General Integral (45 preguntas)';
        subtitle = 'Banco completo de las 3 unidades de Inmunología de Abbas';
      }
    } else if (scope.type === 'unit') {
      const unit = ABBAS_UNITS.find((u) => u.id === scope.unitId)!;
      selectedQuestions = pickRandomSample(getQuestionsByUnit(scope.unitId));
      title = `${unit.code}: ${unit.title}`;
      subtitle = unit.abbasRef
        ? `${unit.abbasRef} · ${selectedQuestions.length} preguntas`
        : `${selectedQuestions.length} preguntas clínicas y de laboratorio`;
    } else if (scope.type === 'topic') {
      const topic = ABBAS_TOPICS.find((t) => t.id === scope.topicId)!;
      selectedQuestions = pickRandomSample(getQuestionsByTopic(scope.topicId));
      title = `Tema ${String(topic.id).padStart(2, '0')}: ${topic.title}`;
      subtitle = `${topic.abbasChapter} · ${selectedQuestions.length} preguntas`;
    } else {
      selectedQuestions = ALL_QUESTIONS.filter((q) => progress.errorQueue.includes(q.id));
      title = 'Repaso de Errores';
      subtitle = `${selectedQuestions.length} caso${selectedQuestions.length === 1 ? '' : 's'} pendiente${selectedQuestions.length === 1 ? '' : 's'} de dominio`;
    }

    if (selectedQuestions.length === 0) return;

    setActiveQuiz({
      sessionId: Date.now(),
      title,
      subtitle,
      scope,
      mode,
      questions: selectedQuestions,
    });
    setShowSimulacroPanel(false);
    setView('quiz');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleStartSpecificReview = (questionIds?: string[]) => {
    const targetIds = questionIds && questionIds.length > 0 ? questionIds : progress.errorQueue;
    const selectedQuestions = ALL_QUESTIONS.filter((q) => targetIds.includes(q.id));
    if (selectedQuestions.length === 0) return;
    setActiveQuiz({
      sessionId: Date.now(),
      title: 'Repaso de Errores',
      subtitle: `${selectedQuestions.length} pregunta${selectedQuestions.length === 1 ? '' : 's'} para corregir`,
      scope: { type: 'errors' },
      mode: 'review',
      questions: selectedQuestions,
    });
    setView('quiz');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleNavigateDashboard = (scrollTarget?: string) => {
    setView('dashboard');
    if (scrollTarget) {
      window.setTimeout(() => {
        const el = document.getElementById(scrollTarget);
        if (el) el.scrollIntoView({ behavior: 'smooth' });
      }, 40);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleOpenSimulacro = () => {
    setView('dashboard');
    setShowSimulacroPanel(true);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const activeNavSection: ActiveNavSection =
    view === 'errors'
      ? 'errores'
      : view === 'quiz'
        ? 'quiz'
        : showSimulacroPanel
          ? 'simulacro'
          : 'dashboard';

  return (
    <div className="min-h-screen flex flex-col bg-[#F8F6F1] dark:bg-[#051F1A] text-[#072B24] dark:text-[#FAF0E4] transition-colors">
      <TopBar
        activeSection={activeNavSection}
        errorCount={progress.errorQueue.length}
        onNavigateDashboard={handleNavigateDashboard}
        onOpenSimulacro={handleOpenSimulacro}
        onOpenErrorReview={() => {
          setView('errors');
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
      />

      <div className="flex-1">
        {view === 'dashboard' && (
          <CurriculumDashboard
            progress={progress}
            theme={theme}
            onToggleTheme={() => setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'))}
            onStartQuiz={handleStartQuiz}
            onResetProgress={handleResetProgress}
            showSimulacroPanel={showSimulacroPanel}
            onToggleSimulacroPanel={setShowSimulacroPanel}
          />
        )}

        {view === 'errors' && (
          <ErrorReviewView
            errorIds={progress.errorQueue}
            onBack={() => handleNavigateDashboard()}
            onStartReviewSession={handleStartSpecificReview}
          />
        )}

        {view === 'quiz' && activeQuiz && (
          <QuizSession
            key={activeQuiz.sessionId}
            title={activeQuiz.title}
            subtitle={activeQuiz.subtitle}
            scope={activeQuiz.scope}
            mode={activeQuiz.mode}
            questions={activeQuiz.questions}
            progress={progress}
            onRecordAnswer={handleRecordAnswer}
            onExit={() => handleNavigateDashboard()}
            onRetrySame={() =>
              handleStartQuiz(activeQuiz.scope, activeQuiz.mode, activeQuiz.questions.length)
            }
            onStartErrorReview={handleStartSpecificReview}
          />
        )}
      </div>

      <footer className="border-t border-[#E4DFD5] dark:border-[#164239] mt-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[#556661] dark:text-[#9BB2AC]">
          <p>
            InmunoAbbas · Contenido estructurado según Inmunología Celular y Molecular (Abul K. Abbas)
          </p>
          <p className="font-mono-tabular">
            45 casos clínico-laboratoriales · 15 temas · 3 unidades
          </p>
        </div>
      </footer>
    </div>
  );
}
