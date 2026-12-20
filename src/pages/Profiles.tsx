import { LOCALES } from '../locale';
import { Calculator, MessageCircle } from 'lucide-react';
import { Language, Tab } from '../types';
import { content, CupProfile, SpecRow } from '../content';
import { COMPANY } from '../constants';
import { ContactButtons } from '../components/ui';
import Link from '../components/Link';
import RadarChart from '../components/RadarChart';

interface Props {
  lang: Language;
  navigate: (tab: Tab) => void;
}

/** Accent colour per coffee — the same ones used in the printed cup-profile sheet (score and radar only). */
const COLORS: Record<CupProfile['id'], string> = {
  huila: '#4A7C3F',
  selecto: '#2C5F7C',
  tolima: '#A0522D',
  narino: '#6B3E5E',
  basico: '#7A6A55',
};

/**
 * Attribute scores for the radar (SCA order: fragrance, flavour, aftertaste,
 * acidity, body, uniformity, balance, clean cup, sweetness, overall).
 * Huila: shape from the lot's technical sheet, which prints no figures — so
 * the chart shows the shape only. Nariño and Tolima publish their cupping
 * sheets as descriptors only, without attribute figures.
 */
const RADAR: Partial<Record<CupProfile['id'], { values: number[]; showValues: boolean }>> = {
  huila: { values: [8.5, 7.5, 8, 7.5, 7.5, 10, 10, 10, 10, 8], showValues: false },
};

/** Label / value rows with hairline dividers; readable by people and crawlers alike. */
function Rows({ rows }: { rows: SpecRow[] }) {
  return (
    <dl className="m-0 border-y border-coffee-200 divide-y divide-coffee-200">
      {rows.map((row) => (
        <div key={row.label} className="grid grid-cols-1 sm:grid-cols-[180px_1fr] gap-1 sm:gap-6 py-3">
          <dt className="text-sm text-coffee-500">{row.label}</dt>
          <dd className="m-0 text-coffee-900 leading-relaxed">{row.value}</dd>
        </div>
      ))}
    </dl>
  );
}

