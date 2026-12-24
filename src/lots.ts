import type { Language } from './types';
// Type-only: content.ts must not be imported as a value here (router → lots → content would be circular).
import type { PageMeta } from './content';
import { isolateArabic, isolateLatin } from './bidi';

/**
 * Specialty lots: a hub page plus one page per coffee, in the 7 languages.
 *
 * Source: the labels of the 9 roasted bags (14-Dec-2026). RULES for this public repository:
 * - Region is only "Huila": no supplier, farm, municipality or producer.
 * - No prices.
 * - These are fermented / experimental coffees: sold ROASTED only, as whole bean (medium,
 *   medium-dark or dark roast), never as green coffee.
 * - The data must match the bag labels; never round a score up or add a note that is not there.
 */

export const LOT_IDS = [
  'coconut-bourbon',
  'ombligon',
  'chiroso-natural',
  'chiroso-honey',
  'yellow-bourbon',
  'bourbon-aji',
  'yellow-pacamara',
  'sumatra',
  'blue-mountain',
] as const;
export type LotId = (typeof LOT_IDS)[number];
export type LotTab = `lot-${LotId}`;

export const lotTab = (id: LotId): LotTab => `lot-${id}`;
export const isLotTab = (tab: string): tab is LotTab =>
  tab.startsWith('lot-') && (LOT_IDS as readonly string[]).includes(tab.slice(4));
export const lotIdOf = (tab: LotTab): LotId => tab.slice(4) as LotId;
export const isLotId = (value: unknown): value is LotId =>
  typeof value === 'string' && (LOT_IDS as readonly string[]).includes(value);

type ProcessKey = 'washedCoconut' | 'hydroHoney' | 'natural' | 'honey' | 'washedYeast' | 'advancedWashed';

type NoteKey =
  | 'darkChocolate' | 'floral' | 'passionFruit' | 'coconut' | 'orange' | 'tropicalFruit'
  | 'blackberry' | 'strawberry' | 'melon' | 'nuts' | 'chocolate'
  | 'citrus' | 'spices' | 'creamy' | 'redFruits' | 'greenTea' | 'pepper' | 'greenGuava'
  | 'raspberry' | 'cherry' | 'sugarcaneJuice' | 'yellowFruit'
  | 'lychee' | 'watermelon' | 'sugarcane' | 'orangePeel'
  | 'walnut' | 'vanilla' | 'caramelizedMelon' | 'honey' | 'nutty' | 'sweet'
  | 'panela' | 'blackTea' | 'darkCaramel' | 'fineWoods';

export interface Lot {
  id: LotId;
  name: string;
  /** SCA score as on the label ("87", "86+"). */
  score: string;
  /** Metres above sea level. */
  altitude: number;
  process: ProcessKey;
  /** Total fermentation hours; `double` = two stages; `split` = hours in cherry + in mucilage. */
  fermentation: { hours: number; double?: boolean; split?: [number, number] };
  notes: NoteKey[];
}

export const LOTS: Lot[] = [
  { id: 'coconut-bourbon', name: 'Coconut Bourbon', score: '87', altitude: 1580, process: 'washedCoconut', fermentation: { hours: 130 },
    notes: ['darkChocolate', 'floral', 'passionFruit', 'coconut', 'orange', 'tropicalFruit'] },
  { id: 'ombligon', name: 'Ombligón Advanced', score: '86+', altitude: 1680, process: 'hydroHoney', fermentation: { hours: 120 },
    notes: ['blackberry', 'strawberry', 'melon', 'nuts', 'chocolate'] },
  { id: 'chiroso-natural', name: 'Chiroso Natural', score: '87+', altitude: 1580, process: 'natural', fermentation: { hours: 48 },
    notes: ['citrus', 'spices', 'creamy', 'redFruits', 'greenTea', 'pepper', 'greenGuava'] },
  { id: 'chiroso-honey', name: 'Chiroso Honey', score: '86+', altitude: 1720, process: 'honey', fermentation: { hours: 120, double: true },
    notes: ['raspberry', 'cherry', 'melon', 'sugarcaneJuice', 'yellowFruit'] },
  { id: 'yellow-bourbon', name: 'Yellow Bourbon', score: '86+', altitude: 1580, process: 'washedYeast', fermentation: { hours: 72, double: true },
    notes: ['lychee', 'orange', 'passionFruit', 'watermelon', 'citrus', 'sugarcane'] },
  { id: 'bourbon-aji', name: 'Bourbon Ají', score: '87+', altitude: 1720, process: 'advancedWashed', fermentation: { hours: 96, double: true, split: [48, 48] },
    notes: ['strawberry', 'floral', 'sugarcaneJuice', 'orangePeel'] },
  { id: 'yellow-pacamara', name: 'Yellow Pacamara', score: '86+', altitude: 1680, process: 'honey', fermentation: { hours: 120 },
    notes: ['walnut', 'vanilla', 'caramelizedMelon', 'honey', 'nutty', 'sweet'] },
  { id: 'sumatra', name: 'Sumatra', score: '87', altitude: 1580, process: 'natural', fermentation: { hours: 130 },
    notes: ['panela', 'citrus', 'darkChocolate', 'spices', 'blackTea'] },
  { id: 'blue-mountain', name: 'Blue Mountain', score: '86+', altitude: 1580, process: 'natural', fermentation: { hours: 130 },
    notes: ['panela', 'citrus', 'darkCaramel', 'spices', 'fineWoods'] },
];

