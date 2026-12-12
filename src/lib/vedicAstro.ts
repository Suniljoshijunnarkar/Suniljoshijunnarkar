export interface CityLocation {
  id: string;
  name: string;
  region: string;
  lat: number;
  lon: number;
  tzOffset: number; // hours from UTC
}

export interface RashiInfo {
  index: number; // 0..11
  number: number; // 1..12
  sanskrit: string;
  english: string;
  lord: string;
  element: 'Agni (Fire)' | 'Prithvi (Earth)' | 'Vayu (Air)' | 'Jala (Water)';
}

export interface GrahaPosition {
  id: string;
  code: string;
  sanskrit: string;
  english: string;
  longitude: number; // 0..360 sidereal
  rashiIndex: number;
  rashi: RashiInfo;
  degreeInSign: number;
  degreeFormatted: string;
  house: number; // 1..12 whole-sign from Lagna
  nakshatra: string;
  nakshatraLord: string;
  pada: number;
  dignity: 'Exalted' | 'Own Sign' | 'Friendly' | 'Neutral' | 'Debilitated';
}

export interface MahadashaPeriod {
  lord: string;
  sanskritLord: string;
  startYear: number;
  endYear: number;
  durationYears: number;
  isCurrent: boolean;
}

export interface HouseDetail {
  houseNumber: number;
  sanskritName: string;
  significations: string;
  rashi: RashiInfo;
  grahas: GrahaPosition[];
}

export interface KundliChartData {
  name: string;
  dateStr: string;
  timeStr: string;
  city: CityLocation;
  ayanamshaFormatted: string;
  lagnaLongitude: number;
  lagnaRashi: RashiInfo;
  lagnaDegreeFormatted: string;
  lagnaNakshatra: string;
  lagnaPada: number;
  moonRashi: RashiInfo;
  moonNakshatra: string;
  moonPada: number;
  grahas: GrahaPosition[];
  houses: HouseDetail[];
  mahadashas: MahadashaPeriod[];
}

export interface PanchangData {
  dateFormatted: string;
  city: CityLocation;
  vara: string;
  varaLord: string;
  paksha: 'Shukla Paksha' | 'Krishna Paksha';
  tithiName: string;
  tithiNumber: number;
  nakshatraName: string;
  nakshatraPada: number;
  yogaName: string;
  karanaName: string;
  moonRashi: string;
  sunrise: string;
  sunset: string;
  brahmaMuhurta: string;
  abhijitMuhurta: string;
  rahuKaal: string;
}

export const RASHIS: RashiInfo[] = [
  { index: 0, number: 1, sanskrit: 'Mesha', english: 'Aries', lord: 'Mangala', element: 'Agni (Fire)' },
  { index: 1, number: 2, sanskrit: 'Vrishabha', english: 'Taurus', lord: 'Shukra', element: 'Prithvi (Earth)' },
  { index: 2, number: 3, sanskrit: 'Mithuna', english: 'Gemini', lord: 'Budha', element: 'Vayu (Air)' },
  { index: 3, number: 4, sanskrit: 'Karka', english: 'Cancer', lord: 'Chandra', element: 'Jala (Water)' },
  { index: 4, number: 5, sanskrit: 'Simha', english: 'Leo', lord: 'Surya', element: 'Agni (Fire)' },
  { index: 5, number: 6, sanskrit: 'Kanya', english: 'Virgo', lord: 'Budha', element: 'Prithvi (Earth)' },
  { index: 6, number: 7, sanskrit: 'Tula', english: 'Libra', lord: 'Shukra', element: 'Vayu (Air)' },
  { index: 7, number: 8, sanskrit: 'Vrishchika', english: 'Scorpio', lord: 'Mangala', element: 'Jala (Water)' },
  { index: 8, number: 9, sanskrit: 'Dhanu', english: 'Sagittarius', lord: 'Guru', element: 'Agni (Fire)' },
  { index: 9, number: 10, sanskrit: 'Makara', english: 'Capricorn', lord: 'Shani', element: 'Prithvi (Earth)' },
  { index: 10, number: 11, sanskrit: 'Kumbha', english: 'Aquarius', lord: 'Shani', element: 'Vayu (Air)' },
  { index: 11, number: 12, sanskrit: 'Meena', english: 'Pisces', lord: 'Guru', element: 'Jala (Water)' },
];