export default function Profiles({ lang, navigate }: Props) {
  const c = content(lang);
  const p = c.profiles;
  const decimal = new Intl.NumberFormat(LOCALES[lang], { minimumFractionDigits: 1, maximumFractionDigits: 1 });
  const fmt = (n: number) => (n === 10 ? '10' : decimal.format(n));
  const fill = (s: string, name: string) => s.replace('{name}', name);
  const waLink = (msg: string) => `${COMPANY.contact.whatsappLink}?text=${encodeURIComponent(msg)}`;

  return (
    <section className="py-16 lg:py-20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Opening: the offer in one heading and one paragraph */}
        <header className="max-w-3xl mb-12 lg:mb-14">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-display font-bold text-coffee-900 leading-[1.05] text-balance mb-5">
            {p.title}
          </h1>
          <p className="text-coffee-600 text-base md:text-lg leading-relaxed m-0">{p.lead}</p>
          <p className="text-sm text-coffee-500 mt-3 m-0">{p.updated}</p>
        </header>

        {/* At a glance: the five coffees side by side, each a link to its full profile */}
        <nav aria-label={p.compareTitle} className="mb-16 lg:mb-24 border-y border-coffee-200">
          <ol className="m-0 p-0 list-none grid grid-cols-1 md:grid-cols-5 divide-y md:divide-y-0 md:divide-x divide-coffee-200 rtl:divide-x-reverse">
            {p.items.map((item) => (
              <li key={item.id} className="m-0">
                <a
                  href={`#${item.id}`}
                  className="group block py-5 md:py-7 md:px-5 md:first:ps-0 md:last:pe-0 text-coffee-900 no-underline"
                >
                  <div className="flex md:flex-col items-baseline md:items-start justify-between gap-x-4 gap-y-3">
                    <span className="font-display text-2xl font-bold leading-none group-hover:underline underline-offset-4">
                      {item.name}
                    </span>
                    {item.score ? (
                      <span
                        className="font-display text-4xl md:text-5xl font-bold leading-none tabular-nums"
                        style={{ color: COLORS[item.id] }}
                      >
                        {item.score}
                      </span>
                    ) : (
                      <span className="text-sm font-semibold text-coffee-600 md:min-h-12 md:flex md:items-end">{p.scorePending}</span>
                    )}
                  </div>
                  <p className="text-sm text-coffee-600 mt-3 m-0 leading-snug">{item.grade}</p>
                  <p className="text-sm text-coffee-600 m-0 leading-snug">{item.origin}</p>
                  <p className="text-sm text-coffee-600 mt-2 m-0 leading-snug">
                    {p.compareLabels.acidity}: {item.acidity}
                  </p>
                  <p className="text-sm text-coffee-600 m-0 leading-snug">
                    {p.compareLabels.process}: {item.process}
                  </p>
                </a>
              </li>
            ))}
          </ol>
        </nav>

        {/* Full profiles */}
        <div className="space-y-16 lg:space-y-24">
          {p.items.map((item) => {
            const color = COLORS[item.id];
            const radar = RADAR[item.id];
            const scored = item.attributes?.some((a) => a.score) ?? false;
            return (
              <article key={item.id} id={item.id} className="scroll-mt-24">
                <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] gap-10 lg:gap-16">
                  {/* Identity, score, notes and proof */}
                  <div>
                    <h2 className="font-display text-4xl md:text-5xl font-bold text-coffee-900 leading-none m-0">{item.name}</h2>
                    <p className="text-coffee-600 mt-3 m-0">
                      {item.grade} · {item.subtitle}
                    </p>
                    <p className="mt-8 m-0">
                      {item.score ? (
                        <>
                          <span
                            className="font-display text-7xl md:text-8xl font-bold leading-none tabular-nums"
                            style={{ color }}
                          >
                            {item.score}
                          </span>
                          <span className="block text-sm text-coffee-500 mt-2">{p.scoreLabel}</span>
                        </>
                      ) : (
                        <span className="text-coffee-600 font-semibold">{p.scorePending}</span>
                      )}
                    </p>
                    {item.notes.length > 0 && (
                      <p className="mt-8 text-lg md:text-xl text-coffee-800 leading-relaxed m-0 text-balance">
                        {item.notes.join(' · ')}
                      </p>
                    )}
                    <ul className="mt-5 m-0 p-0 list-none space-y-1 text-sm text-coffee-600">
                      {item.facts.map((f) => (
                        <li key={f}>{f}</li>
                      ))}
                    </ul>
                    {radar && (
                      <figure className="mt-10 m-0">
                        <RadarChart
                          values={radar.values}
                          labels={p.axes}
                          color={color}
                          showValues={radar.showValues}
                          format={fmt}
                          title={`${p.radarTitle} — ${item.name}`}
                        />
                        {!radar.showValues && (
                          <figcaption className="text-xs text-coffee-500 mt-2">{p.radarShapeNote}</figcaption>
                        )}
                      </figure>
                    )}
                  </div>

                  {/* Summary, origin and process, cupping sheet, action */}
                  <div>
                    <p className="text-coffee-800 text-lg md:text-xl leading-relaxed m-0 lg:mt-2">{item.summary}</p>

                    <h3 className="font-display text-xl font-bold text-coffee-900 mt-10 mb-3">{item.specsTitle}</h3>
                    <Rows rows={item.specs} />

                    {item.attributes && (
                      <>
                        <h3 className="font-display text-xl font-bold text-coffee-900 mt-10 mb-3">{p.attributesTitle}</h3>
                        <dl className="m-0 border-y border-coffee-200 divide-y divide-coffee-200">
                          {item.attributes.map((a) => (
                            <div key={a.label} className="grid grid-cols-1 sm:grid-cols-[180px_1fr] gap-1 sm:gap-6 py-3">
                              <dt className="text-sm text-coffee-500">{a.label}</dt>
                              <dd className="m-0 text-coffee-900 leading-relaxed">
                                {a.score && (
                                  <span className="font-bold tabular-nums me-2" style={{ color }}>
                                    {a.score}
                                  </span>
                                )}
                                {a.note}
                              </dd>
                            </div>
                          ))}
                          {scored && (
                            <div className="grid grid-cols-1 sm:grid-cols-[180px_1fr] gap-1 sm:gap-6 py-3">
                              <dt className="text-sm font-semibold text-coffee-900">{p.totalLabel}</dt>
                              <dd className="m-0 text-coffee-900">
                                <span className="font-display text-2xl font-bold tabular-nums me-2" style={{ color }}>
                                  {item.score}
                                </span>
                                <span className="text-sm text-coffee-600">{p.totalNote}</span>
                              </dd>
                            </div>
                          )}
                        </dl>
                      </>
                    )}

                    <div className="mt-8 flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-5 text-sm">
                      {item.estimator ? (
                        <>
                          <Link
                            tab="shipping"
                            lang={lang}
                            navigate={navigate}
                            className="inline-flex items-center gap-2 bg-coffee-800 hover:bg-coffee-700 text-white px-5 py-2.5 rounded-full font-semibold transition-colors w-fit"
                          >
                            <Calculator className="w-4 h-4" aria-hidden="true" />
                            {p.estimatorCta}
                          </Link>
                          <span className="text-coffee-600">{fill(p.inEstimator, item.estimator)}</span>
                        </>
                      ) : (
                        <>
                          <a
                            href={waLink(fill(p.whatsappProfile, item.name))}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-2 bg-green-600 hover:bg-green-500 text-white px-5 py-2.5 rounded-full font-semibold transition-colors w-fit"
                          >
                            <MessageCircle className="w-4 h-4" aria-hidden="true" />
                            {p.quoteCta}
                          </a>
                          <span className="text-coffee-600">{p.onRequest}</span>
                        </>
                      )}
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        {/* Samples */}
        <div className="mt-20 lg:mt-28 border-t border-coffee-200 pt-12 lg:pt-16 text-center">
          <h2 className="text-3xl md:text-4xl font-display font-bold text-coffee-900 mb-3 text-balance">{p.ctaTitle}</h2>
          <p className="text-coffee-600 mb-8 max-w-xl mx-auto">{p.ctaText}</p>
          <ContactButtons
            whatsappLabel={c.common.whatsapp}
            emailLabel={c.common.email}
            message={p.whatsappMessage + p.items.map((i) => (i.score ? `${i.name} (${i.score})` : i.name)).join(', ')}
            subject={p.emailSubject}
          />
        </div>
      </div>
    </section>
  );
}