export const lotById = (id: LotId): Lot => LOTS.find((l) => l.id === id)!;

/** Shown on the home page: three different processes, the highest scores. */
export const FEATURED_LOTS: LotId[] = ['coconut-bourbon', 'bourbon-aji', 'chiroso-natural'];

// ---------------------------------------------------------------------------
// URLs
// ---------------------------------------------------------------------------

export const LOTS_HUB_SLUGS: Record<Language, string> = {
  en: 'specialty-lots',
  es: 'lotes-de-especialidad',
  nl: 'specialty-partijen',
  de: 'spezialitaeten-partien',
  fr: 'lots-de-specialite',
  sv: 'specialpartier',
  ar: 'dufaat-mukhtassa',
};

const LOT_SLUG_PREFIX: Record<Language, string> = {
  en: '',
  es: 'cafe-colombiano-',
  nl: 'colombiaanse-koffie-',
  de: 'kolumbianischer-kaffee-',
  fr: 'cafe-colombien-',
  sv: 'colombianskt-kaffe-',
  ar: 'qahwa-kolombia-',
};

/** One flat URL per lot and language, e.g. /coconut-bourbon-colombian-coffee, /es/cafe-colombiano-coconut-bourbon. */
export function lotSlugs(id: LotId): Record<Language, string> {
  const out = {} as Record<Language, string>;
  for (const lang of Object.keys(LOT_SLUG_PREFIX) as Language[]) {
    out[lang] = lang === 'en' ? `${id}-colombian-coffee` : `${LOT_SLUG_PREFIX[lang]}${id}`;
  }
  return out;
}

// ---------------------------------------------------------------------------
// Words
// ---------------------------------------------------------------------------

type Words = Record<Language, string>;
const w = (en: string, es: string, nl: string, de: string, fr: string, sv: string, ar: string): Words => ({ en, es, nl, de, fr, sv, ar });

const PROCESS: Record<ProcessKey, Words> = {
  washedCoconut: w('Washed, co-fermented with real coconut', 'Lavado, cofermentado con coco real', 'Gewassen, mee-gefermenteerd met echte kokos', 'Gewaschen, mit echter Kokosnuss co-fermentiert', 'Lavé, co-fermenté avec de la vraie noix de coco', 'Tvättat, samfermenterat med riktig kokos', 'مغسولة، تخمير مع جوز الهند الحقيقي (إنفيوزد)'),
  hydroHoney: w('Hydro-honey', 'Hydro-honey', 'Hydro-honey', 'Hydro-Honey', 'Hydro-honey', 'Hydro-honey', 'عسلية (Hydro-honey)'),
  natural: w('Natural', 'Natural', 'Natural', 'Natural', 'Naturel', 'Natural', 'مجففة (Natural)'),
  honey: w('Honey', 'Honey', 'Honey', 'Honey', 'Honey', 'Honey', 'عسلية (Honey)'),
  washedYeast: w('Washed, fermented with yeast', 'Lavado, fermentado con levadura', 'Gewassen, gefermenteerd met gist', 'Gewaschen, mit Hefe fermentiert', 'Lavé, fermenté avec des levures', 'Tvättat, fermenterat med jäst', 'مغسولة، تخمير بالخميرة'),
  advancedWashed: w('Advanced washed', 'Lavado avanzado', 'Geavanceerd gewassen', 'Erweitert gewaschen', 'Lavé avancé', 'Avancerat tvättat', 'مغسولة متقدمة'),
};

