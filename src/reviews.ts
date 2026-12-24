import type { Language } from './types';
// Type-only: the content files import REVIEWS_TEXT from here, so a value import would be circular.
import type { PageMeta } from './content';
import { isolateArabic } from './bidi';

/**
 * Client reviews page.
 *
 * RULES (David, 5-Dec-2026):
 * - Only real reviews from real clients, in their own words. Never invent, merge or "improve" one;
 *   a translation is shown as a translation, with the original one click away.
 * - The writer appears ONLY by initials (e.g. "R. M."): no full name, company or city.
 * - The review tells how the service went, and the client rates three things from 1 to 5: service,
 *   flavor and bean quality — the scores the client gave, never estimated or rounded up.
 * - Each review needs the client's written permission (date and channel go in `permission`).
 * - No Review/AggregateRating structured data: Google ignores reviews a business publishes about
 *   itself and may flag them. The scores are shown on the page only.
 *
 * The page, its menu entries and its URLs appear by themselves once REVIEWS has at least one entry.
 */
export type Score = 1 | 2 | 3 | 4 | 5;

export interface Review {
  /** Anchor on the page, e.g. 'review-1'. */
  id: string;
  /** Initials of the writer only, e.g. "R. M.". */
  initials: string;
  /** Country only (optional), e.g. "Lithuania". */
  country?: string;
  /** What they bought, in English (e.g. "Specialty green coffee · 60 kg by DHL"). */
  product: string;
  /** Month of the purchase or of the review, 'YYYY-MM'. */
  date: string;
  /** Scores given by the client, 1–5. */
  ratings: { service: Score; flavor: Score; quality: Score };
  /** Exact words of the client about how the service went. */
  quote: string;
  /** Language of the original quote (ISO 639-1, e.g. 'en', 'es', 'ar', 'lt'). */
  quoteLang: string;
  /** Faithful translations shown on the pages of those languages. */
  translations?: Partial<Record<Language, string>>;
  /** Internal record of the written permission (date and channel). Not shown on the page. */
  permission: string;
}

export const REVIEWS: Review[] = [
  // Template — copy, fill in with the client's real text and permission, and remove the comment marks:
  // {
  //   id: 'review-1',
  //   initials: 'A. B.',
  //   country: 'Country (optional)',
  //   product: 'What they bought, in English',
  //   date: '2026-12',
  //   ratings: { service: 5, flavor: 5, quality: 5 },
  //   quote: 'The exact words of the client about how the service went.',
  //   quoteLang: 'en',
  //   translations: { es: 'Traducción fiel al español.' },
  //   permission: '2026-12-05 · WhatsApp',
  // },
];

export const REVIEWS_PUBLISHED = REVIEWS.length > 0;

/** URL of the page in each language (used by router.ts once there are reviews). */
export const REVIEWS_SLUGS: Record<Language, string> = {
  en: 'reviews',
  es: 'resenas',
  nl: 'klantervaringen',
  de: 'kundenstimmen',
  fr: 'avis-clients',
  sv: 'kundomdomen',
  ar: 'araa-alumala',
};

export interface ReviewsText {
  nav: string;
  eyebrow: string;
  title: string;
  lead: string;
  note: string;
  translated: string;
  showOriginal: string;
  ratings: { service: string; flavor: string; quality: string; outOf: string };
  ctaTitle: string;
  ctaText: string;
  ctaButton: string;
  meta: PageMeta;
}

