import { Leaf, ZoomIn, MessageCircle, Mail } from 'lucide-react';
import { Product, Language } from '../types';
import { t } from '../i18n';
import { content } from '../content';
import { COMPANY } from '../constants';

interface ProductCardProps {
  product: Product;
  lang: Language;
  onZoom: (product: Product) => void;
}

const ROAST_COLORS: Record<string, string> = {
  green: 'bg-green-100 text-green-800',
  medium: 'bg-amber-100 text-amber-800',
  'medium-high': 'bg-orange-100 text-orange-800',
  decaf: 'bg-blue-100 text-blue-800',
};

const ROAST_KEY: Record<string, string> = {
  green: 'roast_green',
  medium: 'roast_medium',
  'medium-high': 'roast_medium_high',
  decaf: 'roast_decaf',
};

export default function ProductCard({ product, lang, onZoom }: ProductCardProps) {
  const c = content(lang).common;
  const photos = product.images?.length ? product.images : [product.image];
  const withName = (template: string) => template.replaceAll('{name}', product.name);

  const inquirySubject = encodeURIComponent(withName(c.inquirySubject));
  const inquiryBody = encodeURIComponent(withName(c.inquiryBody));
  const mailtoLink = `mailto:${COMPANY.contact.email}?subject=${inquirySubject}&body=${inquiryBody}`;
  const whatsappLink = `${COMPANY.contact.whatsappLink}?text=${encodeURIComponent(
    withName(c.inquiryWhatsapp),
  )}`;

  return (
    <article className="bg-white rounded-2xl shadow-md hover:shadow-xl transition-shadow duration-300 overflow-hidden group flex flex-col">
      {/* Image(s) — each photo opens in the lightbox */}
      <div className="relative h-56 overflow-hidden">
        <div className={`grid h-full ${photos.length > 1 ? 'grid-cols-2 gap-0.5' : 'grid-cols-1'}`}>
          {photos.map((src) => (
            <button
              key={src}
              type="button"
              onClick={() => onZoom({ ...product, image: src })}
              aria-label={withName(c.zoomPhoto)}
              className="relative h-full overflow-hidden cursor-zoom-in"
            >
              <img
                src={src}
                alt={product.name}
                loading="lazy"
                decoding="async"
                className="w-full h-full object-cover motion-safe:group-hover:scale-105 transition-transform duration-300"
              />
            </button>
          ))}
        </div>
        <div className="pointer-events-none absolute inset-0 bg-coffee-900/0 group-hover:bg-coffee-900/15 transition-colors" />
        <div className="pointer-events-none absolute top-3 left-3">
          <span className={`text-xs font-semibold px-3 py-1 rounded-full ${ROAST_COLORS[product.roastLevel]}`}>
            {t(lang, ROAST_KEY[product.roastLevel] as any)}
          </span>
        </div>
        {product.roastLevel === 'green' && (
          <div className="pointer-events-none absolute top-3 right-3">
            <Leaf className="w-6 h-6 text-green-500 drop-shadow-md" />
          </div>
        )}
        <div className="pointer-events-none absolute bottom-3 right-3 bg-white/90 group-hover:bg-white p-2 rounded-full shadow-md transition-colors">
          <ZoomIn className="w-5 h-5 text-coffee-700" />
        </div>
      </div>

      {/* Content */}
      <div className="p-5 flex-1 flex flex-col">
        <h3 className="font-display text-lg font-bold text-coffee-900 mb-1">{product.name}</h3>
        <p className="text-sm text-coffee-500 mb-3">{product.description}</p>

        {/* Flavor Notes */}
        <div className="flex flex-wrap gap-1 mb-4">
          {product.flavorNotes.slice(0, 5).map((note) => (
            <span key={note} className="text-xs bg-coffee-50 text-coffee-600 px-2 py-0.5 rounded-full">
              {note}
            </span>
          ))}
        </div>

        {/* Specs */}
        <dl className="grid grid-cols-2 gap-2 text-xs text-coffee-600 mb-4 pb-4 border-b border-coffee-100">
          <div>
            <dt className="block text-[10px] uppercase tracking-wider text-coffee-500">{c.altitude}</dt>
            <dd className="font-semibold">{product.altitude}</dd>
          </div>
          <div>
            <dt className="block text-[10px] uppercase tracking-wider text-coffee-500">{c.process}</dt>
            <dd className="font-semibold">{product.process}</dd>
          </div>
          <div className="col-span-2">
            <dt className="block text-[10px] uppercase tracking-wider text-coffee-500">{c.sampleSize}</dt>
            <dd className="font-semibold">{product.weight}</dd>
          </div>
        </dl>

        {/* CTAs */}
        <div className="mt-auto space-y-2">
          <p className="text-[11px] text-coffee-500 italic mb-2">{c.pricingNote}</p>
          <div className="grid grid-cols-2 gap-2">
            <a
              href={whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-1.5 bg-green-600 hover:bg-green-500 text-white px-3 py-2.5 rounded-full text-xs font-semibold transition-colors"
            >
              <MessageCircle className="w-3.5 h-3.5" />
              {c.whatsapp}
            </a>
            <a
              href={mailtoLink}
              className="flex items-center justify-center gap-1.5 bg-coffee-800 hover:bg-coffee-700 text-white px-3 py-2.5 rounded-full text-xs font-semibold transition-colors"
            >
              <Mail className="w-3.5 h-3.5" />
              {c.email}
            </a>
          </div>
        </div>
      </div>
    </article>
  );
}