export const HOUSE_DOMAINS: Array<{ sanskrit: string; significations: string }> = [
  { sanskrit: 'Tanu Bhava', significations: 'Self, vitality, physical constitution, life trajectory' },
  { sanskrit: 'Dhana Bhava', significations: 'Accumulated wealth, family lineage, speech, nourishment' },
  { sanskrit: 'Sahaja Bhava', significations: 'Courage, initiative, siblings, communication, craftsmanship' },
  { sanskrit: 'Sukha Bhava', significations: 'Home, mother, inner contentment, land, foundational education' },
  { sanskrit: 'Putra Bhava', significations: 'Purva Punya, discernment, intellect, children, creative authorship' },
  { sanskrit: 'Ari Bhava', significations: 'Daily service, resilience, health discipline, overcoming obstacles' },
  { sanskrit: 'Yuvati Bhava', significations: 'Marriage, committed partnerships, public contracts, diplomacy' },
  { sanskrit: 'Randhra Bhava', significations: 'Longevity, transformation, inheritance, hidden research' },
  { sanskrit: 'Dharma Bhava', significations: 'Fortune, spiritual teacher, higher philosophy, long pilgrimages' },
  { sanskrit: 'Karma Bhava', significations: 'Vocation, public authority, status, enduring achievements' },
  { sanskrit: 'Labha Bhava', significations: 'Gains, fulfillment of aspirations, elder allies, networks' },
  { sanskrit: 'Vyaya Bhava', significations: 'Liberation (Moksha), foreign lands, contemplation, expenditure' },
];

const NAKSHATRAS: Array<{ name: string; lord: string }> = [
  { name: 'Ashwini', lord: 'Ketu' },
  { name: 'Bharani', lord: 'Shukra' },
  { name: 'Krittika', lord: 'Surya' },
  { name: 'Rohini', lord: 'Chandra' },
  { name: 'Mrigashirsha', lord: 'Mangala' },
  { name: 'Ardra', lord: 'Rahu' },
  { name: 'Punarvasu', lord: 'Guru' },
  { name: 'Pushya', lord: 'Shani' },
  { name: 'Ashlesha', lord: 'Budha' },
  { name: 'Magha', lord: 'Ketu' },
  { name: 'Purva Phalguni', lord: 'Shukra' },
  { name: 'Uttara Phalguni', lord: 'Surya' },
  { name: 'Hasta', lord: 'Chandra' },
  { name: 'Chitra', lord: 'Mangala' },
  { name: 'Swati', lord: 'Rahu' },
  { name: 'Vishakha', lord: 'Guru' },
  { name: 'Anuradha', lord: 'Shani' },
  { name: 'Jyeshtha', lord: 'Budha' },
  { name: 'Mula', lord: 'Ketu' },
  { name: 'Purva Ashadha', lord: 'Shukra' },
  { name: 'Uttara Ashadha', lord: 'Surya' },
  { name: 'Shravana', lord: 'Chandra' },
  { name: 'Dhanishta', lord: 'Mangala' },
  { name: 'Shatabhisha', lord: 'Rahu' },
  { name: 'Purva Bhadrapada', lord: 'Guru' },
  { name: 'Uttara Bhadrapada', lord: 'Shani' },
  { name: 'Revati', lord: 'Budha' },
];

const VIMSHOTTARI_SEQUENCE: Array<{ lord: string; english: string; years: number }> = [
  { lord: 'Ketu', english: 'South Node', years: 7 },
  { lord: 'Shukra', english: 'Venus', years: 20 },
  { lord: 'Surya', english: 'Sun', years: 6 },
  { lord: 'Chandra', english: 'Moon', years: 10 },
  { lord: 'Mangala', english: 'Mars', years: 7 },
  { lord: 'Rahu', english: 'North Node', years: 18 },
  { lord: 'Guru', english: 'Jupiter', years: 16 },
  { lord: 'Shani', english: 'Saturn', years: 19 },
  { lord: 'Budha', english: 'Mercury', years: 17 },
];

