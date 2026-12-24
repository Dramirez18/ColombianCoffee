import { Language } from './types';
import { isolateArabic } from './bidi';

/**
 * Prospect / quote-request form (Contact page).
 *
 * Nothing is stored on a server: the form builds a structured request and opens WhatsApp or the
 * visitor's email with it, so David receives it where he already answers clients. The request is
 * always written in English (whatever the page language) so every lead reads the same.
 *
 * Port rule (David, 5-Dec-2026): Atlantic and Caribbean routes (Europe, Middle East, Africa, US East
 * Coast, Caribbean) load FOB Cartagena; Pacific routes (Asia, Japan, Australia, Pacific coast of the
 * Americas) load FOB Buenaventura. Countries with both coasts depend on the destination port.
 */

export type Port = 'cartagena' | 'buenaventura' | 'depends';

const PACIFIC = ['CN', 'JP', 'KR', 'TW', 'HK', 'SG', 'MY', 'TH', 'VN', 'ID', 'PH', 'AU', 'NZ', 'CL', 'PE', 'EC'];
const BOTH_COASTS = ['US', 'CA', 'MX', 'PA', 'CR', 'GT', 'IN', 'PK', 'CO'];

/** Countries offered in the form (ISO 3166-1 alpha-2), plus "other". Names come from Intl.DisplayNames. */
export const LEAD_COUNTRIES = [
  // Europe
  'DE', 'NL', 'BE', 'FR', 'ES', 'IT', 'PT', 'GB', 'IE', 'SE', 'NO', 'DK', 'FI', 'PL', 'CH', 'AT', 'CZ', 'GR', 'RO', 'HU', 'LT', 'LV', 'EE', 'UA',
  // Middle East and Africa
  'AE', 'SA', 'QA', 'KW', 'BH', 'OM', 'JO', 'IQ', 'IL', 'LB', 'TR', 'EG', 'MA', 'DZ', 'TN', 'ZA', 'NA', 'KE', 'NG', 'GH',
  // Americas
  'US', 'CA', 'MX', 'PR', 'DO', 'JM', 'TT', 'PA', 'CR', 'GT', 'BR', 'AR', 'UY', 'CL', 'PE', 'EC', 'CO',
  // Asia and Oceania
  'CN', 'JP', 'KR', 'TW', 'HK', 'SG', 'MY', 'TH', 'VN', 'ID', 'PH', 'IN', 'PK', 'AU', 'NZ',
] as const;

/** Shown first, in this order, on the Arabic form: where most of our buyers are. */
export const GULF_FIRST = ['SA', 'AE', 'KW', 'QA', 'BH', 'OM'];
export const OTHER_COUNTRY = 'OTHER';

export function portFor(country: string): Port {
  if (PACIFIC.includes(country)) return 'buenaventura';
  if (BOTH_COASTS.includes(country) || country === OTHER_COUNTRY) return 'depends';
  return 'cartagena';
}

export const BUYER_TYPES = ['roaster', 'importer', 'cafe', 'brand', 'broker', 'other'] as const;
export const PRODUCTS = ['specialty', 'commercial', 'roasted', 'privateLabel', 'samples'] as const;
export const QUANTITIES = ['samples', 'courier', 'pallet', 'half', 'full', 'multi'] as const;
export const INCOTERMS = ['unsure', 'dap', 'fob', 'cif', 'exw'] as const;
export const TIMELINES = ['now', 'month', 'quarter', 'research'] as const;

export type BuyerType = (typeof BUYER_TYPES)[number];
export type ProductChoice = (typeof PRODUCTS)[number];
export type Quantity = (typeof QUANTITIES)[number];
export type Incoterm = (typeof INCOTERMS)[number];
export type Timeline = (typeof TIMELINES)[number];

/** Quantities that travel by courier (DHL, door to door) rather than by sea. */
export const COURIER_QUANTITIES: Quantity[] = ['samples', 'courier'];

export interface LeadFormText {
  eyebrow: string;
  title: string;
  lead: string;
  name: string;
  company: string;
  email: string;
  whatsapp: string;
  country: string;
  countryPlaceholder: string;
  otherCountry: string;
  city: string;
  buyerType: string;
  product: string;
  quantity: string;
  incoterm: string;
  timeline: string;
  message: string;
  choose: string;
  /** {privacy} is replaced by a link labelled `privacyLink`. */
  consent: string;
  privacyLink: string;
  sendWhatsapp: string;
  sendEmail: string;
  copy: string;
  copied: string;
  nothingSent: string;
  terms: string;
  /** {channel}, {email}, {whatsapp} */
  sentNote: string;
  channelWhatsapp: string;
  channelEmail: string;
  errors: { name: string; country: string; product: string; quantity: string; contact: string; consent: string };
  port: Record<Port | 'courier', string>;
  buyerTypes: Record<BuyerType, string>;
  products: Record<ProductChoice, string>;
  quantities: Record<Quantity, string>;
  incoterms: Record<Incoterm, string>;
  timelines: Record<Timeline, string>;
  /** Button on the home page that leads to the form. */
  homeCta: string;
}

