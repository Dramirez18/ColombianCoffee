import { Info } from 'lucide-react';
import { Language, Tab } from '../types';
import { PageHeader } from '../components/ui';
import LotCard from '../components/LotCard';
import { LOTS, LOTS_TEXT } from '../lots';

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
            <LotCard key={lot.id} lot={lot} lang={lang} navigate={navigate} />
          ))}
        </div>
      </div>
    </section>
  );
}
