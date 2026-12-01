import { CONTACT_INFO, ESTM_ASSETS } from '../data/estmData';

export function Footer() {
  return (
    <footer className="bg-[#0A1D3D] text-slate-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-10 border-b border-white/10">
          <div className="md:col-span-5">
            <div className="inline-flex items-center bg-white rounded-md px-3 py-1.5">
              <img
                src={ESTM_ASSETS.logo}
                alt="Logo officiel ESTM Dakar"
                className="h-8 w-auto object-contain"
              />
            </div>
            <p className="mt-4 text-sm text-slate-300/90 max-w-sm leading-relaxed">
              École Supérieure de Technologie et de Management — Établissement privé d’ingénieurs
              et de management fondé en 2001 à Dakar, accrédité ANAQ-Sup et reconnu CAMES.
            </p>
          </div>

          <div className="md:col-span-3 space-y-2.5">
            <p className="text-xs font-semibold tracking-wide text-slate-400 uppercase">
              Navigation
            </p>
            <ul className="space-y-2 text-sm">
              <li>
                <a href="#formations" className="hover:text-white transition-colors">
                  Formations Licence &amp; Master
                </a>
              </li>
              <li>
                <a href="#institution" className="hover:text-white transition-colors">
                  L’École &amp; Partenaires
                </a>
              </li>
              <li>
                <a href="#actualites" className="hover:text-white transition-colors">
                  Actualités &amp; Open Campus
                </a>
              </li>
              <li>
                <a href="#temoignages" className="hover:text-white transition-colors">
                  Témoignages étudiants
                </a>
              </li>
              <li>
                <a href="#admissions" className="hover:text-white transition-colors">
                  Admissions &amp; Rendez-vous
                </a>
              </li>
            </ul>
          </div>

          <div className="md:col-span-4 space-y-2.5">
            <p className="text-xs font-semibold tracking-wide text-slate-400 uppercase">
              Campus Dakar
            </p>
            <p className="text-sm text-slate-300/90 leading-relaxed">
              {CONTACT_INFO.address}
              <br />
              {CONTACT_INFO.poBox}
            </p>
            <p className="text-sm tabular-nums text-slate-300/90">
              {CONTACT_INFO.phones[0]} · {CONTACT_INFO.emails[0]}
            </p>
            <div className="pt-1 flex flex-wrap gap-4 text-xs">
              <a
                href={CONTACT_INFO.officialSite}
                target="_blank"
                rel="noopener noreferrer"
                className="text-white/85 hover:text-white underline underline-offset-4"
              >
                www.estm.sn
              </a>
              <a
                href={CONTACT_INFO.portalUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-white/85 hover:text-white underline underline-offset-4"
              >
                candidat.estm.sn
              </a>
              <a
                href={CONTACT_INFO.facebookUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-white/85 hover:text-white underline underline-offset-4"
              >
                Facebook ESTM
              </a>
            </div>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-slate-400">
          <p>
            © {new Date().getFullYear()} ESTM Dakar — École Supérieure de Technologie et de
            Management.
          </p>
          <p>Avenue Cheikh Anta Diop, Point E · Dakar, Sénégal</p>
        </div>
      </div>
    </footer>
  );
}