const en: LeadFormText = {
  eyebrow: 'Quote request',
  title: 'Tell us what you need',
  lead: 'One minute. We reply within 24 hours on business days with price, availability and the right way to ship it.',
  name: 'Full name',
  company: 'Company',
  email: 'Email',
  whatsapp: 'WhatsApp / phone (with country code)',
  country: 'Destination country',
  countryPlaceholder: 'Choose a country',
  otherCountry: 'Other country',
  city: 'Destination city or port (optional)',
  buyerType: 'You are',
  product: 'Coffee',
  quantity: 'Quantity',
  incoterm: 'Delivery term',
  timeline: 'When do you need it?',
  message: 'Anything else? Grade, cup profile, packaging, documents…',
  choose: 'Choose…',
  consent: 'I agree that Entre Cafés Colombianos uses these details to answer my request, as described in the {privacy}.',
  privacyLink: 'privacy policy',
  sendWhatsapp: 'Send on WhatsApp',
  sendEmail: 'Send by email',
  copy: 'Copy request',
  copied: 'Copied',
  nothingSent: 'Nothing is sent until you press Send in WhatsApp or in your email.',
  terms: 'Terms: orders are paid 100% in advance; samples are charged (coffee + DHL freight).',
  sentNote: 'Your request is ready in {channel}: press Send there to deliver it. If nothing opened, copy the request and send it to {email} or WhatsApp {whatsapp}.',
  channelWhatsapp: 'WhatsApp',
  channelEmail: 'your email',
  errors: {
    name: 'Please write your name.',
    country: 'Please choose the destination country.',
    product: 'Please choose the coffee.',
    quantity: 'Please choose the quantity.',
    contact: 'Leave an email or a WhatsApp number so we can reply.',
    consent: 'Please accept the use of your details so we can answer.',
  },
  port: {
    cartagena: 'Sea freight to your country usually leaves FOB Cartagena (Atlantic route).',
    buenaventura: 'Sea freight to your country usually leaves FOB Buenaventura (Pacific route).',
    depends: 'Sea freight leaves FOB Cartagena (Atlantic or Gulf coast) or FOB Buenaventura (Pacific coast), depending on your port; we confirm it in the quote.',
    courier: 'Courier lots travel by DHL Express to your door (DAP).',
  },
  buyerTypes: {
    roaster: 'Roaster',
    importer: 'Importer / distributor',
    cafe: 'Café or shop',
    brand: 'Brand (private label)',
    broker: 'Broker / agent',
    other: 'Other',
  },
  products: {
    specialty: 'Specialty green coffee (SCA 84+)',
    commercial: 'Commercial green coffee (Excelso / UGQ)',
    roasted: 'Roasted whole bean',
    privateLabel: 'Roasted coffee with my brand',
    samples: 'Samples only',
  },
  quantities: {
    samples: 'Samples (up to 2 kg green / 1 kg roasted)',
    courier: '10–60 kg by courier',
    pallet: '100–1,000 kg (pallet)',
    half: 'Half container (≈10 t)',
    full: "Full 20' container (≈19.25 t)",
    multi: 'Several containers / regular supply',
  },
  incoterms: {
    unsure: 'Not sure, advise me',
    dap: 'Delivered to my door (DAP, courier)',
    fob: 'FOB Colombian port',
    cif: 'CIF / CFR my port',
    exw: 'EXW / FCA Bogotá',
  },
  timelines: {
    now: 'As soon as possible',
    month: 'Within a month',
    quarter: 'In 1–3 months',
    research: 'Just researching',
  },
  homeCta: 'Request a quote (1-minute form)',
};

