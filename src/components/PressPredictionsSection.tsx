import { useState } from 'react';
import { Award, CheckCircle2, Expand, X } from 'lucide-react';
import {
  IMAGES,
  PRESS_CLIPPINGS,
  PUBLISHED_PREDICTIONS,
  type PressClipping,
} from '../data/consultations';
import { UI_COPY, type Language } from '../lib/i18n';
import { ResilientImage } from './ResilientImage';

interface PressPredictionsSectionProps {
  lang: Language;
}

export function PressPredictionsSection({ lang }: PressPredictionsSectionProps) {
  const [activeClipping, setActiveClipping] = useState<PressClipping | null>(null);
  const t = UI_COPY[lang].predictions;
  const isHi = lang === 'hi';

  const openClippingById = (clippingId?: string) => {
    if (!clippingId) return;
    const found = PRESS_CLIPPINGS.find((c) => c.id === clippingId);
    if (found) setActiveClipping(found);
  };

  return (
    <section id="predictions" className="py-20 lg:py-28 border-t border-[#E0E3E8]">
      <div className="max-w-[1240px] mx-auto px-6 lg:px-10 space-y-20">
        {/* Top Header + Featured Framed PM Modi Recognition */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          <div className="lg:col-span-7 flex flex-col justify-between gap-8">
            <div>
              <p className="text-sm text-[#8F5F11] font-medium mb-2">{t.kicker}</p>
              <h2 className="text-3xl sm:text-4xl lg:text-[2.65rem] font-semibold tracking-tight text-[#161922] leading-[1.15]">
                {t.heading}
              </h2>
              <p className="mt-4 text-[15px] leading-relaxed text-[#4A5262]">{t.intro}</p>
            </div>

            {/* Highlighted National Predictions Stack */}
            <div className="divide-y divide-[#E0E3E8] border-y border-[#E0E3E8]">
              {PUBLISHED_PREDICTIONS.slice(0, 3).map((pred) => (
                <div key={pred.id} className="py-5 space-y-2">
                  <div className="flex flex-wrap items-baseline justify-between gap-2 text-xs">
                    <span className="font-mono tabular-nums text-[#8F5F11] font-medium">
                      {isHi ? pred.dateLabelHi : pred.dateLabel} ·{' '}
                      {isHi ? pred.statusLabelHi : pred.statusLabel}
                    </span>
                    {pred.clippingId && (
                      <button
                        type="button"
                        onClick={() => openClippingById(pred.clippingId)}
                        className="text-xs text-[#1A2538] font-medium hover:text-[#8F5F11] underline underline-offset-4 transition-colors cursor-pointer"
                      >
                        {t.viewClipping}
                      </button>
                    )}
                  </div>
                  <h3 className="text-xl font-semibold text-[#161922]">
                    {isHi ? pred.titleHi : pred.title}
                  </h3>
                  <p className="text-sm text-[#4A5262] leading-relaxed">
                    {isHi ? pred.basisHi : pred.basis}
                  </p>
                  <p className="text-xs text-[#161922] flex items-start gap-2 pt-1">
                    <CheckCircle2
                      className="w-3.5 h-3.5 text-[#8F5F11] shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <span>{isHi ? pred.outcomeHi : pred.outcome}</span>
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Right 5 cols: Official Framed PM Modi Appreciation Letter */}
          <div className="lg:col-span-5 flex flex-col bg-white border border-[#E0E3E8] rounded-lg overflow-hidden">
            <div className="p-5 sm:p-6 bg-[#F1F2F4] flex-1 flex items-center justify-center">
              <button
                type="button"
                onClick={() => openClippingById('clip-pm-letter')}
                className="group relative block w-full max-w-[360px] rounded overflow-hidden focus:outline-none cursor-pointer"
                aria-label={t.pmTitle}
              >
                <ResilientImage
                  src={IMAGES.pmModiLetter}
                  alt={t.pmTitle}
                  fallbackTitle={t.pmTitle}
                  className="w-full h-auto object-contain transition-transform duration-200 group-hover:scale-[1.02]"
                />
              </button>
            </div>
            <div className="p-6 border-t border-[#E0E3E8] space-y-2">
              <div className="flex items-center justify-between gap-2 text-xs text-[#8F5F11] font-medium">
                <span className="inline-flex items-center gap-1.5">
                  <Award className="w-3.5 h-3.5" aria-hidden="true" />
                  {t.pmKicker}
                </span>
                <span className="font-mono tabular-nums text-[#626B7C] font-normal">
                  {t.pmCity}
                </span>
              </div>
              <h3 className="text-xl font-semibold text-[#161922]">{t.pmTitle}</h3>
              <p className="text-xs leading-relaxed text-[#4A5262]">{t.pmBody}</p>
            </div>
          </div>
        </div>

        {/* Remaining 3 Documented Predictions */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {PUBLISHED_PREDICTIONS.slice(3).map((pred) => (
            <article
              key={pred.id}
              className="bg-white border border-[#E0E3E8] rounded-lg p-6 flex flex-col justify-between gap-5"
            >
              <div>
                <p className="text-xs font-mono tabular-nums text-[#8F5F11] font-medium mb-2">
                  {isHi ? pred.dateLabelHi : pred.dateLabel} ·{' '}
                  {isHi ? pred.statusLabelHi : pred.statusLabel}
                </p>
                <h3 className="text-xl font-semibold text-[#161922] leading-snug">
                  {isHi ? pred.titleHi : pred.title}
                </h3>
                <p className="text-xs text-[#626B7C] mt-1">
                  {isHi ? pred.publicationHi : pred.publication}
                </p>
                <p className="mt-3 text-sm leading-relaxed text-[#4A5262]">
                  {isHi ? pred.basisHi : pred.basis}
                </p>
              </div>
              <div className="pt-4 border-t border-[#E0E3E8] space-y-3">
                <p className="text-xs leading-relaxed text-[#161922]">
                  {isHi ? pred.outcomeHi : pred.outcome}
                </p>
                {pred.clippingId && (
                  <button
                    type="button"
                    onClick={() => openClippingById(pred.clippingId)}
                    className="inline-flex items-center gap-1.5 text-xs font-medium text-[#8F5F11] hover:underline cursor-pointer"
                  >
                    <Expand className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>{t.inspectClipping}</span>
                  </button>
                )}
              </div>
            </article>
          ))}
        </div>

        {/* Archival Press & Honors Gallery */}
        <div id="press-archive" className="pt-4">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <div>
              <p className="text-sm text-[#8F5F11] font-medium mb-1.5">{t.archiveKicker}</p>
              <h3 className="text-2xl sm:text-3xl font-semibold text-[#161922]">
                {t.archiveHeading}
              </h3>
            </div>
            <p className="text-xs text-[#626B7C]">{t.archiveHint}</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {PRESS_CLIPPINGS.filter((c) => c.id !== 'clip-pm-letter').map((clip) => (
              <button
                key={clip.id}
                type="button"
                onClick={() => setActiveClipping(clip)}
                className="group text-left bg-white border border-[#E0E3E8] hover:border-[#8F5F11] rounded-lg overflow-hidden flex flex-col transition-colors cursor-pointer"
              >
                <div className="relative h-52 w-full overflow-hidden bg-[#F1F2F4] border-b border-[#E0E3E8]">
                  <ResilientImage
                    src={clip.image}
                    alt={`${isHi ? clip.titleHi : clip.title} — ${isHi ? clip.sourceHi : clip.source}`}
                    fallbackTitle={isHi ? clip.titleHi : clip.title}
                    className={`w-full h-full transition-transform duration-300 group-hover:scale-[1.36] ${clip.cropClass}`}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#161922]/65 via-transparent to-transparent" />
                  <span className="absolute bottom-2.5 right-2.5 inline-flex items-center gap-1 text-[11px] font-medium text-white bg-[#1A2538]/90 px-2.5 py-1 rounded">
                    <Expand className="w-3 h-3 text-[#E5B85B]" aria-hidden="true" />
                    {t.readLabel}
                  </span>
                </div>
                <div className="p-4 flex-1 flex flex-col justify-between gap-2">
                  <div>
                    <p className="text-[11px] font-mono tabular-nums text-[#8F5F11] font-medium">
                      {isHi ? clip.yearHi : clip.year} · {isHi ? clip.sourceHi : clip.source}
                    </p>
                    <h4 className="text-base font-semibold text-[#161922] mt-1 leading-snug">
                      {isHi ? clip.titleHi : clip.title}
                    </h4>
                  </div>
                  <p className="text-xs text-[#4A5262] line-clamp-2">{clip.hindiHeadline}</p>
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Archival Clipping Reader Modal */}
      {activeClipping && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="clipping-modal-title"
          className="fixed inset-0 z-50 bg-[#161922]/75 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6"
          onClick={() => setActiveClipping(null)}
        >
          <div
            className="bg-white border border-[#E0E3E8] rounded-lg max-w-4xl w-full max-h-[90vh] overflow-y-auto grid grid-cols-1 md:grid-cols-12 shadow-xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="md:col-span-7 bg-[#F1F2F4] relative overflow-hidden min-h-[340px] max-h-[75vh] flex items-center justify-center p-3">
              <div className="w-full h-full max-h-[70vh] overflow-hidden rounded border border-[#E0E3E8] flex items-center justify-center bg-white">
                <ResilientImage
                  src={activeClipping.image}
                  alt={isHi ? activeClipping.titleHi : activeClipping.title}
                  fallbackTitle={isHi ? activeClipping.titleHi : activeClipping.title}
                  className={
                    activeClipping.isCleanPhoto
                      ? 'w-full h-full max-h-[68vh] object-contain'
                      : `w-full h-[520px] ${activeClipping.cropClass}`
                  }
                />
              </div>
            </div>
            <div className="md:col-span-5 p-6 flex flex-col justify-between gap-6 border-t md:border-t-0 md:border-l border-[#E0E3E8]">
              <div className="space-y-4">
                <div className="flex items-start justify-between gap-3">
                  <p className="text-xs font-mono tabular-nums text-[#8F5F11] font-medium">
                    {isHi ? activeClipping.yearHi : activeClipping.year} ·{' '}
                    {isHi ? activeClipping.sourceHi : activeClipping.source}
                  </p>
                  <button
                    type="button"
                    onClick={() => setActiveClipping(null)}
                    aria-label={t.closeRecord}
                    className="p-1.5 text-[#4A5262] hover:text-[#161922] rounded cursor-pointer"
                  >
                    <X className="w-5 h-5" aria-hidden="true" />
                  </button>
                </div>
                <h3
                  id="clipping-modal-title"
                  className="text-2xl font-semibold text-[#161922] leading-snug"
                >
                  {isHi ? activeClipping.titleHi : activeClipping.title}
                </h3>
                <p className="text-sm text-[#8F5F11] leading-relaxed font-medium">
                  {activeClipping.hindiHeadline}
                </p>
                <p className="text-sm text-[#4A5262] leading-relaxed pt-2 border-t border-[#E0E3E8]">
                  {isHi ? activeClipping.summaryHi : activeClipping.summary}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setActiveClipping(null)}
                className="w-full py-2.5 text-xs font-medium text-white bg-[#1A2538] hover:bg-[#26354F] rounded transition-colors cursor-pointer"
              >
                {t.closeRecord}
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