const TITHI_NAMES = [
  'Pratipada', 'Dwitiya', 'Tritiya', 'Chaturthi', 'Panchami',
  'Shashthi', 'Saptami', 'Ashtami', 'Navami', 'Dashami',
  'Ekadashi', 'Dwadashi', 'Trayodashi', 'Chaturdashi', 'Purnima',
  'Pratipada', 'Dwitiya', 'Tritiya', 'Chaturthi', 'Panchami',
  'Shashthi', 'Saptami', 'Ashtami', 'Navami', 'Dashami',
  'Ekadashi', 'Dwadashi', 'Trayodashi', 'Chaturdashi', 'Amavasya',
];

const YOGA_NAMES = [
  'Vishkambha', 'Priti', 'Ayushman', 'Saubhagya', 'Shobhana',
  'Atiganda', 'Sukarma', 'Dhriti', 'Shula', 'Ganda',
  'Vriddhi', 'Dhruva', 'Vyaghata', 'Harshana', 'Vajra',
  'Siddhi', 'Vyatipata', 'Variyan', 'Parigha', 'Shiva',
  'Siddha', 'Sadhya', 'Shubha', 'Shukla', 'Brahma',
  'Indra', 'Vaidhriti',
];

const KARANA_REPEAT = ['Bava', 'Balava', 'Kaulava', 'Taitila', 'Gara', 'Vanija', 'Vishti'];

const VARA_INFO: Array<{ name: string; lord: string; rahuSegment: number }> = [
  { name: 'Ravivara (Sunday)', lord: 'Surya', rahuSegment: 7 },
  { name: 'Somavara (Monday)', lord: 'Chandra', rahuSegment: 1 },
  { name: 'Mangalavara (Tuesday)', lord: 'Mangala', rahuSegment: 6 },
  { name: 'Budhavara (Wednesday)', lord: 'Budha', rahuSegment: 4 },
  { name: 'Guruvara (Thursday)', lord: 'Guru', rahuSegment: 5 },
  { name: 'Shukravara (Friday)', lord: 'Shukra', rahuSegment: 3 },
  { name: 'Shanivara (Saturday)', lord: 'Shani', rahuSegment: 2 },
];

function norm360(deg: number): number {
  const m = deg % 360;
  return m < 0 ? m + 360 : m;
}

function rad(deg: number): number {
  return (deg * Math.PI) / 180;
}

function deg(r: number): number {
  return (r * 180) / Math.PI;
}

function formatDms(decimalDeg: number): string {
  const totalSec = Math.round(decimalDeg * 3600);
  const d = Math.floor(totalSec / 3600);
  const m = Math.floor((totalSec % 3600) / 60);
  return `${String(d).padStart(2, '0')}°${String(m).padStart(2, '0')}′`;
}

function julianDayFromUtc(year: number, month: number, day: number, utcHour: number): number {
  let y = year;
  let m = month;
  if (m <= 2) {
    y -= 1;
    m += 12;
  }
  const A = Math.floor(y / 100);
  const B = 2 - A + Math.floor(A / 4);
  return Math.floor(365.25 * (y + 4716)) + Math.floor(30.6001 * (m + 1)) + day + utcHour / 24 + B - 1524.5;
}

function lahiriAyanamsha(jd: number): number {
  // Lahiri Chitrapaksha ayanamsha: 23.85472° at J2000.0, precessing ~50.29"/yr
  const centuries = (jd - 2451545.0) / 36525.0;
  return 23.85472 + 1.396971 * centuries;
}

function tropicalSunLongitude(d: number): number {
  const g = norm360(357.529 + 0.98560028 * d);
  const q = norm360(280.459 + 0.98564736 * d);
  return norm360(q + 1.915 * Math.sin(rad(g)) + 0.02 * Math.sin(rad(2 * g)));
}

