import { ArrowRight, Mountain, Award, Info } from 'lucide-react';
import { Language, Tab } from '../types';
import { PageHeader } from '../components/ui';
import Link from '../components/Link';
import { LOTS, LOTS_TEXT, lotTab, processLabel, noteLabels, altitudeLabel } from '../lots';

interface Props {
  lang: Language;
  navigate: (tab: Tab) => void;
}

/** Hub of the specialty lots: one card per coffee, each linking to its own page. */
export default function Lots({ lang, navigate }: Props) {
  const t = LOTS_TEXT[lang];
  return (
    <section className="py-20 lg:py-24">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <PageHeader eyebrow={t.eyebrow} title={t.hubTitle} lead={t.hubLead} />

        <p className="flex items-start justify-center gap-2 text-sm text-coffee-600 mb-10 max-w-3xl mx-auto text-center">
          <Info className="w-4 h-4 text-gold-500 shrink-0 mt-0.5" aria-hidden="true" />
          <span>{t.roastedOnly}</span>
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {LOTS.map((lot) => (
            <article key={lot.id} className="bg-white rounded-2xl shadow-md p-6 flex flex-col">
              <h2 className="font-display text-xl font-bold text-coffee-900">
                <Link tab={lotTab(lot.id)} lang={lang} navigate={navigate} className="hover:text-gold-500 transition-colors">
                  {lot.name}
                </Link>
              </h2>
              <p className="text-sm text-coffee-600 mt-1">{processLabel(lot, lang)}</p>
              <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-coffee-500 mt-3">
                <span className="flex items-center gap-1">
                  <Award className="w-3.5 h-3.5 text-gold-500" aria-hidden="true" />
                  SCA <span dir="ltr">{lot.score}</span>
                </span>
                <span className="flex items-center gap-1">
                  <Mountain className="w-3.5 h-3.5 text-gold-500" aria-hidden="true" />
                  {altitudeLabel(lot.altitude, lang)}
                </span>
              </div>
              <ul className="flex flex-wrap gap-1.5 mt-4 flex-1 content-start">
                {noteLabels(lot, lang).map((n) => (
                  <li key={n} className="text-xs bg-coffee-50 text-coffee-700 rounded-full px-2.5 py-1">
                    {n}
                  </li>
                ))}
              </ul>
              <Link
                tab={lotTab(lot.id)}
                lang={lang}
                navigate={navigate}
                className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-gold-500 hover:text-gold-400"
              >
                {t.viewLot}
                <ArrowRight className="w-4 h-4 rtl:rotate-180" aria-hidden="true" />
              </Link>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
