import type { CityLocation } from '../lib/vedicAstro';

export type ConsultationCategory = 'all' | 'life-wealth' | 'marriage-family' | 'dosha-remedies';

export interface ConsultationService {
  id: string;
  index: string;
  title: string;
  hindiTitle: string;
  sanskritSubtitle: string;
  hindiSubtitle: string;
  category: Exclude<ConsultationCategory, 'all'>;
  categoryLabel: string;
  duration: string;
  durationHi: string;
  priceInr: number;
  priceUsd: number;
  summary: string;
  summaryHi: string;
  deliverables: string[];
  deliverablesHi: string[];
  featured?: boolean;
  image?: string;
  imageAlt?: string;
  optionalBirthTime?: boolean;
}

export interface LineageGeneration {
  name: string;
  nameHi: string;
  years: string;
  yearsHi: string;
  role: string;
  roleHi: string;
  highlight: string;
  highlightHi: string;
  isCurrent?: boolean;
}

export interface PublishedPrediction {
  id: string;
  dateLabel: string;
  dateLabelHi: string;
  title: string;
  titleHi: string;
  publication: string;
  publicationHi: string;
  basis: string;
  basisHi: string;
  outcome: string;
  outcomeHi: string;
  statusLabel: string;
  statusLabelHi: string;
  clippingId?: string;
}

export interface PressClipping {
  id: string;
  title: string;
  titleHi: string;
  hindiHeadline: string;
  source: string;
  sourceHi: string;
  year: string;
  yearHi: string;
  summary: string;
  summaryHi: string;
  image: string;
  cropClass: string;
  isCleanPhoto?: boolean;
}

export const CITIES: CityLocation[] = [
  { id: 'gwalior', name: 'Gwalior', region: 'Madhya Pradesh, India', lat: 26.2183, lon: 78.1828, tzOffset: 5.5 },
  { id: 'ujjain', name: 'Ujjain', region: 'Madhya Pradesh, India', lat: 23.1765, lon: 75.7885, tzOffset: 5.5 },
  { id: 'pune', name: 'Pune', region: 'Maharashtra, India', lat: 18.5204, lon: 73.8567, tzOffset: 5.5 },
  { id: 'delhi', name: 'New Delhi', region: 'Delhi NCR, India', lat: 28.6139, lon: 77.209, tzOffset: 5.5 },
  { id: 'mumbai', name: 'Mumbai', region: 'Maharashtra, India', lat: 19.076, lon: 72.8777, tzOffset: 5.5 },
  { id: 'varanasi', name: 'Varanasi', region: 'Uttar Pradesh, India', lat: 25.3176, lon: 82.9739, tzOffset: 5.5 },
  { id: 'bengaluru', name: 'Bengaluru', region: 'Karnataka, India', lat: 12.9716, lon: 77.5946, tzOffset: 5.5 },
  { id: 'jaipur', name: 'Jaipur', region: 'Rajasthan, India', lat: 26.9124, lon: 75.7873, tzOffset: 5.5 },
  { id: 'london', name: 'London', region: 'United Kingdom', lat: 51.5072, lon: -0.1276, tzOffset: 0 },
  { id: 'newyork', name: 'New York', region: 'United States', lat: 40.7128, lon: -74.006, tzOffset: -5 },
];

export const IMAGES = {
  portrait: '/assets/aistudio/WhatsApp_Image_2026-12-06_at_12.36.56_PM_87f1c039.jpeg',
  pmModiLetter: '/assets/aistudio/WhatsApp_Image_2026-12-06_at_12.37.30_PM_55d634d4.jpeg',
  janamKundli: '/src/assets/images/service_janam_kundli_1797058337989.jpg',
  jantarMantar: '/src/assets/images/jantar_mantar_architecture_1797058337842.jpg',
  clippingMpElection: '/assets/aistudio/WhatsApp_Image_2026-12-07_at_3.51.16_PM__3__b8e05b64.jpeg',
  clippingModi2014: '/assets/aistudio/WhatsApp_Image_2026-12-07_at_3.51.16_PM__4__5b0b404f.jpeg',
  clippingWorldCup: '/assets/aistudio/WhatsApp_Image_2026-12-07_at_3.51.16_PM__1__3009a555.jpeg',
  clippingMonsoon: '/assets/aistudio/WhatsApp_Image_2026-12-07_at_3.51.16_PM__8__82649453.jpeg',
  clippingManasVandan: '/assets/aistudio/WhatsApp_Image_2026-12-07_at_3.51.16_PM__6__cfca63ec.jpeg',
  clippingMarsMap: '/assets/aistudio/WhatsApp_Image_2026-12-07_at_3.51.16_PM__7__19b8d77d.jpeg',
  clippingVivahArticle: '/assets/aistudio/WhatsApp_Image_2026-12-07_at_3.51.16_PM__9__deb49f8f.jpeg',
};

export const PRACTICE_CONTACT = {
  name: 'Pt. Sunil Joshi Junnarkar',
  nameHi: 'पं. सुनील जोशी जुन्नरकर',
  shortBrand: 'Pt. Sunil Joshi Junnarkar',
  addressLine1: '45, Choursiya Colony, Gudha, Kampu',
  addressLine2: 'Lashkar, Gwalior, Madhya Pradesh',
  website: 'acharyasuniljoshijunnarkar.in',
  // Replace with the practice's official 12-digit WhatsApp number (country code + number, no + or spaces)
  whatsappNumber: '919826000000',
  mottoHindi: 'सही मार्गदर्शन, सही समय पर लिया गया निर्णय ही जीवन बदल सकता है।',
  mottoEnglish: 'Right guidance and a decision taken at the right time can transform life.',
};

