import { Tag, Store, Camera } from 'lucide-react';
import { Language, Product, Tab } from '../types';
import { content, RoastedCoffeeId } from '../content';
import ProductCard from '../components/ProductCard';
import Link from '../components/Link';
import { PageHeader, SectionTitle, SpecTable, Arrow } from '../components/ui';

/** Real photo of each roasted coffee (public/products/tostado), in display order. */
const ROASTED_COFFEES: RoastedCoffeeId[] = ['castillo', 'pink-bourbon', 'fresa', 'coco', 'vainilla', 'sandia'];

/**
 * Line of whole-bean valve bags (illustrative composition, not a product photo: the gallery above is
 * the one with real photos). Label text in the picture is not legible on purpose.
 */
const BAGS_IMAGE: Record<Language, { alt: string; caption: string }> = {
  en: { alt: "Entre Cafés Colombianos valve bags for whole bean: Pacamara, Mango, Coconut, Grape, Cherry, Cream Caramel and Figs", caption: "Our valve bags for roasted whole bean, by lot and flavor. Illustrative image." },
  es: { alt: "Bolsas con válvula de Entre Cafés Colombianos para café en grano: Pacamara, Mango, Coconut, Grape, Cherry, Cream Caramel y Figs", caption: "Nuestras bolsas con válvula para café tostado en grano, por lote y sabor. Imagen ilustrativa." },
  nl: { alt: "Ventielzakken van Entre Cafés Colombianos voor hele bonen: Pacamara, Mango, Coconut, Grape, Cherry, Cream Caramel en Figs", caption: "Onze ventielzakken voor gebrande hele bonen, per partij en smaak. Illustratieve afbeelding." },
  de: { alt: "Ventilbeutel von Entre Cafés Colombianos für ganze Bohnen: Pacamara, Mango, Coconut, Grape, Cherry, Cream Caramel und Figs", caption: "Unsere Ventilbeutel für geröstete ganze Bohnen, nach Partie und Geschmack. Illustratives Bild." },
  fr: { alt: "Sachets à valve Entre Cafés Colombianos pour café en grains : Pacamara, Mango, Coconut, Grape, Cherry, Cream Caramel et Figs", caption: "Nos sachets à valve pour café torréfié en grains, par lot et par saveur. Image d’illustration." },
  sv: { alt: "Ventilpåsar från Entre Cafés Colombianos för hela bönor: Pacamara, Mango, Coconut, Grape, Cherry, Cream Caramel och Figs", caption: "Våra ventilpåsar för rostade hela bönor, per parti och smak. Illustrativ bild." },
  ar: { alt: "أكياس Entre Cafés Colombianos بصمام للبن المحمّص حبوبًا كاملة: Pacamara وMango وCoconut وGrape وCherry وCream Caramel وFigs", caption: "أكياسنا بصمام للبن المحمّص حبوبًا كاملة، حسب المحصول والنكهة. صورة توضيحية." },
};

/**
 * Example of a bag line by flavor under a generic "Café Colombiano" banner, next to the private-label
 * block. Illustrative composition: the small print on the labels (which named farms and regions that are
 * not ours) is blurred on purpose, and the side badges were cropped out (no certified sustainability claim).
 */
const BAGS_LINE_IMAGE: Record<Language, { alt: string; caption: string }> = {
  en: { alt: "Line of white valve bags (Pacamara, Mango, Coconut, Grape and Cherry) under a Café Colombiano single-origin banner", caption: "Example of a line of bags by flavor, like the one we can make under your brand. Illustrative image." },
  es: { alt: "Línea de bolsas blancas con válvula (Pacamara, Mango, Coconut, Grape y Cherry) bajo el letrero «Café colombiano de origen único»", caption: "Ejemplo de una línea de bolsas por sabor, como la que podemos hacer con su marca. Imagen ilustrativa." },
  nl: { alt: "Reeks witte ventielzakken (Pacamara, Mango, Coconut, Grape en Cherry) onder het opschrift ‘Café Colombiano, single origin’", caption: "Voorbeeld van een reeks zakken per smaak, zoals wij die onder uw merk kunnen maken. Illustratieve afbeelding." },
  de: { alt: "Reihe weißer Ventilbeutel (Pacamara, Mango, Coconut, Grape und Cherry) unter dem Schriftzug „Café Colombiano, Single Origin“", caption: "Beispiel einer Beutelreihe nach Geschmack, wie wir sie unter Ihrer Marke herstellen können. Illustratives Bild." },
  fr: { alt: "Gamme de sachets blancs à valve (Pacamara, Mango, Coconut, Grape et Cherry) sous l’enseigne « Café Colombiano, origine unique »", caption: "Exemple de gamme de sachets par saveur, comme celle que nous pouvons réaliser sous votre marque. Image d’illustration." },
  sv: { alt: "Rad med vita ventilpåsar (Pacamara, Mango, Coconut, Grape och Cherry) under skylten ”Café Colombiano, single origin”", caption: "Exempel på en serie påsar per smak, som vi kan ta fram under ditt varumärke. Illustrativ bild." },
  ar: { alt: "صف من الأكياس البيضاء بصمام (Pacamara وMango وCoconut وGrape وCherry) تحت لافتة «قهوة كولومبية أحادية المنشأ»", caption: "مثال على تشكيلة أكياس حسب النكهة، مثل التي يمكننا إعدادها بعلامتكم التجارية. صورة توضيحية." },
};

