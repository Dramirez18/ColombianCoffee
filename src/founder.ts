import type { Language } from './types';

/**
 * The founder, shown with his photo on About (full card), Contact (address card) and the home call to
 * action, so buyers see who they deal with. Photos have no metadata (no EXIF/GPS).
 *
 * The bio only repeats facts already published on the About page (founded in Bogotá in 2026, one person
 * handling quotes, samples, export documents and shipping, English and Spanish). No regions here: the
 * origin wording is decided elsewhere on the site.
 */
export const FOUNDER_PHOTO = {
  portrait: '/team/david-ramirez-retrato.webp',
  avatar: '/team/david-ramirez-avatar.webp',
};

export interface FounderText {
  /** Eyebrow of the About card. */
  title: string;
  role: string;
  bio: string;
  /** Line next to the photo in the home call to action. */
  talkDirect: string;
  alt: string;
}

export const FOUNDER_TEXT: Record<Language, FounderText> = {
  en: {
    title: 'Who you will be dealing with',
    role: 'Founder · Export manager',
    bio: 'I founded Entre Cafés Colombianos in Bogotá in 2026 and I handle every order myself: quotes, samples, export documents and shipping. When you write to us, you talk directly to me, in English or Spanish.',
    talkDirect: 'You talk directly with the founder',
    alt: 'David Leonardo Ramírez Contreras, founder and export manager of Entre Cafés Colombianos',
  },
  es: {
    title: 'Con quién va a tratar',
    role: 'Fundador · Gerente de exportaciones',
    bio: 'Fundé Entre Cafés Colombianos en Bogotá en 2026 y atiendo personalmente cada pedido: cotización, muestras, documentos de exportación y envío. Cuando nos escribe, habla directamente conmigo, en español o en inglés.',
    talkDirect: 'Habla directamente con el fundador',
    alt: 'David Leonardo Ramírez Contreras, fundador y gerente de exportaciones de Entre Cafés Colombianos',
  },
  nl: {
    title: 'Met wie u te maken hebt',
    role: 'Oprichter · Exportmanager',
    bio: 'Ik heb Entre Cafés Colombianos in 2026 in Bogotá opgericht en behandel elke bestelling zelf: offerte, monsters, exportdocumenten en verzending. Als u ons schrijft, spreekt u rechtstreeks met mij, in het Engels of Spaans.',
    talkDirect: 'U spreekt rechtstreeks met de oprichter',
    alt: 'David Leonardo Ramírez Contreras, oprichter en exportmanager van Entre Cafés Colombianos',
  },
  de: {
    title: 'Mit wem Sie es zu tun haben',
    role: 'Gründer · Exportleiter',
    bio: 'Ich habe Entre Cafés Colombianos 2026 in Bogotá gegründet und betreue jede Bestellung persönlich: Angebot, Muster, Exportdokumente und Versand. Wenn Sie uns schreiben, sprechen Sie direkt mit mir, auf Englisch oder Spanisch.',
    talkDirect: 'Sie sprechen direkt mit dem Gründer',
    alt: 'David Leonardo Ramírez Contreras, Gründer und Exportleiter von Entre Cafés Colombianos',
  },
  fr: {
    title: 'Votre interlocuteur',
    role: 'Fondateur · Responsable export',
    bio: 'J’ai fondé Entre Cafés Colombianos à Bogotá en 2026 et je m’occupe personnellement de chaque commande : devis, échantillons, documents d’exportation et expédition. Quand vous nous écrivez, vous parlez directement avec moi, en anglais ou en espagnol.',
    talkDirect: 'Vous parlez directement avec le fondateur',
    alt: 'David Leonardo Ramírez Contreras, fondateur et responsable export d’Entre Cafés Colombianos',
  },
  sv: {
    title: 'Vem du har att göra med',
    role: 'Grundare · Exportchef',
    bio: 'Jag grundade Entre Cafés Colombianos i Bogotá 2026 och sköter varje beställning själv: offert, prover, exportdokument och frakt. När du skriver till oss pratar du direkt med mig, på engelska eller spanska.',
    talkDirect: 'Du pratar direkt med grundaren',
    alt: 'David Leonardo Ramírez Contreras, grundare och exportchef på Entre Cafés Colombianos',
  },
  ar: {
    title: 'مع من ستتعاملون',
    role: 'المؤسس · مدير التصدير',
    bio: 'أسستُ Entre Cafés Colombianos في بوغوتا عام 2026، وأتولى كل طلب بنفسي: عرض السعر والعينات ومستندات التصدير والشحن. عندما تراسلوننا، تتحدثون معي مباشرة بالإنجليزية أو الإسبانية.',
    talkDirect: 'تتحدثون مباشرة مع المؤسس',
    alt: 'ديفيد ليوناردو راميريز كونتريراس، مؤسس Entre Cafés Colombianos ومدير التصدير فيها',
  },
};