export function buildWhatsAppUrl(message: string): string {
  const digits = PRACTICE_CONTACT.whatsappNumber.replace(/\D/g, '');
  return `https://wa.me/${digits}?text=${encodeURIComponent(message)}`;
}

export const LINEAGE_GENERATIONS: LineageGeneration[] = [
  {
    name: 'Shri Ganesh Dev Junnarkar',
    nameHi: 'श्री गणेश देव जुन्नरकर',
    years: '1881 – 1892',
    yearsHi: '1881 – 1892',
    role: 'Raj Jyotishi · Honoured with “Daivagna Pad”',
    roleHi: 'राज ज्योतिषी · “दैवज्ञ पद” से अलंकृत',
    highlight:
      'Learned Deshastha Brahmin, Professor of Astrology at Sanskrit College, Pune, and Principal of the Ujjain Observatory. Invited by the Maharaja of Gwalior in 1881 to create and edit the Gwalior State Panchang; authored a Marathi astronomical treatise mapping Mars.',
    highlightHi:
      'पुणे संस्कृत महाविद्यालय में ज्योतिष के विद्वान प्राध्यापक एवं उज्जैन वेधशाला के प्राचार्य। 1881 में ग्वालियर महाराज द्वारा राजदरबार में आमंत्रित कर राज्य पंचांग निर्माण का दायित्व सौंपा गया; मंगल ग्रह का मानचित्र व मराठी खगोल ग्रंथ भी रचा।',
  },
  {
    name: 'Shri Tryambakrao Junnarkar',
    nameHi: 'श्री त्र्यंबकराव जुन्नरकर',
    years: '1904 – 1918',
    yearsHi: '1904 – 1918',
    role: 'Royal Court Astrologer · Gwalior State',
    roleHi: 'राजदरबार ज्योतिषी · ग्वालियर रियासत',
    highlight:
      'Upheld the royal court Jyotish duties, classical Sidereal calculations, and state almanac compilation for the Gwalior Scindia heritage.',
    highlightHi:
      'ग्वालियर सिंधिया राजपरिवार की ज्योतिष परंपरा, शास्त्रीय निरयण गणना एवं राज्य पंचांग संपादन का कुशल निर्वहन किया।',
  },
  {
    name: 'Shri Vidyadhar (Anna) Junnarkar',
    nameHi: 'श्री विद्याधर (अन्ना) जुन्नरकर',
    years: '1922 – 1941',
    yearsHi: '1922 – 1941',
    role: 'Custodian of State Panchang & Hora Shastra',
    roleHi: 'राज्य पंचांग एवं होरा शास्त्र के संरक्षक',
    highlight:
      'Expanded the family’s archival library of handwritten manuscripts, muhurta ledgers, and traditional horoscopy across central India.',
    highlightHi:
      'परिवार की हस्तलिखित पांडुलिपियों, मुहूर्त ग्रंथों एवं मध्य भारत में पारंपरिक जन्मपत्री परंपरा का विस्तार किया।',
  },
  {
    name: 'Shri Vishnu Vidyadhar Joshi Junnarkar',
    nameHi: 'श्री विष्णु विद्याधर जोशी जुन्नरकर',
    years: '1942 – 1949',
    yearsHi: '1942 – 1949',
    role: 'Fourth-Generation Jyotish Scholar',
    roleHi: 'चतुर्थ पीढ़ी के ज्योतिष विद्वान',
    highlight:
      'Preserved the classical Parashari and Medini Jyotish methodology through the transition into modern India.',
    highlightHi:
      'आधुनिक भारत के संक्रमण काल में शास्त्रीय पाराशरी एवं मेदिनी ज्योतिष पद्धति को सहेज कर अगली पीढ़ी तक पहुँचाया।',
  },
  {
    name: 'Pt. Sunil Joshi Junnarkar',
    nameHi: 'पं. सुनील जोशी जुन्नरकर',
    years: 'Present · 43 Years Experience',
    yearsHi: 'वर्तमान · 43 वर्षों का अनुभव',
    role: '6th-Generation Descendant · Gwalior',
    roleHi: '6ठी पीढ़ी के वंशज · ग्वालियर',
    highlight:
      'Carrying the nearly 200-year Raj Jyotishi legacy forward with clarity and devotion—blending deep scriptural mastery with practical guidance for families across India and abroad.',
    highlightHi:
      'लगभग 200 वर्षों की राज ज्योतिषी विरासत को समर्पण और स्पष्टता के साथ आगे बढ़ाते हुए भारत एवं विदेश में परिवारों का मार्गदर्शन कर रहे हैं।',
    isCurrent: true,
  },
];