interface Props {
  lang: Language;
  navigate: (tab: Tab) => void;
  products: Product[];
  onZoom: (product: Product) => void;
}

export default function Products({ lang, navigate, products, onZoom }: Props) {
  const c = content(lang);
  const p = c.products;

  return (
    <section className="py-20 lg:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <PageHeader eyebrow={p.eyebrow} title={p.title} lead={p.lead} />

        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-8 mb-10">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} lang={lang} onZoom={onZoom} />
          ))}
        </div>

        <p className="text-center text-sm text-coffee-500 mb-20">
          <Link tab="green" lang={lang} navigate={navigate} className="underline hover:text-coffee-800">
            {c.green.title} <Arrow />
          </Link>
        </p>

        <div className="max-w-5xl mx-auto mb-20">
          <SectionTitle sub={p.gallery.lead}>{p.gallery.title}</SectionTitle>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {ROASTED_COFFEES.map((id) => {
              const g = p.gallery;
              const k = g.coffees[id];
              const rows: [string, string | undefined][] = [
                [g.labels.variety, k.variety],
                [g.labels.process, k.process],
                [g.labels.fermentation, k.fermentation],
                [g.labels.origin, k.origin],
                [g.labels.altitude, k.altitude],
                [g.labels.roast, k.roast],
              ];
              return (
                <article key={id} className="bg-white rounded-2xl shadow-md overflow-hidden flex flex-col">
                  <img
                    src={`/products/tostado/${id}.webp`}
                    alt={`${k.name} — ${k.tagline}`}
                    width={900}
                    height={1200}
                    loading="lazy"
                    decoding="async"
                    className="w-full aspect-[4/3] object-cover"
                  />
                  <div className="p-5 flex flex-col flex-1">
                    <h3 className="font-display text-xl font-bold text-coffee-900">{k.name}</h3>
                    <p className="text-xs uppercase tracking-wider text-coffee-500 font-semibold mt-1 mb-4">{k.tagline}</p>
                    <dl className="grid grid-cols-[auto_1fr] gap-x-4 gap-y-1.5 text-sm mb-4">
                      {rows.filter(([, v]) => v).map(([label, value]) => (
                        <div key={label} className="contents">
                          <dt className="text-coffee-500">{label}</dt>
                          <dd className="m-0 text-coffee-900 font-medium">{value}</dd>
                        </div>
                      ))}
                    </dl>
                    <ul className="flex flex-wrap gap-1.5 mb-4" aria-label={g.labels.notes}>
                      {k.notes.map((n) => (
                        <li key={n} className="px-2.5 py-1 rounded-full bg-coffee-50 text-coffee-800 text-xs font-semibold">{n}</li>
                      ))}
                    </ul>
                    <p className="mt-auto pt-3 border-t border-coffee-100 text-xs text-coffee-600 leading-relaxed">
                      <span className="font-semibold text-coffee-800">{g.labels.ingredients}:</span> {k.ingredients}
                    </p>
                  </div>
                </article>
              );
            })}
          </div>
          <p className="flex items-center justify-center gap-2 text-xs text-coffee-500 mt-4">
            <Camera className="w-4 h-4" aria-hidden="true" /> {p.gallery.note}
          </p>
        </div>

        <div className="max-w-5xl mx-auto">
          <SectionTitle sub={p.roastedLead}>{p.roastedTitle}</SectionTitle>
          <figure className="mb-10">
            <img
              src="/products/bolsas-linea-1600.webp"
              srcSet="/products/bolsas-linea-800.webp 800w, /products/bolsas-linea-1600.webp 1600w"
              sizes="(min-width: 1024px) 64rem, 100vw"
              width={1600}
              height={955}
              loading="lazy"
              decoding="async"
              alt={BAGS_IMAGE[lang].alt}
              className="w-full h-auto rounded-2xl shadow-md"
            />
            <figcaption className="text-center text-xs text-coffee-500 mt-3">{BAGS_IMAGE[lang].caption}</figcaption>
          </figure>
          <SpecTable rows={p.roasted} />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-10">
            <div className="bg-white rounded-2xl shadow-md p-6">
              <div className="flex items-center gap-3 mb-3">
                <Tag className="w-6 h-6 text-gold-500" />
                <h3 className="font-display text-xl font-bold text-coffee-900">{p.privateLabel.title}</h3>
              </div>
              <p className="text-sm text-coffee-700 leading-relaxed">{p.privateLabel.text}</p>
            </div>
            <div className="bg-white rounded-2xl shadow-md p-6">
              <div className="flex items-center gap-3 mb-3">
                <Store className="w-6 h-6 text-gold-500" />
                <h3 className="font-display text-xl font-bold text-coffee-900">{p.domestic.title}</h3>
              </div>
              <p className="text-sm text-coffee-700 leading-relaxed">{p.domestic.text}</p>
            </div>
          </div>

          <figure className="mt-10">
            <img
              src="/products/bolsas-origen-1250.webp"
              srcSet="/products/bolsas-origen-800.webp 800w, /products/bolsas-origen-1250.webp 1250w"
              sizes="(min-width: 1024px) 64rem, 100vw"
              width={1250}
              height={1024}
              loading="lazy"
              decoding="async"
              alt={BAGS_LINE_IMAGE[lang].alt}
              className="w-full h-auto rounded-2xl shadow-md"
            />
            <figcaption className="text-center text-xs text-coffee-500 mt-3">{BAGS_LINE_IMAGE[lang].caption}</figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}
