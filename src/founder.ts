import type { Language } from './types';
import { isolateArabic } from './bidi';

/**
 * The founder, shown with his photo on About (full card), Contact (address card) and the home call to
 * action, so buyers see who they deal with. Photos have no metadata (no EXIF/GPS).
 *
 * Every statement comes from David himself or from his CV (environmental engineer, Universidad EAN;
 * training in ISO 9001 and ISO 14001). Two rules when editing:
 * - ISO 9001/14001 are HIS training, not a certification of the business: never write "certified".
 * - No growing regions here: the origin wording is decided elsewhere on the site.
 */

/** Update once a year; all 7 languages read it from here. */
export const FOUNDER_AGE = 30;

/**
 * David's own LinkedIn profile. Keep the full address with its id: the short ones
 * (/in/david-ramirez-contreras) belong to a different person with the same name.
 *
 * `null` hides the link everywhere (About, Contact and structured data). It stays hidden until the
 * profile mentions the coffee business: today it presents him as a developer looking for remote work,
 * which would confuse a buyer about to pay in advance. To show it: FOUNDER_LINKEDIN = LINKEDIN_URL.
 */
export const LINKEDIN_URL = 'https://www.linkedin.com/in/david-ram%C3%ADrez-contreras-093bb517b/';
export const FOUNDER_LINKEDIN: string | null = null;

export const FOUNDER_PHOTO = {
  portrait: '/team/david-ramirez-retrato.webp',
  avatar: '/team/david-ramirez-avatar.webp',
};

export interface FounderText {
  /** Eyebrow of the About card. */
  title: string;
  role: string;
  /** Paragraphs in first person: who he is and how he works. */
  bio: string[];
  /** Quick profile under the photo. */
  facts: { label: string; value: string }[];
  /** City and country, as shown on the contact card and the footer. */
  location: string;
  /** Line next to the photo in the home call to action. */
  talkDirect: string;
  alt: string;
}

