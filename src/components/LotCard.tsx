import { ArrowRight, Mountain, Award } from 'lucide-react';
import { Language, Tab } from '../types';
import Link from './Link';
import { Lot, LOTS_TEXT, lotTab, processLabel, noteLabels, altitudeLabel } from '../lots';

interface Props {
  lot: Lot;
  lang: Language;
  navigate: (tab: Tab) => void;
  /** Heading level of the coffee name: h2 on the lots page, h3 inside a section of another page. */
  heading?: 'h2' | 'h3';
}

/** One specialty lot: name, process, score, altitude, cup notes and a link to its own page. */
export default function LotCard({ lot, lang, navigate, heading: Heading = 'h2' }: Props) {
  const t = LOTS_TEXT[lang];
  return (
    <article className="bg-white rounded-2xl shadow-md p-6 flex flex-col">
      <Heading className="font-display text-xl font-bold text-coffee-900">
        <Link tab={lotTab(lot.id)} lang={lang} navigate={navigate} className="hover:text-gold-500 transition-colors">
          {lot.name}
        </Link>
      </Heading>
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
  );
}
