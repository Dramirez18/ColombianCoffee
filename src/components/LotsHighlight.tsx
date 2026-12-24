import { Language, Tab } from '../types';
import Link from './Link';
import LotCard from './LotCard';
import { FEATURED_LOTS, LOTS, LOTS_TEXT, lotById } from '../lots';

interface Props {
  lang: Language;
  navigate: (tab: Tab) => void;
  /** Coloured band, to separate it from a plain section above. */
  tinted?: boolean;
}

/** Home page: three specialty lots and the way to the other six. */
export default function LotsHighlight({ lang, navigate, tinted = false }: Props) {
  const t = LOTS_TEXT[lang];
  return (
    <section className={`py-16 lg:py-20 ${tinted ? 'bg-coffee-50' : ''}`}>
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-10 lg:mb-12">
          <h2 className="text-3xl md:text-4xl font-display font-bold text-coffee-900 mb-4 leading-tight text-balance">{t.hubTitle}</h2>
          <p className="text-coffee-600 max-w-2xl mx-auto text-base md:text-lg">{t.hubLead}</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {FEATURED_LOTS.map((id) => (
            <LotCard key={id} lot={lotById(id)} lang={lang} navigate={navigate} heading="h3" />
          ))}
        </div>

        <div className="text-center mt-10">
          <Link
            tab="lots"
            lang={lang}
            navigate={navigate}
            className="inline-flex items-center justify-center bg-coffee-700 hover:bg-coffee-600 text-white px-8 py-3.5 rounded-full font-semibold transition-[background-color,box-shadow] hover:shadow-lg"
          >
            {t.allLots} ({LOTS.length})
          </Link>
        </div>
      </div>
    </section>
  );
}
