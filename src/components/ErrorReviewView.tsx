import React from 'react';
import { ArrowLeft, ArrowRight, CheckCircle2, RotateCcw } from 'lucide-react';
import { ABBAS_TOPICS, ABBAS_UNITS } from '../data/abbasCurriculum';
import { ALL_QUESTIONS } from '../data/questionBank';
import { Question } from '../types/immunology';

interface ErrorReviewViewProps {
  errorIds: string[];
  onBack: () => void;
  onStartReviewSession: (questionIds: string[]) => void;
}

export const ErrorReviewView: React.FC<ErrorReviewViewProps> = ({
  errorIds,
  onBack,
  onStartReviewSession,
}) => {
  const pendingQuestions: Question[] = ALL_QUESTIONS.filter((q) => errorIds.includes(q.id));

  return (
    <main className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10 space-y-8">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex items-center gap-2 text-sm font-medium text-[#3D4F4A] dark:text-[#B5C6C0] hover:text-[#072B24] dark:hover:text-[#FAF0E4] cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" aria-hidden="true" />
          <span>Volver al temario</span>
        </button>
      </div>

      <section className="rounded-2xl bg-[#072B24] text-[#FAF0E4] border border-[#124238] p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
        <div className="space-y-2">
          <p className="text-xs font-mono-tabular text-[#CFA456]">
            Modo de Repaso Activo · Inmunología Abbas
          </p>
          <h1 className="font-display text-2xl sm:text-3xl font-bold text-[#FAF0E4]">
            Banco de errores pendientes ({pendingQuestions.length})
          </h1>
          <p className="text-sm text-[#D3DDD9] max-w-xl">
            Cada pregunta respondida incorrectamente se almacena aquí. Al contestarla de forma correcta durante el repaso, se elimina de esta lista y actualiza las estrellas de su tema.
          </p>
        </div>

        {pendingQuestions.length > 0 && (
          <button
            type="button"
            onClick={() => onStartReviewSession(pendingQuestions.map((q) => q.id))}
            className="px-5 py-3 rounded-lg bg-[#CFA456] hover:bg-[#DDB569] text-[#051F1A] font-semibold text-sm inline-flex items-center gap-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <RotateCcw className="w-4 h-4" aria-hidden="true" />
            <span>Repasar las {pendingQuestions.length} preguntas</span>
          </button>
        )}
      </section>

      {pendingQuestions.length === 0 ? (
        <section className="rounded-2xl bg-white dark:bg-[#0A2B24] border border-[#E4DFD5] dark:border-[#17463C] p-10 text-center space-y-4">
          <CheckCircle2
            className="w-10 h-10 text-[#15803D] dark:text-[#4ADE80] mx-auto"
            aria-hidden="true"
          />
          <h2 className="font-display text-xl font-bold text-[#072B24] dark:text-[#FAF0E4]">
            No tienes errores pendientes
          </h2>
          <p className="text-sm text-[#556661] dark:text-[#9BB2AC] max-w-md mx-auto">
            Todas las preguntas que has fallado ya fueron corregidas, o aún no registras errores en tus sesiones.
          </p>
          <button
            type="button"
            onClick={onBack}
            className="px-5 py-2.5 rounded-lg bg-[#072B24] hover:bg-[#0B3A31] dark:bg-[#CFA456] dark:text-[#051F1A] text-[#FAF0E4] text-sm font-semibold inline-flex items-center gap-2 cursor-pointer"
          >
            <span>Explorar temas del Abbas</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </button>
        </section>
      ) : (
        <section className="space-y-3">
          {pendingQuestions.map((q) => {
            const topic = ABBAS_TOPICS.find((t) => t.id === q.topicId)!;
            const unit = ABBAS_UNITS.find((u) => u.id === q.unitId)!;
            return (
              <article
                key={q.id}
                className="rounded-xl bg-white dark:bg-[#0A2B24] border border-[#E4DFD5] dark:border-[#17463C] p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
              >
                <div className="space-y-1.5 min-w-0">
                  <p className="text-xs font-mono-tabular text-[#8A6929] dark:text-[#CFA456]">
                    {unit.code} · Tema {String(topic.id).padStart(2, '0')}: {topic.title} ·{' '}
                    {topic.abbasChapter}
                  </p>
                  <p className="text-sm font-medium text-[#072B24] dark:text-[#FAF0E4] line-clamp-2">
                    {q.prompt}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => onStartReviewSession([q.id])}
                  className="px-4 py-2 rounded-lg border border-[#072B24] dark:border-[#CFA456] text-[#072B24] dark:text-[#CFA456] hover:bg-[#072B24] hover:text-[#FAF0E4] dark:hover:bg-[#CFA456] dark:hover:text-[#051F1A] text-xs font-semibold inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <span>Practicar caso</span>
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </button>
              </article>
            );
          })}
        </section>
      )}
    </main>
  );
};