const NOTES: Record<NoteKey, Words> = {
  darkChocolate: w('Dark chocolate', 'Chocolate oscuro', 'Pure chocolade', 'Zartbitterschokolade', 'Chocolat noir', 'Mörk choklad', 'شوكولاتة داكنة'),
  floral: w('Floral', 'Floral', 'Bloemig', 'Blumig', 'Floral', 'Blommig', 'زهري'),
  passionFruit: w('Passion fruit', 'Maracuyá', 'Passievrucht', 'Maracuja', 'Fruit de la passion', 'Passionsfrukt', 'باشن فروت'),
  coconut: w('Coconut', 'Coco', 'Kokos', 'Kokosnuss', 'Noix de coco', 'Kokos', 'جوز الهند'),
  orange: w('Orange', 'Naranja', 'Sinaasappel', 'Orange', 'Orange', 'Apelsin', 'برتقال'),
  tropicalFruit: w('Tropical fruit', 'Fruta tropical', 'Tropisch fruit', 'Tropische Früchte', 'Fruits tropicaux', 'Tropisk frukt', 'فواكه استوائية'),
  blackberry: w('Blackberry', 'Mora', 'Braam', 'Brombeere', 'Mûre', 'Björnbär', 'توت أسود'),
  strawberry: w('Strawberry', 'Fresa', 'Aardbei', 'Erdbeere', 'Fraise', 'Jordgubbe', 'فراولة'),
  melon: w('Melon', 'Melón', 'Meloen', 'Melone', 'Melon', 'Melon', 'شمام'),
  nuts: w('Nuts', 'Nueces', 'Noten', 'Nüsse', 'Noix', 'Nötter', 'مكسرات'),
  chocolate: w('Chocolate', 'Chocolate', 'Chocolade', 'Schokolade', 'Chocolat', 'Choklad', 'شوكولاتة'),
  citrus: w('Citrus', 'Cítricos', 'Citrus', 'Zitrus', 'Agrumes', 'Citrus', 'حمضيات'),
  spices: w('Spices', 'Especias', 'Specerijen', 'Gewürze', 'Épices', 'Kryddor', 'توابل'),
  creamy: w('Creamy', 'Cremoso', 'Romig', 'Cremig', 'Crémeux', 'Krämig', 'قوام كريمي'),
  redFruits: w('Red fruits', 'Frutos rojos', 'Rood fruit', 'Rote Früchte', 'Fruits rouges', 'Röda bär', 'فواكه حمراء'),
  greenTea: w('Green tea', 'Té verde', 'Groene thee', 'Grüner Tee', 'Thé vert', 'Grönt te', 'شاي أخضر'),
  pepper: w('Pepper', 'Pimienta', 'Peper', 'Pfeffer', 'Poivre', 'Peppar', 'فلفل'),
  greenGuava: w('Green guava', 'Guayaba verde', 'Groene guave', 'Grüne Guave', 'Goyave verte', 'Grön guava', 'جوافة خضراء'),
  raspberry: w('Raspberry', 'Frambuesa', 'Framboos', 'Himbeere', 'Framboise', 'Hallon', 'توت العليق'),
  cherry: w('Cherry', 'Cereza', 'Kers', 'Kirsche', 'Cerise', 'Körsbär', 'كرز'),
  sugarcaneJuice: w('Sugarcane juice', 'Jugo de caña', 'Suikerrietsap', 'Zuckerrohrsaft', 'Jus de canne', 'Sockerrörsjuice', 'عصير قصب السكر'),
  yellowFruit: w('Yellow fruit', 'Fruta amarilla', 'Geel fruit', 'Gelbe Früchte', 'Fruits jaunes', 'Gul frukt', 'فواكه صفراء'),
  lychee: w('Lychee', 'Lichi', 'Lychee', 'Litschi', 'Litchi', 'Litchi', 'ليتشي'),
  watermelon: w('Watermelon', 'Sandía', 'Watermeloen', 'Wassermelone', 'Pastèque', 'Vattenmelon', 'بطيخ'),
  sugarcane: w('Sugarcane', 'Caña', 'Suikerriet', 'Zuckerrohr', 'Canne à sucre', 'Sockerrör', 'قصب السكر'),
  orangePeel: w('Orange peel', 'Cáscara de naranja', 'Sinaasappelschil', 'Orangenschale', 'Zeste d’orange', 'Apelsinskal', 'قشر البرتقال'),
  walnut: w('Walnut', 'Nuez', 'Walnoot', 'Walnuss', 'Noix', 'Valnöt', 'جوز'),
  vanilla: w('Vanilla', 'Vainilla', 'Vanille', 'Vanille', 'Vanille', 'Vanilj', 'فانيليا'),
  caramelizedMelon: w('Caramelized melon', 'Melón caramelizado', 'Gekarameliseerde meloen', 'Karamellisierte Melone', 'Melon caramélisé', 'Karamelliserad melon', 'شمام مكرمل'),
  honey: w('Honey', 'Miel', 'Honing', 'Honig', 'Miel', 'Honung', 'عسل'),
  nutty: w('Nutty', 'Frutos secos', 'Nootachtig', 'Nussig', 'Fruits à coque', 'Nötig', 'نكهة مكسرات'),
  sweet: w('Sweet', 'Dulce', 'Zoet', 'Süß', 'Sucré', 'Söt', 'حلو'),
  panela: w('Panela', 'Panela', 'Panela (rietsuiker)', 'Panela (Rohrzucker)', 'Panela (sucre de canne)', 'Panela (rörsocker)', 'سكر بني'),
  blackTea: w('Black tea', 'Té negro', 'Zwarte thee', 'Schwarzer Tee', 'Thé noir', 'Svart te', 'شاي أسود'),
  darkCaramel: w('Dark caramel', 'Caramelo negro', 'Donkere karamel', 'Dunkles Karamell', 'Caramel brun', 'Mörk kola', 'كراميل داكن'),
  fineWoods: w('Fine woods', 'Maderas finas', 'Edele houtsoorten', 'Edle Hölzer', 'Bois précieux', 'Ädla träslag', 'أخشاب فاخرة'),
};

