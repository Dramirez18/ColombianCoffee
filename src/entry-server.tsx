import { renderToString } from 'react-dom/server';
import App from './App';
import { content } from './content';
import { COMPANY } from './constants';
import { Language } from './types';
import { prerenderPages, absoluteUrl, SITE_URL, PRERENDER_LANGS, PublicTab, ROUTES } from './router';
import { pageMeta } from './pageMeta';
import { FOUNDER_LINKEDIN } from './founder';
import { LOTS_TEXT, LotId, isLotTab, lotIdOf, lotById, lotTab } from './lots';
import { OG_LOCALES } from './locale';

/**
 * Build-time entry used by scripts/prerender.mjs. Produces, for every public
 * page in English and Spanish: the page HTML, the <head> block (title,
 * description, canonical, hreflang, Open Graph, JSON-LD) and the sitemap.
 */

export { prerenderPages };

export function render(path: string, lang: Language): string {
  return renderToString(<App initialPath={path} initialLang={lang} />);
}

function esc(s: string): string {
  return s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

function jsonLd(data: unknown): string {
  // "</script" inside a string would end the tag early; escape "<" to be safe.
  return `<script type="application/ld+json">${JSON.stringify(data).replace(/</g, '\\u003c')}</script>`;
}

function organization(lang: Language) {
  const c = content(lang);
  return {
    '@type': 'Organization',
    '@id': `${SITE_URL}/#organization`,
    name: COMPANY.name,
    url: SITE_URL,
    logo: `${SITE_URL}/logo-entre.webp`,
    description: c.meta.home.description,
    foundingDate: COMPANY.founded,
    founder: {
      '@type': 'Person',
      name: COMPANY.contact.name,
      jobTitle: 'Founder and Export Manager',
      image: `${SITE_URL}/team/david-ramirez-retrato.webp`,
      alumniOf: { '@type': 'CollegeOrUniversity', name: 'Universidad EAN' },
      knowsLanguage: ['es', 'en'],
      ...(FOUNDER_LINKEDIN ? { sameAs: [FOUNDER_LINKEDIN] } : {}),
    },
    email: COMPANY.contact.email,
    telephone: COMPANY.contact.whatsappE164,
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Bogotá',
      addressRegion: 'Bogotá D.C.',
      addressCountry: 'CO',
    },
    contactPoint: [
      {
        '@type': 'ContactPoint',
        contactType: 'sales',
        telephone: COMPANY.contact.whatsappE164,
        email: COMPANY.contact.email,
        availableLanguage: ['English', 'Spanish'],
      },
    ],
    areaServed: ['Europe', 'Middle East', 'Africa', 'North America', 'Asia', 'Oceania', 'Colombia'],
    knowsAbout: [
      'Colombian green coffee export',
      'Excelso European Preparation',
      'SCA cupping and Q-Grader scoring',
      'Incoterms FOB Cartagena (Atlantic routes), FOB Buenaventura (Pacific routes) and CIF',
      'EU Deforestation Regulation (EUDR) traceability',
      'FNC coffee export procedures',
    ],
  };
}

/** "Label: value · Label: value" for the facts of a coffee; empty values are skipped. */
function facts(pairs: Array<[string, string | number | undefined]>): string {
  return pairs
    .filter(([, value]) => value !== undefined && value !== '')
    .map(([label, value]) => `${label}: ${value}`)
    .join(' · ');
}

// The coffees below are deliberately NOT schema.org "Product": Google only accepts a Product with `offers`,
// `review` or `aggregateRating` (Search Console reports it as a critical error without them), and the site
// publishes no fixed prices or reviews. They are plain "Thing" items; the facts that used to be
// `additionalProperty` now travel in the description, so assistants and crawlers still read them.
function productList(lang: Language) {
  const c = content(lang);
  return {
    '@type': 'ItemList',
    itemListElement: c.products.items.map((p, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      item: {
        '@type': 'Thing',
        name: p.name,
        description: `${p.description} ${facts([
          ['Origin', p.origin],
          ['Altitude', p.altitude],
          ['Process', p.process],
          ['Sizes', p.weight],
        ])}.`,
        image: `${SITE_URL}${p.image}`,
      },
    })),
  };
}

/** The cup-profile page: each coffee as a list item with its cup score, origin, process and notes. */
function cupProfiles(lang: Language) {
  const c = content(lang);
  return {
    '@type': 'ItemList',
    name: c.profiles.title,
    itemListElement: c.profiles.items.map((p, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      item: {
        '@type': 'Thing',
        name: `${p.name} — ${p.grade}`,
        description: `${p.summary} ${facts([
          // A lot without its own cupping sheet publishes no score or notes.
          [c.profiles.compareLabels.score, p.score || undefined],
          [c.profiles.compareLabels.origin, p.origin],
          [c.profiles.compareLabels.process, p.process],
          [c.profiles.compareLabels.acidity, p.acidity],
          ['Cup notes', p.notes.length ? p.notes.join(', ') : undefined],
        ])}.`,
        url: `${absoluteUrl('profiles', lang)}#${p.id}`,
      },
    })),
  };
}