export const FOUNDER_TEXT: Record<Language, FounderText> = {
  en: {
    title: 'Who you will be dealing with',
    role: 'Environmental engineer · Founder and exporter',
    bio: [
      `I am David Ramírez, an environmental engineer. I am ${FOUNDER_AGE} and I founded Entre Cafés Colombianos in Bogotá in 2026 to export Colombian coffee directly to the people who roast and distribute it.`,
      'I handle every order myself: quotes, samples, export documents and shipping. When you write to us, you talk directly to me, in English or Spanish.',
    ],
    facts: [
      { label: 'Profession', value: 'Environmental engineer, Universidad EAN (Bogotá)' },
      { label: 'Age', value: `${FOUNDER_AGE}` },
      { label: 'Training', value: 'Quality and environmental management systems (ISO 9001 and ISO 14001)' },
      { label: 'Languages', value: 'Spanish and English' },
      { label: 'Based in', value: 'Bogotá, Colombia' },
    ],
    location: 'Bogotá, Colombia',
    talkDirect: 'You talk directly with the founder',
    alt: 'David Leonardo Ramírez Contreras, environmental engineer and founder of Entre Cafés Colombianos',
  },
  es: {
    title: 'Con quién va a tratar',
    role: 'Ingeniero ambiental · Fundador y exportador',
    bio: [
      `Soy David Ramírez, ingeniero ambiental. Tengo ${FOUNDER_AGE} años y fundé Entre Cafés Colombianos en Bogotá en 2026 para exportar café colombiano directamente a quienes lo tuestan y lo distribuyen.`,
      'Atiendo personalmente cada pedido: cotización, muestras, documentos de exportación y envío. Cuando nos escribe, habla directamente conmigo, en español o en inglés.',
    ],
    facts: [
      { label: 'Profesión', value: 'Ingeniero ambiental, Universidad EAN (Bogotá)' },
      { label: 'Edad', value: `${FOUNDER_AGE} años` },
      { label: 'Formación', value: 'Sistemas de gestión de calidad y ambiental (ISO 9001 e ISO 14001)' },
      { label: 'Idiomas', value: 'Español e inglés' },
      { label: 'Ubicación', value: 'Bogotá, Colombia' },
    ],
    location: 'Bogotá, Colombia',
    talkDirect: 'Habla directamente con el fundador',
    alt: 'David Leonardo Ramírez Contreras, ingeniero ambiental y fundador de Entre Cafés Colombianos',
  },
  nl: {
    title: 'Met wie u te maken hebt',
    role: 'Milieu-ingenieur · Oprichter en exporteur',
    bio: [
      `Ik ben David Ramírez, milieu-ingenieur. Ik ben ${FOUNDER_AGE} jaar en heb Entre Cafés Colombianos in 2026 in Bogotá opgericht om Colombiaanse koffie rechtstreeks te exporteren naar wie hem brandt en distribueert.`,
      'Ik behandel elke bestelling zelf: offerte, monsters, exportdocumenten en verzending. Als u ons schrijft, spreekt u rechtstreeks met mij, in het Engels of Spaans.',
    ],
    facts: [
      { label: 'Beroep', value: 'Milieu-ingenieur, Universidad EAN (Bogotá)' },
      { label: 'Leeftijd', value: `${FOUNDER_AGE} jaar` },
      { label: 'Opleiding', value: 'Kwaliteits- en milieumanagementsystemen (ISO 9001 en ISO 14001)' },
      { label: 'Talen', value: 'Spaans en Engels' },
      { label: 'Gevestigd in', value: 'Bogotá, Colombia' },
    ],
    location: 'Bogotá, Colombia',
    talkDirect: 'U spreekt rechtstreeks met de oprichter',
    alt: 'David Leonardo Ramírez Contreras, milieu-ingenieur en oprichter van Entre Cafés Colombianos',
  },
  de: {
    title: 'Mit wem Sie es zu tun haben',
    role: 'Umweltingenieur · Gründer und Exporteur',
    bio: [
      `Ich bin David Ramírez, Umweltingenieur. Ich bin ${FOUNDER_AGE} Jahre alt und habe Entre Cafés Colombianos 2026 in Bogotá gegründet, um kolumbianischen Kaffee direkt an diejenigen zu exportieren, die ihn rösten und vertreiben.`,
      'Ich betreue jede Bestellung persönlich: Angebot, Muster, Exportdokumente und Versand. Wenn Sie uns schreiben, sprechen Sie direkt mit mir, auf Englisch oder Spanisch.',
    ],
    facts: [
      { label: 'Beruf', value: 'Umweltingenieur, Universidad EAN (Bogotá)' },
      { label: 'Alter', value: `${FOUNDER_AGE} Jahre` },
      { label: 'Weiterbildung', value: 'Qualitäts- und Umweltmanagementsysteme (ISO 9001 und ISO 14001)' },
      { label: 'Sprachen', value: 'Spanisch und Englisch' },
      { label: 'Standort', value: 'Bogotá, Kolumbien' },
    ],
    location: 'Bogotá, Kolumbien',
    talkDirect: 'Sie sprechen direkt mit dem Gründer',
    alt: 'David Leonardo Ramírez Contreras, Umweltingenieur und Gründer von Entre Cafés Colombianos',
  },
  fr: {
    title: 'Votre interlocuteur',
    role: 'Ingénieur en environnement · Fondateur et exportateur',
    bio: [
      `Je suis David Ramírez, ingénieur en environnement. J’ai ${FOUNDER_AGE} ans et j’ai fondé Entre Cafés Colombianos à Bogotá en 2026 pour exporter le café colombien directement à ceux qui le torréfient et le distribuent.`,
      'Je m’occupe personnellement de chaque commande : devis, échantillons, documents d’exportation et expédition. Quand vous nous écrivez, vous parlez directement avec moi, en anglais ou en espagnol.',
    ],
    facts: [
      { label: 'Profession', value: 'Ingénieur en environnement, Universidad EAN (Bogotá)' },
      { label: 'Âge', value: `${FOUNDER_AGE} ans` },
      { label: 'Formation', value: 'Systèmes de management de la qualité et de l’environnement (ISO 9001 et ISO 14001)' },
      { label: 'Langues', value: 'Espagnol et anglais' },
      { label: 'Basé à', value: 'Bogotá, Colombie' },
    ],
    location: 'Bogotá, Colombie',
    talkDirect: 'Vous parlez directement avec le fondateur',
    alt: 'David Leonardo Ramírez Contreras, ingénieur en environnement et fondateur d’Entre Cafés Colombianos',
  },
  sv: {
    title: 'Vem du har att göra med',
    role: 'Miljöingenjör · Grundare och exportör',
    bio: [
      `Jag heter David Ramírez och är miljöingenjör. Jag är ${FOUNDER_AGE} år och grundade Entre Cafés Colombianos i Bogotá 2026 för att exportera colombianskt kaffe direkt till dem som rostar och distribuerar det.`,
      'Jag sköter varje beställning själv: offert, prover, exportdokument och frakt. När du skriver till oss pratar du direkt med mig, på engelska eller spanska.',
    ],
    facts: [
      { label: 'Yrke', value: 'Miljöingenjör, Universidad EAN (Bogotá)' },
      { label: 'Ålder', value: `${FOUNDER_AGE} år` },
      { label: 'Utbildning', value: 'Kvalitets- och miljöledningssystem (ISO 9001 och ISO 14001)' },
      { label: 'Språk', value: 'Spanska och engelska' },
      { label: 'Baserad i', value: 'Bogotá, Colombia' },
    ],
    location: 'Bogotá, Colombia',
    talkDirect: 'Du pratar direkt med grundaren',
    alt: 'David Leonardo Ramírez Contreras, miljöingenjör och grundare av Entre Cafés Colombianos',
  },
  ar: {
    title: 'مع من ستتعاملون',
    role: 'مهندس بيئي · مؤسس ومُصدِّر',
    bio: [
      `أنا ديفيد راميريز، مهندس بيئي. عمري ${FOUNDER_AGE} عامًا، وأسستُ Entre Cafés Colombianos في بوغوتا عام 2026 لتصدير البن الكولومبي مباشرةً إلى من يحمّصونه ويوزّعونه.`,
      'أتولى كل طلب بنفسي: عرض السعر والعينات ومستندات التصدير والشحن. عندما تراسلوننا، تتحدثون معي مباشرة بالإنجليزية أو الإسبانية.',
    ],
    facts: [
      { label: 'المهنة', value: 'مهندس بيئي، Universidad EAN (بوغوتا)' },
      { label: 'العمر', value: `${FOUNDER_AGE} عامًا` },
      { label: 'التدريب', value: 'أنظمة إدارة الجودة والبيئة (⁦ISO 9001⁩ و⁦ISO 14001⁩)' },
      { label: 'اللغات', value: 'الإسبانية والإنجليزية' },
      { label: 'المقر', value: 'بوغوتا، كولومبيا' },
    ],
    location: 'بوغوتا، كولومبيا',
    talkDirect: 'تتحدثون مباشرة مع المؤسس',
    alt: 'ديفيد ليوناردو راميريز كونتريراس، مهندس بيئي ومؤسس Entre Cafés Colombianos',
  },
};

FOUNDER_TEXT.ar = isolateArabic(FOUNDER_TEXT.ar);