function tropicalMoonLongitude(d: number): number {
  const L = norm360(218.316 + 13.176396 * d);
  const M = norm360(134.963 + 13.064993 * d);
  const F = norm360(93.272 + 13.22935 * d);
  const D = norm360(297.85 + 12.190749 * d);
  return norm360(
    L +
      6.289 * Math.sin(rad(M)) +
      1.274 * Math.sin(rad(2 * D - M)) +
      0.658 * Math.sin(rad(2 * D)) -
      0.186 * Math.sin(rad(357.529 + 0.9856 * d)) -
      0.114 * Math.sin(rad(2 * F))
  );
}

interface OrbitalElements {
  L0: number;
  L1: number;
  w: number;
  e: number;
  a: number;
}

// J2000 simplified heliocentric orbital elements for geocentric ecliptic longitude
const PLANET_ELEMENTS: Record<'mercury' | 'venus' | 'mars' | 'jupiter' | 'saturn', OrbitalElements> = {
  mercury: { L0: 252.251, L1: 4.09233445, w: 77.456, e: 0.20563, a: 0.387098 },
  venus: { L0: 181.98, L1: 1.60213034, w: 131.564, e: 0.00677, a: 0.723332 },
  mars: { L0: 355.433, L1: 0.52403295, w: 336.06, e: 0.0934, a: 1.523679 },
  jupiter: { L0: 34.351, L1: 0.08309121, w: 14.331, e: 0.04849, a: 5.2026 },
  saturn: { L0: 50.077, L1: 0.03345965, w: 93.057, e: 0.05551, a: 9.5549 },
};

function heliocentricXY(el: OrbitalElements, d: number): { x: number; y: number } {
  const L = norm360(el.L0 + el.L1 * d);
  const M = norm360(L - el.w);
  const E = M + deg(el.e) * Math.sin(rad(M)) * (1 + el.e * Math.cos(rad(M)));
  const xv = el.a * (Math.cos(rad(E)) - el.e);
  const yv = el.a * Math.sqrt(1 - el.e * el.e) * Math.sin(rad(E));
  const v = deg(Math.atan2(yv, xv));
  const r = Math.hypot(xv, yv);
  const lon = norm360(v + el.w);
  return { x: r * Math.cos(rad(lon)), y: r * Math.sin(rad(lon)) };
}

function tropicalPlanetLongitude(planet: keyof typeof PLANET_ELEMENTS, d: number): number {
  const earthEl: OrbitalElements = { L0: 100.466, L1: 0.98564736, w: 102.937, e: 0.01671, a: 1.0 };
  const earth = heliocentricXY(earthEl, d);
  const body = heliocentricXY(PLANET_ELEMENTS[planet], d);
  return norm360(deg(Math.atan2(body.y - earth.y, body.x - earth.x)));
}

function tropicalRahuLongitude(d: number): number {
  return norm360(125.04452 - 0.05295377 * d);
}

function computeTropicalAscendant(jd: number, lat: number, lon: number): number {
  const T = (jd - 2451545.0) / 36525.0;
  const gmst = norm360(280.46061837 + 360.98564736629 * (jd - 2451545.0) + 0.000387933 * T * T);
  const lst = norm360(gmst + lon);
  const eps = 23.439291 - 0.0130042 * T;
  const y = -Math.cos(rad(lst));
  const x = Math.sin(rad(lst)) * Math.cos(rad(eps)) + Math.tan(rad(lat)) * Math.sin(rad(eps));
  let asc = deg(Math.atan2(y, x));
  if (asc < 0) asc += 360;
  return norm360(asc + 180);
}

