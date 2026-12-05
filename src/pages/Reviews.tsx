import { Quote, MapPin, Coffee, ShieldCheck, ClipboardList, Star } from 'lucide-react';
import { Language, Tab } from '../types';
import { PageHeader } from '../components/ui';
import Link from '../components/Link';
import { REVIEWS, REVIEWS_TEXT, Review } from '../reviews';

interface Props {
  lang: Language;
  navigate: (tab: Tab) => void;
}

/** 'YYYY-MM' → 'MM/YYYY' (no locale formatting, so the pre-rendered HTML and the browser always match). */
const monthYear = (date: string) => {
  const [y, m] = date.split('-');
  return m ? `${m}/${y}` : y;
};

/** Five stars, the first `score` filled (decorative: the number next to it is the accessible value). */
function Stars({ score }: { score: number }) {
  return (
    <span className="flex" aria-hidden="true">
      {[1, 2, 3, 4, 5].map((i) => (
        <Star key={i} className={`w-4 h-4 ${i <= score ? 'fill-gold-400 text-gold-400' : 'text-coffee-200'}`} />
      ))}
    </span>
  );
}

function ReviewCard({ review, lang }: { review: Review; lang: Language }) {
  const t = REVIEWS_TEXT[lang];
  const translation = review.quoteLang !== lang ? review.translations?.[lang] : undefined;
  const text = translation ?? review.quote;
  return (
    <figure id={review.id} className="bg-white rounded-2xl shadow-md p-6 flex flex-col scroll-mt-24">
      <Quote className="w-8 h-8 text-gold-400 mb-3" aria-hidden="true" />
      <blockquote className="text-coffee-800 leading-relaxed flex-1" lang={translation ? lang : review.quoteLang}>
        “{text}”
      </blockquote>
      {translation && (
        <details className="mt-3 text-xs text-coffee-500">
          <summary className="cursor-pointer select-none">
            {t.translated} · {t.showOriginal}
          </summary>
          <p className="mt-2 italic" lang={review.quoteLang}>
            “{review.quote}”
          </p>
        </details>
      )}
      <dl className="mt-5 space-y-1.5 text-sm">
        {(['service', 'flavor', 'quality'] as const).map((key) => (
          <div key={key} className="flex items-center justify-between gap-3">
            <dt className="text-coffee-600">{t.ratings[key]}</dt>
            <dd className="flex items-center gap-1.5">
              <Stars score={review.ratings[key]} />
              <span className="text-xs text-coffee-500" dir="ltr">
                {review.ratings[key]} {t.ratings.outOf}
              </span>
            </dd>
          </div>
        ))}
      </dl>
      <figcaption className="mt-5 pt-4 border-t border-coffee-100 text-sm">
        <p className="font-semibold text-coffee-900">{review.initials}</p>
        <p className="flex items-center gap-1.5 text-coffee-500 mt-1">
          {review.country && (
            <>
              <MapPin className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              <span>{review.country}</span>
              <span aria-hidden="true">·</span>
            </>
          )}
          <span dir="ltr">{monthYear(review.date)}</span>
        </p>
        <p className="flex items-center gap-1.5 text-coffee-500 mt-1">
          <Coffee className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
          <span>{review.product}</span>
        </p>
      </figcaption>
    </figure>
  );
}

export default function Reviews({ lang, navigate }: Props) {
  const t = REVIEWS_TEXT[lang];
  return (
    <section className="py-20 lg:py-24">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <PageHeader eyebrow={t.eyebrow} title={t.title} lead={t.lead} />

        <p className="flex items-center justify-center gap-2 text-xs text-coffee-500 mb-10">
          <ShieldCheck className="w-4 h-4 text-gold-500" aria-hidden="true" />
          <span>{t.note}</span>
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {REVIEWS.map((r) => (
            <ReviewCard key={r.id} review={r} lang={lang} />
          ))}
        </div>

        <div className="mt-16 bg-coffee-50 rounded-2xl p-8 text-center">
          <h2 className="font-display text-2xl font-bold text-coffee-900 mb-2">{t.ctaTitle}</h2>
          <p className="text-coffee-600 mb-6 max-w-xl mx-auto">{t.ctaText}</p>
          <Link
            tab="contact"
            lang={lang}
            navigate={navigate}
            className="inline-flex items-center justify-center gap-2 bg-gold-500 hover:bg-gold-400 text-coffee-900 px-6 py-3 rounded-full text-sm font-semibold transition-colors shadow-md"
          >
            <ClipboardList className="w-4 h-4" />
            {t.ctaButton}
          </Link>
        </div>
      </div>
    </section>
  );
}
