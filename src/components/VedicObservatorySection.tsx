import { useMemo, useState } from 'react';
import { ArrowRight, Compass, Sun } from 'lucide-react';
import { CITIES } from '../data/consultations';
import {
  DIGNITY_HI,
  ELEMENT_HI,
  GRAHA_HI,
  HOUSE_DOMAINS_HI,
  PAKSHA_HI,
  RASHI_HI,
  UI_COPY,
  type Language,
} from '../lib/i18n';
import {
  calculateKundli,
  calculateTodayPanchang,
  type CityLocation,
} from '../lib/vedicAstro';
import { KundliChartSVG, type ChartStyle } from './KundliChartSVG';

export interface BirthDataPayload {
  name: string;
  date: string;
  time: string;
  cityName: string;
}

interface VedicObservatorySectionProps {
  lang: Language;
  onCarryToBooking: (payload: BirthDataPayload) => void;
}

export function VedicObservatorySection({
  lang,
  onCarryToBooking,
}: VedicObservatorySectionProps) {
  const [name, setName] = useState('Aarav Sharma');
  const [birthDate, setBirthDate] = useState('1994-10-18');
  const [birthTime, setBirthTime] = useState('07:45');
  const [birthCityId, setBirthCityId] = useState('gwalior');
  const [chartStyle, setChartStyle] = useState<ChartStyle>('north');
  const [selectedHouse, setSelectedHouse] = useState<number>(1);
  const [activeSubTab, setActiveSubTab] = useState<'grahas' | 'dasha'>('grahas');

  const [panchangCityId, setPanchangCityId] = useState('gwalior');

  const t = UI_COPY[lang].observatory;
  const isHi = lang === 'hi';

  const birthCity: CityLocation = useMemo(
    () => CITIES.find((c) => c.id === birthCityId) ?? CITIES[0],
    [birthCityId]
  );

  const panchangCity: CityLocation = useMemo(
    () => CITIES.find((c) => c.id === panchangCityId) ?? CITIES[0],
    [panchangCityId]
  );

  const chart = useMemo(
    () => calculateKundli(name, birthDate, birthTime, birthCity),
    [name, birthDate, birthTime, birthCity]
  );

  const panchang = useMemo(
    () => calculateTodayPanchang(panchangCity),
    [panchangCity]
  );

  const activeHouseDetail = chart.houses[selectedHouse - 1];
  const houseDomainHi = HOUSE_DOMAINS_HI[selectedHouse - 1];

  const rashiLabel = (sanskrit: string) =>
    isHi ? RASHI_HI[sanskrit] ?? sanskrit : sanskrit;
  const grahaLabel = (sanskrit: string) =>
    isHi ? GRAHA_HI[sanskrit] ?? sanskrit : sanskrit;
  const dignityLabel = (dignity: string) =>
    isHi ? DIGNITY_HI[dignity] ?? dignity : dignity;

  return (
    <section id="kundli" className="py-20 lg:py-28 border-t border-[#E0E3E8]">
      <div className="max-w-[1240px] mx-auto px-6 lg:px-10">
        {/* Section Header */}
        <div className="max-w-2xl mb-12">
          <p className="text-sm text-[#8F5F11] font-medium mb-2">{t.kicker}</p>
          <h2 className="text-3xl sm:text-4xl lg:text-[2.65rem] font-semibold tracking-tight text-[#161922] leading-[1.15]">
            {t.heading}
          </h2>
          <p className="mt-4 text-[15px] leading-relaxed text-[#4A5262]">{t.intro}</p>
        </div>

        {/* Main 12-col Split: 8-col Kundli Studio + 4-col Live Panchang */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left 8 columns: Interactive Kundli Calculator */}
          <div className="lg:col-span-8 bg-white border border-[#E0E3E8] rounded-lg p-6 lg:p-8">
            {/* Input Bar */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 pb-6 border-b border-[#E0E3E8]">
              <div>
                <label htmlFor="kundli-name" className="block text-xs text-[#4A5262] mb-1.5 font-medium">
                  {t.fullName}
                </label>
                <input
                  id="kundli-name"
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full h-10 px-3 bg-[#F8F8F6] border border-[#D4D8E0] rounded text-sm text-[#161922] focus:border-[#8F5F11] focus:bg-white focus:outline-none"
                />
              </div>
              <div>
                <label htmlFor="kundli-date" className="block text-xs text-[#4A5262] mb-1.5 font-medium">
                  {t.dob}
                </label>
                <input
                  id="kundli-date"
                  type="date"
                  value={birthDate}
                  onChange={(e) => setBirthDate(e.target.value)}
                  className="w-full h-10 px-3 bg-[#F8F8F6] border border-[#D4D8E0] rounded text-sm font-mono tabular-nums text-[#161922] focus:border-[#8F5F11] focus:bg-white focus:outline-none"
                />
              </div>
              <div>
                <label htmlFor="kundli-time" className="block text-xs text-[#4A5262] mb-1.5 font-medium">
                  {t.tob}
                </label>
                <input
                  id="kundli-time"
                  type="time"
                  value={birthTime}
                  onChange={(e) => setBirthTime(e.target.value)}
                  className="w-full h-10 px-3 bg-[#F8F8F6] border border-[#D4D8E0] rounded text-sm font-mono tabular-nums text-[#161922] focus:border-[#8F5F11] focus:bg-white focus:outline-none"
                />
              </div>
              <div>
                <label htmlFor="kundli-city" className="block text-xs text-[#4A5262] mb-1.5 font-medium">
                  {t.birthCity}
                </label>
                <select
                  id="kundli-city"
                  value={birthCityId}
                  onChange={(e) => setBirthCityId(e.target.value)}
                  className="w-full h-10 px-3 bg-[#F8F8F6] border border-[#D4D8E0] rounded text-sm text-[#161922] focus:border-[#8F5F11] focus:bg-white focus:outline-none"
                >
                  {CITIES.map((c) => (
                    <option key={c.id} value={c.id}>
                      {c.name}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Chart Style Controls & Summary Strip */}
            <div className="flex flex-wrap items-center justify-between gap-4 py-5 border-b border-[#E0E3E8]">
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-[#4A5262]">
                <span>
                  {t.lagnaLabel}:{' '}
                  <strong className="text-[#161922] font-semibold">
                    {rashiLabel(chart.lagnaRashi.sanskrit)}
                  </strong>{' '}
                  {!isHi && `(${chart.lagnaRashi.english})`}
                </span>
                <span aria-hidden="true">·</span>
                <span>
                  {t.rashiLabel}:{' '}
                  <strong className="text-[#161922] font-semibold">
                    {rashiLabel(chart.moonRashi.sanskrit)}
                  </strong>
                </span>
                <span aria-hidden="true">·</span>
                <span>
                  {t.nakshatraLabel}:{' '}
                  <strong className="text-[#161922] font-semibold">{chart.moonNakshatra}</strong> ({t.padaLabel}{' '}
                  {chart.moonPada})
                </span>
              </div>

              <div
                role="tablist"
                aria-label="Kundli chart tradition"
                className="inline-flex items-center p-1 bg-[#F1F2F4] border border-[#E0E3E8] rounded"
              >
                <button
                  type="button"
                  role="tab"
                  aria-selected={chartStyle === 'north'}
                  onClick={() => setChartStyle('north')}
                  className={`px-3 py-1.5 text-xs font-medium rounded-sm transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    chartStyle === 'north'
                      ? 'bg-[#1A2538] text-white'
                      : 'text-[#4A5262] hover:text-[#161922]'
                  }`}
                >
                  {t.northIndian}
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={chartStyle === 'south'}
                  onClick={() => setChartStyle('south')}
                  className={`px-3 py-1.5 text-xs font-medium rounded-sm transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    chartStyle === 'south'
                      ? 'bg-[#1A2538] text-white'
                      : 'text-[#4A5262] hover:text-[#161922]'
                  }`}
                >
                  {t.southIndian}
                </button>
              </div>
            </div>

            {/* Chart + Interactive House Inspector */}
            <div className="grid grid-cols-1 md:grid-cols-12 gap-8 py-7 items-center">
              <div className="md:col-span-6 flex justify-center">
                <KundliChartSVG
                  lang={lang}
                  chart={chart}
                  styleMode={chartStyle}
                  selectedHouse={selectedHouse}
                  onSelectHouse={setSelectedHouse}
                />
              </div>

              <div className="md:col-span-6 flex flex-col justify-between space-y-5">
                <div>
                  <p className="text-xs text-[#8F5F11] font-mono tabular-nums font-medium">
                    {t.bhavaLabel} {String(activeHouseDetail.houseNumber).padStart(2, '0')} ·{' '}
                    {isHi ? houseDomainHi.sanskrit : activeHouseDetail.sanskritName}
                  </p>
                  <h3 className="text-2xl font-semibold text-[#161922] mt-1">
                    {rashiLabel(activeHouseDetail.rashi.sanskrit)}{' '}
                    {!isHi && `(${activeHouseDetail.rashi.english})`}
                  </h3>
                  <p className="text-xs text-[#626B7C] mt-1">
                    {t.signLord}: {grahaLabel(activeHouseDetail.rashi.lord)} · {t.element}:{' '}
                    {isHi
                      ? ELEMENT_HI[activeHouseDetail.rashi.element] ?? activeHouseDetail.rashi.element
                      : activeHouseDetail.rashi.element}
                  </p>
                  <p className="text-sm text-[#4A5262] leading-relaxed mt-3">
                    {isHi ? houseDomainHi.significations : activeHouseDetail.significations}
                  </p>
                </div>

                <div className="pt-4 border-t border-[#E0E3E8]">
                  <p className="text-xs text-[#626B7C] font-medium mb-2.5">
                    {t.residentGrahas} ({activeHouseDetail.houseNumber})
                  </p>
                  {activeHouseDetail.grahas.length === 0 ? (
                    <p className="text-sm text-[#626B7C]">{t.unoccupied}</p>
                  ) : (
                    <ul className="space-y-2.5">
                      {activeHouseDetail.grahas.map((g) => (
                        <li
                          key={g.id}
                          className="flex items-baseline justify-between gap-4 text-sm"
                        >
                          <div>
                            <span className="font-medium text-[#161922]">
                              {grahaLabel(g.sanskrit)}
                            </span>{' '}
                            <span className="text-xs text-[#626B7C]">
                              {!isHi ? `(${g.english}) · ` : '· '}
                              {g.nakshatra} P{g.pada}
                            </span>
                          </div>
                          <span className="font-mono text-xs tabular-nums text-[#8F5F11] font-medium shrink-0">
                            {g.degreeFormatted} · {dignityLabel(g.dignity)}
                          </span>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>

                <div className="pt-4 border-t border-[#E0E3E8] flex flex-wrap items-center justify-between gap-3">
                  <span className="text-xs font-mono tabular-nums text-[#626B7C]">
                    {t.ayanamsha} {chart.ayanamshaFormatted}
                  </span>
                  <button
                    type="button"
                    onClick={() =>
                      onCarryToBooking({
                        name: chart.name,
                        date: birthDate,
                        time: birthTime,
                        cityName: `${birthCity.name}, ${birthCity.region}`,
                      })
                    }
                    className="inline-flex items-center gap-2 px-4 py-2 text-xs font-medium text-white bg-[#1A2538] hover:bg-[#26354F] rounded transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <span>{t.carryBtn}</span>
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </div>

            {/* Sub-Tabs: Planetary Table vs Vimshottari Mahadasha */}
            <div className="pt-6 border-t border-[#E0E3E8]">
              <div className="flex items-center justify-between gap-4 mb-4">
                <div className="inline-flex items-center gap-1 p-1 bg-[#F1F2F4] border border-[#E0E3E8] rounded">
                  <button
                    type="button"
                    onClick={() => setActiveSubTab('grahas')}
                    className={`px-3 py-1.5 text-xs font-medium rounded-sm transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      activeSubTab === 'grahas'
                        ? 'bg-white text-[#161922] shadow-xs'
                        : 'text-[#4A5262] hover:text-[#161922]'
                    }`}
                  >
                    {t.tabGrahas}
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveSubTab('dasha')}
                    className={`px-3 py-1.5 text-xs font-medium rounded-sm transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      activeSubTab === 'dasha'
                        ? 'bg-white text-[#161922] shadow-xs'
                        : 'text-[#4A5262] hover:text-[#161922]'
                    }`}
                  >
                    {t.tabDasha}
                  </button>
                </div>
                <span className="hidden sm:inline text-xs text-[#626B7C]">{t.clickHint}</span>
              </div>

              {activeSubTab === 'grahas' ? (
                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse">
                    <thead>
                      <tr className="border-b border-[#E0E3E8] text-xs text-[#626B7C]">
                        <th className="py-2.5 pr-4 font-medium">{t.cols.graha}</th>
                        <th className="py-2.5 pr-4 font-medium">{t.cols.rashi}</th>
                        <th className="py-2.5 pr-4 font-medium">{t.cols.deg}</th>
                        <th className="py-2.5 pr-4 font-medium">{t.cols.house}</th>
                        <th className="py-2.5 pr-4 font-medium">{t.cols.nakshatra}</th>
                        <th className="py-2.5 font-medium">{t.cols.dignity}</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#ECEEF2] text-sm">
                      {chart.grahas.map((g) => (
                        <tr
                          key={g.id}
                          onClick={() => setSelectedHouse(g.house)}
                          className="hover:bg-[#F8F8F6] transition-colors cursor-pointer"
                        >
                          <td className="py-2.5 pr-4 whitespace-nowrap">
                            <span className="font-medium text-[#161922]">
                              {grahaLabel(g.sanskrit)}
                            </span>{' '}
                            <span className="text-xs text-[#626B7C]">({g.code})</span>
                          </td>
                          <td className="py-2.5 pr-4 text-[#4A5262] whitespace-nowrap">
                            {rashiLabel(g.rashi.sanskrit)}
                          </td>
                          <td className="py-2.5 pr-4 font-mono text-xs tabular-nums text-[#161922] whitespace-nowrap">
                            {g.degreeFormatted}
                          </td>
                          <td className="py-2.5 pr-4 font-mono text-xs tabular-nums text-[#4A5262]">
                            {String(g.house).padStart(2, '0')}
                          </td>
                          <td className="py-2.5 pr-4 text-[#4A5262] whitespace-nowrap">
                            {g.nakshatra} <span className="font-mono text-xs text-[#626B7C]">P{g.pada}</span>
                          </td>
                          <td className="py-2.5 text-xs whitespace-nowrap">
                            <span
                              className={
                                g.dignity === 'Exalted' || g.dignity === 'Own Sign'
                                  ? 'text-[#8F5F11] font-medium'
                                  : 'text-[#4A5262]'
                              }
                            >
                              {dignityLabel(g.dignity)}
                            </span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  {chart.mahadashas.map((period) => (
                    <div
                      key={`${period.sanskritLord}-${period.startYear}`}
                      className={`p-3.5 rounded border ${
                        period.isCurrent
                          ? 'bg-[#FBF3E4] border-[#8F5F11]/55'
                          : 'bg-[#F8F8F6] border-[#E0E3E8]'
                      }`}
                    >
                      <div className="flex items-baseline justify-between gap-2">
                        <span className="font-medium text-sm text-[#161922]">
                          {grahaLabel(period.sanskritLord)}
                        </span>
                        <span className="text-xs text-[#8F5F11] font-medium">
                          {period.isCurrent
                            ? t.activePeriod
                            : `${period.durationYears} ${t.yrsSuffix}`}
                        </span>
                      </div>
                      <p className="font-mono text-xs tabular-nums text-[#4A5262] mt-1">
                        {period.startYear} – {period.endYear}
                      </p>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Right 4 columns: Today's Live Drik Panchang */}
          <aside
            id="panchang"
            className="lg:col-span-4 bg-white border border-[#E0E3E8] rounded-lg p-6 lg:p-7 space-y-6"
          >
            <div className="flex items-start justify-between gap-4 pb-5 border-b border-[#E0E3E8]">
              <div>
                <p className="text-xs text-[#8F5F11] font-medium">{t.panchangKicker}</p>
                <h3 className="text-2xl font-semibold text-[#161922] mt-1">
                  {panchang.dateFormatted}
                </h3>
                <p className="text-xs text-[#626B7C] mt-1">{panchang.vara}</p>
              </div>
              <Sun className="w-5 h-5 text-[#8F5F11] shrink-0 mt-1" strokeWidth={1.5} aria-hidden="true" />
            </div>

            <div>
              <label htmlFor="panchang-city" className="block text-xs text-[#4A5262] font-medium mb-1.5">
                {t.observatoryLocation}
              </label>
              <select
                id="panchang-city"
                value={panchangCityId}
                onChange={(e) => setPanchangCityId(e.target.value)}
                className="w-full h-10 px-3 bg-[#F8F8F6] border border-[#D4D8E0] rounded text-sm text-[#161922] focus:border-[#8F5F11] focus:bg-white focus:outline-none"
              >
                {CITIES.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.name}, {c.region}
                  </option>
                ))}
              </select>
            </div>

            {/* Five Limbs of Time (Panchanga) */}
            <dl className="divide-y divide-[#ECEEF2] text-sm">
              <div className="py-3 flex items-baseline justify-between gap-4">
                <dt className="text-[#4A5262]">{t.tithi}</dt>
                <dd className="text-right text-[#161922] font-medium">
                  {panchang.tithiName}
                  <span className="block text-xs font-normal text-[#626B7C]">
                    {isHi ? PAKSHA_HI[panchang.paksha] ?? panchang.paksha : panchang.paksha}
                  </span>
                </dd>
              </div>
              <div className="py-3 flex items-baseline justify-between gap-4">
                <dt className="text-[#4A5262]">{t.nakshatra}</dt>
                <dd className="text-right text-[#161922] font-medium">
                  {panchang.nakshatraName}{' '}
                  <span className="font-mono text-xs text-[#626B7C]">P{panchang.nakshatraPada}</span>
                </dd>
              </div>
              <div className="py-3 flex items-baseline justify-between gap-4">
                <dt className="text-[#4A5262]">{t.yoga}</dt>
                <dd className="text-right text-[#161922] font-medium">{panchang.yogaName}</dd>
              </div>
              <div className="py-3 flex items-baseline justify-between gap-4">
                <dt className="text-[#4A5262]">{t.karana}</dt>
                <dd className="text-right text-[#161922] font-medium">{panchang.karanaName}</dd>
              </div>
              <div className="py-3 flex items-baseline justify-between gap-4">
                <dt className="text-[#4A5262]">{t.chandraRashi}</dt>
                <dd className="text-right text-[#161922] font-medium">{panchang.moonRashi}</dd>
              </div>
            </dl>

            {/* Muhurta Timings */}
            <div className="pt-5 border-t border-[#E0E3E8] space-y-3">
              <div className="flex items-center gap-2 text-xs text-[#8F5F11] font-medium">
                <Compass className="w-3.5 h-3.5" aria-hidden="true" />
                <span>{t.solarWindows}</span>
              </div>
              <dl className="space-y-2.5 text-xs">
                <div className="flex items-center justify-between gap-2">
                  <dt className="text-[#4A5262]">{t.sunriseSunset}</dt>
                  <dd className="font-mono tabular-nums text-[#161922]">
                    {panchang.sunrise} · {panchang.sunset}
                  </dd>
                </div>
                <div className="flex items-center justify-between gap-2">
                  <dt className="text-[#4A5262]">{t.brahmaMuhurta}</dt>
                  <dd className="font-mono tabular-nums text-[#161922]">{panchang.brahmaMuhurta}</dd>
                </div>
                <div className="flex items-center justify-between gap-2">
                  <dt className="text-[#4A5262]">{t.abhijitMuhurta}</dt>
                  <dd className="font-mono tabular-nums text-[#8F5F11] font-medium">{panchang.abhijitMuhurta}</dd>
                </div>
                <div className="flex items-center justify-between gap-2">
                  <dt className="text-[#4A5262]">{t.rahuKaal}</dt>
                  <dd className="font-mono tabular-nums text-[#4A5262]">{panchang.rahuKaal}</dd>
                </div>
              </dl>
            </div>

            <p className="text-xs leading-relaxed text-[#626B7C] pt-2">{t.panchangNote}</p>
          </aside>
        </div>
      </div>
    </section>
  );
}
