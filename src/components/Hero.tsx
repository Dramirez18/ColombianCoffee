import { Language, Tab } from '../types';
import { content } from '../content';
import { LEAD_FORM_TEXT } from '../leadForm';
import Link from './Link';
import { Ltr } from './ui';

interface HeroProps {
  lang: Language;
  navigate: (tab: Tab) => void;
}

/**
 * Opening of the home page: one real photo of the plantation, the offer in two lines,
 * one short paragraph and the two decisions a buyer takes (read the specs, ask for a quote).
 * Where the content sets `hero.lotsCta` (Arabic), the first button goes to the roasted specialty lots.
 * The proof facts sit beside the actions instead of floating above the heading.
 */
export default function Hero({ lang, navigate }: HeroProps) {
  const c = content(lang);

  return (
    <section className="relative isolate overflow-hidden bg-coffee-900 text-white">
      <img
        src="/hero/plantacion-cordillera.webp"
        alt={c.common.heroImageAlt}
        fetchPriority="high"
        decoding="async"
        className="absolute inset-0 -z-20 h-full w-full object-cover"
      />
      <div
        className="absolute inset-0 -z-10 bg-gradient-to-r rtl:bg-gradient-to-l from-coffee-900/85 via-coffee-900/60 to-coffee-900/15"
        aria-hidden="true"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 sm:py-24 lg:py-32 lg:min-h-[640px] flex items-center">
        <div className="max-w-4xl">
          <h1 className="text-4xl sm:text-5xl lg:text-[3.5rem] font-display font-bold leading-[1.08] text-balance mb-6">
            {c.hero.title}
          </h1>
          <p className="text-base sm:text-lg text-coffee-100 leading-relaxed max-w-2xl mb-8">{c.hero.subtitle}</p>

          <div className="flex flex-col sm:flex-row gap-3">
            <Link
              tab={c.hero.lotsCta ? 'lots' : 'green'}
              lang={lang}
              navigate={navigate}
              className="inline-flex items-center justify-center bg-gold-500 hover:bg-gold-400 text-coffee-900 px-7 py-3.5 rounded-full text-base font-bold transition-colors"
            >
              {c.hero.lotsCta ?? c.hero.cta}
            </Link>
            <Link
              tab="contact"
              lang={lang}
              navigate={navigate}
              className="inline-flex items-center justify-center border border-white/50 hover:border-white hover:bg-white/10 text-white px-7 py-3.5 rounded-full text-base font-semibold transition-colors"
            >
              {LEAD_FORM_TEXT[lang].homeCta}
            </Link>
          </div>

          <p className="mt-6 text-sm text-coffee-100">
            {c.hero.badge} · <Ltr nowrap>SCA 84+</Ltr> · <Ltr nowrap>1,500+ MASL</Ltr>
          </p>
        </div>
      </div>
    </section>
  );
}
