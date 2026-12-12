import { useState } from 'react';
import { ArrowUpRight, Check } from 'lucide-react';
import {
  CONSULTATION_SERVICES,
  type ConsultationCategory,
  type ConsultationService,
} from '../data/consultations';
import { UI_COPY, type Language } from '../lib/i18n';
import { ResilientImage } from './ResilientImage';

interface ConsultationsSectionProps {
  lang: Language;
  selectedServiceId: string;
  onSelectService: (service: ConsultationService) => void;
}

const FILTER_IDS: ConsultationCategory[] = [
  'all',
  'life-wealth',
  'marriage-family',
  'dosha-remedies',
];

export function ConsultationsSection({
  lang,
  selectedServiceId,
  onSelectService,
}: ConsultationsSectionProps) {
  const [category, setCategory] = useState<ConsultationCategory>('all');
  const [currency, setCurrency] = useState<'INR' | 'USD'>('INR');
  const t = UI_COPY[lang].consultations;
  const isHi = lang === 'hi';

  const visibleServices = CONSULTATION_SERVICES.filter((service) =>
    category === 'all' ? true : service.category === category
  );

  const formatFee = (service: ConsultationService) =>
    currency === 'INR'
      ? `₹${service.priceInr.toLocaleString('en-IN')}`
      : `$${service.priceUsd}`;

  return (
    <section id="consultations" className="py-20 lg:py-28 border-t border-[#E0E3E8]">
      <div className="max-w-[1240px] mx-auto px-6 lg:px-10">
        {/* Heading + Functional Filter Controls */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <div className="max-w-2xl">
            <p className="text-sm text-[#8F5F11] font-medium mb-2">{t.kicker}</p>
            <h2 className="text-3xl sm:text-4xl lg:text-[2.65rem] font-semibold tracking-tight text-[#161922] leading-[1.15]">
              {t.heading}
            </h2>
            <p className="mt-4 text-[15px] leading-relaxed text-[#4A5262]">{t.intro}</p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            {/* Category filter tabs */}
            <div
              role="tablist"
              aria-label="Filter consultations by discipline"
              className="inline-flex flex-wrap items-center gap-1 p-1 bg-[#F1F2F4] border border-[#E0E3E8] rounded"
            >
              {FILTER_IDS.map((id) => (
                <button
                  key={id}
                  type="button"
                  role="tab"
                  aria-selected={category === id}
                  onClick={() => setCategory(id)}
                  className={`px-3 py-1.5 text-xs font-medium rounded-sm transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    category === id
                      ? 'bg-[#1A2538] text-white'
                      : 'text-[#4A5262] hover:text-[#161922]'
                  }`}
                >
                  {t.filters[id]}
                </button>
              ))}
            </div>

            {/* Currency toggle */}
            <div
              role="group"
              aria-label="Fee currency"
              className="inline-flex items-center p-1 bg-[#F1F2F4] border border-[#E0E3E8] rounded"
            >
              <button
                type="button"
                onClick={() => setCurrency('INR')}
                aria-pressed={currency === 'INR'}
                className={`px-2.5 py-1.5 text-xs font-mono font-medium rounded-sm transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  currency === 'INR'
                    ? 'bg-white text-[#161922] shadow-xs'
                    : 'text-[#626B7C] hover:text-[#161922]'
                }`}
              >
                INR ₹
              </button>
              <button
                type="button"
                onClick={() => setCurrency('USD')}
                aria-pressed={currency === 'USD'}
                className={`px-2.5 py-1.5 text-xs font-mono font-medium rounded-sm transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  currency === 'USD'
                    ? 'bg-white text-[#161922] shadow-xs'
                    : 'text-[#626B7C] hover:text-[#161922]'
                }`}
              >
                USD $
              </button>
            </div>
          </div>
        </div>

        {/* Asymmetric Editorial Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {visibleServices.map((service) => {
            const isFeaturedWide = Boolean(service.featured && category === 'all');
            const isSelected = selectedServiceId === service.id;
            const titleText = isHi ? service.hindiTitle : service.title;
            const secondaryTag = isHi ? service.title : service.hindiTitle;
            const subtitleText = isHi ? service.hindiSubtitle : service.sanskritSubtitle;
            const durationText = isHi ? service.durationHi : service.duration;
            const summaryText = isHi ? service.summaryHi : service.summary;
            const deliverablesList = isHi ? service.deliverablesHi : service.deliverables;

            return (
              <article
                key={service.id}
                className={`bg-white border rounded-lg overflow-hidden flex flex-col justify-between transition-colors duration-200 ${
                  isSelected ? 'border-[#8F5F11]' : 'border-[#E0E3E8] hover:border-[#BFC5D0]'
                } ${isFeaturedWide ? 'md:col-span-2 lg:col-span-2' : ''}`}
              >
                {isFeaturedWide && service.image ? (
                  <div className="grid grid-cols-1 lg:grid-cols-12 h-full">
                    <div className="lg:col-span-5 relative min-h-[240px] lg:min-h-full">
                      <ResilientImage
                        src={service.image}
                        alt={service.imageAlt ?? titleText}
                        fallbackTitle={titleText}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="lg:col-span-7 p-6 lg:p-8 flex flex-col justify-between gap-6">
                      <div>
                        <div className="flex items-center justify-between gap-4 text-xs text-[#626B7C]">
                          <span>
                            {secondaryTag} · {durationText}
                          </span>
                          <span className="font-mono text-sm tabular-nums text-[#8F5F11] font-medium">
                            {formatFee(service)}
                          </span>
                        </div>
                        <h3 className="text-2xl lg:text-[1.75rem] font-semibold text-[#161922] mt-3">
                          {service.index} {titleText}
                        </h3>
                        <p className="text-sm italic font-display text-[#8F5F11] mt-0.5">
                          {subtitleText}
                        </p>
                        <p className="mt-4 text-sm leading-relaxed text-[#4A5262]">
                          {summaryText}
                        </p>
                        <ul className="mt-5 space-y-2 border-t border-[#E0E3E8] pt-4">
                          {deliverablesList.map((item) => (
                            <li key={item} className="flex items-start gap-2.5 text-xs text-[#4A5262]">
                              <Check className="w-3.5 h-3.5 text-[#8F5F11] shrink-0 mt-0.5" aria-hidden="true" />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                      <div className="pt-2">
                        <button
                          type="button"
                          onClick={() => onSelectService(service)}
                          className="inline-flex items-center gap-2 px-5 py-2.5 text-xs font-medium text-white bg-[#1A2538] hover:bg-[#26354F] rounded transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                        >
                          <span>{isSelected ? t.selectedFeatured : t.selectFeatured}</span>
                          <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                        </button>
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="p-6 lg:p-7 flex flex-col justify-between h-full gap-6">
                    <div>
                      <div className="flex items-center justify-between gap-4 text-xs text-[#626B7C]">
                        <span>
                          {secondaryTag} · {durationText}
                        </span>
                        <span className="font-mono text-sm tabular-nums text-[#8F5F11] font-medium">
                          {formatFee(service)}
                        </span>
                      </div>
                      <h3 className="text-2xl font-semibold text-[#161922] mt-3">
                        {service.index} {titleText}
                      </h3>
                      <p className="text-sm italic font-display text-[#8F5F11] mt-0.5">
                        {subtitleText}
                      </p>
                      <p className="mt-3.5 text-sm leading-relaxed text-[#4A5262]">
                        {summaryText}
                      </p>
                      <ul className="mt-5 space-y-2 border-t border-[#E0E3E8] pt-4">
                        {deliverablesList.map((item) => (
                          <li key={item} className="flex items-start gap-2.5 text-xs text-[#4A5262]">
                            <Check className="w-3.5 h-3.5 text-[#8F5F11] shrink-0 mt-0.5" aria-hidden="true" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="pt-2">
                      <button
                        type="button"
                        onClick={() => onSelectService(service)}
                        className={`inline-flex items-center gap-2 px-4 py-2 text-xs font-medium rounded border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                          isSelected
                            ? 'bg-[#1A2538] text-white border-[#1A2538]'
                            : 'bg-white text-[#161922] border-[#D0D5DD] hover:border-[#1A2538] hover:text-[#1A2538]'
                        }`}
                      >
                        <span>{isSelected ? t.selectedCard : t.selectCard}</span>
                        <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                      </button>
                    </div>
                  </div>
                )}
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
