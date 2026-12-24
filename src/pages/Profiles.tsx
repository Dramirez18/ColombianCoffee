import type { CSSProperties } from 'react';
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

/**
 * One tone per coffee, the same ones as the printed cup-profile sheet.
 * `ink` reads on cream; `glow` is the same hue lifted so it reads on espresso.
 */
const TONES: Record<CupProfile['id'], { ink: string; glow: string }> = {
  huila: { ink: '#4A7C3F', glow: '#8FBF7F' },
  selecto: { ink: '#2C5F7C', glow: '#6FB0D6' },
  tolima: { ink: '#A0522D', glow: '#E0956A' },
  narino: { ink: '#6B3E5E', glow: '#C58FB6' },
  basico: { ink: '#7A6A55', glow: '#BFAE92' },
};

/** Real sample photos. Only lots whose photo is certain are shown. */
const PHOTOS: Partial<Record<CupProfile['id'], { src: string; width: number; height: number }>> = {
  selecto: { src: '/profiles/selecto.webp', width: 661, height: 496 },
  basico: { src: '/profiles/basico.webp', width: 1000, height: 750 },
};

/**
 * Attribute scores for the radar (SCA order: fragrance, flavour, aftertaste,
 * acidity, body, uniformity, balance, clean cup, sweetness, overall).
 * Huila: shape from the lot's technical sheet, which prints no figures, so
 * the chart shows the shape only. Nariño and Tolima publish their cupping
 * sheets as descriptors only, without attribute figures.
 */
const RADAR: Partial<Record<CupProfile['id'], { values: number[]; showValues: boolean }>> = {
  huila: { values: [8.5, 7.5, 8, 7.5, 7.5, 10, 10, 10, 10, 8], showValues: false },
};

/** Where the text opens with one long compound word, a smaller size keeps that word inside its column. */
const TITLE_SIZE: Partial<Record<Language, string>> = {
  de: 'lg:text-[2.5rem] xl:text-[2.9rem]',
  nl: 'lg:text-5xl xl:text-[3.5rem]',
};
const LONG_GRADE = 'text-3xl sm:text-5xl lg:text-4xl xl:text-[2.6rem]';
const GRADE_SIZE: Partial<Record<Language, string>> = { nl: LONG_GRADE, sv: LONG_GRADE };

/** The scale every score is drawn on. */
const MIN = 80;
const MAX = 90;
const TICKS = [80, 85, 90];

const parseScore = (s?: string) => {
  if (!s) return null;
  // Strip bidi marks and any other non-numeric characters before parsing.
  const n = parseFloat(s.replace(/[^\d.,+]/g, '').replace(',', '.'));
  return Number.isFinite(n) ? n : null;
};

/** A thin track with the coffee's score drawn on the shared 80–90 scale. A trailing "+" fades out: "at least". */
function ScoreTrack({
  score,
  color,
  dark = false,
  delay,
  scroll = false,
  className = '',
}: {
  score?: string;
  color: string;
  dark?: boolean;
  delay?: number;
  scroll?: boolean;
  className?: string;
}) {
  const n = parseScore(score);
  const pct = n === null ? 0 : Math.min(100, Math.max(0, ((n - MIN) / (MAX - MIN)) * 100));
  const open = !!score && score.replace(/[^\d.,+]/g, '').endsWith('+');
  const hatch = dark ? 'rgba(255,255,255,0.22)' : 'rgba(27,14,0,0.22)';
  return (
    <span
      aria-hidden="true"
      className={`relative block h-3 rounded-full overflow-hidden ${dark ? 'bg-white/10' : 'bg-coffee-900/10'} ${className}`}
      style={n === null ? { backgroundImage: `repeating-linear-gradient(135deg, ${hatch} 0 2px, transparent 2px 9px)` } : undefined}
    >
      {n !== null && (
        <>
          <span
            className={`score-bar ${scroll ? 'score-bar-scroll' : ''} absolute inset-y-0 start-0 ${open ? '' : 'rounded-e-full'}`}
            style={{ width: `${pct}%`, backgroundColor: color, animationDelay: delay ? `${delay}ms` : undefined }}
          />
          {open && (
            <span
              className="score-tail absolute inset-y-0"
              style={{ insetInlineStart: `${pct}%`, width: '7%', ['--bar' as string]: color } as CSSProperties}
            />
          )}
        </>
      )}
    </span>
  );
}

function Ticks({ className = '' }: { className?: string }) {
  return (
    <span aria-hidden="true" className={`flex justify-between text-xs tabular-nums ${className}`}>
      {TICKS.map((t) => (
        <span key={t}>{t}</span>
      ))}
    </span>
  );
}