const es: LeadFormText = {
  eyebrow: 'Solicitud de cotización',
  title: 'Cuéntenos qué necesita',
  lead: 'Un minuto. Respondemos en menos de 24 horas hábiles con precio, disponibilidad y la mejor forma de enviarlo.',
  name: 'Nombre completo',
  company: 'Empresa',
  email: 'Correo electrónico',
  whatsapp: 'WhatsApp / teléfono (con indicativo)',
  country: 'País de destino',
  countryPlaceholder: 'Elija un país',
  otherCountry: 'Otro país',
  city: 'Ciudad o puerto de destino (opcional)',
  buyerType: 'Usted es',
  product: 'Café',
  quantity: 'Cantidad',
  incoterm: 'Término de entrega',
  timeline: '¿Para cuándo lo necesita?',
  message: '¿Algo más? Calidad, perfil de taza, empaque, documentos…',
  choose: 'Elija…',
  consent: 'Acepto que Entre Cafés Colombianos use estos datos para responder mi solicitud, según la {privacy}.',
  privacyLink: 'política de privacidad',
  sendWhatsapp: 'Enviar por WhatsApp',
  sendEmail: 'Enviar por correo',
  copy: 'Copiar solicitud',
  copied: 'Copiado',
  nothingSent: 'No se envía nada hasta que usted pulse Enviar en WhatsApp o en su correo.',
  terms: 'Condiciones: los pedidos se pagan 100 % por anticipado; las muestras se cobran (café + flete DHL).',
  sentNote: 'Su solicitud quedó lista en {channel}: pulse Enviar allí para entregarla. Si no se abrió nada, copie la solicitud y envíela a {email} o al WhatsApp {whatsapp}.',
  channelWhatsapp: 'WhatsApp',
  channelEmail: 'su correo',
  errors: {
    name: 'Escriba su nombre.',
    country: 'Elija el país de destino.',
    product: 'Elija el café.',
    quantity: 'Elija la cantidad.',
    contact: 'Deje un correo o un número de WhatsApp para poder responderle.',
    consent: 'Acepte el uso de sus datos para que podamos responderle.',
  },
  port: {
    cartagena: 'El envío por mar a su país suele salir FOB Cartagena (ruta del Atlántico).',
    buenaventura: 'El envío por mar a su país suele salir FOB Buenaventura (ruta del Pacífico).',
    depends: 'El envío por mar sale FOB Cartagena (costa atlántica o del Golfo) o FOB Buenaventura (costa del Pacífico), según su puerto; lo confirmamos en la cotización.',
    courier: 'Los lotes courier viajan por DHL Express hasta su puerta (DAP).',
  },
  buyerTypes: {
    roaster: 'Tostador',
    importer: 'Importador / distribuidor',
    cafe: 'Cafetería o tienda',
    brand: 'Marca propia',
    broker: 'Bróker / agente',
    other: 'Otro',
  },
  products: {
    specialty: 'Café verde de especialidad (SCA 84+)',
    commercial: 'Café verde comercial (Excelso / UGQ)',
    roasted: 'Tostado en grano',
    privateLabel: 'Tostado con mi marca',
    samples: 'Solo muestras',
  },
  quantities: {
    samples: 'Muestras (hasta 2 kg de verde / 1 kg de tostado)',
    courier: '10–60 kg por courier',
    pallet: '100–1.000 kg (pallet)',
    half: 'Medio contenedor (≈10 t)',
    full: "Contenedor de 20' completo (≈19,25 t)",
    multi: 'Varios contenedores / suministro regular',
  },
  incoterms: {
    unsure: 'No estoy seguro, asesóreme',
    dap: 'Entregado en mi puerta (DAP, courier)',
    fob: 'FOB puerto colombiano',
    cif: 'CIF / CFR mi puerto',
    exw: 'EXW / FCA Bogotá',
  },
  timelines: {
    now: 'Lo antes posible',
    month: 'En el próximo mes',
    quarter: 'En 1–3 meses',
    research: 'Solo estoy averiguando',
  },
  homeCta: 'Pedir cotización (formulario de 1 minuto)',
};

