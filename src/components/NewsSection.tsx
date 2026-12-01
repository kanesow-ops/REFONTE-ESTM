import { useEffect, useState } from 'react';
import { ArrowRight, ExternalLink, X } from 'lucide-react';
import { NEWS_ARTICLES, NewsArticle } from '../data/estmData';
import { ResilientImage } from './ResilientImage';

export function NewsSection() {
  const [activeArticle, setActiveArticle] = useState<NewsArticle | null>(null);

  useEffect(() => {
    if (!activeArticle) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActiveArticle(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeArticle]);

  const leadArticle = NEWS_ARTICLES[0];
  const secondaryArticles = NEWS_ARTICLES.slice(1);

  return (
    <section id="actualites" className="py-16 lg:py-24 bg-white border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-8 border-b border-slate-200">
          <div>
            <p className="text-xs font-medium text-[#18428A] mb-2">
              Actualités &amp; Événements <span aria-hidden="true">·</span> ESTM Dakar
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-[#0A1D3D]">
              La vie de l’école et ses temps forts
            </h2>
          </div>
          <p className="text-sm text-slate-600 max-w-sm">
            Conventions stratégiques, départs en mobilité internationale, Open Campus et appels à
            candidatures.
          </p>
        </div>

        {/* 3-tier editorial layout: 1 dominant lead story + secondary articles */}
        <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
          {/* Lead story with real ANER convention photo */}
          <article className="lg:col-span-6 flex flex-col justify-between border border-slate-200 rounded-lg overflow-hidden bg-[#F8FAFC]">
            <div>
              {leadArticle.image && (
                <div className="aspect-[16/10] overflow-hidden border-b border-slate-200 bg-slate-100">
                  <ResilientImage
                    src={leadArticle.image}
                    alt={leadArticle.imageAlt ?? leadArticle.title}
                    className="w-full h-full object-cover object-top"
                    fallbackLabel="ESTM × ANER"
                  />
                </div>
              )}

              <div className="p-6 sm:p-8">
                <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
                  <span className="font-semibold text-[#18428A]">{leadArticle.category}</span>
                  <span aria-hidden="true">·</span>
                  <span className="tabular-nums">{leadArticle.dateLabel}</span>
                  <span aria-hidden="true">·</span>
                  <span>{leadArticle.readTime}</span>
                </div>

                <h3 className="mt-3 font-display text-2xl sm:text-3xl font-semibold text-[#0A1D3D] leading-snug">
                  {leadArticle.title}
                </h3>

                <p className="mt-3 text-sm sm:text-base text-slate-600 leading-relaxed">
                  {leadArticle.excerpt}
                </p>
              </div>
            </div>

            <div className="px-6 sm:px-8 pb-6">
              <button
                type="button"
                onClick={() => setActiveArticle(leadArticle)}
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#18428A] hover:text-[#0A1D3D] cursor-pointer"
              >
                <span>Lire le communiqué</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </article>

          {/* Secondary articles column with thumbnails */}
          <div className="lg:col-span-6 flex flex-col justify-between divide-y divide-slate-200 border-t border-b border-slate-200">
            {secondaryArticles.map((article) => (
              <article
                key={article.id}
                className="py-5 first:pt-1 last:pb-1 flex flex-col sm:flex-row gap-5 items-start"
              >
                {article.image && (
                  <div className="w-full sm:w-36 aspect-[4/3] shrink-0 overflow-hidden rounded-md border border-slate-200 bg-slate-100">
                    <ResilientImage
                      src={article.image}
                      alt={article.imageAlt ?? article.title}
                      className="w-full h-full object-cover object-top"
                      fallbackLabel={article.category}
                    />
                  </div>
                )}

                <div className="flex-1">
                  <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
                    <span className="font-semibold text-[#18428A]">{article.category}</span>
                    <span aria-hidden="true">·</span>
                    <span className="tabular-nums">{article.dateLabel}</span>
                  </div>

                  <h3 className="mt-1.5 font-display text-lg font-semibold text-[#0A1D3D] leading-snug">
                    {article.title}
                  </h3>

                  <p className="mt-1.5 text-xs sm:text-sm text-slate-600 leading-relaxed line-clamp-2">
                    {article.excerpt}
                  </p>

                  <div className="mt-3">
                    <button
                      type="button"
                      onClick={() => setActiveArticle(article)}
                      className="inline-flex items-center gap-1 text-xs font-semibold text-[#18428A] hover:text-[#0A1D3D] cursor-pointer"
                    >
                      <span>Lire la suite</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>

      {/* Article Reader Modal */}
      {activeArticle && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/65 backdrop-blur-[2px]"
          role="dialog"
          aria-modal="true"
          aria-labelledby="news-modal-title"
          onClick={() => setActiveArticle(null)}
        >
          <div
            className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto bg-white border border-slate-200 rounded-lg p-6 sm:p-8 shadow-xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 pb-5 border-b border-slate-200">
              <div>
                <p className="text-xs text-slate-500">
                  <span className="font-semibold text-[#18428A]">{activeArticle.category}</span>{' '}
                  <span aria-hidden="true">·</span>{' '}
                  <span className="tabular-nums">{activeArticle.dateLabel}</span>
                </p>
                <h3
                  id="news-modal-title"
                  className="mt-2 font-display text-2xl sm:text-3xl font-semibold text-[#0A1D3D] leading-tight"
                >
                  {activeArticle.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setActiveArticle(null)}
                aria-label="Fermer l'article"
                className="w-10 h-10 inline-flex items-center justify-center rounded-md text-slate-500 hover:text-slate-900 hover:bg-slate-100 cursor-pointer shrink-0"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {activeArticle.image && (
              <div className="mt-5 overflow-hidden rounded-md border border-slate-200 bg-slate-100 max-h-80">
                <ResilientImage
                  src={activeArticle.image}
                  alt={activeArticle.imageAlt ?? activeArticle.title}
                  className="w-full h-full object-cover object-top"
                  fallbackLabel={activeArticle.title}
                />
              </div>
            )}

            <div className="mt-6 space-y-4 max-w-prose">
              {activeArticle.body.map((paragraph, idx) => (
                <p
                  key={idx}
                  className={`text-sm sm:text-base text-slate-700 leading-relaxed ${
                    idx === 0
                      ? 'first-letter:text-4xl first-letter:font-display first-letter:font-semibold first-letter:text-[#18428A] first-letter:float-left first-letter:mr-2.5 first-letter:leading-none'
                      : ''
                  }`}
                >
                  {paragraph}
                </p>
              ))}
            </div>

            <div className="mt-8 pt-4 border-t border-slate-200 flex flex-wrap items-center justify-between gap-3">
              {activeArticle.externalLink ? (
                <a
                  href={activeArticle.externalLink.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#18428A] hover:underline"
                >
                  <span>{activeArticle.externalLink.label}</span>
                  <ExternalLink className="w-4 h-4" />
                </a>
              ) : (
                <span />
              )}

              <button
                type="button"
                onClick={() => setActiveArticle(null)}
                className="px-4 py-2 text-sm font-medium text-white bg-[#18428A] hover:bg-[#0F2C5C] rounded-md cursor-pointer"
              >
                Fermer l’article
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
