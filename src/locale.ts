import { Language } from './types';
import { ltr } from './bidi';

/**
 * Every language of the site. English lives at the root, the others under
 * /<lang>/; all of them are fully translated and pre-rendered.
 */
export const LANGUAGES: Language[] = ['en', 'es', 'nl', 'de', 'fr', 'sv', 'ar'];

/** Languages written right to left: the page gets dir="rtl". */
export const RTL_LANGUAGES: Language[] = ['ar'];

export function dirFor(lang: Language): 'rtl' | 'ltr' {
  return RTL_LANGUAGES.includes(lang) ? 'rtl' : 'ltr';
}

/** Locale for numbers, money and dates (Spanish follows Colombian usage). */
export const LOCALES: Record<Language, string> = {
  en: 'en-US',
  es: 'es-CO',
  nl: 'nl-NL',
  de: 'de-DE',
  fr: 'fr-FR',
  sv: 'sv-SE',
  // Arabic with Latin digits: the usual choice for business documents in the Gulf.
  ar: 'ar-AE-u-nu-latn',
};

/**
 * US dollars in the visitor's locale. In Arabic the amount is isolated left to right: alone in a
 * right-to-left line, "318.80 US$" would be drawn as "$US 318.80".
 */
export function usd(lang: Language, amount: number): string {
  const text = new Intl.NumberFormat(LOCALES[lang], { style: 'currency', currency: 'USD', minimumFractionDigits: 2, maximumFractionDigits: 2 }).format(amount);
  return dirFor(lang) === 'rtl' ? ltr(text) : text;
}

/** Open Graph locale of each language. */
export const OG_LOCALES: Record<Language, string> = {
  en: 'en_US',
  es: 'es_CO',
  nl: 'nl_NL',
  de: 'de_DE',
  fr: 'fr_FR',
  sv: 'sv_SE',
  ar: 'ar_AE',
};

export function isLanguage(value: unknown): value is Language {
  return typeof value === 'string' && (LANGUAGES as string[]).includes(value);
}
