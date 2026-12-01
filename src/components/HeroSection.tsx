import { ArrowRight, FileDown } from 'lucide-react';
import { ESTM_ASSETS, KEY_METRICS } from '../data/estmData';
import { ResilientImage } from './ResilientImage';

interface HeroSectionProps {
  onExplorePrograms: () => void;
  onOpenBrochure: () => void;
}

export function HeroSection({ onExplorePrograms, onOpenBrochure }: HeroSectionProps) {
  return (
    <section id="accueil" className="border-b border-slate-200 bg-[#F8FAFC]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-12 lg:pt-14 lg:pb-16">
        {/* Two-column editorial hero split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
          <div className="lg:col-span-6 flex flex-col justify-between py-2">
            <div>
              <p className="text-xs font-medium tracking-wide text-slate-500 mb-5">
                Avenue Cheikh Anta Diop, Dakar <span aria-hidden="true">·</span> Fondée en 2001{' '}
                <span aria-hidden="true">·</span> Accréditée ANAQ-Sup &amp; CAMES
              </p>

              <h1
                className="font-display font-semibold tracking-tight text-[#0A1D3D] leading-[1.07] max-w-2xl"
                style={{ fontSize: 'clamp(2.25rem, 3.85vw, 3.55rem)', textWrap: 'balance' }}
              >
                L’une des meilleures écoles de technologie et de management d’Afrique de l’Ouest.
              </h1>

              <p className="mt-6 text-base sm:text-lg text-slate-600 leading-relaxed max-w-xl">
                L’ESTM forme les cadres et ingénieurs de demain dans le management, l’ingénierie
                informatique, les télécommunications, le génie électrique et les énergies
                renouvelables. Des formations concrètes, tournées vers l’emploi et l’ouverture
                internationale.
              </p>

              <p className="mt-4 text-xs sm:text-sm font-medium text-[#156B38]">
                Open Campus le 14 novembre 2026 (08h – 18h) <span aria-hidden="true">·</span>{' '}
                Appel à candidatures Master GLAR 100 % en ligne (AUF)
              </p>
            </div>

            <div className="mt-8 pt-6 border-t border-slate-200 flex flex-wrap items-center gap-5">
              <button
                type="button"
                onClick={onExplorePrograms}
                className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold text-white bg-[#18428A] hover:bg-[#0F2C5C] rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#18428A]"
              >
                <span>Découvrir nos 17 filières</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <button
                type="button"
                onClick={onOpenBrochure}
                className="inline-flex items-center gap-2 py-2.5 text-sm font-semibold text-[#18428A] hover:text-[#0A1D3D] underline underline-offset-4 transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#18428A] rounded-sm"
              >
                <FileDown className="w-4 h-4" />
                <span>Télécharger la plaquette digitale</span>
              </button>
            </div>
          </div>

          {/* Right column: Authentic ESTM photography */}
          <div className="lg:col-span-6">
            <figure className="h-full flex flex-col">
              <div className="relative flex-1 min-h-[300px] lg:min-h-[440px] overflow-hidden rounded-lg border border-slate-200 bg-slate-100">
                <ResilientImage
                  src={ESTM_ASSETS.slideStudentsClass}
                  alt="Étudiantes de l'ESTM Dakar en uniforme officiel travaillant en séance de travaux dirigés"
                  className="w-full h-full lg:h-full object-cover object-center"
                  fallbackLabel="ESTM Dakar · Campus Point E"
                />
                <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#0A1D3D]/80 via-[#0A1D3D]/35 to-transparent pointer-events-none" />
                <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between gap-4 text-white">
                  <p className="text-xs sm:text-sm font-medium leading-snug max-w-md">
                    Formations axées sur la pratique pour répondre aux besoins du marché de l’emploi
                  </p>
                </div>
              </div>
              <figcaption className="mt-2.5 text-xs text-slate-500">
                Étudiantes de l’ESTM Dakar · Avenue Cheikh Anta Diop, en face de l’Hôpital Fann
              </figcaption>
            </figure>
          </div>
        </div>

        {/* Full-width 4-column quantitative proof strip */}
        <div className="mt-12 pt-8 border-t border-slate-200 grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {KEY_METRICS.map((metric) => (
            <div key={metric.label} className="space-y-1">
              <p className="font-mono tabular-nums text-2xl sm:text-3xl font-semibold text-[#18428A] tracking-tight">
                {metric.value}
              </p>
              <p className="text-sm font-semibold text-[#0A1D3D]">{metric.label}</p>
              <p className="text-xs text-slate-500 leading-relaxed">{metric.detail}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
