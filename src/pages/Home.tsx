import { ShieldCheck, FileCheck2, Award, Container, Scale, ClipboardList } from 'lucide-react';
import { Language, Product, Tab } from '../types';
import { content } from '../content';
import { LEAD_FORM_TEXT } from '../leadForm';
import { FOUNDER_PHOTO, FOUNDER_TEXT } from '../founder';
import { COMPANY } from '../constants';
import Hero from '../components/Hero';
import RoastVideo from '../components/RoastVideo';
import ProductCard from '../components/ProductCard';
import Link from '../components/Link';
import LotsHighlight from '../components/LotsHighlight';
import { ContactButtons, Ltr, Arrow } from '../components/ui';

interface HomeProps {
  lang: Language;
  navigate: (tab: Tab) => void;
  products: Product[];
  onZoom: (product: Product) => void;
}

const WHY_ICONS = [
  <FileCheck2 className="w-10 h-10" />,
  <Award className="w-10 h-10" />,
  <Container className="w-10 h-10" />,
  <Scale className="w-10 h-10" />,
];

export default function Home({ lang, navigate, products, onZoom }: HomeProps) {
  const c = content(lang);
  // Arabic: the roasted specialty lots first — what buyers in the Gulf order most.
  const lotsFirst = Boolean(c.hero.lotsCta);

  return (
    <>
      <Hero lang={lang} navigate={navigate} />

      {lotsFirst && <LotsHighlight lang={lang} navigate={navigate} />}

      {/* What we supply */}
      <section className="py-20 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14 lg:mb-16">
            <h2 className="text-3xl md:text-5xl font-display font-bold text-coffee-900 mb-5 leading-tight text-balance">
              {c.home.productsTitle}
            </h2>
            <p className="text-coffee-600 max-w-xl mx-auto text-base md:text-lg">{c.home.productsLead}</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-12">
            {products.filter((p) => p.id !== 'green-producto-colombia').slice(0, 3).map((product) => (
              <ProductCard key={product.id} product={product} lang={lang} onZoom={onZoom} />
            ))}
          </div>

          <div className="text-center mt-14 flex flex-col sm:flex-row gap-3 justify-center">
            <Link
              tab="green"
              lang={lang}
              navigate={navigate}
              className="bg-coffee-700 hover:bg-coffee-600 text-white px-10 py-4 rounded-full font-semibold transition-[background-color,box-shadow,transform] hover:shadow-xl motion-safe:hover:scale-105"
            >
              {c.hero.cta} <Arrow />
            </Link>
            <Link
              tab="products"
              lang={lang}
              navigate={navigate}
              className="bg-white hover:bg-coffee-50 text-coffee-800 border border-coffee-200 px-10 py-4 rounded-full font-semibold transition-[background-color,box-shadow] hover:shadow-lg"
            >
              {c.home.allProducts}
            </Link>
          </div>
        </div>
      </section>

      {!lotsFirst && <LotsHighlight lang={lang} navigate={navigate} tinted />}

      <RoastVideo lang={lang} />

      {/* Quality control at origin */}
      <section className="bg-coffee-50 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div>
              <img
                src="/products/calidad-humedad-densidad.jpg"
                alt={c.home.qcImageAlt}
                loading="lazy"
                decoding="async"
                className="w-full max-w-md mx-auto drop-shadow-xl rounded-2xl cursor-zoom-in motion-safe:hover:scale-[1.02] transition-transform"
                onClick={() =>
                  onZoom({
                    ...products[0],
                    name: c.home.quality.title,
                    image: '/products/calidad-humedad-densidad.jpg',
                  })
                }
              />
            </div>
            <div>
              <h2 className="text-3xl font-display font-bold text-coffee-900 mb-4 text-balance">{c.home.quality.title}</h2>
              <p className="text-coffee-600 leading-relaxed mb-6">{c.home.quality.text}</p>
              <div className="flex items-center gap-3 bg-white rounded-xl p-4 shadow-sm">
                <ShieldCheck className="w-8 h-8 text-green-600 shrink-0" aria-hidden="true" />
                <div>
                  <p className="text-sm font-bold text-coffee-900">{COMPANY.certification} · FNC registered exporter</p>
                  <p className="text-xs text-coffee-500">{c.home.quality.certLabel}: <Ltr nowrap>{COMPANY.registroSanitario}</Ltr></p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Why us */}
      <section className="bg-coffee-800 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-display font-bold text-center mb-12 text-gold-400">{c.home.why.title}</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8">
            {c.home.why.items.map((feature, i) => (
              <div key={feature.title} className="text-center">
                <div className="w-16 h-16 bg-gold-500/20 rounded-2xl flex items-center justify-center mx-auto mb-4 text-gold-400">
                  {WHY_ICONS[i]}
                </div>
                <h3 className="text-xl font-display font-bold mb-3">{feature.title}</h3>
                <p className="text-coffee-200 text-sm leading-relaxed">{feature.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact CTA */}
      <section className="bg-coffee-50 py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-display font-bold text-coffee-900 mb-4 text-balance">{c.home.contact.title}</h2>
          <p className="text-coffee-600 mb-6 max-w-xl mx-auto">{c.home.contact.text}</p>
          <div className="flex items-center justify-center gap-3 mb-6">
            <img
              src={FOUNDER_PHOTO.avatar}
              alt={FOUNDER_TEXT[lang].alt}
              width={56}
              height={56}
              loading="lazy"
              decoding="async"
              className="w-14 h-14 rounded-full object-cover shadow-md ring-2 ring-white"
            />
            <div className="text-start">
              <p className="text-sm font-semibold text-coffee-900">{FOUNDER_TEXT[lang].talkDirect}</p>
              <p className="text-xs text-coffee-500">{COMPANY.contact.name}</p>
            </div>
          </div>
          <div className="mb-4">
            <Link
              tab="contact"
              lang={lang}
              navigate={navigate}
              className="inline-flex items-center justify-center gap-2 bg-gold-500 hover:bg-gold-400 text-coffee-900 px-6 py-3 rounded-full text-sm font-semibold transition-colors shadow-md"
            >
              <ClipboardList className="w-4 h-4" />
              {LEAD_FORM_TEXT[lang].homeCta}
            </Link>
          </div>
          <ContactButtons whatsappLabel={c.common.whatsapp} emailLabel={c.common.email} />
          <p className="text-sm text-coffee-600 mt-5">
            {c.home.contact.eyebrow} · <Ltr>{COMPANY.contact.languages}</Ltr> · <Ltr>{COMPANY.contact.timezone}</Ltr>
          </p>
        </div>
      </section>
    </>
  );
}