function getDignity(grahaId: string, rashiIndex: number): GrahaPosition['dignity'] {
  const table: Record<string, { exalted: number; debilitated: number; own: number[]; friendly: number[] }> = {
    surya: { exalted: 0, debilitated: 6, own: [4], friendly: [3, 7, 8, 11] },
    chandra: { exalted: 1, debilitated: 7, own: [3], friendly: [2, 4, 5] },
    mangala: { exalted: 9, debilitated: 3, own: [0, 7], friendly: [4, 8, 11] },
    budha: { exalted: 5, debilitated: 11, own: [2, 5], friendly: [1, 4, 6] },
    guru: { exalted: 3, debilitated: 9, own: [8, 11], friendly: [0, 4, 7] },
    shukra: { exalted: 11, debilitated: 5, own: [1, 6], friendly: [2, 9, 10] },
    shani: { exalted: 6, debilitated: 0, own: [9, 10], friendly: [1, 2, 5] },
    rahu: { exalted: 1, debilitated: 7, own: [10], friendly: [2, 5, 6, 9] },
    ketu: { exalted: 7, debilitated: 1, own: [7], friendly: [0, 8, 11] },
  };
  const entry = table[grahaId];
  if (!entry) return 'Neutral';
  if (rashiIndex === entry.exalted) return 'Exalted';
  if (rashiIndex === entry.debilitated) return 'Debilitated';
  if (entry.own.includes(rashiIndex)) return 'Own Sign';
  if (entry.friendly.includes(rashiIndex)) return 'Friendly';
  return 'Neutral';
}

function getNakshatraInfo(siderealLon: number) {
  const span = 360 / 27;
  const idx = Math.floor(norm360(siderealLon) / span) % 27;
  const offsetInNak = norm360(siderealLon) - idx * span;
  const pada = Math.min(4, Math.floor(offsetInNak / (span / 4)) + 1);
  const progressFraction = offsetInNak / span;
  return {
    index: idx,
    name: NAKSHATRAS[idx].name,
    lord: NAKSHATRAS[idx].lord,
    pada,
    progressFraction,
  };
}

