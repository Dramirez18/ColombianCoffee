import type { Language } from './types';
// Type-only: the content files import REVIEWS_TEXT from here, so a value import would be circular.
import type { PageMeta } from './content';

/**
 * Client reviews page.
 *
 * RULES (David, 5-Dec-2026):
 * - Only real reviews from real clients, in their own words. Never invent, merge or "improve" one;
 *   a translation is shown as a translation, with the original one click away.
 * - Each review needs the client's written permission (date and channel go in `permission`).
 * - The repository is PUBLIC: add a client's name, company or city only once they agreed to be
 *   published. Until then nothing about them goes in this file.
 * - No star ratings and no Review/AggregateRating structured data: Google ignores reviews a business
 *   publishes about itself and may flag them.
 *
 * The page, its menu entries and its URLs appear by themselves once REVIEWS has at least one entry.
 */
export interface Review {
  /** Anchor on the page, e.g. 'client-city'. */
  id: string;
  /** How the client wants to appear (full name or initials). */
  name: string;
  role?: string;
  company?: string;
  /** "City, Country" as the client wants it. */
  location: string;
  /** What they bought, in English (e.g. "Specialty green coffee · 60 kg by DHL"). */
  product: string;
  /** Month of the purchase or of the review, 'YYYY-MM'. */
  date: string;
  /** Exact words of the client. */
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
  //   id: 'client-city',
  //   name: 'Client name as they want it shown',
  //   company: 'Company (optional)',
  //   location: 'City, Country',
  //   product: 'What they bought, in English',
  //   date: '2026-12',
  //   quote: 'The exact words of the client.',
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
    lead: 'Words from importers, roasters and brands who have bought from us. Every review is real, published with the client’s permission and in their own words.',
    note: 'Published with each client’s written permission. Original wording; translations are marked.',
    translated: 'Translated',
    showOriginal: 'See original',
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
    lead: 'Palabras de importadores, tostadores y marcas que nos han comprado. Cada reseña es real, se publica con permiso del cliente y con sus propias palabras.',
    note: 'Publicadas con el permiso por escrito de cada cliente. Texto original; las traducciones van marcadas.',
    translated: 'Traducido',
    showOriginal: 'Ver original',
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
    lead: 'Woorden van importeurs, branders en merken die bij ons hebben gekocht. Elke ervaring is echt, gepubliceerd met toestemming van de klant en in zijn eigen woorden.',
    note: 'Gepubliceerd met schriftelijke toestemming van elke klant. Originele tekst; vertalingen zijn aangegeven.',
    translated: 'Vertaald',
    showOriginal: 'Origineel bekijken',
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
    lead: 'Worte von Importeuren, Röstereien und Marken, die bei uns gekauft haben. Jede Bewertung ist echt und wird mit Erlaubnis des Kunden in seinen eigenen Worten veröffentlicht.',
    note: 'Mit schriftlicher Erlaubnis jedes Kunden veröffentlicht. Originalwortlaut; Übersetzungen sind gekennzeichnet.',
    translated: 'Übersetzt',
    showOriginal: 'Original anzeigen',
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
    lead: 'Les mots d’importateurs, de torréfacteurs et de marques qui nous ont acheté du café. Chaque avis est réel, publié avec l’autorisation du client et dans ses propres mots.',
    note: 'Publiés avec l’autorisation écrite de chaque client. Texte original ; les traductions sont signalées.',
    translated: 'Traduit',
    showOriginal: 'Voir l’original',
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
    lead: 'Ord från importörer, rosterier och varumärken som har köpt av oss. Varje omdöme är äkta och publiceras med kundens tillstånd, med kundens egna ord.',
    note: 'Publicerade med varje kunds skriftliga tillstånd. Originaltext; översättningar är markerade.',
    translated: 'Översatt',
    showOriginal: 'Visa original',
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
    lead: 'كلمات من مستوردين ومحامص وعلامات تجارية اشترت منا. كل رأي حقيقي، يُنشر بإذن العميل وبكلماته الخاصة.',
    note: 'تُنشر بإذن كتابي من كل عميل. النص الأصلي؛ والترجمات مُشار إليها.',
    translated: 'مترجم',
    showOriginal: 'عرض النص الأصلي',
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
