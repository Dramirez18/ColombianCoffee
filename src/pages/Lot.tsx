import { ChevronRight, ClipboardList, Info } from 'lucide-react';
import { Language, Tab } from '../types';
import { content } from '../content';
import { pathFor } from '../router';
import Link from '../components/Link';
import { ContactButtons } from '../components/ui';
import { ltr } from '../bidi';
import {
  LotId,
  LOTS,
  LOTS_TEXT,
  lotById,
  lotTab,
  lotIntro,
  processLabel,
  fermentationLabel,
  altitudeLabel,
  noteLabels,
} from '../lots';

interface Props {
  lang: Language;
  navigate: (tab: Tab) => void;
  id: LotId;
}

const capitalize = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);

/** One page per specialty lot: description, data sheet, cup notes and a call to action. */
export default function Lot({ lang, navigate, id }: Props) {
  const t = LOTS_TEXT[lang];
  const c = content(lang);
  const lot = lotById(id);
  const L = t.labels;
  const rows: [string, string][] = [
    [L.region, L.regionValue],
    [L.altitude, altitudeLabel(lot.altitude, lang)],
    [L.process, processLabel(lot, lang)],
    [L.fermentation, capitalize(fermentationLabel(lot, lang))],
    [L.score, ltr(lot.score)],
    [L.notes, noteLabels(lot, lang).join(lang === 'ar' ? '، ' : ', ')],
    [L.format, L.formatValue],
    [L.leadTime, L.leadTimeValue],
    [L.availability, L.availabilityValue],
  ];
  const others = LOTS.filter((l) => l.id !== id);

  return (
    <section className="py-16 lg:py-20">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <nav aria-label="Breadcrumb" className="text-xs text-coffee-500 mb-6">
          <ol className="flex flex-wrap items-center gap-1">
            <li>
              <Link tab="home" lang={lang} navigate={navigate} className="hover:text-gold-500">{t.home}</Link>
            </li>
            <li aria-hidden="true"><ChevronRight className="w-3 h-3 rtl:rotate-180" /></li>
            <li>
              <Link tab="lots" lang={lang} navigate={navigate} className="hover:text-gold-500">{t.nav}</Link>
            </li>
            <li aria-hidden="true"><ChevronRight className="w-3 h-3 rtl:rotate-180" /></li>
            <li aria-current="page" className="text-coffee-700">{lot.name}</li>
          </ol>
        </nav>

        <p className="text-xs uppercase tracking-[0.3em] text-gold-500 font-semibold mb-2">{t.subtitle(lot.score)}</p>
        <h1 className="text-4xl md:text-5xl font-display font-bold text-coffee-900 mb-5">{lot.name}</h1>
        <p className="text-lg text-coffee-700 leading-relaxed mb-8">{lotIntro(lot, lang)}</p>

        <ul className="flex flex-wrap gap-2 mb-8">
          {noteLabels(lot, lang).map((n) => (
            <li key={n} className="text-sm bg-gold-300/40 text-coffee-800 rounded-full px-3 py-1">{n}</li>
          ))}
        </ul>

        <dl className="bg-white rounded-2xl shadow-md divide-y divide-coffee-100 mb-6">
          {rows.map(([label, value]) => (
            <div key={label} className="grid grid-cols-1 sm:grid-cols-[12rem_1fr] gap-1 sm:gap-4 px-5 py-3 text-sm">
              <dt className="font-semibold text-coffee-900">{label}</dt>
              <dd className="text-coffee-700">{value}</dd>
            </div>
          ))}
        </dl>

        <p className="flex items-start gap-2 text-sm text-coffee-600 mb-10">
          <Info className="w-4 h-4 text-gold-500 shrink-0 mt-0.5" aria-hidden="true" />
          <span>{t.roastedOnly}</span>
        </p>

        <div className="bg-coffee-50 rounded-2xl p-6 text-center mb-14">
          <a
            href={`${pathFor('contact', lang)}?lot=${lot.id}`}
            className="inline-flex items-center justify-center gap-2 bg-gold-500 hover:bg-gold-400 text-coffee-900 px-6 py-3 rounded-full text-sm font-semibold transition-colors shadow-md mb-4"
          >
            <ClipboardList className="w-4 h-4" aria-hidden="true" />
            {t.requestQuote}
          </a>
          <ContactButtons
            whatsappLabel={c.common.whatsapp}
            emailLabel={c.common.email}
            message={t.formMessage.replace('{lot}', lot.name)}
          />
        </div>

        <h2 className="font-display text-2xl font-bold text-coffee-900 mb-4">{t.otherLots}</h2>
        <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-6">
          {others.map((o) => (
            <li key={o.id}>
              <Link
                tab={lotTab(o.id)}
                lang={lang}
                navigate={navigate}
                className="flex items-center justify-between gap-3 bg-white rounded-xl shadow-sm px-4 py-3 text-sm hover:shadow-md transition-shadow"
              >
                <span className="font-semibold text-coffee-900">{o.name}</span>
                <span className="text-coffee-500" dir="ltr">SCA {o.score}</span>
              </Link>
            </li>
          ))}
        </ul>
        <Link tab="lots" lang={lang} navigate={navigate} className="text-sm font-semibold text-gold-500 hover:text-gold-400">
          {t.allLots}
        </Link>
      </div>
    </section>
  );
}