const nl: LeadFormText = {
  eyebrow: 'Offerteaanvraag',
  title: 'Vertel ons wat u nodig hebt',
  lead: 'Eén minuut. Wij antwoorden binnen 24 uur op werkdagen met prijs, beschikbaarheid en de beste manier van verzenden.',
  name: 'Volledige naam',
  company: 'Bedrijf',
  email: 'E-mail',
  whatsapp: 'WhatsApp / telefoon (met landcode)',
  country: 'Land van bestemming',
  countryPlaceholder: 'Kies een land',
  otherCountry: 'Ander land',
  city: 'Stad of haven van bestemming (optioneel)',
  buyerType: 'U bent',
  product: 'Koffie',
  quantity: 'Hoeveelheid',
  incoterm: 'Leveringsvoorwaarde',
  timeline: 'Wanneer hebt u het nodig?',
  message: 'Nog iets? Kwaliteit, smaakprofiel, verpakking, documenten…',
  choose: 'Kies…',
  consent: 'Ik ga ermee akkoord dat Entre Cafés Colombianos deze gegevens gebruikt om mijn aanvraag te beantwoorden, zoals beschreven in het {privacy}.',
  privacyLink: 'privacybeleid',
  sendWhatsapp: 'Versturen via WhatsApp',
  sendEmail: 'Versturen per e-mail',
  copy: 'Aanvraag kopiëren',
  copied: 'Gekopieerd',
  nothingSent: 'Er wordt niets verstuurd totdat u op Verzenden drukt in WhatsApp of in uw e-mail.',
  terms: 'Voorwaarden: bestellingen worden 100% vooraf betaald; monsters worden in rekening gebracht (koffie + DHL-vracht).',
  sentNote: 'Uw aanvraag staat klaar in {channel}: druk daar op Verzenden. Is er niets geopend, kopieer dan de aanvraag en stuur die naar {email} of via WhatsApp naar {whatsapp}.',
  channelWhatsapp: 'WhatsApp',
  channelEmail: 'uw e-mail',
  errors: {
    name: 'Vul uw naam in.',
    country: 'Kies het land van bestemming.',
    product: 'Kies de koffie.',
    quantity: 'Kies de hoeveelheid.',
    contact: 'Laat een e-mailadres of WhatsApp-nummer achter zodat wij kunnen antwoorden.',
    consent: 'Ga akkoord met het gebruik van uw gegevens zodat wij kunnen antwoorden.',
  },
  port: {
    cartagena: 'Zeevracht naar uw land vertrekt meestal FOB Cartagena (Atlantische route).',
    buenaventura: 'Zeevracht naar uw land vertrekt meestal FOB Buenaventura (Pacifische route).',
    depends: 'Zeevracht vertrekt FOB Cartagena (Atlantische of Golfkust) of FOB Buenaventura (Pacifische kust), afhankelijk van uw haven; wij bevestigen dit in de offerte.',
    courier: 'Koerierspartijen gaan per DHL Express tot aan uw deur (DAP).',
  },
  buyerTypes: {
    roaster: 'Brander',
    importer: 'Importeur / distributeur',
    cafe: 'Café of winkel',
    brand: 'Merk (private label)',
    broker: 'Makelaar / agent',
    other: 'Anders',
  },
  products: {
    specialty: 'Specialty groene koffie (SCA 84+)',
    commercial: 'Commerciële groene koffie (Excelso / UGQ)',
    roasted: 'Gebrande bonen',
    privateLabel: 'Gebrande koffie met mijn merk',
    samples: 'Alleen monsters',
  },
  quantities: {
    samples: 'Monsters (tot 2 kg groen / 1 kg gebrand)',
    courier: '10–60 kg per koerier',
    pallet: '100–1.000 kg (pallet)',
    half: 'Halve container (≈10 t)',
    full: "Volle 20'-container (≈19,25 t)",
    multi: 'Meerdere containers / vaste levering',
  },
  incoterms: {
    unsure: 'Weet ik niet, adviseer mij',
    dap: 'Geleverd aan mijn deur (DAP, koerier)',
    fob: 'FOB Colombiaanse haven',
    cif: 'CIF / CFR mijn haven',
    exw: 'EXW / FCA Bogotá',
  },
  timelines: {
    now: 'Zo snel mogelijk',
    month: 'Binnen een maand',
    quarter: 'Over 1–3 maanden',
    research: 'Ik oriënteer me nog',
  },
  homeCta: 'Offerte aanvragen (formulier van 1 minuut)',
};

