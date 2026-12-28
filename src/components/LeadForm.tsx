import { ReactNode, useEffect, useMemo, useState } from 'react';
import { MessageCircle, Mail, Copy, Check, Ship, Package, Info } from 'lucide-react';
import { Language, Tab } from '../types';
import { COMPANY } from '../constants';
import { countClick } from '../analytics';
import { LOCALES } from '../locale';
import Link from './Link';
import { isLotId, lotById, LOTS_TEXT } from '../lots';
import { ltr } from '../bidi';
import {
  LEAD_FORM_TEXT,
  LEAD_COUNTRIES,
  GULF_FIRST,
  OTHER_COUNTRY,
  BUYER_TYPES,
  PRODUCTS,
  QUANTITIES,
  INCOTERMS,
  TIMELINES,
  COURIER_QUANTITIES,
  EMPTY_LEAD,
  LeadValues,
  validateLead,
  buildLeadMessage,
  leadSubject,
  countryName,
  portFor,
} from '../leadForm';

/** Anchor of the form on the Contact page (the home page links to it). */
export const LEAD_FORM_ID = 'quote-form';

const inputClass =
  'w-full rounded-lg border border-coffee-200 bg-white px-3 py-2.5 text-sm text-coffee-900 text-start placeholder:text-coffee-400 focus:outline-none focus:ring-2 focus:ring-gold-400 focus:border-gold-400 aria-[invalid=true]:border-red-500';

function Field({ id, label, error, required, children }: { id: string; label: string; error?: string; required?: boolean; children: ReactNode }) {
  return (
    <div>
      <label htmlFor={id} className="block text-sm font-medium text-coffee-800 mb-1">
        {label}
        {required && <span className="text-gold-500" aria-hidden="true"> *</span>}
      </label>
      {children}
      {error && (
        <p id={`${id}-error`} className="mt-1 text-xs text-red-600">
          {error}
        </p>
      )}
    </div>
  );
}

interface Props {
  lang: Language;
  navigate: (tab: Tab) => void;
}

