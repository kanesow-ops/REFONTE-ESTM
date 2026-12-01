import { CERTIFICATIONS, DIRECTOR_MESSAGE, ESTM_ASSETS, PARTNER_LOGOS } from '../data/estmData';
import { ResilientImage } from './ResilientImage';

export function InstitutionSection() {
  return (
    <section id="institution" className="py-16 lg:py-24 bg-[#F8FAFC] border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Top institutional narrative + real ESTM campus & lab visuals */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          <div className="lg:col-span-5">
            <p className="text-xs font-medium text-[#18428A] mb-2">
              Notre École <span aria-hidden="true">·</span> Une école multi-compétences
            </p>
            <h2
              className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-[#0A1D3D] leading-tight"
              style={{ textWrap: 'balance' }}
            >
              Excellence académique, pratique professionnelle et ouverture internationale
            </h2>

            <p className="mt-5 text-base text-slate-600 leading-relaxed">
              {DIRECTOR_MESSAGE.intro}
            </p>

            {/* Official quote from Director General M. Ousmane B. A. DIENE */}
            <blockquote className="mt-6 py-5 border-t border-b border-slate-200">
              <p className="font-display italic text-lg text-[#0A1D3D] leading-relaxed">
                {DIRECTOR_MESSAGE.quote}
              </p>
              <footer className="mt-3 text-xs font-semibold text-[#18428A]">
                {DIRECTOR_MESSAGE.name} <span className="text-slate-400 font-normal">·</span>{' '}
                <span className="font-normal text-slate-600">{DIRECTOR_MESSAGE.role}</span>
              </footer>
            </blockquote>

            {/* 4 Official Values */}
            <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
              {DIRECTOR_MESSAGE.values.map((val, index) => (
                <div key={val.title} className="pt-2">
                  <p className="text-xs font-mono text-[#156B38] font-medium">
                    0{index + 1}. {val.title}
                  </p>
                  <p className="mt-1 text-xs text-slate-600 leading-relaxed">{val.desc}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6">
            <figure className="flex flex-col">
              <div className="aspect-[4/3] overflow-hidden rounded-lg border border-slate-200 bg-slate-100">
                <ResilientImage
                  src={ESTM_ASSETS.campusBuilding}
                  alt="Façade du campus de l'ESTM à Dakar, Avenue Cheikh Anta Diop au Point E"
                  className="w-full h-full object-cover"
                  fallbackLabel="Campus ESTM Dakar · Point E"
                />
              </div>
              <figcaption className="mt-2.5 text-xs text-slate-500 italic">
                Fig. 1 — Bâtiment principal du campus ESTM sur l’Avenue Cheikh Anta Diop.
              </figcaption>
            </figure>

            <figure className="flex flex-col">
              <div className="aspect-[4/3] overflow-hidden rounded-lg border border-slate-200 bg-slate-100">
                <ResilientImage
                  src={ESTM_ASSETS.slideElectricalLab}
                  alt="Atelier pratique de Génie Électrique et Énergies Renouvelables à l'ESTM"
                  className="w-full h-full object-cover"
                  fallbackLabel="Atelier Génie Électrique ESTM"
                />
              </div>
              <figcaption className="mt-2.5 text-xs text-slate-500 italic">
                Fig. 2 — Séance de travaux pratiques en Génie Électrique et Énergies Renouvelables.
              </figcaption>
            </figure>

            {/* Certifications & Study Modes */}
            <div className="sm:col-span-2 mt-1 p-6 bg-white border border-slate-200 rounded-lg">
              <div className="flex flex-wrap items-baseline justify-between gap-2 pb-4 border-b border-slate-200">
                <h3 className="font-display text-lg font-semibold text-[#0A1D3D]">
                  Accréditations, certifications et rythmes d’études
                </h3>
                <span className="text-xs text-slate-500">
                  Initiale · Continue · À distance
                </span>
              </div>
              <div className="mt-4 grid grid-cols-1 sm:grid-cols-3 gap-6">
                {CERTIFICATIONS.map((cert) => (
                  <div key={cert.code}>
                    <p className="font-mono text-xs font-semibold text-[#18428A]">{cert.code}</p>
                    <p className="mt-1 text-sm font-semibold text-slate-900">{cert.name}</p>
                    <p className="mt-1 text-xs text-slate-600 leading-relaxed">{cert.detail}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Official Partner Logos Grid from estm.sn */}
        <div className="mt-14 pt-12 border-t border-slate-200">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
            <div>
              <p className="text-xs font-medium text-[#18428A] mb-1">
                Réseau institutionnel, universitaire &amp; entreprises
              </p>
              <h3 className="font-display text-2xl font-semibold text-[#0A1D3D]">
                Nos partenaires académiques et professionnels
              </h3>
            </div>
            <p className="text-sm text-slate-600 max-w-md">
              Des conventions actives au Sénégal et à l’international pour les stages, l’emploi,
              l’alternance et la mobilité étudiante.
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
            {PARTNER_LOGOS.map((partner) => (
              <div
                key={partner.id}
                className="h-24 p-4 bg-white border border-slate-200 rounded-lg flex items-center justify-center transition-colors duration-150 hover:border-[#18428A]/40"
              >
                <img
                  src={partner.src}
                  alt={partner.alt}
                  className="max-h-14 max-w-full w-auto object-contain grayscale opacity-85 hover:grayscale-0 hover:opacity-100 transition-all duration-150"
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