/** German keeps capitalised nouns; Arabic has no case. */
const lowerFirst = (s: string, lang: Language) => (lang === 'de' || lang === 'ar' ? s : s.charAt(0).toLowerCase() + s.slice(1));

const processRaw = (lot: Lot, lang: Language) => PROCESS[lot.process][lang];
/** As shown on the page (the Arabic one names the process in Latin too: isolated for right-to-left). */
export const processLabel = (lot: Lot, lang: Language) => (lang === 'ar' ? isolateLatin(processRaw(lot, lang)) : processRaw(lot, lang));
export const noteLabels = (lot: Lot, lang: Language) => lot.notes.map((n) => NOTES[n][lang]);

export function altitudeLabel(m: number, lang: Language): string {
  const n = String(m);
  const thousands = n.length > 3 ? `${n.slice(0, -3)}SEP${n.slice(-3)}` : n;
  const sep = { en: ',', es: '.', nl: '.', de: '.', fr: ' ', sv: ' ', ar: ',' }[lang];
  const num = thousands.replace('SEP', sep);
  return { en: `${num} masl`, es: `${num} msnm`, nl: `${num} m`, de: `${num} m ü. M.`, fr: `${num} m`, sv: `${num} m ö.h.`, ar: `${num} م` }[lang];
}

export function fermentationLabel(lot: Lot, lang: Language): string {
  const { hours: h, double, split } = lot.fermentation;
  const T = {
    en: { single: `${h} h fermentation`, double: `double fermentation, ${h} h`, split: (a: number, b: number) => ` (${a} h in cherry + ${b} h in mucilage)` },
    es: { single: `${h} h de fermentación`, double: `doble fermentación, ${h} h`, split: (a: number, b: number) => ` (${a} h en cereza + ${b} h en mucílago)` },
    nl: { single: `${h} h fermentatie`, double: `dubbele fermentatie, ${h} h`, split: (a: number, b: number) => ` (${a} h in de kers + ${b} h in de mucilage)` },
    de: { single: `${h} h Fermentation`, double: `doppelte Fermentation, ${h} h`, split: (a: number, b: number) => ` (${a} h in der Kirsche + ${b} h im Mucilage)` },
    fr: { single: `fermentation de ${h} h`, double: `double fermentation, ${h} h`, split: (a: number, b: number) => ` (${a} h en cerise + ${b} h en mucilage)` },
    sv: { single: `${h} h fermentering`, double: `dubbel fermentering, ${h} h`, split: (a: number, b: number) => ` (${a} h i bäret + ${b} h i mucilaget)` },
    ar: { single: `تخمير ${h} ساعة`, double: `تخمير مزدوج، ${h} ساعة`, split: (a: number, b: number) => ` (${a} ساعة في الثمرة + ${b} ساعة في المادة الصمغية)` },
  }[lang];
  return (double ? T.double : T.single) + (split ? T.split(split[0], split[1]) : '');
}

export interface LotsText {
  nav: string;
  eyebrow: string;
  hubTitle: string;
  hubLead: string;
  roastedOnly: string;
  viewLot: string;
  allLots: string;
  otherLots: string;
  home: string;
  requestQuote: string;
  /** {lot} — pre-filled in the quote form when the visitor comes from a lot page. */
  formMessage: string;
  labels: {
    region: string; regionValue: string; altitude: string; process: string; fermentation: string;
    score: string; notes: string; format: string; formatValue: string; leadTime: string; leadTimeValue: string;
    availability: string; availabilityValue: string;
  };
  /** One-paragraph description of a lot, built only from its data. */
  intro: (name: string, process: string, fermentation: string, altitude: string, score: string, notes: string) => string;
  subtitle: (score: string) => string;
  hubMeta: PageMeta;
  lotMeta: (name: string, score: string, process: string, fermentation: string, altitude: string, notes: string) => PageMeta;
}

const BRAND = 'Entre Cafés Colombianos';