export default function LeadForm({ lang, navigate }: Props) {
  const t = LEAD_FORM_TEXT[lang];
  const [v, setV] = useState<LeadValues>(EMPTY_LEAD);
  const [tried, setTried] = useState(false);
  const [sent, setSent] = useState<'whatsapp' | 'email' | null>(null);
  const [copied, setCopied] = useState(false);
  // Country names come from Intl.DisplayNames, which can differ between Node (pre-render) and the
  // browser: the list is filled only after mounting so the hydrated HTML always matches.
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  // Coming from a specialty-lot page (?lot=id): pre-select roasted coffee and name the lot in the message.
  useEffect(() => {
    const lot = new URLSearchParams(window.location.search).get('lot');
    if (!isLotId(lot)) return;
    const text = LOTS_TEXT[lang].formMessage.replace('{lot}', lotById(lot).name);
    setV((prev) => ({ ...prev, product: prev.product || 'roasted', message: prev.message || text }));
  }, [lang]);

  const countries = useMemo(() => {
    if (!mounted) return [];
    const locale = LOCALES[lang];
    const all = LEAD_COUNTRIES.map((code) => ({ code, name: countryName(code, lang, locale) })).sort((a, b) =>
      a.name.localeCompare(b.name, locale),
    );
    if (lang !== 'ar') return all;
    // Arabic form: the Gulf countries first, then the rest in alphabetical order.
    const first = GULF_FIRST.map((code) => all.find((c) => c.code === code)!);
    return [...first, ...all.filter((c) => !GULF_FIRST.includes(c.code))];
  }, [lang, mounted]);

  const errors = tried ? validateLead(v) : {};
  const set = <K extends keyof LeadValues>(key: K, value: LeadValues[K]) => {
    setV((prev) => ({ ...prev, [key]: value }));
    setSent(null);
    setCopied(false);
  };

  const portHint =
    v.quantity && v.country
      ? COURIER_QUANTITIES.includes(v.quantity)
        ? { icon: Package, text: t.port.courier }
        : { icon: Ship, text: t.port[portFor(v.country)] }
      : null;

  const ready = () => {
    setTried(true);
    return Object.keys(validateLead(v)).length === 0;
  };
  const message = () => buildLeadMessage(v, lang, window.location.pathname);

  const sendWhatsapp = () => {
    if (!ready()) return;
    window.open(`${COMPANY.contact.whatsappLink}?text=${encodeURIComponent(message())}`, '_blank', 'noopener,noreferrer');
    countClick('formulario');
    setSent('whatsapp');
  };
  const sendEmail = () => {
    if (!ready()) return;
    window.location.href = `mailto:${COMPANY.contact.email}?subject=${encodeURIComponent(leadSubject(v))}&body=${encodeURIComponent(message())}`;
    countClick('formulario');
    setSent('email');
  };
  const copy = async () => {
    if (!ready()) return;
    try {
      await navigator.clipboard.writeText(message());
      countClick('formulario');
      setCopied(true);
    } catch {
      setCopied(false);
    }
  };

  const err = (key: keyof typeof t.errors) => (errors[key] ? t.errors[key] : undefined);
  const invalid = (key: keyof typeof t.errors) => (errors[key] ? { 'aria-invalid': true, 'aria-describedby': `lead-${key}-error` } : {});
  const [consentBefore, consentAfter] = t.consent.split('{privacy}');

  const select = (
    id: string,
    key: 'buyerType' | 'product' | 'quantity' | 'incoterm' | 'timeline',
    options: readonly string[],
    labels: Record<string, string>,
    errorKey?: keyof typeof t.errors,
  ) => (
    <select
      id={id}
      className={inputClass}
      value={v[key]}
      onChange={(e) => set(key, e.target.value as LeadValues[typeof key])}
      {...(errorKey ? invalid(errorKey) : {})}
    >
      <option value="">{t.choose}</option>
      {options.map((o) => (
        <option key={o} value={o}>
          {labels[o]}
        </option>
      ))}
    </select>
  );

  return (
    <section id={LEAD_FORM_ID} className="bg-white rounded-2xl shadow-md p-6 md:p-8 mb-10 scroll-mt-24">
      <p className="text-gold-500 text-xs font-semibold uppercase tracking-wider mb-1">{t.eyebrow}</p>
      <h2 className="font-display text-2xl md:text-3xl font-bold text-coffee-900 mb-2">{t.title}</h2>
      <p className="text-sm text-coffee-600 mb-6">{t.lead}</p>

      <form
        noValidate
        onSubmit={(e) => {
          e.preventDefault();
          sendWhatsapp();
        }}
        className="space-y-4"
      >
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Field id="lead-name" label={t.name} required error={err('name')}>
            <input id="lead-name" className={inputClass} autoComplete="name" value={v.name} onChange={(e) => set('name', e.target.value)} {...invalid('name')} />
          </Field>
          <Field id="lead-company" label={t.company}>
            <input id="lead-company" className={inputClass} autoComplete="organization" value={v.company} onChange={(e) => set('company', e.target.value)} />
          </Field>
          <Field id="lead-email" label={t.email} error={err('contact')}>
            <input id="lead-email" type="email" className={inputClass} autoComplete="email" dir="ltr" value={v.email} onChange={(e) => set('email', e.target.value)} {...invalid('contact')} />
          </Field>
          <Field id="lead-whatsapp" label={t.whatsapp}>
            <input id="lead-whatsapp" type="tel" className={inputClass} autoComplete="tel" dir="ltr" value={v.whatsapp} onChange={(e) => set('whatsapp', e.target.value)} {...invalid('contact')} />
          </Field>
          <Field id="lead-country" label={t.country} required error={err('country')}>
            <select id="lead-country" className={inputClass} value={v.country} onChange={(e) => set('country', e.target.value)} {...invalid('country')}>
              <option value="">{t.countryPlaceholder}</option>
              {countries.map((c) => (
                <option key={c.code} value={c.code}>
                  {c.name}
                </option>
              ))}
              {mounted && <option value={OTHER_COUNTRY}>{t.otherCountry}</option>}
            </select>
          </Field>
          <Field id="lead-city" label={t.city}>
            <input id="lead-city" className={inputClass} value={v.city} onChange={(e) => set('city', e.target.value)} />
          </Field>
          <Field id="lead-buyer" label={t.buyerType}>
            {select('lead-buyer', 'buyerType', BUYER_TYPES, t.buyerTypes)}
          </Field>
          <Field id="lead-product" label={t.product} required error={err('product')}>
            {select('lead-product', 'product', PRODUCTS, t.products, 'product')}
          </Field>
          <Field id="lead-quantity" label={t.quantity} required error={err('quantity')}>
            {select('lead-quantity', 'quantity', QUANTITIES, t.quantities, 'quantity')}
          </Field>
          <Field id="lead-incoterm" label={t.incoterm}>
            {select('lead-incoterm', 'incoterm', INCOTERMS, t.incoterms)}
          </Field>
          <Field id="lead-timeline" label={t.timeline}>
            {select('lead-timeline', 'timeline', TIMELINES, t.timelines)}
          </Field>
        </div>

        {portHint && (
          <p className="flex items-start gap-2 rounded-lg bg-coffee-50 px-3 py-2 text-sm text-coffee-700" aria-live="polite">
            <portHint.icon className="w-4 h-4 text-gold-500 shrink-0 mt-0.5" />
            <span>{portHint.text}</span>
          </p>
        )}

        <Field id="lead-message" label={t.message}>
          <textarea id="lead-message" rows={4} className={inputClass} value={v.message} onChange={(e) => set('message', e.target.value)} />
        </Field>

        <div>
          <label className="flex items-start gap-2 text-sm text-coffee-700">
            <input
              type="checkbox"
              className="mt-1 h-4 w-4 accent-gold-500"
              checked={v.consent}
              onChange={(e) => set('consent', e.target.checked)}
              {...invalid('consent')}
            />
            <span>
              {consentBefore}
              <Link tab="privacy" lang={lang} navigate={navigate} className="underline text-coffee-900 hover:text-gold-500">
                {t.privacyLink}
              </Link>
              {consentAfter}
            </span>
          </label>
          {errors.consent && (
            <p id="lead-consent-error" className="mt-1 text-xs text-red-600">
              {t.errors.consent}
            </p>
          )}
        </div>

        <p className="flex items-start gap-2 text-xs text-coffee-500">
          <Info className="w-4 h-4 shrink-0" />
          <span>{t.terms}</span>
        </p>

        <div className="flex flex-col sm:flex-row flex-wrap gap-3">
          <button
            type="submit"
            className="inline-flex items-center justify-center gap-2 bg-green-600 hover:bg-green-500 text-white px-6 py-3 rounded-full text-sm font-semibold transition-colors shadow-md"
          >
            <MessageCircle className="w-4 h-4" />
            {t.sendWhatsapp}
          </button>
          <button
            type="button"
            onClick={sendEmail}
            className="inline-flex items-center justify-center gap-2 bg-coffee-800 hover:bg-coffee-700 text-white px-6 py-3 rounded-full text-sm font-semibold transition-colors shadow-md"
          >
            <Mail className="w-4 h-4 text-gold-400" />
            {t.sendEmail}
          </button>
          <button
            type="button"
            onClick={copy}
            className="inline-flex items-center justify-center gap-2 border border-coffee-300 text-coffee-800 hover:bg-coffee-50 px-5 py-3 rounded-full text-sm font-semibold transition-colors"
          >
            {copied ? <Check className="w-4 h-4 text-green-600" /> : <Copy className="w-4 h-4" />}
            {copied ? t.copied : t.copy}
          </button>
        </div>

        <p className="text-xs text-coffee-500" aria-live="polite">
          {sent
            ? t.sentNote
                .replace('{channel}', sent === 'whatsapp' ? t.channelWhatsapp : t.channelEmail)
                .replace('{email}', ltr(COMPANY.contact.email))
                .replace('{whatsapp}', ltr(COMPANY.contact.whatsapp))
            : t.nothingSent}
        </p>
      </form>
    </section>
  );
}
