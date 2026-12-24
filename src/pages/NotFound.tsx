import { Language, Tab } from '../types';
import { t } from '../i18n';
import { PageHeader } from '../components/ui';
import Link from '../components/Link';

interface Props {
  lang: Language;
  navigate: (tab: Tab) => void;
}

export const NOT_FOUND_TEXT: Record<Language, { title: string; lead: string }> = {
  en: { title: 'Page not found', lead: 'This address does not exist or has changed. You can continue from the home page or write to us.' },
  es: { title: 'Página no encontrada', lead: 'Esta dirección no existe o cambió. Puede continuar desde el inicio o escribirnos.' },
  nl: { title: 'Pagina niet gevonden', lead: 'Dit adres bestaat niet of is gewijzigd. Ga verder vanaf de startpagina of schrijf ons.' },
  de: { title: 'Seite nicht gefunden', lead: 'Diese Adresse existiert nicht oder wurde geändert. Gehen Sie zur Startseite oder schreiben Sie uns.' },
  fr: { title: 'Page introuvable', lead: 'Cette adresse n’existe pas ou a changé. Vous pouvez continuer depuis l’accueil ou nous écrire.' },
  sv: { title: 'Sidan hittades inte', lead: 'Adressen finns inte eller har ändrats. Fortsätt från startsidan eller skriv till oss.' },
  ar: { title: 'الصفحة غير موجودة', lead: 'هذا العنوان غير موجود أو تم تغييره. يمكنكم المتابعة من الصفحة الرئيسية أو مراسلتنا.' },
};

export default function NotFound({ lang, navigate }: Props) {
  const text = NOT_FOUND_TEXT[lang];
  return (
    <section className="py-20 lg:py-24">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <PageHeader title={text.title} lead={text.lead} />
        <div className="flex flex-col sm:flex-row justify-center gap-3 text-center text-sm font-semibold">
          <Link tab="home" lang={lang} navigate={navigate} className="bg-coffee-800 hover:bg-coffee-700 text-white px-6 py-3 rounded-full transition-colors">
            {t(lang, 'nav_home')}
          </Link>
          <Link tab="contact" lang={lang} navigate={navigate} className="border border-coffee-300 text-coffee-800 hover:bg-coffee-50 px-6 py-3 rounded-full transition-colors">
            {t(lang, 'nav_contact')}
          </Link>
        </div>
      </div>
    </section>
  );
}
