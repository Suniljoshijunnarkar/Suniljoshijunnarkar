import {
  buildWhatsAppUrl,
  CONSULTATION_SERVICES,
} from '../data/consultations';
import type { Language } from '../lib/i18n';

interface WhatsAppButtonProps {
  lang: Language;
  selectedServiceId: string;
}

export function WhatsAppIcon({ className = 'w-5 h-5' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      <path d="M12.03 2C6.51 2 2.02 6.48 2.02 12c0 1.77.46 3.5 1.34 5.02L2 22l5.12-1.34A9.97 9.97 0 0 0 12.03 22c5.52 0 10-4.48 10-10S17.55 2 12.03 2zm5.82 14.12c-.25.7-1.45 1.34-2 1.42-.51.08-1.15.11-1.86-.12-.43-.14-.99-.32-1.7-.63-2.99-1.29-4.94-4.3-5.09-4.5-.15-.2-1.21-1.61-1.21-3.07 0-1.46.77-2.18 1.04-2.48.27-.3.6-.37.8-.37.2 0 .4 0 .58.01.19.01.44-.07.69.52.25.6.86 2.09.94 2.24.08.15.13.33.02.53-.1.2-.15.33-.3.5-.15.18-.32.4-.45.54-.15.15-.31.31-.13.61.18.3.79 1.3 1.7 2.11 1.17 1.04 2.16 1.37 2.46 1.52.3.15.48.13.66-.08.18-.2.76-.89.96-1.19.2-.3.4-.25.68-.15.28.1 1.76.83 2.06.98.3.15.5.23.58.35.07.13.07.73-.18 1.43z" />
    </svg>
  );
}

export function WhatsAppButton({ lang, selectedServiceId }: WhatsAppButtonProps) {
  const isHi = lang === 'hi';
  const service =
    CONSULTATION_SERVICES.find((s) => s.id === selectedServiceId) ??
    CONSULTATION_SERVICES[0];

  const prefilledMessage = isHi
    ? `नमस्ते पं. सुनील जोशी जुन्नरकर जी, मैं "${service.hindiTitle}" परामर्श के संबंध में समय लेना चाहता/चाहती हूँ।`
    : `Namaste Pt. Sunil Joshi Junnarkar ji, I would like to inquire about booking a "${service.title}" consultation.`;

  const href = buildWhatsAppUrl(prefilledMessage);

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={isHi ? 'व्हाट्सऐप पर संपर्क करें' : 'Chat on WhatsApp'}
      className="fixed bottom-5 right-5 z-40 inline-flex items-center gap-2.5 min-h-[48px] px-4 sm:px-5 py-3 rounded-full bg-[#15803D] hover:bg-[#166534] text-white text-sm font-medium shadow-lg transition-transform duration-150 hover:scale-[1.02] whitespace-nowrap shrink-0"
    >
      <WhatsAppIcon className="w-5 h-5 shrink-0" />
      <span className="hidden sm:inline">
        {isHi ? 'व्हाट्सऐप पर जुड़ें' : 'WhatsApp'}
      </span>
    </a>
  );
}