export const CONSULTATION_SERVICES: ConsultationService[] = [
  {
    id: 'kundli-vishleshan',
    index: '01.',
    title: 'Kundli Vishleshan',
    hindiTitle: 'कुंडली विश्लेषण',
    sanskritSubtitle: 'Complete Natal Chart, Planetary Period (Dasha) & Transit Synthesis',
    hindiSubtitle: 'संपूर्ण जन्म कुंडली, महादशा एवं ग्रह गोचर विश्लेषण',
    category: 'life-wealth',
    categoryLabel: 'Life & Destiny',
    duration: '60 min',
    durationHi: '60 मिनट',
    priceInr: 3100,
    priceUsd: 45,
    featured: true,
    image: IMAGES.janamKundli,
    imageAlt: 'Traditional hand-drawn North Indian diamond Janam Kundli chart beside a brass divider compass',
    summary:
      'Comprehensive evaluation of your Janam Kundli, divisional charts, Vimshottari Mahadasha-Antardasha periods, and Gochara transits—illuminating your life path, upcoming opportunities, and turning points.',
    summaryHi:
      'आपकी जन्म कुंडली, वर्ग कुंडलियों, विंशोत्तरी महादशा-अंतरदशा तथा गोचर का गहन अध्ययन—जिससे जीवन की दिशा, आगामी अवसर और महत्वपूर्ण मोड़ स्पष्ट होते हैं।',
    deliverables: [
      'Detailed Lagna, Navamsha & planetary strength assessment',
      'Multi-year Dasha & Gochara transit roadmap',
      'Confidential 1-on-1 discussion with practical next steps',
    ],
    deliverablesHi: [
      'लग्न, नवमांश एवं ग्रह बल का सूक्ष्म शास्त्रीय आकलन',
      'आगामी वर्षों की महादशा व गोचर समय-सारणी',
      'पूर्ण गोपनीय व्यक्तिगत संवाद एवं व्यावहारिक मार्गदर्शन',
    ],
  },
  {
    id: 'vivah-vaivahik',
    index: '02.',
    title: 'Vivaha & Vaivahik Jeevan',
    hindiTitle: 'विवाह एवं वैवाहिक जीवन',
    sanskritSubtitle: 'Marriage Timing, Kundli Milan & Marital Harmony',
    hindiSubtitle: 'विवाह समय, कुंडली मिलान एवं दांपत्य सुख मार्गदर्शन',
    category: 'marriage-family',
    categoryLabel: 'Marriage & Family',
    duration: '60 min',
    durationHi: '60 मिनट',
    priceInr: 2500,
    priceUsd: 38,
    summary:
      'Grounded in Pt. Junnarkar’s published research (“Vivah Kab aur Kahan?” in Jyotish Sagar): analyzing delays caused by Saturn/7th-house yogas, Ashtakoota & Navamsha matching, and long-term marital peace.',
    summaryHi:
      'ज्योतिष सागर में प्रकाशित शोध (“विवाह कब और कहाँ?”) पर आधारित विश्लेषण—विवाह विलंब में शनि व सप्तम भाव की भूमिका, कुंडली-नवमांश मिलान तथा सुखी वैवाहिक जीवन हेतु सटीक परामर्श।',
    deliverables: [
      'Exact diagnosis of marriage timing and delay factors',
      'Deep partner compatibility beyond mechanical guna scores',
      'Guidance for family harmony and auspicious Vivaha Muhurta',
    ],
    deliverablesHi: [
      'विवाह के सही समय एवं विलंब के ग्रह-कारणों का स्पष्ट निर्धारण',
      'केवल गुण मिलान से आगे नवमांश व दशा सामंजस्य की जाँच',
      'दांपत्य सौहार्द एवं शुभ विवाह मुहूर्त का मार्गदर्शन',
    ],
  },
  {
    id: 'career-vyavasaya',
    index: '03.',
    title: 'Career & Vyavasaya',
    hindiTitle: 'करियर एवं व्यवसाय',
    sanskritSubtitle: 'Profession, Business Expansion & Leadership Timing',
    hindiSubtitle: 'नौकरी, व्यापार विस्तार एवं कार्यक्षेत्र निर्णय',
    category: 'life-wealth',
    categoryLabel: 'Career & Business',
    duration: '45 min',
    durationHi: '45 मिनट',
    priceInr: 2500,
    priceUsd: 38,
    summary:
      'Focused counsel for career direction, job changes, government vs. private service, business launches, and partnership decisions calibrated to your Dashamsha (D-10) and Karma Bhava.',
    summaryHi:
      'दशमांश (D-10) व कर्म भाव के आधार पर सही कार्यक्षेत्र, नौकरी परिवर्तन, राजकीय अथवा निजी सेवा, नवीन व्यापार आरंभ तथा साझेदारी के निर्णयों हेतु सटीक मार्गदर्शन।',
    deliverables: [
      '10th house & Dashamsha (D-10) vocational suitability',
      'Favorable windows for switches, launches, and expansion',
      'Risk timing for major commercial commitments',
    ],
    deliverablesHi: [
      'दशम भाव एवं दशमांश (D-10) से उपयुक्त कार्यक्षेत्र का चयन',
      'नौकरी बदलाव, पदोन्नति एवं व्यापार विस्तार का अनुकूल समय',
      'बड़े व्यावसायिक निर्णयों व निवेश में सावधानी के कालखंड',
    ],
  },
  {
    id: 'dhan-yoga-arthik',
    index: '04.',
    title: 'Dhan Yoga & Arthik Unnati',
    hindiTitle: 'धन योग एवं आर्थिक उन्नति',
    sanskritSubtitle: 'Wealth Combinations, Property & Financial Stability',
    hindiSubtitle: 'धन योग, भूमि-भवन एवं आर्थिक समृद्धि विश्लेषण',
    category: 'life-wealth',
    categoryLabel: 'Wealth & Prosperity',
    duration: '45 min',
    durationHi: '45 मिनट',
    priceInr: 2500,
    priceUsd: 38,
    summary:
      'Examination of 2nd, 5th, 9th, and 11th house Dhan Yogas, Rajayogas, debt relief phases, and timing for property acquisition and long-term financial consolidation.',
    summaryHi:
      'द्वितीय, पंचम, नवम एवं एकादश भाव के धन योग व राजयोग का परीक्षण—संपत्ति क्रय, ऋण मुक्ति, निवेश समय तथा दीर्घकालिक आर्थिक स्थिरता हेतु मार्गदर्शन।',
    deliverables: [
      'Assessment of natal Dhan Yoga & Rajayoga activations',
      'Favorable cycles for investments, real estate & savings',
      'Clear cautions for high-expenditure transit phases',
    ],
    deliverablesHi: [
      'जन्म कुंडली में धन योग एवं राजयोग सक्रिय होने का समय',
      'भूमि-भवन, निवेश और बचत हेतु शुभ दशा चक्र',
      'अनावश्यक व्यय व आर्थिक जोखिम वाले गोचर की पूर्व चेतावनी',
    ],
  },
  {
    id: 'graha-dosha-prabhav',
    index: '05.',
    title: 'Graha Dosha & Prabhav',
    hindiTitle: 'ग्रह दोष एवं प्रभाव',
    sanskritSubtitle: 'Calm Scriptural Review of Manglik, Sade Sati & Planetary Afflictions',
    hindiSubtitle: 'मांगलिक, शनि साढ़ेसाती व ग्रह दोष का शास्त्रीय परीक्षण',
    category: 'dosha-remedies',
    categoryLabel: 'Dosha & Health',
    duration: '45 min',
    durationHi: '45 मिनट',
    priceInr: 2100,
    priceUsd: 32,
    summary:
      'Objective, non-alarmist verification of Manglik Dosha, Shani Sade Sati, Dhaiya, Pitra or Grahan yogas—evaluating classical cancellations before recommending any corrective action.',
    summaryHi:
      'मांगलिक दोष, शनि साढ़ेसाती, ढैय्या, पितृ या ग्रहण योग का भयमुक्त शास्त्रीय परीक्षण—पहले दोष भंग के नियमों की जाँच, तत्पश्चात ही आवश्यक मार्गदर्शन।',
    deliverables: [
      'Verification of genuine dosha vs. scriptural cancellations',
      'Health, stress & transit vulnerability windows',
      'Clear explanation free of fear or superstition',
    ],
    deliverablesHi: [
      'वास्तविक ग्रह दोष एवं शास्त्रीय दोष-भंग का निष्पक्ष सत्यापन',
      'स्वास्थ्य, मानसिक तनाव एवं प्रतिकूल गोचर की सटीक जानकारी',
      'भय या भ्रम से मुक्त स्पष्ट शास्त्रीय समाधान',
    ],
  },
  {
    id: 'hastarekha-ank-jyotish',
    index: '06.',
    title: 'Hastarekha & Ank Jyotish',
    hindiTitle: 'हस्तरेखा एवं अंक ज्योतिष',
    sanskritSubtitle: 'Vedic Palmistry & Numerology Consultation',
    hindiSubtitle: 'पारंपरिक हस्तरेखा एवं वैदिक अंक ज्योतिष परामर्श',
    category: 'marriage-family',
    categoryLabel: 'Palmistry & Numerology',
    duration: '45 min',
    durationHi: '45 मिनट',
    priceInr: 2100,
    priceUsd: 32,
    optionalBirthTime: true,
    summary:
      'Traditional palm-line reading (Fate, Heart, Head, Sun lines and mounts) paired with Vedic Numerology—ideal when exact birth time is unknown or as cross-confirmation alongside your Kundli.',
    summaryHi:
      'भाग्य, हृदय, मस्तिष्क एवं सूर्य रेखाओं सहित पर्वतों का विश्लेषण तथा वैदिक अंक ज्योतिष—जब सटीक जन्म समय उपलब्ध न हो अथवा कुंडली के साथ पुष्टि करनी हो।',
    deliverables: [
      'Analysis of major palm lines, mounts & timing marks',
      'Name, business & birth-number alignment (Ank Jyotish)',
      'Works reliably even without an exact time of birth',
    ],
    deliverablesHi: [
      'प्रमुख हस्तरेखाओं, पर्वतों एवं जीवन के प्रमुख चिह्नों का अध्ययन',
      'जन्मांक, भाग्यांक तथा व्यापारिक नाम का अंक सामंजस्य',
      'सटीक जन्म समय के अभाव में भी विश्वसनीय मार्गदर्शन',
    ],
  },
  {
    id: 'saral-jyotishiya-upay',
    index: '07.',
    title: 'Saral evam Prabhavi Upay',
    hindiTitle: 'सरल एवं प्रभावी ज्योतिषीय उपाय',
    sanskritSubtitle: 'Practical Vedic Remedies Designed for Everyday Modern Life',
    hindiSubtitle: 'दैनिक जीवन में सहज रूप से करने योग्य प्रामाणिक वैदिक उपाय',
    category: 'dosha-remedies',
    categoryLabel: 'Practical Remedies',
    duration: '45 min',
    durationHi: '45 मिनट',
    priceInr: 2100,
    priceUsd: 32,
    summary:
      'Simple, authentic, and easy-to-follow Vedic remedies—specific mantras, charity (Dana), daily discipline, and planetary alignment practices designed for real-life implementation without extravagant rituals.',
    summaryHi:
      'बिना किसी आडंबर या अनावश्यक खर्च के—विशिष्ट मंत्र जप, दान, दैनिक नियम और व्यावहारिक वैदिक उपाय जो आधुनिक व्यस्त जीवनशैली में आसानी से किए जा सकते हैं।',
    deliverables: [
      'Customized mantra, Dana & lifestyle alignment plan',
      'Practical remedies suited for India and NRI schedules',
      'Follow-up clarity on timing and observance',
    ],
    deliverablesHi: [
      'कुंडली के अनुकूल मंत्र, दान एवं दैनिक नियम की स्पष्ट विधि',
      'भारत एवं विदेश में रहने वालों के लिए सहज व्यावहारिक उपाय',
      'उपाय करने के उचित समय व विधि पर पूर्ण स्पष्टता',
    ],
  },
];