function faqPage(lang: Language) {
  const c = content(lang);
  return {
    '@type': 'FAQPage',
    mainEntity: c.faq.items.map((f) => ({
      '@type': 'Question',
      name: f.q,
      acceptedAnswer: { '@type': 'Answer', text: f.a },
    })),
  };
}

/** Breadcrumb (home › specialty lots › lot) for the specialty-lot pages. */
function lotsBreadcrumb(lang: Language, id?: LotId) {
  const t = LOTS_TEXT[lang];
  const items = [
    { name: t.home, item: absoluteUrl('home', lang) },
    { name: t.nav, item: absoluteUrl('lots', lang) },
    ...(id ? [{ name: lotById(id).name, item: absoluteUrl(lotTab(id), lang) }] : []),
  ];
  return {
    '@type': 'BreadcrumbList',
    itemListElement: items.map((x, i) => ({ '@type': 'ListItem', position: i + 1, name: x.name, item: x.item })),
  };
}

export function head(tab: PublicTab, lang: Language): string {
  const meta = pageMeta(lang, tab);
  const url = absoluteUrl(tab, lang);
  const graph: unknown[] = [
    organization(lang),
    {
      // Google takes the site name shown above each result from here; without it, it shows the bare domain.
      '@type': 'WebSite',
      '@id': `${SITE_URL}/#website`,
      url: `${SITE_URL}/`,
      name: COMPANY.name,
      alternateName: ['Entre Cafes Colombianos', 'entrecafescolombianos.coffee'],
      publisher: { '@id': `${SITE_URL}/#organization` },
      inLanguage: PRERENDER_LANGS,
    },
    {
      '@type': 'WebPage',
      '@id': url,
      url,
      name: meta.title,
      description: meta.description,
      inLanguage: lang,
      isPartOf: { '@id': `${SITE_URL}/#website` },
      about: { '@id': `${SITE_URL}/#organization` },
    },
  ];
  if (tab === 'green' || tab === 'products' || tab === 'home') graph.push(productList(lang));
  if (tab === 'faq') graph.push(faqPage(lang));
  if (tab === 'profiles') graph.push(cupProfiles(lang));
  if (tab === 'lots') graph.push(lotsBreadcrumb(lang));
  if (isLotTab(tab)) graph.push(lotsBreadcrumb(lang, lotIdOf(tab)));

  const alternates = PRERENDER_LANGS.map(
    (l) => `<link rel="alternate" hreflang="${l}" href="${absoluteUrl(tab, l)}" />`,
  ).join('\n    ');

  return [
    `<title>${esc(meta.title)}</title>`,
    `<meta name="description" content="${esc(meta.description)}" />`,
    `<link rel="canonical" href="${url}" />`,
    alternates,
    `<link rel="alternate" hreflang="x-default" href="${absoluteUrl(tab, 'en')}" />`,
    `<meta property="og:type" content="website" />`,
    `<meta property="og:site_name" content="${esc(COMPANY.name)}" />`,
    `<meta property="og:locale" content="${OG_LOCALES[lang]}" />`,
    ...PRERENDER_LANGS.filter((l) => l !== lang).map((l) => `<meta property="og:locale:alternate" content="${OG_LOCALES[l]}" />`),
    `<meta property="og:url" content="${url}" />`,
    `<meta property="og:title" content="${esc(meta.title)}" />`,
    `<meta property="og:description" content="${esc(meta.description)}" />`,
    `<meta property="og:image" content="${SITE_URL}/products/grano-verde.jpg" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    jsonLd({ '@context': 'https://schema.org', '@graph': graph }),
  ].join('\n    ');
}

export function sitemap(): string {
  const today = new Date().toISOString().slice(0, 10);
  const entries = ROUTES.map((r) => {
    const alternates = PRERENDER_LANGS.map(
      (l) => `    <xhtml:link rel="alternate" hreflang="${l}" href="${absoluteUrl(r.tab, l)}" />`,
    ).join('\n');
    return PRERENDER_LANGS.map(
      (l) =>
        `  <url>\n    <loc>${absoluteUrl(r.tab, l)}</loc>\n    <lastmod>${today}</lastmod>\n${alternates}\n  </url>`,
    ).join('\n');
  }).join('\n');
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${entries}\n</urlset>\n`;
}
