import { useEffect, useMemo, useState, type FormEvent } from 'react';
import { Calendar, CheckCircle2, Clock, Copy, Check, AlertCircle, MapPin } from 'lucide-react';
import {
  buildWhatsAppUrl,
  CONSULTATION_SERVICES,
  TIME_SLOTS_IST,
} from '../data/consultations';
import { UI_COPY, type Language } from '../lib/i18n';
import type { BirthDataPayload } from './VedicObservatorySection';
import { WhatsAppIcon } from './WhatsAppButton';

export interface SavedBooking {
  referenceId: string;
  serviceId: string;
  serviceTitle: string;
  duration: string;
  feeInr: number;
  feeUsd: number;
  format: string;
  preferredDate: string;
  timeSlot: string;
  fullName: string;
  email: string;
  phone: string;
  birthDate: string;
  birthTime: string;
  birthTimeApproximate: boolean;
  birthPlace: string;
  questions: string;
  createdAt: string;
}

interface BookingSectionProps {
  lang: Language;
  selectedServiceId: string;
  onSelectServiceId: (id: string) => void;
  prefilledBirthData: BirthDataPayload | null;
}

const STORAGE_KEY = 'pt_sunil_joshi_junnarkar_bookings_v1';

function getTomorrowIso(): string {
  const d = new Date();
  d.setDate(d.getDate() + 2);
  const year = d.getFullYear();
  const month = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export function BookingSection({
  lang,
  selectedServiceId,
  onSelectServiceId,
  prefilledBirthData,
}: BookingSectionProps) {
  const t = UI_COPY[lang].booking;
  const f = UI_COPY[lang].footer;
  const isHi = lang === 'hi';

  const [formatIndex, setFormatIndex] = useState<number>(0);
  const [preferredDate, setPreferredDate] = useState<string>(getTomorrowIso);
  const [timeSlot, setTimeSlot] = useState<string>(TIME_SLOTS_IST[1]);
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [birthDate, setBirthDate] = useState('');
  const [birthTime, setBirthTime] = useState('');
  const [birthTimeApproximate, setBirthTimeApproximate] = useState(false);
  const [birthPlace, setBirthPlace] = useState('');
  const [questions, setQuestions] = useState('');

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [confirmedBooking, setConfirmedBooking] = useState<SavedBooking | null>(null);
  const [savedBookings, setSavedBookings] = useState<SavedBooking[]>([]);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as SavedBooking[];
        if (Array.isArray(parsed)) setSavedBookings(parsed);
      }
    } catch {
      // Ignore storage read failures
    }
  }, []);

  useEffect(() => {
    if (!prefilledBirthData) return;
    if (prefilledBirthData.name && prefilledBirthData.name !== 'Native Chart') {
      setFullName(prefilledBirthData.name);
    }
    setBirthDate(prefilledBirthData.date);
    setBirthTime(prefilledBirthData.time);
    setBirthPlace(prefilledBirthData.cityName);
    setConfirmedBooking(null);
  }, [prefilledBirthData]);

  const selectedService = useMemo(
    () =>
      CONSULTATION_SERVICES.find((s) => s.id === selectedServiceId) ??
      CONSULTATION_SERVICES[0],
    [selectedServiceId]
  );

  const isOptionalBirthTime = Boolean(selectedService.optionalBirthTime);

  const validate = (): Record<string, string> => {
    const next: Record<string, string> = {};
    if (!fullName.trim() || fullName.trim().length < 2) {
      next.fullName = t.errors.fullName;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      next.email = t.errors.email;
    }
    if (!/^[+\d\s()-]{8,20}$/.test(phone.trim())) {
      next.phone = t.errors.phone;
    }
    if (!preferredDate) {
      next.preferredDate = t.errors.preferredDate;
    }
    if (!isOptionalBirthTime) {
      if (!birthDate) {
        next.birthDate = t.errors.birthDate;
      }
      if (!birthPlace.trim()) {
        next.birthPlace = t.errors.birthPlace;
      }
    }
    if (!questions.trim() || questions.trim().length < 10) {
      next.questions = t.errors.questions;
    }
    return next;
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const validationErrors = validate();
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) return;

    const codeSuffix = Math.floor(1000 + Math.random() * 9000);
    const referenceId = `SJJ-${new Date().getFullYear()}-${codeSuffix}`;

    const booking: SavedBooking = {
      referenceId,
      serviceId: selectedService.id,
      serviceTitle: isHi
        ? `${selectedService.hindiTitle} (${selectedService.title})`
        : `${selectedService.title} (${selectedService.hindiTitle})`,
      duration: isHi ? selectedService.durationHi : selectedService.duration,
      feeInr: selectedService.priceInr,
      feeUsd: selectedService.priceUsd,
      format: t.formats[formatIndex] ?? t.formats[0],
      preferredDate,
      timeSlot,
      fullName: fullName.trim(),
      email: email.trim(),
      phone: phone.trim(),
      birthDate: birthDate || (isHi ? 'प्रदान नहीं (हस्तरेखा / अंक ज्योतिष)' : 'Not provided'),
      birthTime: birthTime || (isHi ? 'अनुमानित / अज्ञात' : 'Approximate / Unrecorded'),
      birthTimeApproximate,
      birthPlace: birthPlace.trim() || (isHi ? 'प्रदान नहीं' : 'Not provided'),
      questions: questions.trim(),
      createdAt: new Date().toISOString(),
    };

    const updated = [booking, ...savedBookings].slice(0, 5);
    setSavedBookings(updated);
    setConfirmedBooking(booking);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
    } catch {
      // Ignore storage write failure
    }
  };

  const handleCopySummary = async (booking: SavedBooking) => {
    const summaryText = [
      `Consultation Request — Pt. Sunil Joshi Junnarkar (${booking.referenceId})`,
      `Service: ${booking.serviceTitle} (${booking.duration})`,
      `Format: ${booking.format}`,
      `Requested Slot: ${booking.preferredDate} at ${booking.timeSlot}`,
      `Client: ${booking.fullName} | ${booking.email} | ${booking.phone}`,
      `Birth Details: ${booking.birthDate} · ${booking.birthTime} · ${booking.birthPlace}`,
    ].join('\n');
    try {
      await navigator.clipboard.writeText(summaryText);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  const minDateIso = useMemo(() => {
    const today = new Date();
    const y = today.getFullYear();
    const m = String(today.getMonth() + 1).padStart(2, '0');
    const d = String(today.getDate()).padStart(2, '0');
    return `${y}-${m}-${d}`;
  }, []);

  return (
    <section id="booking" className="py-20 lg:py-28 border-t border-[#E0E3E8]">
      <div className="max-w-[1240px] mx-auto px-6 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left 5 cols: Consultation Summary & Gwalior Chamber Info */}
          <div className="lg:col-span-5 space-y-8">
            <div>
              <p className="text-sm text-[#8F5F11] font-medium mb-2">{t.kicker}</p>
              <h2 className="text-3xl sm:text-4xl lg:text-[2.65rem] font-semibold tracking-tight text-[#161922] leading-[1.15]">
                {t.heading}
              </h2>
              <p className="mt-4 text-[15px] leading-relaxed text-[#4A5262]">{t.intro}</p>
            </div>

            {/* Selected Reading Ledger */}
            <div className="bg-white border border-[#E0E3E8] rounded-lg p-6 space-y-4">
              <div className="flex items-baseline justify-between gap-4 pb-3 border-b border-[#E0E3E8]">
                <div>
                  <p className="text-xs text-[#626B7C]">
                    {isHi ? selectedService.title : selectedService.hindiTitle}
                  </p>
                  <h3 className="text-xl font-semibold text-[#161922] mt-0.5">
                    {isHi ? selectedService.hindiTitle : selectedService.title}
                  </h3>
                </div>
                <div className="text-right font-mono tabular-nums">
                  <p className="text-base text-[#8F5F11] font-medium">
                    ₹{selectedService.priceInr.toLocaleString('en-IN')}
                  </p>
                  <p className="text-xs text-[#626B7C]">USD ${selectedService.priceUsd}</p>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-4 text-xs text-[#4A5262]">
                <span className="inline-flex items-center gap-1.5">
                  <Clock className="w-3.5 h-3.5 text-[#8F5F11]" aria-hidden="true" />
                  {isHi ? selectedService.durationHi : selectedService.duration} · {t.privateSession}
                </span>
                <span aria-hidden="true">·</span>
                <span className="inline-flex items-center gap-1.5">
                  <Calendar className="w-3.5 h-3.5 text-[#8F5F11]" aria-hidden="true" />
                  {t.languagesSpoken}
                </span>
              </div>

              <div className="pt-3 border-t border-[#E0E3E8] space-y-2 text-xs text-[#4A5262] leading-relaxed">
                <p className="text-[#161922] font-medium inline-flex items-center gap-1.5">
                  <MapPin className="w-3.5 h-3.5 text-[#8F5F11]" aria-hidden="true" />
                  <span>{t.chamberTitle}</span>
                </p>
                <p>
                  {f.address1}, {f.address2}
                </p>
                <p className="text-[#626B7C]">{t.chamberSub}</p>
                <div className="pt-2">
                  <a
                    href={buildWhatsAppUrl(
                      isHi
                        ? `नमस्ते पं. सुनील जोशी जुन्नरकर जी, मैं "${selectedService.hindiTitle}" परामर्श हेतु जानकारी चाहता/चाहती हूँ।`
                        : `Namaste Pt. Sunil Joshi Junnarkar ji, I would like to inquire about "${selectedService.title}" consultation.`
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2 text-xs font-medium text-white bg-[#15803D] hover:bg-[#166534] rounded transition-colors whitespace-nowrap shrink-0"
                  >
                    <WhatsAppIcon className="w-4 h-4 shrink-0" />
                    <span>{isHi ? 'व्हाट्सऐप पर सीधे बात करें' : 'Message on WhatsApp'}</span>
                  </a>
                </div>
              </div>
            </div>

            {savedBookings.length > 0 && !confirmedBooking && (
              <div className="bg-white border border-[#E0E3E8] rounded-lg p-5 space-y-3">
                <p className="text-xs text-[#8F5F11] font-medium">{t.savedTitle}</p>
                <ul className="divide-y divide-[#ECEEF2]">
                  {savedBookings.slice(0, 2).map((b) => (
                    <li key={b.referenceId} className="py-2.5 flex items-center justify-between gap-3">
                      <div className="min-w-0">
                        <p className="text-sm text-[#161922] font-medium truncate">
                          {b.serviceTitle}
                        </p>
                        <p className="text-xs font-mono tabular-nums text-[#626B7C]">
                          {b.referenceId} · {b.preferredDate} · {b.timeSlot}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => setConfirmedBooking(b)}
                        className="text-xs font-medium text-[#8F5F11] hover:underline whitespace-nowrap shrink-0 cursor-pointer"
                      >
                        {t.viewReceipt}
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>

          {/* Right 7 cols: Validated Form or Confirmation Receipt */}
          <div className="lg:col-span-7 bg-white border border-[#E0E3E8] rounded-lg p-6 lg:p-8">
            {confirmedBooking ? (
              <div className="space-y-6">
                <div className="flex items-start gap-3.5 pb-6 border-b border-[#E0E3E8]">
                  <CheckCircle2 className="w-6 h-6 text-[#8F5F11] shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <p className="text-xs font-mono tabular-nums text-[#8F5F11] font-medium">
                      {t.referenceLabel} {confirmedBooking.referenceId}
                    </p>
                    <h3 className="text-2xl sm:text-3xl font-semibold text-[#161922] mt-1">
                      {t.recordedTitle}
                    </h3>
                    <p className="text-sm text-[#4A5262] mt-2 leading-relaxed">
                      {t.recordedBodyPrefix} {confirmedBooking.fullName}. {t.recordedBodySuffix}
                    </p>
                  </div>
                </div>

                <dl className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-4 text-sm">
                  <div>
                    <dt className="text-xs text-[#626B7C]">{t.consultationLabel}</dt>
                    <dd className="text-[#161922] font-medium mt-0.5">
                      {confirmedBooking.serviceTitle}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs text-[#626B7C]">{t.formatLabel}</dt>
                    <dd className="text-[#161922] font-medium mt-0.5">
                      {confirmedBooking.format}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs text-[#626B7C]">{t.windowLabel}</dt>
                    <dd className="font-mono text-xs tabular-nums text-[#8F5F11] font-medium mt-1">
                      {confirmedBooking.preferredDate} · {confirmedBooking.timeSlot}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs text-[#626B7C]">{t.feeLabel}</dt>
                    <dd className="font-mono text-xs tabular-nums text-[#161922] mt-1">
                      ₹{confirmedBooking.feeInr.toLocaleString('en-IN')} / USD ${confirmedBooking.feeUsd}
                    </dd>
                  </div>
                  <div className="sm:col-span-2 pt-3 border-t border-[#ECEEF2]">
                    <dt className="text-xs text-[#626B7C]">{t.birthSubmitted}</dt>
                    <dd className="text-[#4A5262] mt-0.5">
                      {confirmedBooking.birthDate} · {confirmedBooking.birthTime} ·{' '}
                      {confirmedBooking.birthPlace}
                    </dd>
                  </div>
                </dl>

                <div className="flex flex-wrap items-center gap-3 pt-4 border-t border-[#E0E3E8]">
                  <a
                    href={buildWhatsAppUrl(
                      [
                        `Namaste Pt. Sunil Joshi Junnarkar ji (${confirmedBooking.referenceId})`,
                        `Reading: ${confirmedBooking.serviceTitle} (${confirmedBooking.duration})`,
                        `Format: ${confirmedBooking.format}`,
                        `Slot: ${confirmedBooking.preferredDate} · ${confirmedBooking.timeSlot}`,
                        `Name: ${confirmedBooking.fullName} | ${confirmedBooking.phone}`,
                        `Birth: ${confirmedBooking.birthDate}, ${confirmedBooking.birthTime}, ${confirmedBooking.birthPlace}`,
                        `Questions: ${confirmedBooking.questions}`,
                      ].join('\n')
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-medium text-white bg-[#15803D] hover:bg-[#166534] rounded transition-colors whitespace-nowrap shrink-0"
                  >
                    <WhatsAppIcon className="w-4 h-4 shrink-0" />
                    <span>{isHi ? 'व्हाट्सऐप पर भेजें' : 'Send on WhatsApp'}</span>
                  </a>

                  <button
                    type="button"
                    onClick={() => handleCopySummary(confirmedBooking)}
                    className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-medium text-white bg-[#1A2538] hover:bg-[#26354F] rounded transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    {copied ? (
                      <>
                        <Check className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>{t.summaryCopied}</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>{t.copySummary}</span>
                      </>
                    )}
                  </button>

                  <button
                    type="button"
                    onClick={() => setConfirmedBooking(null)}
                    className="px-4 py-2.5 text-xs font-medium text-[#161922] border border-[#D0D5DD] hover:border-[#1A2538] rounded transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    {t.scheduleAnother}
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="booking-service" className="block text-xs text-[#4A5262] font-medium mb-1.5">
                      {t.disciplineField}
                    </label>
                    <select
                      id="booking-service"
                      value={selectedServiceId}
                      onChange={(e) => onSelectServiceId(e.target.value)}
                      className="w-full h-11 px-3 bg-[#F8F8F6] border border-[#D4D8E0] rounded text-sm text-[#161922] focus:border-[#8F5F11] focus:bg-white focus:outline-none"
                    >
                      {CONSULTATION_SERVICES.map((s) => (
                        <option key={s.id} value={s.id}>
                          {s.index} {isHi ? `${s.hindiTitle} (${s.title})` : `${s.title} — ${s.hindiTitle}`} (₹{s.priceInr.toLocaleString('en-IN')})
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label htmlFor="booking-date" className="block text-xs text-[#4A5262] font-medium mb-1.5">
                      {t.preferredDate}
                    </label>
                    <input
                      id="booking-date"
                      type="date"
                      min={minDateIso}
                      value={preferredDate}
                      onChange={(e) => {
                        setPreferredDate(e.target.value);
                        setErrors((prev) => ({ ...prev, preferredDate: '' }));
                      }}
                      className="w-full h-11 px-3 bg-[#F8F8F6] border border-[#D4D8E0] rounded text-sm font-mono tabular-nums text-[#161922] focus:border-[#8F5F11] focus:bg-white focus:outline-none"
                    />
                    {errors.preferredDate && (
                      <p className="mt-1 text-xs text-[#B42318] flex items-center gap-1">
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                        <span>{errors.preferredDate}</span>
                      </p>
                    )}
                  </div>
                </div>

                {/* Format Buttons */}
                <div>
                  <span className="block text-xs text-[#4A5262] font-medium mb-2">
                    {t.sessionFormat}
                  </span>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                    {t.formats.map((fmt, idx) => (
                      <button
                        key={fmt}
                        type="button"
                        onClick={() => setFormatIndex(idx)}
                        aria-pressed={formatIndex === idx}
                        className={`px-3 py-2.5 text-xs font-medium rounded border text-left transition-colors whitespace-nowrap truncate cursor-pointer ${
                          formatIndex === idx
                            ? 'bg-[#FBF3E4] border-[#8F5F11] text-[#161922]'
                            : 'bg-[#F8F8F6] border-[#D4D8E0] text-[#4A5262] hover:text-[#161922]'
                        }`}
                      >
                        {fmt}
                      </button>
                    ))}
                  </div>
                </div>

                {/* IST Time Slots */}
                <div>
                  <span className="block text-xs text-[#4A5262] font-medium mb-2">
                    {t.preferredSlot}
                  </span>
                  <div className="flex flex-wrap gap-2">
                    {TIME_SLOTS_IST.map((slot) => (
                      <button
                        key={slot}
                        type="button"
                        onClick={() => setTimeSlot(slot)}
                        aria-pressed={timeSlot === slot}
                        className={`px-3.5 py-2 text-xs font-mono tabular-nums rounded border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                          timeSlot === slot
                            ? 'bg-[#1A2538] border-[#1A2538] text-white font-medium'
                            : 'bg-[#F8F8F6] border-[#D4D8E0] text-[#4A5262] hover:text-[#161922]'
                        }`}
                      >
                        {slot}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Contact Details */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-4 border-t border-[#E0E3E8]">
                  <div>
                    <label htmlFor="booking-name" className="block text-xs text-[#4A5262] font-medium mb-1.5">
                      {t.fullName}
                    </label>
                    <input
                      id="booking-name"
                      type="text"
                      value={fullName}
                      onChange={(e) => {
                        setFullName(e.target.value);
                        setErrors((prev) => ({ ...prev, fullName: '' }));
                      }}
                      placeholder={t.fullNamePlaceholder}
                      className="w-full h-10 px-3 bg-[#F8F8F6] border border-[#D4D8E0] rounded text-sm text-[#161922] placeholder:text-[#626B7C] focus:border-[#8F5F11] focus:bg-white focus:outline-none"
                    />
                    {errors.fullName && (
                      <p className="mt-1 text-xs text-[#B42318]">{errors.fullName}</p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="booking-email" className="block text-xs text-[#4A5262] font-medium mb-1.5">
                      {t.email}
                    </label>
                    <input
                      id="booking-email"
                      type="email"
                      value={email}
                      onChange={(e) => {
                        setEmail(e.target.value);
                        setErrors((prev) => ({ ...prev, email: '' }));
                      }}
                      placeholder="name@domain.com"
                      className="w-full h-10 px-3 bg-[#F8F8F6] border border-[#D4D8E0] rounded text-sm text-[#161922] placeholder:text-[#626B7C] focus:border-[#8F5F11] focus:bg-white focus:outline-none"
                    />
                    {errors.email && (
                      <p className="mt-1 text-xs text-[#B42318]">{errors.email}</p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="booking-phone" className="block text-xs text-[#4A5262] font-medium mb-1.5">
                      {t.phone}
                    </label>
                    <input
                      id="booking-phone"
                      type="tel"
                      value={phone}
                      onChange={(e) => {
                        setPhone(e.target.value);
                        setErrors((prev) => ({ ...prev, phone: '' }));
                      }}
                      placeholder="+91 98260 00000"
                      className="w-full h-10 px-3 bg-[#F8F8F6] border border-[#D4D8E0] rounded text-sm font-mono tabular-nums text-[#161922] placeholder:text-[#626B7C] focus:border-[#8F5F11] focus:bg-white focus:outline-none"
                    />
                    {errors.phone && (
                      <p className="mt-1 text-xs text-[#B42318]">{errors.phone}</p>
                    )}
                  </div>
                </div>

                {/* Birth Data */}
                <div className="space-y-4 pt-4 border-t border-[#E0E3E8]">
                  {isOptionalBirthTime && (
                    <p className="text-xs text-[#8F5F11] font-medium">{t.palmistryHint}</p>
                  )}
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <div>
                      <label htmlFor="booking-dob" className="block text-xs text-[#4A5262] font-medium mb-1.5">
                        {t.dob} {isOptionalBirthTime ? t.optionalTag : ''}
                      </label>
                      <input
                        id="booking-dob"
                        type="date"
                        value={birthDate}
                        onChange={(e) => {
                          setBirthDate(e.target.value);
                          setErrors((prev) => ({ ...prev, birthDate: '' }));
                        }}
                        className="w-full h-10 px-3 bg-[#F8F8F6] border border-[#D4D8E0] rounded text-sm font-mono tabular-nums text-[#161922] focus:border-[#8F5F11] focus:bg-white focus:outline-none"
                      />
                      {errors.birthDate && (
                        <p className="mt-1 text-xs text-[#B42318]">{errors.birthDate}</p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="booking-tob" className="block text-xs text-[#4A5262] font-medium mb-1.5">
                        {t.tob}
                      </label>
                      <input
                        id="booking-tob"
                        type="time"
                        value={birthTime}
                        onChange={(e) => setBirthTime(e.target.value)}
                        className="w-full h-10 px-3 bg-[#F8F8F6] border border-[#D4D8E0] rounded text-sm font-mono tabular-nums text-[#161922] focus:border-[#8F5F11] focus:bg-white focus:outline-none"
                      />
                    </div>

                    <div>
                      <label htmlFor="booking-pob" className="block text-xs text-[#4A5262] font-medium mb-1.5">
                        {t.pob} {isOptionalBirthTime ? t.optionalTag : ''}
                      </label>
                      <input
                        id="booking-pob"
                        type="text"
                        value={birthPlace}
                        onChange={(e) => {
                          setBirthPlace(e.target.value);
                          setErrors((prev) => ({ ...prev, birthPlace: '' }));
                        }}
                        placeholder={t.pobPlaceholder}
                        className="w-full h-10 px-3 bg-[#F8F8F6] border border-[#D4D8E0] rounded text-sm text-[#161922] placeholder:text-[#626B7C] focus:border-[#8F5F11] focus:bg-white focus:outline-none"
                      />
                      {errors.birthPlace && (
                        <p className="mt-1 text-xs text-[#B42318]">{errors.birthPlace}</p>
                      )}
                    </div>
                  </div>

                  <label className="inline-flex items-center gap-2.5 text-xs text-[#4A5262] cursor-pointer">
                    <input
                      type="checkbox"
                      checked={birthTimeApproximate}
                      onChange={(e) => setBirthTimeApproximate(e.target.checked)}
                      className="w-4 h-4 accent-[#1A2538] rounded cursor-pointer"
                    />
                    <span>{t.approxTime}</span>
                  </label>
                </div>

                {/* Primary Questions */}
                <div>
                  <label htmlFor="booking-questions" className="block text-xs text-[#4A5262] font-medium mb-1.5">
                    {t.questionsLabel}
                  </label>
                  <textarea
                    id="booking-questions"
                    rows={3}
                    value={questions}
                    onChange={(e) => {
                      setQuestions(e.target.value);
                      setErrors((prev) => ({ ...prev, questions: '' }));
                    }}
                    placeholder={t.questionsPlaceholder}
                    className="w-full p-3 bg-[#F8F8F6] border border-[#D4D8E0] rounded text-sm text-[#161922] placeholder:text-[#626B7C] focus:border-[#8F5F11] focus:bg-white focus:outline-none resize-y"
                  />
                  {errors.questions && (
                    <p className="mt-1 text-xs text-[#B42318]">{errors.questions}</p>
                  )}
                </div>

                <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
                  <p className="text-xs text-[#626B7C]">{t.confidentialNote}</p>
                  <button
                    type="submit"
                    className="px-6 py-3 text-sm font-medium text-white bg-[#1A2538] hover:bg-[#26354F] rounded transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    {t.submitCta}
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