const de: LeadFormText = {
  eyebrow: 'Angebotsanfrage',
  title: 'Sagen Sie uns, was Sie brauchen',
  lead: 'Eine Minute. Wir antworten an Werktagen innerhalb von 24 Stunden mit Preis, Verfügbarkeit und dem passenden Versandweg.',
  name: 'Vollständiger Name',
  company: 'Firma',
  email: 'E-Mail',
  whatsapp: 'WhatsApp / Telefon (mit Ländervorwahl)',
  country: 'Bestimmungsland',
  countryPlaceholder: 'Land wählen',
  otherCountry: 'Anderes Land',
  city: 'Bestimmungsort oder -hafen (optional)',
  buyerType: 'Sie sind',
  product: 'Kaffee',
  quantity: 'Menge',
  incoterm: 'Lieferbedingung',
  timeline: 'Wann benötigen Sie ihn?',
  message: 'Noch etwas? Qualität, Geschmacksprofil, Verpackung, Dokumente…',
  choose: 'Bitte wählen…',
  consent: 'Ich bin einverstanden, dass Entre Cafés Colombianos diese Angaben zur Beantwortung meiner Anfrage verwendet, wie in der {privacy} beschrieben.',
  privacyLink: 'Datenschutzerklärung',
  sendWhatsapp: 'Per WhatsApp senden',
  sendEmail: 'Per E-Mail senden',
  copy: 'Anfrage kopieren',
  copied: 'Kopiert',
  nothingSent: 'Es wird nichts gesendet, bis Sie in WhatsApp oder in Ihrer E-Mail auf Senden tippen.',
  terms: 'Bedingungen: Bestellungen werden zu 100 % im Voraus bezahlt; Muster sind kostenpflichtig (Kaffee + DHL-Fracht).',
  sentNote: 'Ihre Anfrage liegt in {channel} bereit: Tippen Sie dort auf Senden. Hat sich nichts geöffnet, kopieren Sie die Anfrage und senden Sie sie an {email} oder per WhatsApp an {whatsapp}.',
  channelWhatsapp: 'WhatsApp',
  channelEmail: 'Ihrer E-Mail',
  errors: {
    name: 'Bitte geben Sie Ihren Namen an.',
    country: 'Bitte wählen Sie das Bestimmungsland.',
    product: 'Bitte wählen Sie den Kaffee.',
    quantity: 'Bitte wählen Sie die Menge.',
    contact: 'Hinterlassen Sie eine E-Mail-Adresse oder WhatsApp-Nummer, damit wir antworten können.',
    consent: 'Bitte stimmen Sie der Nutzung Ihrer Angaben zu, damit wir antworten können.',
  },
  port: {
    cartagena: 'Seefracht in Ihr Land geht in der Regel FOB Cartagena (Atlantikroute).',
    buenaventura: 'Seefracht in Ihr Land geht in der Regel FOB Buenaventura (Pazifikroute).',
    depends: 'Seefracht geht FOB Cartagena (Atlantik- oder Golfküste) oder FOB Buenaventura (Pazifikküste), je nach Ihrem Hafen; wir bestätigen es im Angebot.',
    courier: 'Kurierpartien reisen per DHL Express bis an Ihre Tür (DAP).',
  },
  buyerTypes: {
    roaster: 'Rösterei',
    importer: 'Importeur / Händler',
    cafe: 'Café oder Laden',
    brand: 'Marke (Private Label)',
    broker: 'Makler / Agent',
    other: 'Sonstiges',
  },
  products: {
    specialty: 'Specialty-Rohkaffee (SCA 84+)',
    commercial: 'Kommerzieller Rohkaffee (Excelso / UGQ)',
    roasted: 'Geröstete ganze Bohnen',
    privateLabel: 'Röstkaffee mit meiner Marke',
    samples: 'Nur Muster',
  },
  quantities: {
    samples: 'Muster (bis 2 kg Rohkaffee / 1 kg Röstkaffee)',
    courier: '10–60 kg per Kurier',
    pallet: '100–1.000 kg (Palette)',
    half: 'Halber Container (≈10 t)',
    full: "Voller 20'-Container (≈19,25 t)",
    multi: 'Mehrere Container / regelmäßige Lieferung',
  },
  incoterms: {
    unsure: 'Weiß nicht, bitte beraten',
    dap: 'Bis an meine Tür (DAP, Kurier)',
    fob: 'FOB kolumbianischer Hafen',
    cif: 'CIF / CFR mein Hafen',
    exw: 'EXW / FCA Bogotá',
  },
  timelines: {
    now: 'So bald wie möglich',
    month: 'Innerhalb eines Monats',
    quarter: 'In 1–3 Monaten',
    research: 'Ich informiere mich nur',
  },
  homeCta: 'Angebot anfragen (1-Minuten-Formular)',
};

const fr: LeadFormText = {
  eyebrow: 'Demande de devis',
  title: 'Dites-nous ce dont vous avez besoin',
  lead: 'Une minute. Nous répondons sous 24 heures ouvrées avec le prix, la disponibilité et le meilleur mode d’expédition.',
  name: 'Nom complet',
  company: 'Entreprise',
  email: 'E-mail',
  whatsapp: 'WhatsApp / téléphone (avec indicatif)',
  country: 'Pays de destination',
  countryPlaceholder: 'Choisissez un pays',
  otherCountry: 'Autre pays',
  city: 'Ville ou port de destination (facultatif)',
  buyerType: 'Vous êtes',
  product: 'Café',
  quantity: 'Quantité',
  incoterm: 'Condition de livraison',
  timeline: 'Pour quand en avez-vous besoin ?',
  message: 'Autre chose ? Qualité, profil en tasse, emballage, documents…',
  choose: 'Choisissez…',
  consent: 'J’accepte qu’Entre Cafés Colombianos utilise ces informations pour répondre à ma demande, comme décrit dans la {privacy}.',
  privacyLink: 'politique de confidentialité',
  sendWhatsapp: 'Envoyer sur WhatsApp',
  sendEmail: 'Envoyer par e-mail',
  copy: 'Copier la demande',
  copied: 'Copié',
  nothingSent: 'Rien n’est envoyé tant que vous n’appuyez pas sur Envoyer dans WhatsApp ou dans votre messagerie.',
  terms: 'Conditions : les commandes sont payées à 100 % d’avance ; les échantillons sont facturés (café + fret DHL).',
  sentNote: 'Votre demande est prête dans {channel} : appuyez sur Envoyer pour la transmettre. Si rien ne s’est ouvert, copiez la demande et envoyez-la à {email} ou par WhatsApp au {whatsapp}.',
  channelWhatsapp: 'WhatsApp',
  channelEmail: 'votre messagerie',
  errors: {
    name: 'Indiquez votre nom.',
    country: 'Choisissez le pays de destination.',
    product: 'Choisissez le café.',
    quantity: 'Choisissez la quantité.',
    contact: 'Laissez un e-mail ou un numéro WhatsApp pour que nous puissions vous répondre.',
    consent: 'Acceptez l’utilisation de vos informations pour que nous puissions répondre.',
  },
  port: {
    cartagena: 'Le fret maritime vers votre pays part en général FOB Cartagena (route atlantique).',
    buenaventura: 'Le fret maritime vers votre pays part en général FOB Buenaventura (route pacifique).',
    depends: 'Le fret maritime part FOB Cartagena (côte atlantique ou du Golfe) ou FOB Buenaventura (côte pacifique), selon votre port ; nous le confirmons dans le devis.',
    courier: 'Les lots express voyagent par DHL Express jusqu’à votre porte (DAP).',
  },
  buyerTypes: {
    roaster: 'Torréfacteur',
    importer: 'Importateur / distributeur',
    cafe: 'Café ou boutique',
    brand: 'Marque (marque blanche)',
    broker: 'Courtier / agent',
    other: 'Autre',
  },
  products: {
    specialty: 'Café vert de spécialité (SCA 84+)',
    commercial: 'Café vert commercial (Excelso / UGQ)',
    roasted: 'Café torréfié en grains',
    privateLabel: 'Café torréfié à ma marque',
    samples: 'Échantillons uniquement',
  },
  quantities: {
    samples: 'Échantillons (jusqu’à 2 kg de vert / 1 kg de torréfié)',
    courier: '10–60 kg par messagerie express',
    pallet: '100–1 000 kg (palette)',
    half: 'Demi-conteneur (≈10 t)',
    full: "Conteneur 20' complet (≈19,25 t)",
    multi: 'Plusieurs conteneurs / approvisionnement régulier',
  },
  incoterms: {
    unsure: 'Je ne sais pas, conseillez-moi',
    dap: 'Livré à ma porte (DAP, express)',
    fob: 'FOB port colombien',
    cif: 'CIF / CFR mon port',
    exw: 'EXW / FCA Bogotá',
  },
  timelines: {
    now: 'Dès que possible',
    month: 'D’ici un mois',
    quarter: 'Dans 1 à 3 mois',
    research: 'Je me renseigne',
  },
  homeCta: 'Demander un devis (formulaire d’une minute)',
};