export function calculateKundli(
  name: string,
  dateStr: string,
  timeStr: string,
  city: CityLocation
): KundliChartData {
  const [yStr, mStr, dStr] = dateStr.split('-');
  const [hStr, minStr] = timeStr.split(':');
  const year = Number(yStr) || 1994;
  const month = Number(mStr) || 10;
  const day = Number(dStr) || 18;
  const hour = Number(hStr) || 8;
  const minute = Number(minStr) || 30;

  const localHours = hour + minute / 60;
  const utcHours = localHours - city.tzOffset;
  const jd = julianDayFromUtc(year, month, day, utcHours);
  const d = jd - 2451545.0;
  const ayanamsha = lahiriAyanamsha(jd);

  const lagnaTropical = computeTropicalAscendant(jd, city.lat, city.lon);
  const lagnaSidereal = norm360(lagnaTropical - ayanamsha);
  const lagnaRashiIndex = Math.floor(lagnaSidereal / 30);
  const lagnaNak = getNakshatraInfo(lagnaSidereal);

  const rawBodies: Array<{ id: string; code: string; sanskrit: string; english: string; tropLon: number }> = [
    { id: 'surya', code: 'Sy', sanskrit: 'Surya', english: 'Sun', tropLon: tropicalSunLongitude(d) },
    { id: 'chandra', code: 'Ch', sanskrit: 'Chandra', english: 'Moon', tropLon: tropicalMoonLongitude(d) },
    { id: 'mangala', code: 'Ma', sanskrit: 'Mangala', english: 'Mars', tropLon: tropicalPlanetLongitude('mars', d) },
    { id: 'budha', code: 'Bu', sanskrit: 'Budha', english: 'Mercury', tropLon: tropicalPlanetLongitude('mercury', d) },
    { id: 'guru', code: 'Gu', sanskrit: 'Guru', english: 'Jupiter', tropLon: tropicalPlanetLongitude('jupiter', d) },
    { id: 'shukra', code: 'Sk', sanskrit: 'Shukra', english: 'Venus', tropLon: tropicalPlanetLongitude('venus', d) },
    { id: 'shani', code: 'Sa', sanskrit: 'Shani', english: 'Saturn', tropLon: tropicalPlanetLongitude('saturn', d) },
    { id: 'rahu', code: 'Ra', sanskrit: 'Rahu', english: 'North Node', tropLon: tropicalRahuLongitude(d) },
    { id: 'ketu', code: 'Ke', sanskrit: 'Ketu', english: 'South Node', tropLon: norm360(tropicalRahuLongitude(d) + 180) },
  ];

  const grahas: GrahaPosition[] = rawBodies.map((body) => {
    const sidLon = norm360(body.tropLon - ayanamsha);
    const rashiIndex = Math.floor(sidLon / 30);
    const degInSign = sidLon % 30;
    const house = ((rashiIndex - lagnaRashiIndex + 12) % 12) + 1;
    const nak = getNakshatraInfo(sidLon);
    return {
      id: body.id,
      code: body.code,
      sanskrit: body.sanskrit,
      english: body.english,
      longitude: sidLon,
      rashiIndex,
      rashi: RASHIS[rashiIndex],
      degreeInSign: degInSign,
      degreeFormatted: formatDms(degInSign),
      house,
      nakshatra: nak.name,
      nakshatraLord: nak.lord,
      pada: nak.pada,
      dignity: getDignity(body.id, rashiIndex),
    };
  });

  const houses: HouseDetail[] = Array.from({ length: 12 }, (_, idx) => {
    const houseNumber = idx + 1;
    const rashiIndex = (lagnaRashiIndex + idx) % 12;
    return {
      houseNumber,
      sanskritName: HOUSE_DOMAINS[idx].sanskrit,
      significations: HOUSE_DOMAINS[idx].significations,
      rashi: RASHIS[rashiIndex],
      grahas: grahas.filter((g) => g.house === houseNumber),
    };
  });

  // Vimshottari Mahadasha sequence from Chandra's Nakshatra
  const moon = grahas[1];
  const moonNak = getNakshatraInfo(moon.longitude);
  const startSeqIndex = VIMSHOTTARI_SEQUENCE.findIndex((s) => s.lord === moonNak.lord);
  const birthYearDecimal = year + (month - 1) / 12 + (day - 1) / 365.25;
  const currentYear = new Date().getFullYear() + new Date().getMonth() / 12;

  const mahadashas: MahadashaPeriod[] = [];
  let cursorYear = birthYearDecimal;

  for (let i = 0; i < 9; i++) {
    const seq = VIMSHOTTARI_SEQUENCE[(startSeqIndex + i) % 9];
    const effectiveYears = i === 0 ? seq.years * (1 - moonNak.progressFraction) : seq.years;
    const startYear = cursorYear;
    const endYear = cursorYear + effectiveYears;
    mahadashas.push({
      lord: seq.english,
      sanskritLord: seq.lord,
      startYear: Math.round(startYear),
      endYear: Math.round(endYear),
      durationYears: Number(effectiveYears.toFixed(1)),
      isCurrent: currentYear >= startYear && currentYear < endYear,
    });
    cursorYear = endYear;
  }

  return {
    name: name.trim() || 'Native Chart',
    dateStr,
    timeStr,
    city,
    ayanamshaFormatted: formatDms(ayanamsha),
    lagnaLongitude: lagnaSidereal,
    lagnaRashi: RASHIS[lagnaRashiIndex],
    lagnaDegreeFormatted: formatDms(lagnaSidereal % 30),
    lagnaNakshatra: lagnaNak.name,
    lagnaPada: lagnaNak.pada,
    moonRashi: moon.rashi,
    moonNakshatra: moon.nakshatra,
    moonPada: moon.pada,
    grahas,
    houses,
    mahadashas,
  };
}

function formatClock(hoursFloat: number): string {
  const normalized = ((hoursFloat % 24) + 24) % 24;
  const h24 = Math.floor(normalized);
  const m = Math.round((normalized - h24) * 60) % 60;
  const suffix = h24 >= 12 ? 'PM' : 'AM';
  const h12 = h24 % 12 === 0 ? 12 : h24 % 12;
  return `${String(h12).padStart(2, '0')}:${String(m).padStart(2, '0')} ${suffix}`;
}

