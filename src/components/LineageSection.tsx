import { Check } from 'lucide-react';
import {
  IMAGES,
  LINEAGE_GENERATIONS,
  PRACTICE_CONTACT,
} from '../data/consultations';
import { UI_COPY, type Language } from '../lib/i18n';
import { ResilientImage } from './ResilientImage';

interface LineageSectionProps {
  lang: Language;
}

export function LineageSection({ lang }: LineageSectionProps) {
  const t = UI_COPY[lang].lineage;
  const isHi = lang === 'hi';

  return (
    <section id="lineage" className="py-20 lg:py-28 border-t border-[#E0E3E8]">
      <div className="max-w-[1240px] mx-auto px-6 lg:px-10 space-y-20">
        {/* The Junnarkar Legacy — Royal Astrological Heritage */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          <div className="lg:col-span-5 space-y-6">
            <div>
              <p className="text-sm text-[#8F5F11] font-medium mb-2">{t.kicker}</p>
              <h2 className="text-3xl sm:text-4xl lg:text-[2.65rem] font-semibold tracking-tight text-[#161922] leading-[1.15]">
                {t.heading}
              </h2>
              <p className="mt-4 text-[15px] leading-relaxed text-[#4A5262]">{t.intro}</p>
            </div>

            {/* Philosophy & Approach */}
            <div className="bg-white border border-[#E0E3E8] rounded-lg p-6 space-y-4">
              <p className="text-xs text-[#8F5F11] font-medium">{t.aboutKicker}</p>
              <h3 className="text-2xl font-semibold text-[#161922] leading-snug">
                {t.aboutHeading}
              </h3>
              <p className="text-sm leading-relaxed text-[#4A5262]">{t.aboutBody}</p>
              <ul className="space-y-2.5 pt-2 border-t border-[#E0E3E8]">
                {t.pillars.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-xs text-[#161922] leading-relaxed">
                    <Check className="w-3.5 h-3.5 text-[#8F5F11] shrink-0 mt-0.5" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Right 7 cols: Historical Narrative + Generations of Distinguished Astrologers */}
          <div className="lg:col-span-7 space-y-10">
            <div className="bg-white border border-[#E0E3E8] rounded-lg p-6 lg:p-8 space-y-4 text-[15px] leading-relaxed text-[#4A5262]">
              <p>{t.storyP1}</p>
              <p>{t.storyP2}</p>
              <p>{t.storyP3}</p>
            </div>

            {/* Generations of Distinguished Astrologers */}
            <div>
              <div className="mb-5">
                <p className="text-xs text-[#8F5F11] font-medium">{t.timelineKicker}</p>
                <h3 className="text-2xl sm:text-3xl font-semibold text-[#161922] mt-1">
                  {t.timelineHeading}
                </h3>
              </div>

              <ol className="divide-y divide-[#E0E3E8] border-y border-[#E0E3E8]">
                {LINEAGE_GENERATIONS.map((gen) => (
                  <li
                    key={gen.name}
                    className={`py-5 px-4 transition-colors ${
                      gen.isCurrent ? 'bg-white' : ''
                    }`}
                  >
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <h4 className="text-xl font-semibold text-[#161922]">
                        {isHi ? gen.nameHi : gen.name}
                      </h4>
                      <span className="font-mono text-xs tabular-nums text-[#8F5F11] font-medium">
                        {isHi ? gen.yearsHi : gen.years}
                      </span>
                    </div>
                    <p className="text-xs text-[#626B7C] mt-0.5">
                      {isHi ? gen.roleHi : gen.role}
                    </p>
                    <p className="text-sm text-[#4A5262] leading-relaxed mt-2">
                      {isHi ? gen.highlightHi : gen.highlight}
                    </p>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </div>

        {/* Architectural Observatory Spread + Guiding Motto */}
        <div className="relative rounded-lg overflow-hidden border border-[#E0E3E8] min-h-[280px] lg:min-h-[340px]">
          <ResilientImage
            src={IMAGES.jantarMantar}
            alt="Monumental stone sundial arcs of classical Indian astronomical observatory at twilight"
            fallbackTitle="Ujjain & Gwalior Astronomical Tradition"
            className="w-full h-[280px] lg:h-[340px] object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0F141E]/90 via-[#0F141E]/45 to-transparent flex items-end">
            <div className="p-6 lg:p-10 max-w-3xl space-y-2">
              <p className="text-xs text-[#E5B85B]">{t.bannerKicker}</p>
              <p className="font-display text-2xl sm:text-3xl text-white leading-snug">
                “{PRACTICE_CONTACT.mottoHindi}”
              </p>
              <p className="text-sm text-[#D6DCE6]">
                {PRACTICE_CONTACT.mottoEnglish}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
