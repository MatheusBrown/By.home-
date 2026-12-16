import React from 'react';

export type ActiveNavSection = 'dashboard' | 'simulacro' | 'errores' | 'quiz';

interface TopBarProps {
  activeSection: ActiveNavSection;
  errorCount: number;
  onNavigateDashboard: (scrollTarget?: string) => void;
  onOpenSimulacro: () => void;
  onOpenErrorReview: () => void;
}

export const TopBar: React.FC<TopBarProps> = ({
  activeSection,
  errorCount,
  onNavigateDashboard,
  onOpenSimulacro,
  onOpenErrorReview,
}) => {
  return (
    <header className="sticky top-0 z-30 border-b border-[#E4DFD5] dark:border-[#164239] bg-[#F8F6F1]/95 dark:bg-[#051F1A]/95 backdrop-blur-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Brand mark (single line, clean circular isotipo) */}
        <button
          type="button"
          onClick={() => onNavigateDashboard()}
          className="flex items-center gap-3 whitespace-nowrap shrink-0 text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#CFA456] rounded-md cursor-pointer"
        >
          <img
            src="/assets/aistudio/ISOTIPO_5acc0abb.png"
            alt="Isotipo InmunoAbbas"
            referrerPolicy="no-referrer"
            className="w-9 h-9 rounded-full object-cover shrink-0 border border-[#072B24]/15 dark:border-[#CFA456]/40"
          />
          <span className="font-display text-lg font-bold tracking-tight text-[#072B24] dark:text-[#FAF0E4] whitespace-nowrap shrink-0">
            InmunoAbbas
          </span>
        </button>

        {/* Zone 2: 4 concise single-line nav links */}
        <nav
          aria-label="Navegación principal"
          className="hidden md:flex items-center gap-6 text-sm font-medium text-[#3D4F4A] dark:text-[#C5D3CE]"
        >
          <button
            type="button"
            onClick={() => onNavigateDashboard('panel-resumen')}
            className={`whitespace-nowrap shrink-0 py-1 border-b-2 transition-colors cursor-pointer ${
              activeSection === 'dashboard'
                ? 'border-[#CFA456] text-[#072B24] dark:text-[#FAF0E4]'
                : 'border-transparent hover:text-[#072B24] dark:hover:text-[#FAF0E4]'
            }`}
          >
            Temario
          </button>
          <button
            type="button"
            onClick={() => onNavigateDashboard('seccion-unidades')}
            className="whitespace-nowrap shrink-0 py-1 border-b-2 border-transparent hover:text-[#072B24] dark:hover:text-[#FAF0E4] transition-colors cursor-pointer"
          >
            Unidades
          </button>
          <button
            type="button"
            onClick={onOpenSimulacro}
            className={`whitespace-nowrap shrink-0 py-1 border-b-2 transition-colors cursor-pointer ${
              activeSection === 'simulacro'
                ? 'border-[#CFA456] text-[#072B24] dark:text-[#FAF0E4]'
                : 'border-transparent hover:text-[#072B24] dark:hover:text-[#FAF0E4]'
            }`}
          >
            Simulacro
          </button>
          <button
            type="button"
            onClick={onOpenErrorReview}
            className={`whitespace-nowrap shrink-0 py-1 border-b-2 transition-colors cursor-pointer ${
              activeSection === 'errores'
                ? 'border-[#CFA456] text-[#072B24] dark:text-[#FAF0E4]'
                : 'border-transparent hover:text-[#072B24] dark:hover:text-[#FAF0E4]'
            }`}
          >
            Repaso ({errorCount})
          </button>
        </nav>

        {/* Zone 3: 1 primary action */}
        <div className="flex items-center shrink-0">
          <button
            type="button"
            onClick={onOpenSimulacro}
            className="px-4 py-2 text-sm font-semibold rounded-lg bg-[#072B24] hover:bg-[#0B3A31] text-[#FAF0E4] dark:bg-[#CFA456] dark:hover:bg-[#DDB569] dark:text-[#051F1A] transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#CFA456]"
          >
            Iniciar Simulacro
          </button>
        </div>
      </div>
    </header>
  );
};