export function calculateTodayPanchang(city: CityLocation, refDate: Date = new Date()): PanchangData {
  const year = refDate.getFullYear();
  const month = refDate.getMonth() + 1;
  const day = refDate.getDate();

  // Approximate sunrise & sunset for latitude & day of year
  const startOfYear = new Date(year, 0, 0);
  const dayOfYear = Math.floor((refDate.getTime() - startOfYear.getTime()) / 86400000);
  const decl = 23.44 * Math.sin(rad((360 / 365) * (dayOfYear - 81)));
  const cosH = -Math.tan(rad(city.lat)) * Math.tan(rad(decl));
  const clampedCosH = Math.max(-0.98, Math.min(0.98, cosH));
  const halfDayHours = deg(Math.acos(clampedCosH)) / 15;
  const solarNoonLocal = 12 + city.tzOffset - city.lon / 15;
  const sunriseH = solarNoonLocal - halfDayHours;
  const sunsetH = solarNoonLocal + halfDayHours;

  // Compute astronomical Panchang elements at local sunrise
  const utcSunrise = sunriseH - city.tzOffset;
  const jd = julianDayFromUtc(year, month, day, utcSunrise);
  const d = jd - 2451545.0;
  const ayanamsha = lahiriAyanamsha(jd);

  const sunSid = norm360(tropicalSunLongitude(d) - ayanamsha);
  const moonSid = norm360(tropicalMoonLongitude(d) - ayanamsha);

  const diff = norm360(moonSid - sunSid);
  const tithiIndex = Math.floor(diff / 12) % 30;
  const paksha = tithiIndex < 15 ? 'Shukla Paksha' : 'Krishna Paksha';
  const tithiNumber = (tithiIndex % 15) + 1;

  const nak = getNakshatraInfo(moonSid);
  const yogaIndex = Math.floor(norm360(sunSid + moonSid) / (360 / 27)) % 27;

  const halfTithi = Math.floor(diff / 6);
  let karanaName = 'Bava';
  if (halfTithi === 0) karanaName = 'Kimstughna';
  else if (halfTithi === 57) karanaName = 'Shakuni';
  else if (halfTithi === 58) karanaName = 'Chatushpada';
  else if (halfTithi === 59) karanaName = 'Naga';
  else karanaName = KARANA_REPEAT[(halfTithi - 1) % 7];

  const vara = VARA_INFO[refDate.getDay()];
  const daytimeSegment = (sunsetH - sunriseH) / 8;
  const rahuStart = sunriseH + vara.rahuSegment * daytimeSegment;
  const rahuEnd = rahuStart + daytimeSegment;

  const abhijitHalf = (sunsetH - sunriseH) / 30;
  const abhijitStart = solarNoonLocal - abhijitHalf;
  const abhijitEnd = solarNoonLocal + abhijitHalf;

  const brahmaStart = sunriseH - 1.6;
  const brahmaEnd = sunriseH - 0.8;

  const moonRashi = RASHIS[Math.floor(moonSid / 30)];

  const dateFormatted = refDate.toLocaleDateString('en-IN', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });

  return {
    dateFormatted,
    city,
    vara: vara.name,
    varaLord: vara.lord,
    paksha,
    tithiName: TITHI_NAMES[tithiIndex],
    tithiNumber,
    nakshatraName: nak.name,
    nakshatraPada: nak.pada,
    yogaName: YOGA_NAMES[yogaIndex],
    karanaName,
    moonRashi: `${moonRashi.sanskrit} (${moonRashi.english})`,
    sunrise: formatClock(sunriseH),
    sunset: formatClock(sunsetH),
    brahmaMuhurta: `${formatClock(brahmaStart)} – ${formatClock(brahmaEnd)}`,
    abhijitMuhurta: `${formatClock(abhijitStart)} – ${formatClock(abhijitEnd)}`,
    rahuKaal: `${formatClock(rahuStart)} – ${formatClock(rahuEnd)}`,
  };
}
