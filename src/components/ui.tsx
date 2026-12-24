import { ReactNode } from 'react';
import { MessageCircle, Mail } from 'lucide-react';
import { SpecRow } from '../content';
import { COMPANY } from '../constants';

/**
 * Latin-only fragment (phone number, e-mail, grade, score) inside a page that may be right to left:
 * kept left to right as one unit. `nowrap` keeps a phone number on one line.
 */
export function Ltr({ children, nowrap = false }: { children: ReactNode; nowrap?: boolean }) {
  return (
    <bdi dir="ltr" className={nowrap ? 'whitespace-nowrap' : undefined}>
      {children}
    </bdi>
  );
}

/** Trailing arrow of a link: it points the way the text reads (left on right-to-left pages). */
export function Arrow() {
  return (
    <span aria-hidden="true" className="inline-block rtl:-scale-x-100">
      →
    </span>
  );
}

/**
 * Centered page header used by every content page. The `eyebrow` prop is accepted for
 * compatibility but no longer rendered: the title and lead carry the facts themselves.
 */
export function PageHeader({ title, lead }: { eyebrow?: string; title: string; lead?: string }) {
  return (
    <div className="text-center mb-12 lg:mb-14">
      <h1 className="text-3xl md:text-5xl font-display font-bold text-coffee-900 mb-5 leading-tight text-balance">
        {title}
      </h1>
      {lead && (
        <p className="text-coffee-600 max-w-2xl mx-auto text-base md:text-lg leading-relaxed">{lead}</p>
      )}
    </div>
  );
}

export function SectionTitle({ children, sub }: { children: ReactNode; sub?: string }) {
  return (
    <div className="mb-6">
      <h2 className="text-2xl md:text-3xl font-display font-bold text-coffee-900">{children}</h2>
      {sub && <p className="text-coffee-500 mt-2 max-w-2xl">{sub}</p>}
    </div>
  );
}

/** Label / value rows as a definition list — readable by people and crawlers alike. */
export function SpecTable({ rows }: { rows: SpecRow[] }) {
  return (
    <dl className="bg-white rounded-2xl shadow-md overflow-hidden divide-y divide-coffee-100">
      {rows.map((row) => (
        <div key={row.label} className="grid grid-cols-1 sm:grid-cols-[200px_1fr] md:grid-cols-[240px_1fr] gap-1 sm:gap-6 px-5 sm:px-6 py-4">
          <dt className="text-xs uppercase tracking-wider text-coffee-500 font-semibold sm:pt-0.5">{row.label}</dt>
          <dd className="text-sm md:text-[15px] text-coffee-800 leading-relaxed m-0">{row.value}</dd>
        </div>
      ))}
    </dl>
  );
}

/** WhatsApp + email buttons with an optional prefilled message, email subject and body. */
export function ContactButtons({
  whatsappLabel,
  emailLabel,
  message,
  subject,
  body,
  dark = false,
}: {
  whatsappLabel: string;
  emailLabel: string;
  message?: string;
  subject?: string;
  body?: string;
  dark?: boolean;
}) {
  const wa = message
    ? `${COMPANY.contact.whatsappLink}?text=${encodeURIComponent(message)}`
    : COMPANY.contact.whatsappLink;
  const mailParams = [
    subject && `subject=${encodeURIComponent(subject)}`,
    body && `body=${encodeURIComponent(body)}`,
  ].filter(Boolean);
  const mail = `mailto:${COMPANY.contact.email}${mailParams.length ? `?${mailParams.join('&')}` : ''}`;
  return (
    <div className="flex flex-col sm:flex-row gap-3 justify-center">
      <a
        href={wa}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center justify-center gap-2 bg-green-600 hover:bg-green-500 text-white px-6 py-3 rounded-full text-sm font-semibold transition-colors shadow-md hover:shadow-lg"
      >
        <MessageCircle className="w-5 h-5" />
        <span>
          {whatsappLabel} <Ltr nowrap>{COMPANY.contact.whatsapp}</Ltr>
        </span>
      </a>
      <a
        href={mail}
        className={`inline-flex items-center justify-center gap-2 ${dark ? 'bg-gold-500 hover:bg-gold-400 text-coffee-900' : 'bg-coffee-800 hover:bg-coffee-700 text-white'} px-6 py-3 rounded-full text-sm font-semibold transition-colors shadow-md hover:shadow-lg`}
      >
        <Mail className="w-5 h-5" />
        <span>
          {emailLabel}: <Ltr>{COMPANY.contact.email}</Ltr>
        </span>
      </a>
    </div>
  );
}
