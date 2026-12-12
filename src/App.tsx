import { useEffect, useState } from 'react';
import { ArrowDownRight, Languages, Menu, X } from 'lucide-react';
import {
  CONSULTATION_SERVICES,
  IMAGES,
  PRACTICE_CONTACT,
  type ConsultationService,
} from './data/consultations';
import { UI_COPY, type Language } from './lib/i18n';
import { ResilientImage } from './components/ResilientImage';
import { ConsultationsSection } from './components/ConsultationsSection';
import {
  VedicObservatorySection,
  type BirthDataPayload,
} from './components/VedicObservatorySection';
import { LineageSection } from './components/LineageSection';
import { PressPredictionsSection } from './components/PressPredictionsSection';
import { BookingSection } from './components/BookingSection';
import { WhatsAppButton } from './components/WhatsAppButton';

const LANG_STORAGE_KEY = 'pt_sunil_joshi_junnarkar_lang_v1';

export default function App() {
  const [lang, setLang] = useState<Language>(() => {
    try {
      const saved = localStorage.getItem(LANG_STORAGE_KEY);
      if (saved === 'hi' || saved === 'en') return saved;
    } catch {
      // Ignore storage failures
    }
    return 'en';
  });

  const [selectedServiceId, setSelectedServiceId] = useState<string>(
    CONSULTATION_SERVICES[0].id
  );
  const [prefilledBirthData, setPrefilledBirthData] =
    useState<BirthDataPayload | null>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    document.documentElement.lang = lang;
    try {
      localStorage.setItem(LANG_STORAGE_KEY, lang);
    } catch {
      // Ignore storage failures
    }
  }, [lang]);

  const t = UI_COPY[lang];

  const scrollToSection = (id: string) => {
    setMobileMenuOpen(false);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleSelectService = (service: ConsultationService) => {
    setSelectedServiceId(service.id);
    scrollToSection('booking');
  };

  const handleCarryBirthData = (payload: BirthDataPayload) => {
    setPrefilledBirthData(payload);
    scrollToSection('booking');
  };

  return (
    <div className="min-h-screen bg-[#F8F8F6] text-[#161922]">
      {/* Strict 3-Zone Top Bar Contract */}
      <header className="sticky top-0 z-40 h-16 bg-[#F8F8F6]/94 backdrop-blur-md border-b border-[#E0E3E8]">
        <div className="max-w-[1240px] h-full mx-auto px-6 lg:px-10 flex items-center justify-between gap-8">
          {/* Zone 1: Single-line brand wordmark only */}
          <a
            href="#top"
            className="font-display text-xl sm:text-2xl font-semibold tracking-tight text-[#161922] whitespace-nowrap shrink-0"
          >
            {t.brand}
          </a>

          {/* Zone 2: 5 concise single-line navigation links */}
          <nav
            aria-label="Primary navigation"
            className="hidden md:flex items-center gap-7 text-sm text-[#4A5262]"
          >
            <a
              href="#consultations"
              className="hover:text-[#161922] transition-colors whitespace-nowrap shrink-0"
            >
              {t.nav.consultations}
            </a>
            <a
              href="#lineage"
              className="hover:text-[#161922] transition-colors whitespace-nowrap shrink-0"
            >
              {t.nav.lineage}
            </a>
            <a
              href="#predictions"
              className="hover:text-[#161922] transition-colors whitespace-nowrap shrink-0"
            >
              {t.nav.predictions}
            </a>
            <a
              href="#press-archive"
              className="hover:text-[#161922] transition-colors whitespace-nowrap shrink-0"
            >
              {t.nav.pressArchive}
            </a>
            <a
              href="#kundli"
              className="hover:text-[#161922] transition-colors whitespace-nowrap shrink-0"
            >
              {t.nav.kundli}
            </a>
          </nav>

          {/* Zone 3: Single primary CTA (+ mobile menu toggle on small screens) */}
          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => scrollToSection('booking')}
              className="px-4 py-2 text-xs font-medium text-white bg-[#1A2538] hover:bg-[#26354F] rounded transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              {t.nav.bookCta}
            </button>
            <button
              type="button"
              aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileMenuOpen}
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              className="md:hidden p-2 text-[#4A5262] hover:text-[#161922] cursor-pointer"
            >
              {mobileMenuOpen ? (
                <X className="w-5 h-5" aria-hidden="true" />
              ) : (
                <Menu className="w-5 h-5" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Nav Drawer */}
        {mobileMenuOpen && (
          <nav
            aria-label="Mobile navigation"
            className="md:hidden bg-white border-b border-[#E0E3E8] px-6 py-4 flex flex-col gap-3 text-sm text-[#4A5262]"
          >
            <a
              href="#consultations"
              onClick={() => setMobileMenuOpen(false)}
              className="py-1.5 hover:text-[#161922]"
            >
              {t.nav.consultations}
            </a>
            <a
              href="#lineage"
              onClick={() => setMobileMenuOpen(false)}
              className="py-1.5 hover:text-[#161922]"
            >
              {t.nav.lineage}
            </a>
            <a
              href="#predictions"
              onClick={() => setMobileMenuOpen(false)}
              className="py-1.5 hover:text-[#161922]"
            >
              {t.nav.predictions}
            </a>
            <a
              href="#press-archive"
              onClick={() => setMobileMenuOpen(false)}
              className="py-1.5 hover:text-[#161922]"
            >
              {t.nav.pressArchive}
            </a>
            <a
              href="#kundli"
              onClick={() => setMobileMenuOpen(false)}
              className="py-1.5 hover:text-[#161922]"
            >
              {t.nav.kundli}
            </a>
          </nav>
        )}
      </header>

      <main id="top">
        {/* Hero Split Section */}
        <section className="pt-8 pb-16 lg:pt-14 lg:pb-24">
          <div className="max-w-[1240px] mx-auto px-6 lg:px-10">
            {/* Hero Language Switcher Bar (English | हिन्दी) */}
            <div className="flex flex-wrap items-center justify-between gap-4 pb-8 mb-8 border-b border-[#E0E3E8]">
              <p className="text-sm text-[#8F5F11] font-medium">{t.hero.kicker}</p>
              <div
                role="group"
                aria-label="Select website language"
                className="inline-flex items-center gap-1 p-1 bg-[#F1F2F4] border border-[#E0E3E8] rounded"
              >
                <Languages className="w-3.5 h-3.5 text-[#626B7C] ml-2 mr-1" aria-hidden="true" />
                <button
                  type="button"
                  onClick={() => setLang('en')}
                  aria-pressed={lang === 'en'}
                  className={`px-3 py-1.5 text-xs font-medium rounded-sm transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    lang === 'en'
                      ? 'bg-[#1A2538] text-white'
                      : 'text-[#4A5262] hover:text-[#161922]'
                  }`}
                >
                  English
                </button>
                <button
                  type="button"
                  onClick={() => setLang('hi')}
                  aria-pressed={lang === 'hi'}
                  className={`px-3 py-1.5 text-xs font-medium rounded-sm transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    lang === 'hi'
                      ? 'bg-[#1A2538] text-white'
                      : 'text-[#4A5262] hover:text-[#161922]'
                  }`}
                >
                  हिन्दी
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
              {/* Left 7 columns: Proposition */}
              <div className="lg:col-span-7 flex flex-col justify-between gap-10 py-2">
                <div>
                  <h1 className="text-[clamp(2.35rem,4.3vw,3.8rem)] font-semibold tracking-tight text-[#161922] leading-[1.12] max-w-2xl">
                    {t.hero.headline}
                  </h1>
                  <p className="mt-6 text-base leading-relaxed text-[#4A5262] max-w-[62ch]">
                    {t.hero.body}
                  </p>

                  <p className="mt-5 font-display italic text-lg text-[#8F5F11] font-medium">
                    “{PRACTICE_CONTACT.mottoHindi}”
                  </p>
                  {lang === 'en' && (
                    <p className="text-xs text-[#626B7C] mt-1">
                      — {PRACTICE_CONTACT.mottoEnglish}
                    </p>
                  )}

                  <div className="mt-8 flex flex-wrap items-center gap-6">
                    <button
                      type="button"
                      onClick={() => scrollToSection('booking')}
                      className="px-6 py-3.5 text-sm font-medium text-white bg-[#1A2538] hover:bg-[#26354F] rounded transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      {t.hero.primaryCta}
                    </button>
                    <button
                      type="button"
                      onClick={() => scrollToSection('predictions')}
                      className="inline-flex items-center gap-1.5 text-sm font-medium text-[#161922] hover:text-[#8F5F11] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      <span>{t.hero.secondaryCta}</span>
                      <ArrowDownRight className="w-4 h-4" aria-hidden="true" />
                    </button>
                  </div>
                </div>

                {/* Quiet Consultation Standards Note */}
                <div className="pt-8 border-t border-[#E0E3E8] grid grid-cols-1 sm:grid-cols-2 gap-6 text-xs text-[#4A5262]">
                  <div>
                    <p className="text-[#161922] font-semibold mb-1">{t.hero.trust1Title}</p>
                    <p className="leading-relaxed">{t.hero.trust1Body}</p>
                  </div>
                  <div>
                    <p className="text-[#161922] font-semibold mb-1">{t.hero.trust2Title}</p>
                    <p className="leading-relaxed">{t.hero.trust2Body}</p>
                  </div>
                </div>
              </div>

              {/* Right 5 columns: Authentic Portrait of Pt. Sunil Joshi Junnarkar */}
              <div className="lg:col-span-5">
                <div className="h-full min-h-[400px] lg:min-h-[540px] rounded-lg overflow-hidden border border-[#E0E3E8] relative bg-[#F1F2F4]">
                  <ResilientImage
                    src={IMAGES.portrait}
                    alt={t.hero.portraitTitle}
                    fallbackTitle={t.hero.portraitTitle}
                    className="w-full h-full object-cover object-top"
                  />
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#0F141E]/88 via-[#0F141E]/45 to-transparent p-5">
                    <p className="font-display text-xl font-semibold text-white">
                      {t.hero.portraitTitle}
                    </p>
                    <p className="text-xs text-[#E5B85B]">{t.hero.portraitSub}</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Full-Width 4-Column Practice Ledger Strip Below Hero Split */}
            <div className="mt-14 lg:mt-20 border-y border-[#E0E3E8] grid grid-cols-2 lg:grid-cols-4 divide-y lg:divide-y-0 lg:divide-x divide-[#E0E3E8]">
              {t.hero.ledger.map((item) => (
                <div key={item.detail} className="py-6 px-4 lg:px-6 first:lg:pl-0">
                  <p className="font-display text-3xl sm:text-4xl font-semibold tabular-nums text-[#161922]">
                    {item.metric}
                  </p>
                  <p className="mt-1.5 text-xs text-[#4A5262]">{item.detail}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Section 2: All 7 Consultation Disciplines */}
        <ConsultationsSection
          lang={lang}
          selectedServiceId={selectedServiceId}
          onSelectService={handleSelectService}
        />

        {/* Section 3: The Junnarkar Royal Legacy & 6-Generation Lineage */}
        <LineageSection lang={lang} />

        {/* Section 4: Published Predictions, PM Modi Appreciation Letter & Press Archive */}
        <PressPredictionsSection lang={lang} />

        {/* Section 5: Interactive Sidereal Kundli & Live Gwalior/Ujjain Drik Panchang */}
        <VedicObservatorySection
          lang={lang}
          onCarryToBooking={handleCarryBirthData}
        />

        {/* Section 6: Validated Consultation Booking */}
        <BookingSection
          lang={lang}
          selectedServiceId={selectedServiceId}
          onSelectServiceId={setSelectedServiceId}
          prefilledBirthData={prefilledBirthData}
        />
      </main>

      {/* Quiet Editorial Footer */}
      <footer className="border-t border-[#E0E3E8] py-14 bg-[#F1F2F4]">
        <div className="max-w-[1240px] mx-auto px-6 lg:px-10">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-10 border-b border-[#D8DCE3]">
            <div className="md:col-span-5 space-y-4">
              <p className="font-display text-2xl font-semibold text-[#161922]">
                {t.brand}
              </p>
              <p className="text-xs leading-relaxed text-[#4A5262] max-w-sm">
                {t.footer.bio}
              </p>
              <div className="inline-flex items-center gap-1 p-1 bg-white border border-[#E0E3E8] rounded">
                <button
                  type="button"
                  onClick={() => setLang('en')}
                  aria-pressed={lang === 'en'}
                  className={`px-3 py-1 text-xs font-medium rounded-sm transition-colors cursor-pointer ${
                    lang === 'en'
                      ? 'bg-[#1A2538] text-white'
                      : 'text-[#4A5262] hover:text-[#161922]'
                  }`}
                >
                  English
                </button>
                <button
                  type="button"
                  onClick={() => setLang('hi')}
                  aria-pressed={lang === 'hi'}
                  className={`px-3 py-1 text-xs font-medium rounded-sm transition-colors cursor-pointer ${
                    lang === 'hi'
                      ? 'bg-[#1A2538] text-white'
                      : 'text-[#4A5262] hover:text-[#161922]'
                  }`}
                >
                  हिन्दी
                </button>
              </div>
            </div>

            <div className="md:col-span-4 space-y-2 text-xs text-[#4A5262]">
              <p className="text-[#161922] font-semibold mb-2">{t.footer.chamberHeading}</p>
              <p>{t.footer.address1}</p>
              <p>{t.footer.address2}</p>
              <p className="pt-1 font-mono text-[#161922] font-medium">
                <a
                  href={`tel:+${PRACTICE_CONTACT.whatsappNumber}`}
                  className="hover:text-[#8F5F11] transition-colors"
                >
                  {PRACTICE_CONTACT.phoneDisplay}
                </a>
              </p>
              <p className="font-mono text-[#8F5F11] font-medium">
                <a
                  href={`https://${PRACTICE_CONTACT.website}`}
                  className="hover:underline"
                >
                  {PRACTICE_CONTACT.website}
                </a>
              </p>
            </div>

            <div className="md:col-span-3 space-y-2 text-xs text-[#4A5262]">
              <p className="text-[#161922] font-semibold mb-2">{t.footer.navHeading}</p>
              <ul className="space-y-1.5">
                <li>
                  <a href="#consultations" className="hover:text-[#161922] transition-colors">
                    {t.nav.consultations}
                  </a>
                </li>
                <li>
                  <a href="#lineage" className="hover:text-[#161922] transition-colors">
                    {t.nav.lineage}
                  </a>
                </li>
                <li>
                  <a href="#predictions" className="hover:text-[#161922] transition-colors">
                    {t.nav.predictions}
                  </a>
                </li>
                <li>
                  <a href="#press-archive" className="hover:text-[#161922] transition-colors">
                    {t.nav.pressArchive}
                  </a>
                </li>
                <li>
                  <a href="#kundli" className="hover:text-[#161922] transition-colors">
                    {t.nav.kundli}
                  </a>
                </li>
                <li>
                  <a href="#booking" className="hover:text-[#161922] transition-colors">
                    {t.nav.bookCta}
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#626B7C]">
            <p>
              © {new Date().getFullYear()} {t.brand}. {t.footer.rights}
            </p>
            <p className="max-w-xl sm:text-right">{t.footer.disclaimer}</p>
          </div>
        </div>
      </footer>

      <WhatsAppButton lang={lang} selectedServiceId={selectedServiceId} />
    </div>
  );
}