/** Label / value rows with hairline dividers; readable by people and crawlers alike. */
function Rows({ rows, ink }: { rows: SpecRow[]; ink: string }) {
  return (
    <dl className="m-0 border-t" style={{ borderTopColor: `${ink}55` }}>
      {rows.map((row) => (
        <div
          key={row.label}
          className="grid grid-cols-1 sm:grid-cols-[170px_1fr] gap-1 sm:gap-6 py-3.5 border-b border-coffee-900/10"
        >
          <dt className="text-sm text-coffee-600">{row.label}</dt>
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
    <>
      {/* Opening: the five scores on one scale are the subject */}
      <section className="bg-coffee-900 text-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-24 grid grid-cols-1 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] gap-12 lg:gap-20 items-center">
          <header>
            <h1 className={`text-4xl sm:text-5xl ${TITLE_SIZE[lang] ?? 'lg:text-[3.5rem]'} font-display font-bold leading-[1.05] text-balance m-0`}>
              {p.title}
            </h1>
            <p className="text-coffee-200 text-base md:text-lg leading-relaxed mt-6 mb-0">{p.lead}</p>
            <p className="text-sm text-coffee-300 mt-4 mb-0">{p.updated}</p>
          </header>

          <nav aria-label={p.compareTitle}>
            <div className="grid grid-cols-1 md:grid-cols-[11rem_minmax(0,1fr)_5.5rem] gap-x-6 mb-2 text-coffee-300">
              <span className="hidden md:block" />
              <Ticks />
              <span className="hidden md:block" />
            </div>
            <ol className="m-0 p-0 list-none border-t border-white/15">
              {p.items.map((item, i) => (
                <li key={item.id} className="m-0 border-b border-white/15">
                  <a
                    href={`#${item.id}`}
                    className="group grid grid-cols-[1fr_auto] md:grid-cols-[11rem_minmax(0,1fr)_5.5rem] items-center gap-x-6 gap-y-3 py-4 md:py-5 text-white no-underline rounded-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-400"
                  >
                    <span className="md:col-start-1 md:row-start-1 min-w-0">
                      <span className="block font-display text-2xl md:text-[1.65rem] font-bold leading-none transition-colors duration-200 group-hover:text-gold-300">
                        {item.name}
                      </span>
                      <span className="block text-sm text-coffee-300 mt-1.5 leading-snug">{item.grade}</span>
                    </span>
                    <span
                      className="md:col-start-3 md:row-start-1 text-end font-display text-3xl md:text-[2rem] font-bold leading-none tabular-nums"
                      style={{ color: TONES[item.id].glow }}
                    >
                      {item.score ?? '—'}
                    </span>
                    <ScoreTrack
                      score={item.score}
                      color={TONES[item.id].glow}
                      dark
                      delay={150 + i * 80}
                      className="col-span-2 md:col-span-1 md:col-start-2 md:row-start-1 transition-opacity duration-200 group-hover:opacity-80"
                    />
                  </a>
                </li>
              ))}
            </ol>
          </nav>
        </div>
      </section>

      {/* Full profiles: each coffee gets its own tinted band; the score stays pinned beside the details */}
      {p.items.map((item) => {
        const { ink } = TONES[item.id];
        const radar = RADAR[item.id];
        const photo = PHOTOS[item.id];
        const scored = item.attributes?.some((a) => a.score) ?? false;
        return (
          <section
            key={item.id}
            id={item.id}
            className="scroll-mt-16"
            style={{ backgroundColor: `color-mix(in oklab, ${ink} 12%, var(--color-cream))` }}
          >
            <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24 grid grid-cols-1 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] gap-10 lg:gap-20">
              {/* Identity and score */}
              <div className="lg:sticky lg:top-24 lg:self-start">
                <h2 className="font-display text-3xl md:text-4xl font-bold text-coffee-900 leading-none m-0">{item.name}</h2>
                <p className="text-coffee-600 mt-3 mb-0">
                  {item.score ? `${item.grade} · ${item.subtitle}` : item.subtitle}
                </p>

                <div className="mt-8">
                  {item.score ? (
                    <>
                      <p
                        className="m-0 font-display font-bold leading-[0.85] tracking-tight tabular-nums text-[5.5rem] sm:text-[8rem] lg:text-[7.5rem] xl:text-[9rem]"
                        style={{ color: ink }}
                      >
                        {item.score}
                      </p>
                      <p className="m-0 mt-3 text-sm text-coffee-600">{p.scoreLabel}</p>
                    </>
                  ) : (
                    <p className={`m-0 font-display font-bold leading-[1.05] ${GRADE_SIZE[lang] ?? 'text-4xl sm:text-5xl'} text-balance`} style={{ color: ink }}>
                      {item.grade}
                    </p>
                  )}
                  <div className="mt-5 max-w-md">
                    <ScoreTrack score={item.score} color={ink} scroll />
                    <Ticks className="mt-1.5 text-coffee-500" />
                  </div>
                </div>

                {item.notes.length > 0 && (
                  <p className="mt-8 mb-0 font-display text-2xl xl:text-[1.75rem] leading-snug text-coffee-900 text-balance">
                    {item.notes.join(' · ')}
                  </p>
                )}
                <ul className="mt-6 mb-0 p-0 list-none space-y-1 text-sm text-coffee-600">
                  {item.facts.map((f) => (
                    <li key={f}>{f}</li>
                  ))}
                </ul>
              </div>

              {/* Detail */}
              <div className="min-w-0">
                {photo && (
                  <figure className="m-0 mb-10 reveal">
                    <img
                      src={photo.src}
                      width={photo.width}
                      height={photo.height}
                      alt={`${item.name} · ${p.presentation}`}
                      loading="lazy"
                      decoding="async"
                      className="w-full h-auto aspect-[4/3] object-cover rounded-2xl"
                    />
                  </figure>
                )}

                <p className="reveal m-0 text-xl md:text-2xl leading-relaxed text-coffee-900 text-pretty">{item.summary}</p>

                {radar && (
                  <figure className="reveal m-0 mt-10 rounded-2xl bg-white/70 px-4 pt-6 pb-4 sm:px-8">
                    <RadarChart
                      values={radar.values}
                      labels={p.axes}
                      color={ink}
                      showValues={radar.showValues}
                      format={fmt}
                      title={`${p.radarTitle} — ${item.name}`}
                    />
                    {!radar.showValues && (
                      <figcaption className="text-xs text-coffee-600 mt-2">{p.radarShapeNote}</figcaption>
                    )}
                  </figure>
                )}

                <div className="reveal mt-12">
                  <h3 className="font-display text-xl font-bold text-coffee-900 mt-0 mb-3">{item.specsTitle}</h3>
                  <Rows rows={item.specs} ink={ink} />
                </div>

                {item.attributes && (
                  <div className="reveal mt-12">
                    <h3 className="font-display text-xl font-bold text-coffee-900 mt-0 mb-3">{p.attributesTitle}</h3>
                    <dl className="m-0 border-t" style={{ borderTopColor: `${ink}55` }}>
                      {item.attributes.map((a) => (
                        <div
                          key={a.label}
                          className="grid grid-cols-1 sm:grid-cols-[170px_1fr] gap-1 sm:gap-6 py-3.5 border-b border-coffee-900/10"
                        >
                          <dt className="text-sm text-coffee-600">{a.label}</dt>
                          <dd className="m-0 text-coffee-900 leading-relaxed">
                            {a.score && (
                              <span className="font-bold tabular-nums me-2" style={{ color: ink }}>
                                {a.score}
                              </span>
                            )}
                            {a.note}
                          </dd>
                        </div>
                      ))}
                      {scored && (
                        <div className="grid grid-cols-1 sm:grid-cols-[170px_1fr] gap-1 sm:gap-6 py-3.5 border-b border-coffee-900/10">
                          <dt className="text-sm font-semibold text-coffee-900">{p.totalLabel}</dt>
                          <dd className="m-0 text-coffee-900">
                            <span className="font-display text-2xl font-bold tabular-nums me-2" style={{ color: ink }}>
                              {item.score}
                            </span>
                            <span className="text-sm text-coffee-600">{p.totalNote}</span>
                          </dd>
                        </div>
                      )}
                    </dl>
                  </div>
                )}

                <div className="reveal mt-10 flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-5 text-sm">
                  {item.estimator ? (
                    <>
                      <Link
                        tab="shipping"
                        lang={lang}
                        navigate={navigate}
                        className="inline-flex items-center gap-2 bg-coffee-900 hover:bg-coffee-700 text-white px-6 py-3 rounded-full font-semibold transition-[background-color,box-shadow] duration-200 hover:shadow-lg w-fit"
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
                        className="inline-flex items-center gap-2 bg-green-600 hover:bg-green-500 text-white px-6 py-3 rounded-full font-semibold transition-[background-color,box-shadow] duration-200 hover:shadow-lg w-fit"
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
          </section>
        );
      })}

      {/* Samples */}
      <section className="bg-cream-dark">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24 grid grid-cols-1 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] gap-8 lg:gap-20 items-center">
          <h2 className="text-4xl md:text-5xl font-display font-bold text-coffee-900 leading-[1.05] text-balance m-0">{p.ctaTitle}</h2>
          <div>
            <p className="text-coffee-700 text-lg leading-relaxed mt-0 mb-8">{p.ctaText}</p>
            <div className="lg:[&>div]:justify-start">
              <ContactButtons
                whatsappLabel={c.common.whatsapp}
                emailLabel={c.common.email}
                message={p.whatsappMessage + p.items.map((i) => (i.score ? `${i.name} (${i.score})` : i.name)).join(', ')}
                subject={p.emailSubject}
              />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