export const LOTS_TEXT: Record<Language, LotsText> = {
  en: {
    nav: 'Specialty lots',
    eyebrow: 'Roasted to order · Huila, Colombia',
    hubTitle: 'Specialty lots from Huila',
    hubLead: 'Nine limited lots with long, controlled fermentations, cupped at SCA 86+ to 87+. Sold as roasted whole bean, roasted to order. Samples available.',
    roastedOnly: 'These fermented coffees are sold roasted only, as whole bean (medium, medium-dark or dark roast). Limited lots, subject to availability and preparation.',
    viewLot: 'View lot',
    allLots: 'All specialty lots',
    otherLots: 'Other specialty lots',
    home: 'Home',
    requestQuote: 'Request a quote or a sample',
    formMessage: 'I am interested in the {lot} lot.',
    labels: {
      region: 'Region', regionValue: 'Huila, Colombia', altitude: 'Altitude', process: 'Process', fermentation: 'Fermentation',
      score: 'SCA score', notes: 'Cup notes', format: 'Sold as', formatValue: 'Roasted whole bean · medium, medium-dark or dark roast',
      leadTime: 'Lead time', leadTimeValue: 'Roasted to order: about 15 days to roast and pack, plus about 5 days of courier transit',
      availability: 'Availability', availabilityValue: 'Limited lot, subject to availability and preparation',
    },
    intro: (n, p, f, a, s, notes) => `${n} is a limited specialty lot from Huila, Colombia: ${lowerFirst(p, 'en')}, ${f}, grown at ${a} and cupped at SCA ${s}. In the cup: ${notes}.`,
    subtitle: (s) => `Colombian specialty coffee · Huila · SCA ${s}`,
    hubMeta: {
      title: `Specialty Coffee Lots from Huila, Colombia — SCA 86+ to 87+ | ${BRAND}`,
      description: 'Nine limited specialty lots from Huila: Coconut Bourbon, Chiroso, Bourbon Ají, Pacamara and more, with long controlled fermentations and SCA 86+ to 87+. Roasted whole bean to order; samples available.',
    },
    lotMeta: (n, s, p, f, a, notes) => ({
      title: `${n} — Colombian Specialty Coffee, SCA ${s}, Huila | ${BRAND}`,
      description: `${n} from Huila, Colombia: ${lowerFirst(p, 'en')}, ${f}, ${a}. Cup notes: ${notes}. Roasted whole bean to order; samples and courier lots.`,
    }),
  },
  es: {
    nav: 'Lotes de especialidad',
    eyebrow: 'Tostado por encargo · Huila, Colombia',
    hubTitle: 'Lotes de especialidad del Huila',
    hubLead: 'Nueve lotes limitados con fermentaciones largas y controladas, catados entre SCA 86+ y 87+. Se venden tostados en grano, tostados por encargo. Hay muestras.',
    roastedOnly: 'Estos cafés fermentados se venden solo tostados, en grano (tostión media, media-alta o alta). Lotes limitados, sujetos a disponibilidad y preparación.',
    viewLot: 'Ver lote',
    allLots: 'Todos los lotes de especialidad',
    otherLots: 'Otros lotes de especialidad',
    home: 'Inicio',
    requestQuote: 'Pedir cotización o muestra',
    formMessage: 'Me interesa el lote {lot}.',
    labels: {
      region: 'Región', regionValue: 'Huila, Colombia', altitude: 'Altitud', process: 'Proceso', fermentation: 'Fermentación',
      score: 'Puntaje SCA', notes: 'Notas de taza', format: 'Se vende', formatValue: 'Tostado en grano · tostión media, media-alta o alta',
      leadTime: 'Plazo', leadTimeValue: 'Tostado por encargo: unos 15 días para tostar y empacar, más unos 5 días de tránsito courier',
      availability: 'Disponibilidad', availabilityValue: 'Lote limitado, sujeto a disponibilidad y preparación',
    },
    intro: (n, p, f, a, s, notes) => `${n} es un lote de especialidad limitado del Huila, Colombia: ${lowerFirst(p, 'es')}, ${f}, cultivado a ${a} y catado en SCA ${s}. En taza: ${notes}.`,
    subtitle: (s) => `Café de especialidad colombiano · Huila · SCA ${s}`,
    hubMeta: {
      title: `Lotes de café de especialidad del Huila, Colombia — SCA 86+ a 87+ | ${BRAND}`,
      description: 'Nueve lotes de especialidad del Huila: Coconut Bourbon, Chiroso, Bourbon Ají, Pacamara y más, con fermentaciones largas y SCA 86+ a 87+. Tostados en grano por encargo; hay muestras.',
    },
    lotMeta: (n, s, p, f, a, notes) => ({
      title: `${n} — Café de especialidad colombiano, SCA ${s}, Huila | ${BRAND}`,
      description: `${n} del Huila, Colombia: ${lowerFirst(p, 'es')}, ${f}, ${a}. Notas de taza: ${notes}. Tostado en grano por encargo; muestras y lotes courier.`,
    }),
  },
  nl: {
    nav: 'Specialty-partijen',
    eyebrow: 'Op bestelling gebrand · Huila, Colombia',
    hubTitle: 'Specialty-partijen uit Huila',
    hubLead: 'Negen beperkte partijen met lange, gecontroleerde fermentaties, gecupt op SCA 86+ tot 87+. Verkocht als gebrande hele bonen, op bestelling gebrand. Monsters beschikbaar.',
    roastedOnly: 'Deze gefermenteerde koffies worden alleen gebrand verkocht, als hele bonen (medium, medium-donker of donker gebrand). Beperkte partijen, afhankelijk van beschikbaarheid en bereiding.',
    viewLot: 'Partij bekijken',
    allLots: 'Alle specialty-partijen',
    otherLots: 'Andere specialty-partijen',
    home: 'Home',
    requestQuote: 'Offerte of monster aanvragen',
    formMessage: 'Ik ben geïnteresseerd in de partij {lot}.',
    labels: {
      region: 'Regio', regionValue: 'Huila, Colombia', altitude: 'Hoogte', process: 'Verwerking', fermentation: 'Fermentatie',
      score: 'SCA-score', notes: 'Smaaknotities', format: 'Verkocht als', formatValue: 'Gebrande hele bonen · medium, medium-donker of donker gebrand',
      leadTime: 'Levertijd', leadTimeValue: 'Op bestelling gebrand: ongeveer 15 dagen om te branden en te verpakken, plus ongeveer 5 dagen koeriersvervoer',
      availability: 'Beschikbaarheid', availabilityValue: 'Beperkte partij, afhankelijk van beschikbaarheid en bereiding',
    },
    intro: (n, p, f, a, s, notes) => `${n} is een beperkte specialty-partij uit Huila, Colombia: ${lowerFirst(p, 'nl')}, ${f}, geteeld op ${a} en gecupt op SCA ${s}. In de kop: ${notes}.`,
    subtitle: (s) => `Colombiaanse specialty koffie · Huila · SCA ${s}`,
    hubMeta: {
      title: `Specialty koffiepartijen uit Huila, Colombia — SCA 86+ tot 87+ | ${BRAND}`,
      description: 'Negen beperkte specialty-partijen uit Huila: Coconut Bourbon, Chiroso, Bourbon Ají, Pacamara en meer, met lange gecontroleerde fermentaties en SCA 86+ tot 87+. Op bestelling gebrande hele bonen; monsters beschikbaar.',
    },
    lotMeta: (n, s, p, f, a, notes) => ({
      title: `${n} — Colombiaanse specialty koffie, SCA ${s}, Huila | ${BRAND}`,
      description: `${n} uit Huila, Colombia: ${lowerFirst(p, 'nl')}, ${f}, ${a}. Smaaknotities: ${notes}. Op bestelling gebrande hele bonen; monsters en koerierspartijen.`,
    }),
  },
  de: {
    nav: 'Spezialitäten-Partien',
    eyebrow: 'Auf Bestellung geröstet · Huila, Kolumbien',
    hubTitle: 'Spezialitäten-Partien aus Huila',
    hubLead: 'Neun limitierte Partien mit langen, kontrollierten Fermentationen, mit SCA 86+ bis 87+ bewertet. Verkauft als geröstete ganze Bohnen, auf Bestellung geröstet. Muster erhältlich.',
    roastedOnly: 'Diese fermentierten Kaffees werden nur geröstet verkauft, als ganze Bohnen (mittlere, mittel-dunkle oder dunkle Röstung). Limitierte Partien, je nach Verfügbarkeit und Aufbereitung.',
    viewLot: 'Partie ansehen',
    allLots: 'Alle Spezialitäten-Partien',
    otherLots: 'Weitere Spezialitäten-Partien',
    home: 'Startseite',
    requestQuote: 'Angebot oder Muster anfragen',
    formMessage: 'Ich interessiere mich für die Partie {lot}.',
    labels: {
      region: 'Region', regionValue: 'Huila, Kolumbien', altitude: 'Höhe', process: 'Aufbereitung', fermentation: 'Fermentation',
      score: 'SCA-Bewertung', notes: 'Geschmacksnoten', format: 'Verkauf als', formatValue: 'Geröstete ganze Bohnen · mittlere, mittel-dunkle oder dunkle Röstung',
      leadTime: 'Lieferzeit', leadTimeValue: 'Auf Bestellung geröstet: etwa 15 Tage zum Rösten und Verpacken, plus etwa 5 Tage Kurierversand',
      availability: 'Verfügbarkeit', availabilityValue: 'Limitierte Partie, je nach Verfügbarkeit und Aufbereitung',
    },
    intro: (n, p, f, a, s, notes) => `${n} ist eine limitierte Spezialitäten-Partie aus Huila, Kolumbien: ${p}, ${f}, angebaut auf ${a} und mit SCA ${s} bewertet. In der Tasse: ${notes}.`,
    subtitle: (s) => `Kolumbianischer Spezialitätenkaffee · Huila · SCA ${s}`,
    hubMeta: {
      title: `Spezialitätenkaffee-Partien aus Huila, Kolumbien — SCA 86+ bis 87+ | ${BRAND}`,
      description: 'Neun limitierte Spezialitäten-Partien aus Huila: Coconut Bourbon, Chiroso, Bourbon Ají, Pacamara und mehr, mit langen kontrollierten Fermentationen und SCA 86+ bis 87+. Auf Bestellung geröstete ganze Bohnen; Muster erhältlich.',
    },
    lotMeta: (n, s, p, f, a, notes) => ({
      title: `${n} — Kolumbianischer Spezialitätenkaffee, SCA ${s}, Huila | ${BRAND}`,
      description: `${n} aus Huila, Kolumbien: ${p}, ${f}, ${a}. Geschmacksnoten: ${notes}. Auf Bestellung geröstete ganze Bohnen; Muster und Kurierpartien.`,
    }),
  },
  fr: {
    nav: 'Lots de spécialité',
    eyebrow: 'Torréfié à la commande · Huila, Colombie',
    hubTitle: 'Lots de spécialité du Huila',
    hubLead: 'Neuf lots limités aux fermentations longues et contrôlées, notés SCA 86+ à 87+. Vendus torréfiés en grains, torréfiés à la commande. Échantillons disponibles.',
    roastedOnly: 'Ces cafés fermentés sont vendus uniquement torréfiés, en grains (torréfaction moyenne, moyenne-foncée ou foncée). Lots limités, selon disponibilité et préparation.',
    viewLot: 'Voir le lot',
    allLots: 'Tous les lots de spécialité',
    otherLots: 'Autres lots de spécialité',
    home: 'Accueil',
    requestQuote: 'Demander un devis ou un échantillon',
    formMessage: 'Le lot {lot} m’intéresse.',
    labels: {
      region: 'Région', regionValue: 'Huila, Colombie', altitude: 'Altitude', process: 'Traitement', fermentation: 'Fermentation',
      score: 'Note SCA', notes: 'Notes en tasse', format: 'Vendu', formatValue: 'Torréfié en grains · torréfaction moyenne, moyenne-foncée ou foncée',
      leadTime: 'Délai', leadTimeValue: 'Torréfié à la commande : environ 15 jours pour torréfier et emballer, plus environ 5 jours de transport express',
      availability: 'Disponibilité', availabilityValue: 'Lot limité, selon disponibilité et préparation',
    },
    intro: (n, p, f, a, s, notes) => `${n} est un lot de spécialité limité du Huila, en Colombie : ${lowerFirst(p, 'fr')}, ${f}, cultivé à ${a} et noté SCA ${s}. En tasse : ${notes}.`,
    subtitle: (s) => `Café de spécialité colombien · Huila · SCA ${s}`,
    hubMeta: {
      title: `Lots de café de spécialité du Huila, Colombie — SCA 86+ à 87+ | ${BRAND}`,
      description: 'Neuf lots de spécialité limités du Huila : Coconut Bourbon, Chiroso, Bourbon Ají, Pacamara et plus, aux fermentations longues et contrôlées, SCA 86+ à 87+. Torréfiés en grains à la commande ; échantillons disponibles.',
    },
    lotMeta: (n, s, p, f, a, notes) => ({
      title: `${n} — Café de spécialité colombien, SCA ${s}, Huila | ${BRAND}`,
      description: `${n} du Huila, Colombie : ${lowerFirst(p, 'fr')}, ${f}, ${a}. Notes en tasse : ${notes}. Torréfié en grains à la commande ; échantillons et lots express.`,
    }),
  },
  sv: {
    nav: 'Specialpartier',
    eyebrow: 'Rostas på beställning · Huila, Colombia',
    hubTitle: 'Specialpartier från Huila',
    hubLead: 'Nio begränsade partier med långa, kontrollerade fermenteringar, cuppade till SCA 86+ till 87+. Säljs som rostade hela bönor, rostade på beställning. Prover finns.',
    roastedOnly: 'Dessa fermenterade kaffer säljs endast rostade, som hela bönor (medium, medium-mörk eller mörk rostning). Begränsade partier, beroende på tillgång och beredning.',
    viewLot: 'Visa partiet',
    allLots: 'Alla specialpartier',
    otherLots: 'Andra specialpartier',
    home: 'Hem',
    requestQuote: 'Begär offert eller prov',
    formMessage: 'Jag är intresserad av partiet {lot}.',
    labels: {
      region: 'Region', regionValue: 'Huila, Colombia', altitude: 'Höjd', process: 'Beredning', fermentation: 'Fermentering',
      score: 'SCA-poäng', notes: 'Smaknoter', format: 'Säljs som', formatValue: 'Rostade hela bönor · medium, medium-mörk eller mörk rostning',
      leadTime: 'Leveranstid', leadTimeValue: 'Rostas på beställning: cirka 15 dagar för rostning och packning, plus cirka 5 dagars kurirtransport',
      availability: 'Tillgång', availabilityValue: 'Begränsat parti, beroende på tillgång och beredning',
    },
    intro: (n, p, f, a, s, notes) => `${n} är ett begränsat specialparti från Huila, Colombia: ${lowerFirst(p, 'sv')}, ${f}, odlat på ${a} och cuppat till SCA ${s}. I koppen: ${notes}.`,
    subtitle: (s) => `Colombianskt specialkaffe · Huila · SCA ${s}`,
    hubMeta: {
      title: `Specialkaffepartier från Huila, Colombia — SCA 86+ till 87+ | ${BRAND}`,
      description: 'Nio begränsade specialpartier från Huila: Coconut Bourbon, Chiroso, Bourbon Ají, Pacamara med flera, med långa kontrollerade fermenteringar och SCA 86+ till 87+. Rostade hela bönor på beställning; prover finns.',
    },
    lotMeta: (n, s, p, f, a, notes) => ({
      title: `${n} — Colombianskt specialkaffe, SCA ${s}, Huila | ${BRAND}`,
      description: `${n} från Huila, Colombia: ${lowerFirst(p, 'sv')}, ${f}, ${a}. Smaknoter: ${notes}. Rostade hela bönor på beställning; prover och kurirpartier.`,
    }),
  },
  ar: {
    nav: 'محاصيل مختصة',
    eyebrow: 'تحميص حسب الطلب · هويلا، كولومبيا',
    hubTitle: 'محاصيل مختصة من هويلا',
    hubLead: 'تسعة محاصيل محدودة بتخمير طويل ومضبوط، بتقييم SCA 86 فأكثر. تُباع قهوة محمّصة حبوبًا كاملة، ونحمّصها حسب الطلب. العينات متوفرة.',
    roastedOnly: 'هذا البن المُخمَّر يُباع محمّصًا فقط، حبوبًا كاملة (تحميص متوسط أو متوسط إلى داكن أو داكن). محاصيل محدودة حسب التوفر والتحضير.',
    viewLot: 'عرض المحصول',
    allLots: 'كل المحاصيل المختصة',
    otherLots: 'محاصيل مختصة أخرى',
    home: 'الرئيسية',
    requestQuote: 'اطلبوا عرض سعر أو عينة',
    formMessage: 'أنا مهتم بمحصول {lot}.',
    labels: {
      region: 'المنطقة', regionValue: 'هويلا، كولومبيا', altitude: 'الارتفاع', process: 'المعالجة', fermentation: 'التخمير',
      score: 'تقييم SCA', notes: 'الإيحاءات', format: 'يُباع', formatValue: 'حبوب كاملة محمّصة · تحميص متوسط أو متوسط إلى داكن أو داكن',
      leadTime: 'مدة التسليم', leadTimeValue: 'يُحمَّص حسب الطلب: نحو 15 يومًا للتحميص والتعبئة، ونحو 5 أيام للشحن السريع',
      availability: 'التوفر', availabilityValue: 'محصول محدود حسب التوفر والتحضير',
    },
    intro: (n, p, f, a, s, notes) => `${n} محصول مختص محدود من هويلا في كولومبيا. المعالجة: ${p}، ${f}، على ارتفاع ${a}، والتقييم ${s} نقطة SCA. الإيحاءات: ${notes}.`,
    subtitle: (s) => `قهوة كولومبية مختصة · هويلا · SCA ${s}`,
    hubMeta: {
      title: `محاصيل قهوة مختصة من هويلا، كولومبيا — تقييم SCA 86 فأكثر | ${BRAND}`,
      description: 'تسعة محاصيل مختصة محدودة من هويلا: Coconut Bourbon وChiroso وBourbon Ají وPacamara وغيرها، بتخمير طويل ومضبوط وتقييم SCA 86 فأكثر. حبوب محمّصة حسب الطلب؛ العينات متوفرة.',
    },
    lotMeta: (n, s, p, f, a, notes) => ({
      // \u200E keeps the «+» of the score on its right side when the title is shown in a right-to-left line (search results).
      title: `${n} — قهوة كولومبية مختصة، SCA ${s}\u200E، هويلا | ${BRAND}`,
      description: `${n} من هويلا، كولومبيا: ${p}، ${f}، ${a}. الإيحاءات: ${notes}. حبوب كاملة محمّصة حسب الطلب؛ عينات وشحنات سريعة.`,
    }),
  },
};

LOTS_TEXT.ar = isolateArabic(LOTS_TEXT.ar);

/** Notes joined as text (lower-case after the first word, except German and Arabic). */
export function notesText(lot: Lot, lang: Language): string {
  const sep = lang === 'ar' ? '، ' : ', ';
  return noteLabels(lot, lang).map((n) => lowerFirst(n, lang)).join(sep);
}

export function lotIntro(lot: Lot, lang: Language): string {
  return LOTS_TEXT[lang].intro(lot.name, processLabel(lot, lang), fermentationLabel(lot, lang), altitudeLabel(lot.altitude, lang), lot.score, notesText(lot, lang));
}

export function lotMeta(id: LotId, lang: Language): PageMeta {
  const lot = lotById(id);
  return LOTS_TEXT[lang].lotMeta(lot.name, lot.score, processRaw(lot, lang), fermentationLabel(lot, lang), altitudeLabel(lot.altitude, lang), notesText(lot, lang));
}