export const PUBLISHED_PREDICTIONS: PublishedPrediction[] = [
  {
    id: 'modi-2014',
    dateLabel: '8 May 2014',
    dateLabelHi: '8 मई 2014',
    title: 'Prime Minister of India Prediction',
    titleHi: 'भारत के प्रधानमंत्री बनने की भविष्यवाणी',
    publication: 'Published in Future Samachar (Delhi) & Swadesh (Gwalior, 8 May 2014)',
    publicationHi: 'फ्यूचर समाचार (दिल्ली) एवं स्वदेश (ग्वालियर, 8 मई 2014) में प्रकाशित',
    basis:
      'Predicted three months ahead of results based on Shankha Yoga in Narendra Modi’s Janam Kundli and Bhagyesh Chandra Mahadasha with Rajyoga-karaka Guru Antardasha.',
    basisHi:
      'परिणामों से तीन माह पूर्व श्री नरेंद्र मोदी जी की जन्म कुंडली में शंखयोग तथा भाग्येश चन्द्रमा की महादशा में राजयोग कारक गुरु के अंतर के आधार पर भविष्यवाणी की गई।',
    outcome:
      'Proven accurate — Narendra Modi became Prime Minister in May 2014; acknowledged with an official Appreciation Letter from the Prime Minister’s Office.',
    outcomeHi:
      'पूर्णतः सत्य सिद्ध — मई 2014 में श्री नरेंद्र मोदी प्रधानमंत्री बने तथा प्रधानमंत्री निवास से आधिकारिक आभार पत्र प्राप्त हुआ।',
    statusLabel: 'Verified · May 2014',
    statusLabelHi: 'प्रमाणित · मई 2014',
    clippingId: 'clip-modi-2014',
  },
  {
    id: 'modi-2019-2024',
    dateLabel: '18 September 2016',
    dateLabelHi: '18 सितंबर 2016',
    title: '2019 & 2024 Leadership Continuity Prediction',
    titleHi: '2019 एवं 2024 में निरंतर प्रधानमंत्री रहने की भविष्यवाणी',
    publication: 'Published Astrological Forecast (18 Sep 2016)',
    publicationHi: 'प्रकाशित ज्योतिषीय विश्लेषण (18 सितंबर 2016)',
    basis:
      'Long-range Dasha and national mundane (Medini) planetary study forecasting sustained political stability and leadership continuity across two subsequent parliamentary cycles.',
    basisHi:
      'दीर्घकालिक दशा एवं मेदिनी ज्योतिष गणना के आधार पर वर्ष 2019 तथा पुनः 2024 में श्री नरेंद्र मोदी के प्रधानमंत्री बने रहने की भविष्यवाणी की गई थी।',
    outcome: 'Proven accurate — Re-elected as Prime Minister in both 2019 and 2024.',
    outcomeHi: 'पूर्णतः सत्य सिद्ध — वर्ष 2019 एवं 2024 दोनों में पुनः प्रधानमंत्री निर्वाचित हुए।',
    statusLabel: 'Verified · 2019 & 2024',
    statusLabelHi: 'प्रमाणित · 2019 व 2024',
  },
  {
    id: 'world-cup-2011',
    dateLabel: '3–4 April 2011',
    dateLabelHi: '3–4 अप्रैल 2011',
    title: 'India’s 2011 Cricket World Cup Victory',
    titleHi: 'भारत की 2011 क्रिकेट विश्वकप विजय की भविष्यवाणी',
    publication: 'Published in Parivar Today, Aacharan & Swadesh (Pre-Tournament & Final Eve)',
    publicationHi: 'परिवार टुडे, आचरण एवं स्वदेश में टूर्नामेंट पूर्व प्रकाशित',
    basis:
      'Cited the rare Panchagrahi Yoga (Sun, Moon, Mars, Mercury, Jupiter in Pisces) in India’s 11th house (Labha Bhava) vs. Sri Lanka’s 8th house, alongside MS Dhoni’s Rahu–Budha Rajyoga Antardasha.',
    basisHi:
      'मीन राशि में पंचग्रही योग (सूर्य, चन्द्र, मंगल, बुध, गुरु) भारत की कुंडली के लाभ भाव में एवं श्रीलंका के अष्टम भाव में होने तथा कप्तान महेंद्र सिंह धोनी की राहु-बुध राजयोग अंतरदशा का विश्लेषण किया था।',
    outcome:
      'Proven accurate — India defeated Sri Lanka on 2 April 2011, repeating the 1983 historic triumph as forecast.',
    outcomeHi:
      'पूर्णतः सत्य सिद्ध — 2 अप्रैल 2011 को भारत ने श्रीलंका को हराकर 1983 का इतिहास दोहराया।',
    statusLabel: 'Verified · April 2011',
    statusLabelHi: 'प्रमाणित · अप्रैल 2011',
    clippingId: 'clip-world-cup',
  },
  {
    id: 'mp-election',
    dateLabel: '6 December (Gwalior Press)',
    dateLabelHi: '6 दिसंबर (ग्वालियर प्रेस)',
    title: 'Madhya Pradesh Change of Power & Uma Bharti’s Rise',
    titleHi: 'मध्य प्रदेश में सत्ता परिवर्तन एवं उमा भारती के मुख्यमंत्री बनने की भविष्यवाणी',
    publication: 'Gwalior Regional Press (6 December)',
    publicationHi: 'ग्वालियर क्षेत्रीय समाचार पत्र (6 दिसंबर)',
    basis:
      'Applied classical Medini Jyotish shlokas on lunar eclipse (Chandra Grahan) effects, electoral volatility, and planetary leadership yogas published prior to results.',
    basisHi:
      'चन्द्रग्रहण के प्रभाव, चुनावी स्थिति तथा शास्त्रीय ग्रंथों के श्लोकों के आधार पर प्रदेश में सत्ता परिवर्तन एवं उमा भारती के मुख्यमंत्री बनने का पूर्व संकेत प्रकाशित किया था।',
    outcome:
      'Proven accurate — State power transition and Uma Bharti’s appointment as Chief Minister materialized as written.',
    outcomeHi:
      'पूर्णतः सत्य सिद्ध — मध्य प्रदेश में सत्ता परिवर्तन एवं मुख्यमंत्री चयन की भविष्यवाणी अक्षरशः सत्य हुई।',
    statusLabel: 'Verified · State Election',
    statusLabelHi: 'प्रमाणित · विधानसभा',
    clippingId: 'clip-mp-election',
  },
  {
    id: 'monsoon-forecast',
    dateLabel: '23 May & 8 June',
    dateLabelHi: '23 मई व 8 जून',
    title: 'Early Ashadha Monsoon Forecast Across MP & Rajasthan',
    titleHi: 'आषाढ़ मास के प्रथम दिन मानसून वर्षा की सटीक गणना',
    publication: 'Gwalior Press (25 June Report)',
    publicationHi: 'ग्वालियर समाचार पत्र (25 जून रिपोर्ट)',
    basis:
      'Classical rainfall rule of Surya in Cancer paired with Mars positioning; predicted heavy rain from 23 June across Gwalior, Chambal, Ujjain, Malwa, and arid Rajasthan despite delayed-monsoon weather models.',
    basisHi:
      'मौसम विभाग के विलंबित मानसून अनुमान के विपरीत, सूर्य-मंगल के शास्त्रीय वर्षा योग से 23 मई एवं 8 जून को ही ग्वालियर-चंबल, मालवा व राजस्थान में अच्छी वर्षा की घोषणा की थी।',
    outcome: 'Proven accurate — Widespread monsoon showers arrived on the very first day of Ashadha.',
    outcomeHi: 'पूर्णतः सत्य सिद्ध — आषाढ़ मास के पहले ही दिन प्रदेश भर में झमाझम मानसून वर्षा हुई।',
    statusLabel: 'Verified · Medini Jyotish',
    statusLabelHi: 'प्रमाणित · वर्षा ज्योतिष',
    clippingId: 'clip-monsoon',
  },
  {
    id: 'mars-manuscript',
    dateLabel: '15 March 2004 (1881 Manuscript)',
    dateLabelHi: '15 मार्च 2004 (1881 पांडुलिपि)',
    title: '200-Year-Old Ancestral Map & Treatise on Planet Mars',
    titleHi: '200 वर्ष पूर्व निर्मित मंगल ग्रह का मानचित्र एवं खगोल ग्रंथ',
    publication: 'Featured in Dainik Bhaskar & Punjab Kesari (15 March 2004)',
    publicationHi: 'दैनिक भास्कर एवं पंजाब केसरी (15 मार्च 2004) में प्रमुखता से प्रकाशित',
    basis:
      'Preserved Marathi manuscript by ancestor Shri Ganesh Daivagna Junnarkar (1881) describing Mars’s 24h 37m 23s day, 687-day solar year, polar ice caps, red-green regions, and subsurface water.',
    basisHi:
      'पूर्वज राज ज्योतिषी श्री गणेश दैवज्ञ जुन्नरकर द्वारा 1881 में लिखित मराठी हस्तलिखित पुस्तक में मंगल के 24 घंटे 37 मिनट 23 सेकंड के दिन, 687 दिन के वर्ष, ध्रुवीय हिमखंड व जल का अद्भुत विवरण।',
    outcome: 'Celebrated in national press as a testament to the Junnarkar lineage’s astronomical depth.',
    outcomeHi: 'राष्ट्रीय समाचार पत्रों में जुन्नरकर वंश की प्राचीन खगोल विद्या के प्रमाण रूप में प्रकाशित।',
    statusLabel: 'Historical Archive · 1881',
    statusLabelHi: 'ऐतिहासिक अभिलेख · 1881',
    clippingId: 'clip-mars-map',
  },
];