export const REVIEWS_TEXT: Record<Language, ReviewsText> = {
  en: {
    nav: 'Reviews',
    eyebrow: 'Client reviews',
    title: 'What our clients say',
    lead: 'How importers, roasters and brands rate our service, the flavor and the quality of the beans. Every review is real, published with the client’s permission and signed with their initials.',
    note: 'Published with each client’s written permission. Original wording; translations are marked.',
    translated: 'Translated',
    showOriginal: 'See original',
    ratings: { service: 'Service', flavor: 'Flavor', quality: 'Bean quality', outOf: 'out of 5' },
    ctaTitle: 'Want to be next?',
    ctaText: 'Tell us what you need and we will send price, samples and the shipping option for your country.',
    ctaButton: 'Request a quote',
    meta: {
      title: 'Client Reviews — Importers and Roasters of Colombian Coffee | Entre Cafés Colombianos',
      description:
        'Real reviews from importers, roasters and brands who buy Colombian green and roasted coffee from Entre Cafés Colombianos, published with their permission.',
    },
  },
  es: {
    nav: 'Reseñas',
    eyebrow: 'Reseñas de clientes',
    title: 'Lo que dicen nuestros clientes',
    lead: 'Cómo califican importadores, tostadores y marcas nuestro servicio, el sabor y la calidad del grano. Cada reseña es real, se publica con permiso del cliente y va firmada con sus iniciales.',
    note: 'Publicadas con el permiso por escrito de cada cliente. Texto original; las traducciones van marcadas.',
    translated: 'Traducido',
    showOriginal: 'Ver original',
    ratings: { service: 'Servicio', flavor: 'Sabor', quality: 'Calidad del grano', outOf: 'de 5' },
    ctaTitle: '¿Quiere ser el próximo?',
    ctaText: 'Cuéntenos qué necesita y le enviamos precio, muestras y la opción de envío para su país.',
    ctaButton: 'Pedir cotización',
    meta: {
      title: 'Reseñas de clientes — Importadores y tostadores de café colombiano | Entre Cafés Colombianos',
      description:
        'Reseñas reales de importadores, tostadores y marcas que compran café colombiano verde y tostado a Entre Cafés Colombianos, publicadas con su permiso.',
    },
  },
  nl: {
    nav: 'Klantervaringen',
    eyebrow: 'Ervaringen van klanten',
    title: 'Wat onze klanten zeggen',
    lead: 'Hoe importeurs, branders en merken onze service, de smaak en de kwaliteit van de bonen beoordelen. Elke ervaring is echt, gepubliceerd met toestemming van de klant en ondertekend met initialen.',
    note: 'Gepubliceerd met schriftelijke toestemming van elke klant. Originele tekst; vertalingen zijn aangegeven.',
    translated: 'Vertaald',
    showOriginal: 'Origineel bekijken',
    ratings: { service: 'Service', flavor: 'Smaak', quality: 'Kwaliteit van de bonen', outOf: 'van 5' },
    ctaTitle: 'Wilt u de volgende zijn?',
    ctaText: 'Vertel ons wat u nodig hebt en wij sturen prijs, monsters en de verzendoptie voor uw land.',
    ctaButton: 'Offerte aanvragen',
    meta: {
      title: 'Klantervaringen — Importeurs en branders van Colombiaanse koffie | Entre Cafés Colombianos',
      description:
        'Echte ervaringen van importeurs, branders en merken die Colombiaanse groene en gebrande koffie kopen bij Entre Cafés Colombianos, gepubliceerd met hun toestemming.',
    },
  },
  de: {
    nav: 'Kundenstimmen',
    eyebrow: 'Kundenstimmen',
    title: 'Was unsere Kunden sagen',
    lead: 'Wie Importeure, Röstereien und Marken unseren Service, den Geschmack und die Qualität der Bohnen bewerten. Jede Bewertung ist echt, mit Erlaubnis des Kunden veröffentlicht und mit seinen Initialen gezeichnet.',
    note: 'Mit schriftlicher Erlaubnis jedes Kunden veröffentlicht. Originalwortlaut; Übersetzungen sind gekennzeichnet.',
    translated: 'Übersetzt',
    showOriginal: 'Original anzeigen',
    ratings: { service: 'Service', flavor: 'Geschmack', quality: 'Bohnenqualität', outOf: 'von 5' },
    ctaTitle: 'Möchten Sie der Nächste sein?',
    ctaText: 'Sagen Sie uns, was Sie brauchen, und wir senden Ihnen Preis, Muster und die Versandoption für Ihr Land.',
    ctaButton: 'Angebot anfragen',
    meta: {
      title: 'Kundenstimmen — Importeure und Röstereien von kolumbianischem Kaffee | Entre Cafés Colombianos',
      description:
        'Echte Bewertungen von Importeuren, Röstereien und Marken, die kolumbianischen Roh- und Röstkaffee bei Entre Cafés Colombianos kaufen, mit ihrer Erlaubnis veröffentlicht.',
    },
  },
  fr: {
    nav: 'Avis clients',
    eyebrow: 'Avis clients',
    title: 'Ce que disent nos clients',
    lead: 'Comment importateurs, torréfacteurs et marques notent notre service, la saveur et la qualité du grain. Chaque avis est réel, publié avec l’autorisation du client et signé de ses initiales.',
    note: 'Publiés avec l’autorisation écrite de chaque client. Texte original ; les traductions sont signalées.',
    translated: 'Traduit',
    showOriginal: 'Voir l’original',
    ratings: { service: 'Service', flavor: 'Saveur', quality: 'Qualité du grain', outOf: 'sur 5' },
    ctaTitle: 'Vous voulez être le prochain ?',
    ctaText: 'Dites-nous ce dont vous avez besoin et nous vous enverrons le prix, des échantillons et l’option d’expédition pour votre pays.',
    ctaButton: 'Demander un devis',
    meta: {
      title: 'Avis clients — Importateurs et torréfacteurs de café colombien | Entre Cafés Colombianos',
      description:
        'Avis réels d’importateurs, de torréfacteurs et de marques qui achètent du café vert et torréfié colombien à Entre Cafés Colombianos, publiés avec leur autorisation.',
    },
  },
  sv: {
    nav: 'Kundomdömen',
    eyebrow: 'Kundomdömen',
    title: 'Vad våra kunder säger',
    lead: 'Hur importörer, rosterier och varumärken betygsätter vår service, smaken och bönornas kvalitet. Varje omdöme är äkta, publiceras med kundens tillstånd och undertecknas med initialer.',
    note: 'Publicerade med varje kunds skriftliga tillstånd. Originaltext; översättningar är markerade.',
    translated: 'Översatt',
    showOriginal: 'Visa original',
    ratings: { service: 'Service', flavor: 'Smak', quality: 'Bönkvalitet', outOf: 'av 5' },
    ctaTitle: 'Vill du bli nästa?',
    ctaText: 'Berätta vad du behöver så skickar vi pris, prover och fraktalternativet för ditt land.',
    ctaButton: 'Begär offert',
    meta: {
      title: 'Kundomdömen — Importörer och rosterier av colombianskt kaffe | Entre Cafés Colombianos',
      description:
        'Äkta omdömen från importörer, rosterier och varumärken som köper colombianskt råkaffe och rostat kaffe av Entre Cafés Colombianos, publicerade med deras tillstånd.',
    },
  },
  ar: {
    nav: 'آراء العملاء',
    eyebrow: 'آراء العملاء',
    title: 'ماذا يقول عملاؤنا',
    lead: 'كيف يقيّم المستوردون والمحامص والعلامات التجارية خدمتنا ونكهة البن وجودة الحبوب. كل رأي حقيقي، يُنشر بإذن العميل ويُوقَّع بالأحرف الأولى من اسمه.',
    note: 'تُنشر بإذن كتابي من كل عميل. النص الأصلي؛ والترجمات مُشار إليها.',
    translated: 'مترجم',
    showOriginal: 'عرض النص الأصلي',
    ratings: { service: 'الخدمة', flavor: 'النكهة', quality: 'جودة الحبوب', outOf: 'من 5' },
    ctaTitle: 'هل تريدون أن تكونوا التالين؟',
    ctaText: 'أخبرونا بما تحتاجون وسنرسل لكم السعر والعينات وخيار الشحن المناسب لبلدكم.',
    ctaButton: 'اطلبوا عرض سعر',
    meta: {
      title: 'آراء العملاء — مستوردو ومحامص البن الكولومبي | Entre Cafés Colombianos',
      description:
        'آراء حقيقية من مستوردين ومحامص وعلامات تجارية تشتري البن الكولومبي الأخضر والمحمّص من Entre Cafés Colombianos، منشورة بإذنهم.',
    },
  },
};

REVIEWS_TEXT.ar = isolateArabic(REVIEWS_TEXT.ar);
