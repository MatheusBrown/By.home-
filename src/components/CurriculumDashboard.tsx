import React, { useState } from 'react';
import {
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Clock,
  Moon,
  RotateCcw,
  Star,
  Sun,
  Target,
} from 'lucide-react';
import { ABBAS_TOPICS, ABBAS_UNITS } from '../data/abbasCurriculum';
import { getQuestionsByTopic, getQuestionsByUnit } from '../data/questionBank';
import { QuizMode, QuizScope, UnitId, UserProgress } from '../types/immunology';
import {
  getGlobalStarTotals,
  getTopicMastery,
  getUnitMastery,
} from '../utils/progress';

interface CurriculumDashboardProps {
  progress: UserProgress;
  theme: 'light' | 'dark';
  onToggleTheme: () => void;
  onStartQuiz: (scope: QuizScope, mode: QuizMode, questionLimit?: number) => void;
  onResetProgress: () => void;
  showSimulacroPanel: boolean;
  onToggleSimulacroPanel: (open: boolean) => void;
}

export const CurriculumDashboard: React.FC<CurriculumDashboardProps> = ({
  progress,
  theme,
  onToggleTheme,
  onStartQuiz,
  onResetProgress,
  showSimulacroPanel,
  onToggleSimulacroPanel,
}) => {
  const [selectedUnitFilter, setSelectedUnitFilter] = useState<'all' | UnitId>('all');
  const [simulacroMode, setSimulacroMode] = useState<'practice' | 'exam'>('practice');
  const [simulacroLength, setSimulacroLength] = useState<15 | 45>(15);
  const [confirmingReset, setConfirmingReset] = useState(false);

  const accuracy =
    progress.totalAttempts > 0
      ? Math.round((progress.totalCorrect / progress.totalAttempts) * 100)
      : 0;
  const globalStars = getGlobalStarTotals(progress);
  const errorCount = progress.errorQueue.length;

  const visibleUnits =
    selectedUnitFilter === 'all'
      ? ABBAS_UNITS
      : ABBAS_UNITS.filter((u) => u.id === selectedUnitFilter);

  return (
    <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10 space-y-10">
      {/* Hero & Workspace Toolbar */}
      <section
        id="panel-resumen"
        className="rounded-2xl bg-[#072B24] text-[#FAF0E4] p-6 sm:p-8 lg:p-10 border border-[#124238]"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          <div className="lg:col-span-8 flex flex-col justify-between space-y-6">
            <div className="space-y-3">
              <p className="text-xs sm:text-sm font-mono-tabular text-[#CFA456] tracking-wide">
                Inmunología Celular y Molecular · Abul K. Abbas · Banco Autónomo (45 casos)
              </p>
              <h1 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#FAF0E4] text-balance leading-tight">
                Entrenamiento clínico y de laboratorio en inmunología médica
              </h1>
              <p className="text-sm sm:text-base text-[#D3DDD9] max-w-2xl leading-relaxed">
                Evalúa tu dominio en los 15 capítulos clave del texto de Abbas mediante viñetas clínicas, interpretación de pruebas diagnósticas y justificación detallada de cada distractor.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <button
                type="button"
                onClick={() => onToggleSimulacroPanel(!showSimulacroPanel)}
                className="px-5 py-2.5 rounded-lg bg-[#CFA456] hover:bg-[#DDB569] text-[#051F1A] font-semibold text-sm inline-flex items-center gap-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span>Configurar simulacro general</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>

              <button
                type="button"
                disabled={errorCount === 0}
                onClick={() => onStartQuiz({ type: 'errors' }, 'review')}
                className="px-4 py-2.5 rounded-lg border border-[#245A4E] bg-[#0B382F] hover:bg-[#10463B] disabled:opacity-50 disabled:cursor-not-allowed text-[#FAF0E4] text-sm font-medium inline-flex items-center gap-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <RotateCcw className="w-4 h-4 text-[#CFA456]" aria-hidden="true" />
                <span>Repasar errores ({errorCount})</span>
              </button>

              <button
                type="button"
                onClick={onToggleTheme}
                aria-label={theme === 'dark' ? 'Cambiar a modo claro' : 'Cambiar a modo oscuro'}
                className="px-3.5 py-2.5 rounded-lg border border-[#245A4E] bg-[#0B382F] hover:bg-[#10463B] text-[#FAF0E4] text-sm font-medium inline-flex items-center gap-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                {theme === 'dark' ? (
                  <>
                    <Sun className="w-4 h-4 text-[#CFA456]" aria-hidden="true" />
                    <span>Modo claro</span>
                  </>
                ) : (
                  <>
                    <Moon className="w-4 h-4 text-[#CFA456]" aria-hidden="true" />
                    <span>Modo oscuro</span>
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Right Brand Focal Anchor */}
          <div className="lg:col-span-4 rounded-xl bg-[#05211C] border border-[#14473C] p-6 flex flex-col justify-between space-y-5">
            <div className="flex items-center gap-4">
              <img
                src="/assets/aistudio/ISOTIPO_5acc0abb.png"
                alt="Isotipo de la plataforma"
                referrerPolicy="no-referrer"
                className="w-14 h-14 rounded-full object-cover border border-[#CFA456]/40 shrink-0"
              />
              <div className="min-w-0">
                <p className="text-xs text-[#A7BDB7]">Progreso del estudiante</p>
                <p className="font-display text-xl font-bold text-[#FAF0E4] tabular-nums">
                  {globalStars.masteredQuestions} / {globalStars.totalQuestions} dominadas
                </p>
              </div>
            </div>

            <div className="space-y-2">
              <div className="flex items-center justify-between text-xs text-[#C5D3CE]">
                <span>Dominio global del temario</span>
                <span className="font-mono-tabular text-[#CFA456]">
                  {Math.round(
                    (globalStars.masteredQuestions / globalStars.totalQuestions) * 100
                  )}
                  %
                </span>
              </div>
              <div className="h-2 rounded-full bg-[#0E3B31] overflow-hidden">
                <div
                  className="h-full rounded-full bg-[#CFA456] transition-all duration-300"
                  style={{
                    width: `${Math.round(
                      (globalStars.masteredQuestions / globalStars.totalQuestions) * 100
                    )}%`,
                  }}
                />
              </div>
            </div>

            <div className="pt-2 border-t border-[#14473C] flex items-center justify-between text-xs text-[#A7BDB7]">
              <span>Racha actual: {progress.currentStreak}</span>
              {!confirmingReset ? (
                <button
                  type="button"
                  onClick={() => setConfirmingReset(true)}
                  className="text-[#D3DDD9] hover:text-[#CFA456] underline underline-offset-4 cursor-pointer"
                >
                  Reiniciar historial
                </button>
              ) : (
                <span className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      onResetProgress();
                      setConfirmingReset(false);
                    }}
                    className="text-[#FCA5A5] hover:underline font-medium cursor-pointer"
                  >
                    Confirmar
                  </button>
                  <button
                    type="button"
                    onClick={() => setConfirmingReset(false)}
                    className="text-[#A7BDB7] hover:underline cursor-pointer"
                  >
                    Cancelar
                  </button>
                </span>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* 4-column KPI Strip below hero */}
      <section aria-label="Indicadores de desempeño" className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="rounded-xl bg-white dark:bg-[#0A2B24] border border-[#E4DFD5] dark:border-[#17463C] p-5 space-y-1.5">
          <p className="text-xs font-medium text-[#556661] dark:text-[#9BB2AC]">
            Aciertos acumulados
          </p>
          <p className="font-mono-tabular text-2xl font-semibold text-[#072B24] dark:text-[#FAF0E4]">
            {progress.totalCorrect}{' '}
            <span className="text-sm font-normal text-[#6C7C77] dark:text-[#8CA39D]">
              / {progress.totalAttempts}
            </span>
          </p>
          <p className="text-xs text-[#6C7C77] dark:text-[#8CA39D]">Respuestas evaluadas</p>
        </div>

        <div className="rounded-xl bg-white dark:bg-[#0A2B24] border border-[#E4DFD5] dark:border-[#17463C] p-5 space-y-1.5">
          <p className="text-xs font-medium text-[#556661] dark:text-[#9BB2AC]">
            Precisión histórica
          </p>
          <p className="font-mono-tabular text-2xl font-semibold text-[#072B24] dark:text-[#FAF0E4]">
            {accuracy}%
          </p>
          <p className="text-xs text-[#6C7C77] dark:text-[#8CA39D]">
            Mejor racha: {progress.bestStreak} seguidas
          </p>
        </div>

        <div className="rounded-xl bg-white dark:bg-[#0A2B24] border border-[#E4DFD5] dark:border-[#17463C] p-5 space-y-1.5">
          <p className="text-xs font-medium text-[#556661] dark:text-[#9BB2AC]">
            Estrellas de dominio
          </p>
          <p className="font-mono-tabular text-2xl font-semibold text-[#072B24] dark:text-[#FAF0E4] flex items-center gap-2">
            <span>
              {globalStars.earnedStars}{' '}
              <span className="text-sm font-normal text-[#6C7C77] dark:text-[#8CA39D]">
                / {globalStars.maxStars}
              </span>
            </span>
            <Star className="w-5 h-5 fill-[#CFA456] text-[#CFA456]" aria-hidden="true" />
          </p>
          <p className="text-xs text-[#6C7C77] dark:text-[#8CA39D]">Hasta 3 por cada tema</p>
        </div>

        <div className="rounded-xl bg-white dark:bg-[#0A2B24] border border-[#E4DFD5] dark:border-[#17463C] p-5 space-y-1.5">
          <p className="text-xs font-medium text-[#556661] dark:text-[#9BB2AC]">
            Cola de repaso activo
          </p>
          <p className="font-mono-tabular text-2xl font-semibold text-[#072B24] dark:text-[#FAF0E4]">
            {errorCount}
          </p>
          <p className="text-xs text-[#6C7C77] dark:text-[#8CA39D]">
            {errorCount === 0 ? 'Sin errores pendientes' : 'Listas para corregir'}
          </p>
        </div>
      </section>

      {/* Expandable Simulacro General Configurator */}
      {showSimulacroPanel && (
        <section
          aria-label="Configuración de simulacro general"
          className="rounded-2xl bg-white dark:bg-[#0A2B24] border border-[#CFA456] p-6 sm:p-8 space-y-6"
        >
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[#E4DFD5] dark:border-[#17463C] pb-4">
            <div>
              <h2 className="font-display text-xl font-bold text-[#072B24] dark:text-[#FAF0E4]">
                Simulacro General de Inmunología
              </h2>
              <p className="text-sm text-[#556661] dark:text-[#9BB2AC]">
                Combina preguntas aleatorias de las 3 unidades y los 15 capítulos del Abbas.
              </p>
            </div>
            <button
              type="button"
              onClick={() => onToggleSimulacroPanel(false)}
              className="text-sm text-[#556661] dark:text-[#9BB2AC] hover:text-[#072B24] dark:hover:text-[#FAF0E4] self-start sm:self-center cursor-pointer"
            >
              Cerrar
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-3">
              <p className="text-sm font-semibold text-[#072B24] dark:text-[#FAF0E4]">
                Modalidad de corrección
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => setSimulacroMode('practice')}
                  className={`p-4 rounded-xl border text-left transition-colors cursor-pointer ${
                    simulacroMode === 'practice'
                      ? 'border-[#072B24] bg-[#072B24]/5 dark:border-[#CFA456] dark:bg-[#CFA456]/10'
                      : 'border-[#E4DFD5] dark:border-[#17463C] hover:border-[#072B24]/40'
                  }`}
                >
                  <div className="flex items-center gap-2 font-semibold text-sm text-[#072B24] dark:text-[#FAF0E4]">
                    <BookOpen className="w-4 h-4 text-[#CFA456]" aria-hidden="true" />
                    <span>Modo Práctica</span>
                  </div>
                  <p className="text-xs text-[#556661] dark:text-[#9BB2AC] mt-1.5 leading-relaxed">
                    Muestra la explicación del mecanismo y los distractores tras cada pregunta.
                  </p>
                </button>

                <button
                  type="button"
                  onClick={() => setSimulacroMode('exam')}
                  className={`p-4 rounded-xl border text-left transition-colors cursor-pointer ${
                    simulacroMode === 'exam'
                      ? 'border-[#072B24] bg-[#072B24]/5 dark:border-[#CFA456] dark:bg-[#CFA456]/10'
                      : 'border-[#E4DFD5] dark:border-[#17463C] hover:border-[#072B24]/40'
                  }`}
                >
                  <div className="flex items-center gap-2 font-semibold text-sm text-[#072B24] dark:text-[#FAF0E4]">
                    <Clock className="w-4 h-4 text-[#CFA456]" aria-hidden="true" />
                    <span>Modo Examen</span>
                  </div>
                  <p className="text-xs text-[#556661] dark:text-[#9BB2AC] mt-1.5 leading-relaxed">
                    Cronometrado sin pistas intermedias; desglose completo al entregar.
                  </p>
                </button>
              </div>
            </div>

            <div className="space-y-3">
              <p className="text-sm font-semibold text-[#072B24] dark:text-[#FAF0E4]">
                Extensión del simulacro
              </p>
              <div className="grid grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => setSimulacroLength(15)}
                  className={`p-4 rounded-xl border text-left transition-colors cursor-pointer ${
                    simulacroLength === 15
                      ? 'border-[#072B24] bg-[#072B24]/5 dark:border-[#CFA456] dark:bg-[#CFA456]/10'
                      : 'border-[#E4DFD5] dark:border-[#17463C] hover:border-[#072B24]/40'
                  }`}
                >
                  <p className="font-mono-tabular font-semibold text-sm text-[#072B24] dark:text-[#FAF0E4]">
                    15 preguntas
                  </p>
                  <p className="text-xs text-[#556661] dark:text-[#9BB2AC] mt-1">
                    1 por cada tema (≈18 min)
                  </p>
                </button>

                <button
                  type="button"
                  onClick={() => setSimulacroLength(45)}
                  className={`p-4 rounded-xl border text-left transition-colors cursor-pointer ${
                    simulacroLength === 45
                      ? 'border-[#072B24] bg-[#072B24]/5 dark:border-[#CFA456] dark:bg-[#CFA456]/10'
                      : 'border-[#E4DFD5] dark:border-[#17463C] hover:border-[#072B24]/40'
                  }`}
                >
                  <p className="font-mono-tabular font-semibold text-sm text-[#072B24] dark:text-[#FAF0E4]">
                    45 preguntas
                  </p>
                  <p className="text-xs text-[#556661] dark:text-[#8CA39D] mt-1">
                    Banco integral completo
                  </p>
                </button>
              </div>
            </div>
          </div>

          <div className="flex justify-end">
            <button
              type="button"
              onClick={() => onStartQuiz({ type: 'general' }, simulacroMode, simulacroLength)}
              className="px-6 py-2.5 rounded-lg bg-[#072B24] hover:bg-[#0B3A31] dark:bg-[#CFA456] dark:hover:bg-[#DDB569] text-[#FAF0E4] dark:text-[#051F1A] font-semibold text-sm inline-flex items-center gap-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span>Comenzar simulacro ({simulacroLength} preguntas)</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </section>
      )}

      {/* Unit Filter Controls */}
      <section id="seccion-unidades" className="space-y-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h2 className="font-display text-2xl font-bold text-[#072B24] dark:text-[#FAF0E4]">
              Programa por Unidades y Temas
            </h2>
            <p className="text-sm text-[#556661] dark:text-[#9BB2AC]">
              Filtra por unidad temática o selecciona directamente cualquiera de los 15 capítulos del Abbas.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Filtrar por unidad"
            className="flex flex-wrap items-center gap-1 p-1 rounded-xl bg-[#EDE9DF] dark:bg-[#0A2B24] border border-[#E4DFD5] dark:border-[#17463C]"
          >
            <button
              type="button"
              role="tab"
              aria-selected={selectedUnitFilter === 'all'}
              onClick={() => setSelectedUnitFilter('all')}
              className={`px-3.5 py-1.5 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                selectedUnitFilter === 'all'
                  ? 'bg-[#072B24] text-[#FAF0E4] dark:bg-[#CFA456] dark:text-[#051F1A]'
                  : 'text-[#3D4F4A] dark:text-[#B5C6C0] hover:text-[#072B24] dark:hover:text-[#FAF0E4]'
              }`}
            >
              Todas las unidades
            </button>
            {ABBAS_UNITS.map((unit) => (
              <button
                key={unit.id}
                type="button"
                role="tab"
                aria-selected={selectedUnitFilter === unit.id}
                onClick={() => setSelectedUnitFilter(unit.id)}
                className={`px-3.5 py-1.5 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  selectedUnitFilter === unit.id
                    ? 'bg-[#072B24] text-[#FAF0E4] dark:bg-[#CFA456] dark:text-[#051F1A]'
                    : 'text-[#3D4F4A] dark:text-[#B5C6C0] hover:text-[#072B24] dark:hover:text-[#FAF0E4]'
                }`}
              >
                {unit.code}
              </button>
            ))}
          </div>
        </div>

        {/* Units and Topics Grid */}
        <div className="space-y-10">
          {visibleUnits.map((unit) => {
            const unitTopics = ABBAS_TOPICS.filter((t) => t.unitId === unit.id);
            const unitQuestionsCount = getQuestionsByUnit(unit.id).length;
            const unitMastery = getUnitMastery(progress, unit.id);

            return (
              <div key={unit.id} className="space-y-4">
                {/* Unit Header Row */}
                <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-3 border-b border-[#E4DFD5] dark:border-[#17463C]">
                  <div className="space-y-1">
                    <div className="flex flex-wrap items-center gap-2 text-xs font-mono-tabular text-[#8A6929] dark:text-[#CFA456]">
                      <span>{unit.code}</span>
                      {unit.abbasRef && (
                        <>
                          <span aria-hidden="true">·</span>
                          <span>{unit.abbasRef}</span>
                        </>
                      )}
                      <span aria-hidden="true">·</span>
                      <span>{unitQuestionsCount} preguntas</span>
                      <span aria-hidden="true">·</span>
                      <span>
                        {unitMastery.mastered}/{unitMastery.total} dominadas ({unitMastery.percent}%)
                      </span>
                    </div>
                    <h3 className="font-display text-xl font-bold text-[#072B24] dark:text-[#FAF0E4]">
                      {unit.title}
                    </h3>
                    <p className="text-sm text-[#556661] dark:text-[#9BB2AC]">{unit.subtitle}</p>
                  </div>

                  <button
                    type="button"
                    onClick={() => onStartQuiz({ type: 'unit', unitId: unit.id }, 'practice')}
                    className="px-4 py-2 rounded-lg border border-[#072B24] dark:border-[#CFA456] text-[#072B24] dark:text-[#CFA456] hover:bg-[#072B24] hover:text-[#FAF0E4] dark:hover:bg-[#CFA456] dark:hover:text-[#051F1A] text-xs font-semibold inline-flex items-center gap-2 transition-colors whitespace-nowrap shrink-0 self-start sm:self-end cursor-pointer"
                  >
                    <Target className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Practicar {unit.code}</span>
                  </button>
                </div>

                {/* Topic Cards */}
                <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
                  {unitTopics.map((topic) => {
                    const topicQuestions = getQuestionsByTopic(topic.id);
                    const mastery = getTopicMastery(progress, topic.id);

                    return (
                      <article
                        key={topic.id}
                        className="rounded-xl bg-white dark:bg-[#0A2B24] border border-[#E4DFD5] dark:border-[#17463C] p-5 flex flex-col justify-between gap-5 transition-colors hover:border-[#072B24]/40 dark:hover:border-[#CFA456]/50"
                      >
                        <div className="space-y-2.5">
                          <div className="flex items-center justify-between gap-3">
                            <p className="text-xs font-mono-tabular text-[#556661] dark:text-[#9BB2AC]">
                              Tema {String(topic.id).padStart(2, '0')} · {topic.abbasChapter}
                            </p>

                            {/* 3-Star Mastery Rating */}
                            <div
                              className="flex items-center gap-1 shrink-0"
                              aria-label={`Dominio: ${mastery.stars} de 3 estrellas`}
                            >
                              {[1, 2, 3].map((starIndex) => (
                                <Star
                                  key={starIndex}
                                  className={`w-4 h-4 ${
                                    starIndex <= mastery.stars
                                      ? 'fill-[#CFA456] text-[#CFA456]'
                                      : 'text-[#D6D0C4] dark:text-[#235247]'
                                  }`}
                                  aria-hidden="true"
                                />
                              ))}
                            </div>
                          </div>

                          <h4 className="font-display text-base font-bold text-[#072B24] dark:text-[#FAF0E4] leading-snug">
                            {topic.title}
                          </h4>

                          <p className="text-xs text-[#556661] dark:text-[#9BB2AC] leading-relaxed">
                            {topic.summary}
                          </p>
                        </div>

                        <div className="pt-3 border-t border-[#EFECE4] dark:border-[#144037] flex items-center justify-between gap-3">
                          <div className="text-xs font-mono-tabular text-[#556661] dark:text-[#9BB2AC] flex items-center gap-1.5">
                            {mastery.stars === 3 ? (
                              <>
                                <CheckCircle2
                                  className="w-3.5 h-3.5 text-[#15803D] dark:text-[#4ADE80]"
                                  aria-hidden="true"
                                />
                                <span className="text-[#15803D] dark:text-[#4ADE80] font-medium">
                                  {mastery.masteredCount}/{topicQuestions.length} dominadas
                                </span>
                              </>
                            ) : (
                              <span>
                                {mastery.masteredCount}/{topicQuestions.length} dominadas
                                {mastery.pendingErrors > 0
                                  ? ` · ${mastery.pendingErrors} error${mastery.pendingErrors > 1 ? 'es' : ''}`
                                  : ''}
                              </span>
                            )}
                          </div>

                          <button
                            type="button"
                            onClick={() =>
                              onStartQuiz({ type: 'topic', topicId: topic.id }, 'practice')
                            }
                            className="px-3.5 py-1.5 rounded-lg bg-[#072B24] hover:bg-[#0B3A31] dark:bg-[#13463B] dark:hover:bg-[#19594B] text-[#FAF0E4] text-xs font-semibold inline-flex items-center gap-1.5 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                          >
                            <span>Estudiar</span>
                            <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                          </button>
                        </div>
                      </article>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </main>
  );
};