export const PRESS_CLIPPINGS: PressClipping[] = [
  {
    id: 'clip-pm-letter',
    title: 'Official Appreciation from Prime Minister Narendra Modi',
    titleHi: 'प्रधानमंत्री श्री नरेंद्र मोदी जी का आधिकारिक आभार पत्र',
    hindiHeadline: 'प्रधान मंत्री निवास, नई दिल्ली — आभार एवं शुभकामना पत्र',
    source: 'Prime Minister’s Office, New Delhi',
    sourceHi: 'प्रधानमंत्री निवास, नई दिल्ली',
    year: 'August 2014',
    yearHi: 'अगस्त 2014',
    summary:
      'Framed official acknowledgement card personally addressed to Pt. Sunil Joshi Junnarkar at Choursiya Colony, Lashkar, Gwalior following his published May 2014 prediction.',
    summaryHi:
      'मई 2014 की प्रकाशित भविष्यवाणी के उपरांत प्रधानमंत्री श्री नरेंद्र मोदी जी द्वारा पं. सुनील जोशी जुन्नरकर (चौरसिया कॉलोनी, लश्कर, ग्वालियर) को प्रेषित आधिकारिक धन्यवाद पत्र।',
    image: IMAGES.pmModiLetter,
    cropClass: 'object-contain bg-[#F1F2F4]',
    isCleanPhoto: true,
  },
  {
    id: 'clip-world-cup',
    title: '2011 Cricket World Cup Victory Forecast',
    titleHi: '2011 क्रिकेट विश्वकप विजय की भविष्यवाणी',
    hindiHeadline: 'सच साबित हुई ज्योतिषाचार्य जुन्नरकर की भविष्यवाणी — पंचग्रही योग',
    source: 'Parivar Today · Aacharan · Swadesh',
    sourceHi: 'परिवार टुडे · आचरण · स्वदेश',
    year: 'April 2011',
    yearHi: 'अप्रैल 2011',
    summary:
      'Published before the tournament and again on final eve, detailing the Pisces Panchagrahi Yoga and Captain MS Dhoni’s Rajyoga-karaka Budha Antardasha.',
    summaryHi:
      'विश्वकप प्रारंभ होने से पूर्व एवं फाइनल से एक दिन पहले प्रकाशित समाचार, जिसमें मीन के पंचग्रही योग व धोनी की बुध अंतरदशा से भारत की जीत की घोषणा की गई थी।',
    image: IMAGES.clippingWorldCup,
    cropClass: 'object-cover object-[50%_54%] scale-[1.24]',
  },
  {
    id: 'clip-mars-map',
    title: '1881 Ancestral Mars Map & Astronomy Manuscript',
    titleHi: '1881 का ऐतिहासिक मंगल मानचित्र एवं खगोल ग्रंथ',
    hindiHeadline: 'दो सौ साल पहले ही बन गया था मंगल का नक्शा — राज ज्योतिषी गणेश दैवज्ञ जुन्नरकर',
    source: 'Dainik Bhaskar & Punjab Kesari',
    sourceHi: 'दैनिक भास्कर एवं पंजाब केसरी',
    year: 'March 2004',
    yearHi: 'मार्च 2004',
    summary:
      'National press coverage of the Marathi astronomical manuscript by ancestor Shri Ganesh Daivagna Junnarkar (1881), Raj Jyotishi to the Scindia court and Ujjain Observatory Principal.',
    summaryHi:
      'सिंधिया राजपरिवार के राज ज्योतिषी एवं उज्जैन वेधशाला के प्राचार्य श्री गणेश दैवज्ञ जुन्नरकर द्वारा रचित मंगल ग्रह के मानचित्र पर राष्ट्रीय समाचार पत्रों का विशेष लेख।',
    image: IMAGES.clippingMarsMap,
    cropClass: 'object-cover object-[50%_56%] scale-[1.32]',
  },
  {
    id: 'clip-manas-vandan',
    title: 'Manas Vandan Samman in Ujjain',
    titleHi: 'उज्जैन में “मानस वंदन सम्मान” से अलंकृत',
    hindiHeadline: 'पं. जुन्नरकर को मानस वंदन सम्मान',
    source: 'Ujjain Regional Press · Brahmaganga',
    sourceHi: 'उज्जैन समाचार · ब्रह्मगंगा',
    year: '12 December',
    yearHi: '12 दिसंबर',
    summary:
      'Conferred the Manas Vandan Samman during the Mauni Baba Janmotsav in Ujjain before a gathering of ten thousand attendees, honoring his regular Vedic writings in Brahmaganga.',
    summaryHi:
      'उज्जैन में मौनी बाबा जन्मोत्सव के अवसर पर लगभग दस हजार श्रद्धालुओं की उपस्थिति में ब्रह्मगंगा के नियमित लेखक पं. सुनील जोशी जुन्नरकर को “मानस वंदन सम्मान” प्रदान किया गया।',
    image: IMAGES.clippingManasVandan,
    cropClass: 'object-cover object-[50%_48%] scale-[1.24]',
  },
  {
    id: 'clip-mp-election',
    title: 'Madhya Pradesh Power Transition Prediction',
    titleHi: 'मध्य प्रदेश सत्ता परिवर्तन की सटीक भविष्यवाणी',
    hindiHeadline: 'प्रदेश में सत्ता परिवर्तन की भविष्यवाणी सिद्ध हुई',
    source: 'Gwalior Press',
    sourceHi: 'ग्वालियर समाचार पत्र',
    year: '6 December',
    yearHi: '6 दिसंबर',
    summary:
      'Press confirmation of Pt. Sunil Joshi Junnarkar’s pre-election shloka-based analysis forecasting lunar eclipse effects and Uma Bharti becoming Chief Minister of Madhya Pradesh.',
    summaryHi:
      'चन्द्रग्रहण के प्रभाव एवं शास्त्रीय श्लोकों के आधार पर मध्य प्रदेश में सत्ता परिवर्तन तथा उमा भारती के मुख्यमंत्री बनने के पूर्व प्रकाशित संकेतों की पुष्टि।',
    image: IMAGES.clippingMpElection,
    cropClass: 'object-cover object-[50%_62%] scale-[1.28]',
  },
  {
    id: 'clip-monsoon',
    title: 'Early Monsoon Arrival Calculation',
    titleHi: 'मानसून वर्षा की सफल ज्योतिषीय गणना',
    hindiHeadline: 'सच निकली ‘बरसात’ की भविष्यवाणी — पं. जुन्नरकर की सफल गणना',
    source: 'Gwalior Press',
    sourceHi: 'ग्वालियर समाचार पत्र',
    year: '25 June',
    yearHi: '25 जून',
    summary:
      'Accurate Medini Jyotish rainfall calculation made on 23 May and 8 June predicting early Ashadha monsoon showers across Madhya Pradesh and Rajasthan.',
    summaryHi:
      '23 मई एवं 8 जून को की गई ज्योतिषीय वर्षा गणना के अनुरूप आषाढ़ मास के प्रथम दिन ही मध्य प्रदेश व राजस्थान के सूखे क्षेत्रों में अच्छी वर्षा हुई।',
    image: IMAGES.clippingMonsoon,
    cropClass: 'object-cover object-[50%_52%] scale-[1.26]',
  },
  {
    id: 'clip-vivah-article',
    title: 'Published Research: “Vivah Kab aur Kahan?”',
    titleHi: 'प्रकाशित शोध लेख: “विवाह कब और कहाँ?”',
    hindiHeadline: 'विवाह कब और कहाँ? — पं. सुनील जोशी जुन्नरकर',
    source: 'Jyotish Sagar Magazine',
    sourceHi: 'ज्योतिष सागर पत्रिका',
    year: 'May 2006',
    yearHi: 'मई 2006',
    summary:
      'Authored treatise on the planetary causes of marriage delay, Saturn’s influence on the 7th house, and classical remedies for students and families of Jyotish.',
    summaryHi:
      'मई 2006 के ज्योतिष सागर अंक में प्रकाशित विस्तृत लेख—जिसमें विवाह विलंब में शनि की भूमिका, सप्तम भाव के योग एवं विवाह आयु निर्धारण के शास्त्रीय सिद्धांत प्रस्तुत किए गए हैं।',
    image: IMAGES.clippingVivahArticle,
    cropClass: 'object-cover object-[50%_68%] scale-[1.28]',
  },
  {
    id: 'clip-modi-2014',
    title: 'Prime Minister Prediction Coverage (Swadesh)',
    titleHi: 'प्रधानमंत्री भविष्यवाणी समाचार (स्वदेश)',
    hindiHeadline: 'सच हुई भविष्यवाणी — शंखयोग एवं भाग्येश चन्द्रमा की दशा',
    source: 'Swadesh & Future Samachar',
    sourceHi: 'स्वदेश एवं फ्यूचर समाचार',
    year: 'May 2014',
    yearHi: 'मई 2014',
    summary:
      'Gwalior press verification (16 May) highlighting Pt. Junnarkar’s forecast published three months earlier in Future Samachar and the 8 May issue of Swadesh.',
    summaryHi:
      '16 मई के ग्वालियर समाचार में तीन माह पूर्व फ्यूचर समाचार व 8 मई के स्वदेश अंक में प्रकाशित प्रधानमंत्री भविष्यवाणी के सच सिद्ध होने का प्रमाण।',
    image: IMAGES.clippingModi2014,
    cropClass: 'object-cover object-[50%_68%] scale-[1.34]',
  },
];

export const TIME_SLOTS_IST = [
  '10:00 AM IST',
  '12:00 PM IST',
  '04:30 PM IST',
  '06:30 PM IST',
  '08:00 PM IST',
];
