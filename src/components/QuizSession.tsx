import React, { useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Clock,
  RotateCcw,
  Star,
  XCircle,
} from 'lucide-react';
import { ABBAS_TOPICS, ABBAS_UNITS } from '../data/abbasCurriculum';
import { Question, QuizMode, QuizScope, UserProgress } from '../types/immunology';
import { getTopicMastery } from '../utils/progress';

export interface PreparedQuestion {
  question: Question;
  shuffledOptions: [string, string, string, string];
  shuffledRationales: [string, string, string, string];
  correctDisplayIndex: number;
}

function shuffleArray<T>(items: T[]): T[] {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

export function prepareQuizQuestions(rawQuestions: Question[]): PreparedQuestion[] {
  return rawQuestions.map((question) => {
    const indices = shuffleArray([0, 1, 2, 3]);
    const shuffledOptions = indices.map((idx) => question.options[idx]) as [
      string,
      string,
      string,
      string,
    ];
    const shuffledRationales = indices.map((idx) => question.optionRationales[idx]) as [
      string,
      string,
      string,
      string,
    ];
    const correctDisplayIndex = indices.indexOf(question.correctIndex);

    return {
      question,
      shuffledOptions,
      shuffledRationales,
      correctDisplayIndex,
    };
  });
}

interface QuizSessionProps {
  title: string;
  subtitle: string;
  scope: QuizScope;
  mode: QuizMode;
  questions: Question[];
  progress: UserProgress;
  onRecordAnswer: (questionId: string, isCorrect: boolean) => void;
  onExit: () => void;
  onRetrySame: () => void;
  onStartErrorReview: (onlyQuestionIds?: string[]) => void;
}

const OPTION_LETTERS = ['A', 'B', 'C', 'D'] as const;

export const QuizSession: React.FC<QuizSessionProps> = ({
  title,
  subtitle,
  scope,
  mode,
  questions,
  progress,
  onRecordAnswer,
  onExit,
  onRetrySame,
  onStartErrorReview,
}) => {
  const preparedQuestions = useMemo(() => prepareQuizQuestions(questions), [questions]);
  const [currentIndex, setCurrentIndex] = useState(0);
  // Map questionId -> chosen display index
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [examSubmitted, setExamSubmitted] = useState(false);
  const [showSummary, setShowSummary] = useState(false);
  const [elapsedSeconds, setElapsedSeconds] = useState(0);

  const isExamMode = mode === 'exam';
  const currentItem = preparedQuestions[currentIndex];
  const totalCount = preparedQuestions.length;

  useEffect(() => {
    if (showSummary || (isExamMode && examSubmitted)) return;
    const timer = window.setInterval(() => {
      setElapsedSeconds((prev) => prev + 1);
    }, 1000);
    return () => window.clearInterval(timer);
  }, [showSummary, isExamMode, examSubmitted]);

  const formatDuration = (secs: number) => {
    const mins = Math.floor(secs / 60);
    const rem = secs % 60;
    return `${String(mins).padStart(2, '0')}:${String(rem).padStart(2, '0')}`;
  };

  // Immediate feedback stats for Practice/Review or post-submit Exam
  const answeredCount = Object.keys(answers).length;
  const sessionCorrectCount = preparedQuestions.reduce((acc, item) => {
    const chosen = answers[item.question.id];
    if (chosen === undefined) return acc;
    return acc + (chosen === item.correctDisplayIndex ? 1 : 0);
  }, 0);

  const handleSelectOption = (displayIdx: number) => {
    if (!currentItem) return;
    const qId = currentItem.question.id;

    if (!isExamMode) {
      // In practice/review mode, answer locks on first click and records immediately
      if (answers[qId] !== undefined) return;
      const isCorrect = displayIdx === currentItem.correctDisplayIndex;
      setAnswers((prev) => ({ ...prev, [qId]: displayIdx }));
      onRecordAnswer(qId, isCorrect);
    } else {
      // In exam mode before submission, user can switch choice
      if (examSubmitted) return;
      setAnswers((prev) => ({ ...prev, [qId]: displayIdx }));
    }
  };

  const handleSubmitExam = () => {
    if (examSubmitted) return;
    preparedQuestions.forEach((item) => {
      const chosen = answers[item.question.id];
      const isCorrect = chosen === item.correctDisplayIndex;
      onRecordAnswer(item.question.id, isCorrect);
    });
    setExamSubmitted(true);
    setShowSummary(true);
  };

  // Keyboard shortcuts (1-4 or A-D to select, Enter to advance in practice mode)
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (showSummary || !currentItem) return;
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) return;

      const key = e.key.toUpperCase();
      const map: Record<string, number> = {
        '1': 0,
        '2': 1,
        '3': 2,
        '4': 3,
        A: 0,
        B: 1,
        C: 2,
        D: 3,
      };
      if (key in map) {
        handleSelectOption(map[key]);
        return;
      }
      if (e.key === 'Enter' && !isExamMode && answers[currentItem.question.id] !== undefined) {
        if (currentIndex < totalCount - 1) {
          setCurrentIndex((prev) => prev + 1);
        } else {
          setShowSummary(true);
        }
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  });

  if (!currentItem) {
    return (
      <main className="max-w-3xl mx-auto px-4 py-12 text-center space-y-4">
        <p className="text-base text-[#556661] dark:text-[#9BB2AC]">
          No hay preguntas disponibles para esta selección.
        </p>
        <button
          type="button"
          onClick={onExit}
          className="px-4 py-2 rounded-lg bg-[#072B24] text-[#FAF0E4] text-sm font-semibold cursor-pointer"
        >
          Volver al temario
        </button>
      </main>
    );
  }

  // Summary Screen
  if (showSummary) {
    const accuracyPct = totalCount > 0 ? Math.round((sessionCorrectCount / totalCount) * 100) : 0;
    const wrongInSession = preparedQuestions.filter(
      (item) => answers[item.question.id] !== item.correctDisplayIndex
    );

    const touchedTopics = Array.from(
      new Set(preparedQuestions.map((p) => p.question.topicId))
    ).map((topicId) => ({
      topic: ABBAS_TOPICS.find((t) => t.id === topicId)!,
      mastery: getTopicMastery(progress, topicId),
    }));

    return (
      <main className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10 space-y-8">
        <section className="rounded-2xl bg-[#072B24] text-[#FAF0E4] border border-[#124238] p-6 sm:p-8 space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="space-y-1">
              <p className="text-xs font-mono-tabular text-[#CFA456]">
                Resultado de sesión · {title}
              </p>
              <h1 className="font-display text-2xl sm:text-3xl font-bold text-[#FAF0E4]">
                {accuracyPct >= 80
                  ? 'Excelente dominio inmunológico'
                  : accuracyPct >= 60
                    ? 'Buen avance clínico'
                    : 'Sesión completada — refuerza tus errores'}
              </h1>
            </div>

            <div className="flex items-center gap-3 shrink-0">
              <button
                type="button"
                onClick={onRetrySame}
                className="px-4 py-2 rounded-lg border border-[#245A4E] bg-[#0B382F] hover:bg-[#10463B] text-sm font-medium text-[#FAF0E4] inline-flex items-center gap-2 cursor-pointer"
              >
                <RotateCcw className="w-4 h-4 text-[#CFA456]" aria-hidden="true" />
                <span>Repetir</span>
              </button>
              <button
                type="button"
                onClick={onExit}
                className="px-4 py-2 rounded-lg bg-[#CFA456] hover:bg-[#DDB569] text-[#051F1A] text-sm font-semibold cursor-pointer"
              >
                Volver al temario
              </button>
            </div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-2">
            <div className="rounded-xl bg-[#05211C] border border-[#14473C] p-4">
              <p className="text-xs text-[#A7BDB7]">Aciertos</p>
              <p className="font-mono-tabular text-2xl font-bold text-[#FAF0E4] mt-1">
                {sessionCorrectCount} / {totalCount}
              </p>
            </div>
            <div className="rounded-xl bg-[#05211C] border border-[#14473C] p-4">
              <p className="text-xs text-[#A7BDB7]">Precisión</p>
              <p className="font-mono-tabular text-2xl font-bold text-[#CFA456] mt-1">
                {accuracyPct}%
              </p>
            </div>
            <div className="rounded-xl bg-[#05211C] border border-[#14473C] p-4">
              <p className="text-xs text-[#A7BDB7]">Tiempo empleado</p>
              <p className="font-mono-tabular text-2xl font-bold text-[#FAF0E4] mt-1">
                {formatDuration(elapsedSeconds)}
              </p>
            </div>
            <div className="rounded-xl bg-[#05211C] border border-[#14473C] p-4">
              <p className="text-xs text-[#A7BDB7]">Errores en sesión</p>
              <p className="font-mono-tabular text-2xl font-bold text-[#FAF0E4] mt-1">
                {wrongInSession.length}
              </p>
            </div>
          </div>

          {wrongInSession.length > 0 && (
            <div className="pt-2 flex flex-wrap items-center justify-between gap-4 border-t border-[#14473C]">
              <p className="text-sm text-[#D3DDD9]">
                Las {wrongInSession.length} preguntas falladas quedaron registradas en tu cola de repaso.
              </p>
              <button
                type="button"
                onClick={() =>
                  onStartErrorReview(wrongInSession.map((item) => item.question.id))
                }
                className="px-4 py-2 rounded-lg bg-[#CFA456] hover:bg-[#DDB569] text-[#051F1A] text-sm font-semibold inline-flex items-center gap-2 cursor-pointer"
              >
                <RotateCcw className="w-4 h-4" aria-hidden="true" />
                <span>Repasar errores ahora</span>
              </button>
            </div>
          )}
        </section>

        {/* Mastery Stars Updated */}
        <section className="space-y-4">
          <h2 className="font-display text-lg font-bold text-[#072B24] dark:text-[#FAF0E4]">
            Estrellas de dominio en los temas evaluados
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
            {touchedTopics.map(({ topic, mastery }) => (
              <div
                key={topic.id}
                className="rounded-xl bg-white dark:bg-[#0A2B24] border border-[#E4DFD5] dark:border-[#17463C] p-4 flex items-center justify-between gap-3"
              >
                <div className="min-w-0">
                  <p className="text-xs font-mono-tabular text-[#556661] dark:text-[#9BB2AC]">
                    {topic.abbasChapter}
                  </p>
                  <p className="text-sm font-semibold text-[#072B24] dark:text-[#FAF0E4] truncate">
                    {topic.title}
                  </p>
                </div>
                <div className="flex items-center gap-0.5 shrink-0">
                  {[1, 2, 3].map((s) => (
                    <Star
                      key={s}
                      className={`w-4 h-4 ${
                        s <= mastery.stars
                          ? 'fill-[#CFA456] text-[#CFA456]'
                          : 'text-[#D6D0C4] dark:text-[#235247]'
                      }`}
                      aria-hidden="true"
                    />
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Full Question-by-Question Review Breakdown */}
        <section className="space-y-4">
          <h2 className="font-display text-lg font-bold text-[#072B24] dark:text-[#FAF0E4]">
            Desglose completo de mecanismos y respuestas
          </h2>
          <div className="space-y-4">
            {preparedQuestions.map((item, idx) => {
              const chosen = answers[item.question.id];
              const isCorrect = chosen === item.correctDisplayIndex;
              const topic = ABBAS_TOPICS.find((t) => t.id === item.question.topicId)!;

              return (
                <article
                  key={item.question.id}
                  className="rounded-xl bg-white dark:bg-[#0A2B24] border border-[#E4DFD5] dark:border-[#17463C] p-5 sm:p-6 space-y-4"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <p className="text-xs font-mono-tabular text-[#556661] dark:text-[#9BB2AC]">
                      Pregunta {idx + 1} · {topic.title} · {topic.abbasChapter}
                    </p>
                    <span
                      className={`inline-flex items-center gap-1.5 text-xs font-semibold ${
                        isCorrect
                          ? 'text-[#15803D] dark:text-[#4ADE80]'
                          : 'text-[#B91C1C] dark:text-[#FCA5A5]'
                      }`}
                    >
                      {isCorrect ? (
                        <>
                          <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
                          <span>Respuesta correcta</span>
                        </>
                      ) : (
                        <>
                          <XCircle className="w-4 h-4" aria-hidden="true" />
                          <span>
                            {chosen === undefined ? 'Sin responder' : 'Respuesta incorrecta'}
                          </span>
                        </>
                      )}
                    </span>
                  </div>

                  <p className="text-sm sm:text-base font-medium text-[#072B24] dark:text-[#FAF0E4] leading-relaxed">
                    {item.question.prompt}
                  </p>

                  <div className="rounded-lg bg-[#F8F6F1] dark:bg-[#06211B] border border-[#E4DFD5] dark:border-[#164239] p-4 space-y-2">
                    <p className="text-xs font-semibold text-[#072B24] dark:text-[#CFA456]">
                      Mecanismo inmunológico ({topic.abbasChapter})
                    </p>
                    <p className="text-sm text-[#2C3E39] dark:text-[#D3DDD9] leading-relaxed">
                      {item.question.mechanismSummary}
                    </p>
                  </div>

                  <div className="space-y-2">
                    {item.shuffledOptions.map((optText, optIdx) => {
                      const isRightOpt = optIdx === item.correctDisplayIndex;
                      const isUserOpt = optIdx === chosen;
                      return (
                        <div
                          key={optIdx}
                          className={`rounded-lg border p-3 text-xs sm:text-sm space-y-1 ${
                            isRightOpt
                              ? 'border-[#15803D]/40 bg-[#15803D]/5 dark:border-[#4ADE80]/40 dark:bg-[#4ADE80]/10'
                              : isUserOpt
                                ? 'border-[#B91C1C]/40 bg-[#B91C1C]/5 dark:border-[#FCA5A5]/40 dark:bg-[#FCA5A5]/10'
                                : 'border-[#EAE6DC] dark:border-[#143D34]'
                          }`}
                        >
                          <p className="font-semibold text-[#072B24] dark:text-[#FAF0E4]">
                            {OPTION_LETTERS[optIdx]}. {optText}
                            {isRightOpt && ' — Correcta'}
                            {isUserOpt && !isRightOpt && ' — Tu elección'}
                          </p>
                          <p className="text-[#556661] dark:text-[#A7BDB7]">
                            {item.shuffledRationales[optIdx]}
                          </p>
                        </div>
                      );
                    })}
                  </div>
                </article>
              );
            })}
          </div>
        </section>
      </main>
    );
  }

  // Active Quiz View
  const topic = ABBAS_TOPICS.find((t) => t.id === currentItem.question.topicId)!;
  const unit = ABBAS_UNITS.find((u) => u.id === currentItem.question.unitId)!;
  const chosenIndex = answers[currentItem.question.id];
  const isAnswered = chosenIndex !== undefined;
  const showExplanation = !isExamMode && isAnswered;
  const isUserCorrect = chosenIndex === currentItem.correctDisplayIndex;

  return (
    <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 space-y-6">
      {/* Session Top Controls */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <button
          type="button"
          onClick={onExit}
          className="inline-flex items-center gap-2 text-sm font-medium text-[#3D4F4A] dark:text-[#B5C6C0] hover:text-[#072B24] dark:hover:text-[#FAF0E4] cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" aria-hidden="true" />
          <span>Volver al temario</span>
        </button>

        <div className="flex flex-wrap items-center gap-4 text-xs font-mono-tabular text-[#3D4F4A] dark:text-[#B5C6C0]">
          <span className="inline-flex items-center gap-1.5">
            <Clock className="w-3.5 h-3.5 text-[#CFA456]" aria-hidden="true" />
            <span>{formatDuration(elapsedSeconds)}</span>
          </span>
          <span aria-hidden="true">·</span>
          {!isExamMode ? (
            <span>
              Aciertos sesión: {sessionCorrectCount} / {answeredCount}
            </span>
          ) : (
            <span>
              Respondidas: {answeredCount} / {totalCount}
            </span>
          )}
          <span aria-hidden="true">·</span>
          <span>
            {scope.type === 'errors'
              ? 'Modo Repaso de Errores'
              : isExamMode
                ? 'Modo Examen'
                : 'Modo Práctica'}
          </span>
        </div>
      </div>

      {/* Session Title & Progress Bar */}
      <div className="space-y-2">
        <div className="flex items-baseline justify-between gap-4">
          <div className="min-w-0">
            <h1 className="font-display text-lg sm:text-xl font-bold text-[#072B24] dark:text-[#FAF0E4] truncate">
              {title}
            </h1>
            <p className="text-xs text-[#556661] dark:text-[#9BB2AC]">{subtitle}</p>
          </div>
          <p className="font-mono-tabular text-sm font-semibold text-[#072B24] dark:text-[#CFA456] shrink-0">
            Pregunta {currentIndex + 1} / {totalCount}
          </p>
        </div>

        <div className="h-1.5 rounded-full bg-[#E4DFD5] dark:bg-[#123D34] overflow-hidden">
          <div
            className="h-full rounded-full bg-[#072B24] dark:bg-[#CFA456] transition-all duration-200"
            style={{ width: `${((currentIndex + 1) / totalCount) * 100}%` }}
          />
        </div>
      </div>

      {/* Question Card */}
      <section className="rounded-2xl bg-white dark:bg-[#0A2B24] border border-[#E4DFD5] dark:border-[#17463C] p-6 sm:p-8 space-y-6">
        {/* Clean unboxed Abbas metadata line */}
        <div className="flex flex-wrap items-center gap-2 text-xs font-mono-tabular text-[#8A6929] dark:text-[#CFA456]">
          <span>{unit.code}</span>
          <span aria-hidden="true">·</span>
          <span>Tema {String(topic.id).padStart(2, '0')}: {topic.title}</span>
          <span aria-hidden="true">·</span>
          <span>{topic.abbasChapter}</span>
          <span aria-hidden="true">·</span>
          <span className="text-[#556661] dark:text-[#9BB2AC]">{currentItem.question.focus}</span>
        </div>

        {/* Clinical / Lab Prompt */}
        <h2 className="text-base sm:text-lg font-medium text-[#072B24] dark:text-[#FAF0E4] leading-relaxed">
          {currentItem.question.prompt}
        </h2>

        {/* 4 Answer Options */}
        <div className="space-y-3" role="radiogroup" aria-label="Opciones de respuesta">
          {currentItem.shuffledOptions.map((optionText, idx) => {
            const isSelected = chosenIndex === idx;
            const isCorrectOpt = idx === currentItem.correctDisplayIndex;

            let containerClass =
              'border-[#E4DFD5] dark:border-[#18483E] bg-[#FCFBF8] dark:bg-[#07241E] hover:border-[#072B24]/50 dark:hover:border-[#CFA456]/60';
            let badgeClass =
              'bg-[#EFECE4] dark:bg-[#123D34] text-[#072B24] dark:text-[#FAF0E4]';

            if (showExplanation) {
              if (isCorrectOpt) {
                containerClass =
                  'border-[#15803D] bg-[#15803D]/8 dark:border-[#4ADE80] dark:bg-[#4ADE80]/12';
                badgeClass = 'bg-[#15803D] text-white dark:bg-[#4ADE80] dark:text-[#051F1A]';
              } else if (isSelected) {
                containerClass =
                  'border-[#B91C1C] bg-[#B91C1C]/8 dark:border-[#FCA5A5] dark:bg-[#FCA5A5]/12';
                badgeClass = 'bg-[#B91C1C] text-white dark:bg-[#FCA5A5] dark:text-[#051F1A]';
              } else {
                containerClass =
                  'border-[#EAE6DC] dark:border-[#123A32] opacity-75';
              }
            } else if (isSelected) {
              containerClass =
                'border-[#072B24] bg-[#072B24]/6 dark:border-[#CFA456] dark:bg-[#CFA456]/15';
              badgeClass =
                'bg-[#072B24] text-[#FAF0E4] dark:bg-[#CFA456] dark:text-[#051F1A]';
            }

            return (
              <button
                key={idx}
                type="button"
                disabled={showExplanation}
                onClick={() => handleSelectOption(idx)}
                className={`w-full text-left p-4 rounded-xl border transition-colors flex items-start gap-3.5 cursor-pointer disabled:cursor-default focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#CFA456] ${containerClass}`}
              >
                <span
                  className={`w-7 h-7 rounded-lg font-mono-tabular text-xs font-bold flex items-center justify-center shrink-0 mt-0.5 ${badgeClass}`}
                >
                  {OPTION_LETTERS[idx]}
                </span>
                <span className="flex-1 text-sm sm:text-base text-[#1A2D28] dark:text-[#EDF2F0] leading-relaxed">
                  {optionText}
                </span>

                {showExplanation && isCorrectOpt && (
                  <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#15803D] dark:text-[#4ADE80] shrink-0 mt-1">
                    <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
                    <span className="hidden sm:inline">Correcta</span>
                  </span>
                )}
                {showExplanation && isSelected && !isCorrectOpt && (
                  <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#B91C1C] dark:text-[#FCA5A5] shrink-0 mt-1">
                    <XCircle className="w-4 h-4" aria-hidden="true" />
                    <span className="hidden sm:inline">Incorrecta</span>
                  </span>
                )}
              </button>
            );
          })}
        </div>

        {/* Immediate Detailed Explanation (Practice & Error Review Modes) */}
        {showExplanation && (
          <div
            aria-live="polite"
            className="pt-5 border-t border-[#E4DFD5] dark:border-[#17463C] space-y-5"
          >
            <div className="flex items-center justify-between gap-3">
              <div
                className={`inline-flex items-center gap-2 text-sm font-bold ${
                  isUserCorrect
                    ? 'text-[#15803D] dark:text-[#4ADE80]'
                    : 'text-[#B91C1C] dark:text-[#FCA5A5]'
                }`}
              >
                {isUserCorrect ? (
                  <>
                    <CheckCircle2 className="w-5 h-5" aria-hidden="true" />
                    <span>
                      Respuesta correcta
                      {scope.type === 'errors' ? ' · Eliminada de errores pendientes' : ''}
                    </span>
                  </>
                ) : (
                  <>
                    <XCircle className="w-5 h-5" aria-hidden="true" />
                    <span>Respuesta incorrecta · Agregada a repaso de errores</span>
                  </>
                )}
              </div>

              <span className="text-xs font-mono-tabular text-[#556661] dark:text-[#9BB2AC]">
                {topic.abbasChapter}
              </span>
            </div>

            {/* Mechanism Box (subtle full border, no thick left bar) */}
            <div className="rounded-xl bg-[#F8F6F1] dark:bg-[#06211B] border border-[#E4DFD5] dark:border-[#164239] p-4 sm:p-5 space-y-2">
              <p className="text-xs font-semibold text-[#072B24] dark:text-[#CFA456] flex items-center gap-1.5">
                <BookOpen className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Mecanismo inmunológico correcto</span>
              </p>
              <p className="text-sm text-[#1E312C] dark:text-[#DCE6E2] leading-relaxed">
                {currentItem.question.mechanismSummary}
              </p>
            </div>

            {/* Rationales for all 4 options */}
            <div className="space-y-2">
              <p className="text-xs font-semibold text-[#556661] dark:text-[#9BB2AC]">
                Justificación opción por opción
              </p>
              <div className="grid grid-cols-1 gap-2">
                {currentItem.shuffledRationales.map((rationale, optIdx) => {
                  const isRight = optIdx === currentItem.correctDisplayIndex;
                  return (
                    <div
                      key={optIdx}
                      className={`rounded-lg border p-3 text-xs sm:text-sm flex items-start gap-2.5 ${
                        isRight
                          ? 'border-[#15803D]/35 bg-[#15803D]/5 dark:border-[#4ADE80]/35 dark:bg-[#4ADE80]/10'
                          : 'border-[#EAE6DC] dark:border-[#143D34]'
                      }`}
                    >
                      <span className="font-mono-tabular font-bold text-[#072B24] dark:text-[#CFA456] shrink-0">
                        {OPTION_LETTERS[optIdx]}.
                      </span>
                      <p className="text-[#2D403B] dark:text-[#C5D3CE] leading-relaxed">
                        {rationale}
                      </p>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        )}
      </section>

      {/* Navigation Footer */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <button
          type="button"
          disabled={currentIndex === 0}
          onClick={() => setCurrentIndex((prev) => Math.max(0, prev - 1))}
          className="px-4 py-2 rounded-lg border border-[#E4DFD5] dark:border-[#17463C] bg-white dark:bg-[#0A2B24] text-sm font-medium text-[#072B24] dark:text-[#FAF0E4] disabled:opacity-40 disabled:cursor-not-allowed inline-flex items-center gap-2 cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" aria-hidden="true" />
          <span>Anterior</span>
        </button>

        {isExamMode && (
          <div className="flex flex-wrap items-center justify-center gap-1.5 max-w-md">
            {preparedQuestions.map((item, idx) => {
              const hasAns = answers[item.question.id] !== undefined;
              const isCurrent = idx === currentIndex;
              return (
                <button
                  key={item.question.id}
                  type="button"
                  onClick={() => setCurrentIndex(idx)}
                  aria-label={`Ir a pregunta ${idx + 1}`}
                  className={`w-7 h-7 rounded-md font-mono-tabular text-xs font-semibold transition-colors cursor-pointer ${
                    isCurrent
                      ? 'bg-[#072B24] text-[#FAF0E4] dark:bg-[#CFA456] dark:text-[#051F1A]'
                      : hasAns
                        ? 'bg-[#D6E4DF] text-[#072B24] dark:bg-[#174C40] dark:text-[#FAF0E4]'
                        : 'bg-[#EDE9DF] text-[#556661] dark:bg-[#0C3129] dark:text-[#9BB2AC]'
                  }`}
                >
                  {idx + 1}
                </button>
              );
            })}
          </div>
        )}

        <div className="flex items-center gap-3">
          {!isExamMode ? (
            currentIndex < totalCount - 1 ? (
              <button
                type="button"
                onClick={() => setCurrentIndex((prev) => prev + 1)}
                className="px-5 py-2.5 rounded-lg bg-[#072B24] hover:bg-[#0B3A31] dark:bg-[#CFA456] dark:hover:bg-[#DDB569] text-[#FAF0E4] dark:text-[#051F1A] text-sm font-semibold inline-flex items-center gap-2 cursor-pointer"
              >
                <span>Siguiente</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            ) : (
              <button
                type="button"
                disabled={!isAnswered}
                onClick={() => setShowSummary(true)}
                className="px-5 py-2.5 rounded-lg bg-[#072B24] hover:bg-[#0B3A31] dark:bg-[#CFA456] dark:hover:bg-[#DDB569] text-[#FAF0E4] dark:text-[#051F1A] disabled:opacity-45 disabled:cursor-not-allowed text-sm font-semibold inline-flex items-center gap-2 cursor-pointer"
              >
                <span>Ver resumen final</span>
                <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
              </button>
            )
          ) : currentIndex < totalCount - 1 ? (
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setCurrentIndex((prev) => prev + 1)}
                className="px-4 py-2 rounded-lg bg-[#072B24] hover:bg-[#0B3A31] dark:bg-[#13463B] text-[#FAF0E4] text-sm font-semibold inline-flex items-center gap-2 cursor-pointer"
              >
                <span>Siguiente</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={handleSubmitExam}
                className="px-4 py-2 rounded-lg bg-[#CFA456] hover:bg-[#DDB569] text-[#051F1A] text-sm font-semibold cursor-pointer"
              >
                Finalizar examen
              </button>
            </div>
          ) : (
            <button
              type="button"
              onClick={handleSubmitExam}
              className="px-5 py-2.5 rounded-lg bg-[#CFA456] hover:bg-[#DDB569] text-[#051F1A] text-sm font-semibold inline-flex items-center gap-2 cursor-pointer"
            >
              <span>Entregar y corregir ({answeredCount}/{totalCount})</span>
              <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
            </button>
          )}
        </div>
      </div>
    </main>
  );
};