const sv: LeadFormText = {
  eyebrow: 'Offertförfrågan',
  title: 'Berätta vad du behöver',
  lead: 'En minut. Vi svarar inom 24 timmar på vardagar med pris, tillgång och bästa sättet att frakta.',
  name: 'Fullständigt namn',
  company: 'Företag',
  email: 'E-post',
  whatsapp: 'WhatsApp / telefon (med landsnummer)',
  country: 'Destinationsland',
  countryPlaceholder: 'Välj ett land',
  otherCountry: 'Annat land',
  city: 'Destinationsort eller hamn (valfritt)',
  buyerType: 'Du är',
  product: 'Kaffe',
  quantity: 'Kvantitet',
  incoterm: 'Leveransvillkor',
  timeline: 'När behöver du det?',
  message: 'Något mer? Kvalitet, smakprofil, förpackning, dokument…',
  choose: 'Välj…',
  consent: 'Jag godkänner att Entre Cafés Colombianos använder uppgifterna för att besvara min förfrågan, enligt {privacy}.',
  privacyLink: 'integritetspolicyn',
  sendWhatsapp: 'Skicka via WhatsApp',
  sendEmail: 'Skicka med e-post',
  copy: 'Kopiera förfrågan',
  copied: 'Kopierat',
  nothingSent: 'Inget skickas förrän du trycker på Skicka i WhatsApp eller i din e-post.',
  terms: 'Villkor: beställningar betalas 100 % i förskott; prover debiteras (kaffe + DHL-frakt).',
  sentNote: 'Din förfrågan är klar i {channel}: tryck på Skicka där. Om inget öppnades, kopiera förfrågan och skicka den till {email} eller via WhatsApp till {whatsapp}.',
  channelWhatsapp: 'WhatsApp',
  channelEmail: 'din e-post',
  errors: {
    name: 'Skriv ditt namn.',
    country: 'Välj destinationsland.',
    product: 'Välj kaffe.',
    quantity: 'Välj kvantitet.',
    contact: 'Lämna en e-postadress eller ett WhatsApp-nummer så att vi kan svara.',
    consent: 'Godkänn användningen av dina uppgifter så att vi kan svara.',
  },
  port: {
    cartagena: 'Sjöfrakt till ditt land går normalt FOB Cartagena (Atlantrutten).',
    buenaventura: 'Sjöfrakt till ditt land går normalt FOB Buenaventura (Stillahavsrutten).',
    depends: 'Sjöfrakt går FOB Cartagena (Atlant- eller Gulfkusten) eller FOB Buenaventura (Stillahavskusten), beroende på din hamn; vi bekräftar det i offerten.',
    courier: 'Kurirpartier går med DHL Express ända fram till dörren (DAP).',
  },
  buyerTypes: {
    roaster: 'Rosteri',
    importer: 'Importör / distributör',
    cafe: 'Kafé eller butik',
    brand: 'Varumärke (private label)',
    broker: 'Mäklare / agent',
    other: 'Annat',
  },
  products: {
    specialty: 'Specialkaffe, råkaffe (SCA 84+)',
    commercial: 'Kommersiellt råkaffe (Excelso / UGQ)',
    roasted: 'Rostade hela bönor',
    privateLabel: 'Rostat kaffe med mitt varumärke',
    samples: 'Endast prover',
  },
  quantities: {
    samples: 'Prover (upp till 2 kg råkaffe / 1 kg rostat)',
    courier: '10–60 kg med kurir',
    pallet: '100–1 000 kg (pall)',
    half: 'Halv container (≈10 t)',
    full: "Hel 20'-container (≈19,25 t)",
    multi: 'Flera containrar / regelbunden leverans',
  },
  incoterms: {
    unsure: 'Vet inte, ge mig råd',
    dap: 'Levererat till min dörr (DAP, kurir)',
    fob: 'FOB colombiansk hamn',
    cif: 'CIF / CFR min hamn',
    exw: 'EXW / FCA Bogotá',
  },
  timelines: {
    now: 'Så snart som möjligt',
    month: 'Inom en månad',
    quarter: 'Om 1–3 månader',
    research: 'Jag undersöker bara',
  },
  homeCta: 'Begär offert (formulär på 1 minut)',
};

