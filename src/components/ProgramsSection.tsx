import { useMemo, useState } from 'react';
import { ArrowUpRight, Search, X } from 'lucide-react';
import { DegreeCycle, Department, PROGRAMS, ProgramItem } from '../data/estmData';

interface ProgramsSectionProps {
  onSelectProgram: (program: ProgramItem) => void;
}

type DeptFilter = 'all' | Department;
type CycleFilter = 'all' | DegreeCycle;

export function ProgramsSection({ onSelectProgram }: ProgramsSectionProps) {
  const [departmentFilter, setDepartmentFilter] = useState<DeptFilter>('all');
  const [cycleFilter, setCycleFilter] = useState<CycleFilter>('all');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredPrograms = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return PROGRAMS.filter((item) => {
      const matchesDept = departmentFilter === 'all' || item.department === departmentFilter;
      const matchesCycle = cycleFilter === 'all' || item.cycle === cycleFilter;
      const matchesQuery =
        q.length === 0 ||
        item.title.toLowerCase().includes(q) ||
        item.summary.toLowerCase().includes(q) ||
        item.careers.some((c) => c.toLowerCase().includes(q)) ||
        (item.specializations?.some((s) => s.toLowerCase().includes(q)) ?? false);

      return matchesDept && matchesCycle && matchesQuery;
    });
  }, [departmentFilter, cycleFilter, searchQuery]);

  const resetFilters = () => {
    setDepartmentFilter('all');
    setCycleFilter('all');
    setSearchQuery('');
  };

  return (
    <section id="formations" className="py-16 lg:py-24 bg-white border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-10 border-b border-slate-200">
          <div className="max-w-2xl">
            <p className="text-xs font-medium text-[#18428A] mb-2">
              Nos Formations <span aria-hidden="true">·</span> Parcours LMD Licence &amp; Master
            </p>
            <h2
              className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-[#0A1D3D]"
              style={{ textWrap: 'balance' }}
            >
              Dix-sept filières diplômantes reconnues ANAQ-Sup et CAMES
            </h2>
          </div>

          <p className="text-sm text-slate-600 max-w-md leading-relaxed">
            Suivez votre cursus en formation initiale, formation continue pour professionnels ou
            formation à distance.
          </p>
        </div>

        {/* Filter & Search Bar */}
        <div className="mt-8 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-3">
            <div
              role="group"
              aria-label="Filtrer par département"
              className="inline-flex items-center p-1 bg-slate-100 rounded-lg border border-slate-200/70"
            >
              {[
                { id: 'all' as const, label: 'Toutes les filières' },
                { id: 'tech' as const, label: 'Sciences & Technologies' },
                { id: 'management' as const, label: 'Management & Droit' },
              ].map((tab) => {
                const active = departmentFilter === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setDepartmentFilter(tab.id)}
                    className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                      active
                        ? 'bg-white text-[#18428A] shadow-xs'
                        : 'text-slate-600 hover:text-[#0A1D3D]'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>

            <div
              role="group"
              aria-label="Filtrer par niveau"
              className="inline-flex items-center p-1 bg-slate-100 rounded-lg border border-slate-200/70"
            >
              {[
                { id: 'all' as const, label: 'Tous niveaux' },
                { id: 'Licence' as const, label: 'Licence (Bac+3)' },
                { id: 'Master' as const, label: 'Master (Bac+5)' },
              ].map((tab) => {
                const active = cycleFilter === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setCycleFilter(tab.id)}
                    className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                      active
                        ? 'bg-white text-[#18428A] shadow-xs'
                        : 'text-slate-600 hover:text-[#0A1D3D]'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="relative w-full lg:w-72">
            <Search
              className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
              aria-hidden="true"
            />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Rechercher une filière, un métier..."
              aria-label="Rechercher une filière ou un débouché"
              className="w-full pl-9 pr-9 py-2 text-sm bg-[#F8FAFC] border border-slate-200 rounded-md text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-[#18428A] focus:ring-1 focus:ring-[#18428A]"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                aria-label="Effacer la recherche"
                className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>

        {/* Count readout */}
        <div className="mt-4 flex items-center justify-between text-xs text-slate-500">
          <p className="tabular-nums">
            {filteredPrograms.length} {filteredPrograms.length > 1 ? 'programmes affichés' : 'programme affiché'} sur{' '}
            {PROGRAMS.length}
          </p>
          {(departmentFilter !== 'all' || cycleFilter !== 'all' || searchQuery) && (
            <button
              type="button"
              onClick={resetFilters}
              className="font-medium text-[#18428A] hover:underline cursor-pointer"
            >
              Réinitialiser les filtres
            </button>
          )}
        </div>

        {/* Programs Grid */}
        {filteredPrograms.length === 0 ? (
          <div className="mt-8 p-10 text-center border border-slate-200 rounded-lg bg-[#F8FAFC]">
            <p className="font-display text-lg font-medium text-[#0A1D3D]">
              Aucune filière ne correspond à votre recherche
            </p>
            <p className="mt-1 text-sm text-slate-600">
              Essayez un autre mot-clé (ex. Cybersécurité, Énergies, Finance, Big Data) ou réinitialisez les filtres.
            </p>
            <button
              type="button"
              onClick={resetFilters}
              className="mt-4 px-4 py-2 text-xs font-semibold text-white bg-[#18428A] hover:bg-[#0F2C5C] rounded-md transition-colors cursor-pointer"
            >
              Afficher toutes les filières
            </button>
          </div>
        ) : (
          <div className="mt-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {filteredPrograms.map((program) => (
              <article
                key={program.id}
                className="group flex flex-col justify-between p-6 bg-[#F8FAFC] hover:bg-white border border-slate-200 hover:border-[#18428A]/35 rounded-lg transition-colors duration-150"
              >
                <div>
                  <div className="flex flex-wrap items-center gap-1.5 text-xs text-slate-500">
                    <span className="font-semibold text-[#18428A]">{program.cycle}</span>
                    <span aria-hidden="true">·</span>
                    <span>{program.departmentLabel}</span>
                    <span aria-hidden="true">·</span>
                    <span className="text-[#156B38] font-medium">{program.accreditation}</span>
                  </div>

                  <h3 className="mt-3 font-display text-xl font-semibold text-[#0A1D3D] leading-snug">
                    {program.title}
                  </h3>

                  <p className="mt-2.5 text-sm text-slate-600 leading-relaxed">{program.summary}</p>
                </div>

                <div className="mt-6 pt-4 border-t border-slate-200/80 flex items-center justify-between gap-4">
                  <span className="text-xs text-slate-500 truncate">{program.levelLabel}</span>
                  <button
                    type="button"
                    onClick={() => onSelectProgram(program)}
                    className="inline-flex items-center gap-1 text-xs font-semibold text-[#18428A] group-hover:text-[#0A1D3D] whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#18428A] rounded-sm"
                  >
                    <span>Programme &amp; débouchés</span>
                    <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </button>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
