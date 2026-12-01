import { TESTIMONIALS } from '../data/estmData';
import { ResilientImage } from './ResilientImage';

export function TestimonialsSection() {
  return (
    <section id="temoignages" className="py-16 lg:py-24 bg-[#F8FAFC] border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-8 border-b border-slate-200">
          <div>
            <p className="text-xs font-medium text-[#18428A] mb-2">
              Témoignages <span aria-hidden="true">·</span> Parcours étudiants &amp; alumni
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-[#0A1D3D]">
              La parole à nos étudiants et diplômés
            </h2>
          </div>
          <p className="text-sm text-slate-600 max-w-sm">
            Des profils issus de plus de 22 nationalités partageant leur expérience académique et
            humaine sur le campus de Dakar.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-6">
          {TESTIMONIALS.map((item) => (
            <article
              key={item.id}
              className="flex flex-col justify-between bg-white border border-slate-200 rounded-lg overflow-hidden"
            >
              <div>
                <div className="aspect-[4/3] overflow-hidden border-b border-slate-200 bg-slate-100">
                  <ResilientImage
                    src={item.photo}
                    alt={`${item.name} — ${item.originAndProgram}`}
                    className="w-full h-full object-cover object-top"
                    fallbackLabel={item.name}
                  />
                </div>
                <blockquote className="p-6">
                  <p className="text-sm text-slate-700 leading-relaxed">« {item.quote} »</p>
                </blockquote>
              </div>

              <div className="px-6 pb-6 pt-3 border-t border-slate-100">
                <p className="font-display text-base font-semibold text-[#0A1D3D]">{item.name}</p>
                <p className="mt-0.5 text-xs text-slate-500">{item.originAndProgram}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