const ar: LeadFormText = {
  eyebrow: 'طلب عرض سعر',
  title: 'أخبرونا بما تحتاجون',
  lead: 'دقيقة واحدة. نرد خلال 24 ساعة في أيام العمل بالسعر والتوفر وأنسب طريقة للشحن.',
  name: 'الاسم الكامل',
  company: 'الشركة',
  email: 'البريد الإلكتروني',
  whatsapp: 'واتساب / هاتف (مع رمز الدولة)',
  country: 'بلد الوجهة',
  countryPlaceholder: 'اختاروا بلدًا',
  otherCountry: 'بلد آخر',
  city: 'مدينة أو ميناء الوجهة (اختياري)',
  buyerType: 'أنتم',
  product: 'البن',
  quantity: 'الكمية',
  incoterm: 'شرط التسليم',
  timeline: 'متى تحتاجونه؟',
  message: 'شيء آخر؟ الجودة، ملف التذوق، التعبئة، المستندات…',
  choose: 'اختاروا…',
  consent: 'أوافق على أن تستخدم Entre Cafés Colombianos هذه البيانات للرد على طلبي، وفق {privacy}.',
  privacyLink: 'سياسة الخصوصية',
  sendWhatsapp: 'إرسال عبر واتساب',
  sendEmail: 'إرسال بالبريد الإلكتروني',
  copy: 'نسخ الطلب',
  copied: 'تم النسخ',
  nothingSent: 'لا يُرسل أي شيء حتى تضغطوا على «إرسال» في واتساب أو في بريدكم الإلكتروني.',
  terms: 'الشروط: تُدفع الطلبات مقدمًا بنسبة 100%؛ والعينات مدفوعة (البن + الشحن عبر DHL).',
  sentNote: 'طلبكم جاهز في {channel}: اضغطوا «إرسال» هناك لإيصاله. إن لم يُفتح شيء، انسخوا الطلب وأرسلوه إلى {email} أو عبر واتساب إلى {whatsapp}.',
  channelWhatsapp: 'واتساب',
  channelEmail: 'بريدكم الإلكتروني',
  errors: {
    name: 'يرجى كتابة الاسم.',
    country: 'يرجى اختيار بلد الوجهة.',
    product: 'يرجى اختيار البن.',
    quantity: 'يرجى اختيار الكمية.',
    contact: 'اتركوا بريدًا إلكترونيًا أو رقم واتساب لنتمكن من الرد.',
    consent: 'يرجى الموافقة على استخدام بياناتكم لنتمكن من الرد.',
  },
  port: {
    cartagena: 'يغادر الشحن البحري إلى بلدكم عادةً FOB كارتاخينا (مسار الأطلسي).',
    buenaventura: 'يغادر الشحن البحري إلى بلدكم عادةً FOB بوينافينتورا (مسار المحيط الهادئ).',
    depends: 'يغادر الشحن البحري FOB كارتاخينا (الساحل الأطلسي أو ساحل الخليج) أو FOB بوينافينتورا (ساحل المحيط الهادئ) حسب مينائكم؛ ونؤكد ذلك في عرض السعر.',
    courier: 'الطلبات الصغيرة تُرسل بالشحن السريع عبر DHL Express حتى بابكم (DAP).',
  },
  buyerTypes: {
    roaster: 'محمصة',
    importer: 'مستورد / موزع',
    cafe: 'مقهى أو متجر',
    brand: 'علامة تجارية خاصة',
    broker: 'وسيط / وكيل',
    other: 'أخرى',
  },
  products: {
    specialty: 'بن أخضر مختص (SCA 84+)',
    commercial: 'بن أخضر تجاري (Excelso / UGQ)',
    roasted: 'بن محمّص حبوب كاملة',
    privateLabel: 'بن محمّص بعلامتي التجارية',
    samples: 'عينات فقط',
  },
  quantities: {
    samples: 'عينات (حتى 2 كجم أخضر / 1 كجم محمّص)',
    courier: '10–60 كجم بالشحن السريع',
    pallet: '100–1,000 كجم (منصة نقالة)',
    half: 'نصف حاوية (≈10 أطنان)',
    full: 'حاوية 20 قدمًا كاملة (≈19.25 طنًا)',
    multi: 'عدة حاويات / توريد منتظم',
  },
  incoterms: {
    unsure: 'لست متأكدًا، انصحوني',
    dap: 'التسليم إلى بابي (DAP، شحن سريع)',
    fob: 'FOB ميناء كولومبي',
    cif: 'CIF / CFR ميناء الوجهة',
    exw: 'EXW / FCA بوغوتا',
  },
  timelines: {
    now: 'في أقرب وقت',
    month: 'خلال شهر',
    quarter: 'خلال 1–3 أشهر',
    research: 'أستطلع فقط',
  },
  homeCta: 'اطلبوا عرض سعر (نموذج دقيقة واحدة)',
};

