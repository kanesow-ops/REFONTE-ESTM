import { useEffect } from 'react';
import { ArrowRight, Check, X } from 'lucide-react';
import { ProgramItem } from '../data/estmData';

interface ProgramModalProps {
  program: ProgramItem | null;
  onClose: () => void;
  onApplyForProgram: (program: ProgramItem) => void;
}

export function ProgramModal({ program, onClose, onApplyForProgram }: ProgramModalProps) {
  useEffect(() => {
    if (!program) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [program, onClose]);

  if (!program) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="program-modal-title"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto bg-white border border-slate-200 rounded-lg p-6 sm:p-8 shadow-xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 pb-5 border-b border-slate-200">
          <div>
            <p className="text-xs font-medium text-[#18428A]">
              {program.cycle} <span aria-hidden="true">·</span> {program.departmentLabel}{' '}
              <span aria-hidden="true">·</span> {program.accreditation}
            </p>
            <h3
              id="program-modal-title"
              className="mt-2 font-display text-2xl sm:text-3xl font-semibold text-[#0A1D3D] leading-tight"
            >
              {program.title}
            </h3>
            <p className="mt-1 text-xs text-slate-500">{program.levelLabel}</p>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Fermer la fiche formation"
            className="w-10 h-10 inline-flex items-center justify-center rounded-md text-slate-500 hover:text-slate-900 hover:bg-slate-100 transition-colors cursor-pointer shrink-0"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="mt-6 space-y-6">
          <div>
            <h4 className="text-xs font-semibold tracking-wide text-slate-500 uppercase">
              Objectifs du cursus
            </h4>
            <p className="mt-2 text-sm sm:text-base text-slate-700 leading-relaxed">
              {program.summary}
            </p>
          </div>

          {program.specializations && program.specializations.length > 0 && (
            <div>
              <h4 className="text-xs font-semibold tracking-wide text-slate-500 uppercase">
                Options et spécialisations
              </h4>
              <ul className="mt-2.5 grid grid-cols-1 sm:grid-cols-2 gap-2">
                {program.specializations.map((spec) => (
                  <li key={spec} className="flex items-start gap-2 text-sm text-slate-700">
                    <Check className="w-4 h-4 text-[#156B38] shrink-0 mt-0.5" />
                    <span>{spec}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-2 border-t border-slate-200/80">
            <div>
              <h4 className="text-xs font-semibold tracking-wide text-slate-500 uppercase">
                Points forts pédagogiques
              </h4>
              <ul className="mt-3 space-y-2.5">
                {program.highlights.map((item) => (
                  <li key={item} className="flex items-start gap-2 text-sm text-slate-700">
                    <Check className="w-4 h-4 text-[#156B38] shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="text-xs font-semibold tracking-wide text-slate-500 uppercase">
                Débouchés professionnels
              </h4>
              <ul className="mt-3 space-y-2">
                {program.careers.map((career) => (
                  <li key={career} className="text-sm text-slate-700 pb-2 border-b border-slate-100 last:border-0">
                    {career}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="pt-4 border-t border-slate-200">
            <p className="text-xs text-slate-500">
              Modalités disponibles :{' '}
              <span className="font-medium text-slate-800">{program.modes.join(' · ')}</span>
            </p>
          </div>
        </div>

        <div className="mt-7 pt-5 border-t border-slate-200 flex flex-wrap items-center justify-between gap-4">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 text-sm font-medium text-slate-600 hover:text-slate-900 cursor-pointer"
          >
            Fermer
          </button>

          <button
            type="button"
            onClick={() => onApplyForProgram(program)}
            className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-[#18428A] hover:bg-[#0F2C5C] rounded-md transition-colors cursor-pointer whitespace-nowrap"
          >
            <span>Candidater à cette filière</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