export const LEAD_FORM_TEXT: Record<Language, LeadFormText> = { en, es, nl, de, fr, sv, ar: isolateArabic(ar) };

export interface LeadValues {
  name: string;
  company: string;
  email: string;
  whatsapp: string;
  country: string;
  city: string;
  buyerType: BuyerType | '';
  product: ProductChoice | '';
  quantity: Quantity | '';
  incoterm: Incoterm | '';
  timeline: Timeline | '';
  message: string;
  consent: boolean;
}

export const EMPTY_LEAD: LeadValues = {
  name: '', company: '', email: '', whatsapp: '', country: '', city: '',
  buyerType: '', product: '', quantity: '', incoterm: '', timeline: '', message: '', consent: false,
};

export type LeadErrors = Partial<Record<keyof LeadFormText['errors'], true>>;

export function validateLead(v: LeadValues): LeadErrors {
  const e: LeadErrors = {};
  if (!v.name.trim()) e.name = true;
  if (!v.country) e.country = true;
  if (!v.product) e.product = true;
  if (!v.quantity) e.quantity = true;
  if (!v.email.trim() && !v.whatsapp.trim()) e.contact = true;
  if (!v.consent) e.consent = true;
  return e;
}

export function countryName(code: string, lang: Language, locale: string): string {
  if (code === OTHER_COUNTRY) return LEAD_FORM_TEXT[lang].otherCountry;
  try {
    return new Intl.DisplayNames([locale], { type: 'region' }).of(code) ?? code;
  } catch {
    return code;
  }
}

const PORT_LINE: Record<Port, string> = {
  cartagena: 'FOB Cartagena (Atlantic route)',
  buenaventura: 'FOB Buenaventura (Pacific route)',
  depends: 'Cartagena or Buenaventura, depending on the destination coast',
};

/** The request David receives — always in English. */
export function buildLeadMessage(v: LeadValues, lang: Language, path: string): string {
  const t = LEAD_FORM_TEXT.en;
  const sea = v.quantity && !COURIER_QUANTITIES.includes(v.quantity);
  const country = v.country ? `${countryName(v.country, 'en', 'en')}${v.country !== OTHER_COUNTRY ? ` (${v.country})` : ''}` : '';
  const lines: [string, string][] = [
    ['Name', v.name.trim()],
    ['Company', v.company.trim()],
    ['Buyer type', v.buyerType ? t.buyerTypes[v.buyerType] : ''],
    ['Destination', [country, v.city.trim()].filter(Boolean).join(' · ')],
    ['Coffee', v.product ? t.products[v.product] : ''],
    ['Quantity', v.quantity ? t.quantities[v.quantity] : ''],
    ['Delivery term', v.incoterm ? t.incoterms[v.incoterm] : ''],
    ['Suggested port', sea && v.country ? PORT_LINE[portFor(v.country)] : ''],
    ['Timeline', v.timeline ? t.timelines[v.timeline] : ''],
    ['Email', v.email.trim()],
    ['WhatsApp / phone', v.whatsapp.trim()],
  ];
  const body = lines.filter(([, value]) => value).map(([label, value]) => `${label}: ${value}`);
  const note = v.message.trim();
  return [
    'Quote request — website form',
    '',
    ...body,
    ...(note ? ['', `Message: ${note}`] : []),
    '',
    `[web: ${path} · ${lang}]`,
  ].join('\n');
}

export function leadSubject(v: LeadValues): string {
  const who = [v.company.trim(), v.name.trim()].filter(Boolean).join(' · ');
  return `Quote request — ${who || 'website form'}`;
}
