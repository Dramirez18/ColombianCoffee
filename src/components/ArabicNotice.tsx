import { useEffect, useState } from 'react';
import { X } from 'lucide-react';
import { Language, Tab } from '../types';
import { content } from '../content';
import { countClick } from '../analytics';

interface Props {
  lang: Language;
  activeTab: Tab;
  setLang: (lang: Language) => void;
}

/** The six Gulf countries we ship to. Browsers may report any of these names for the same hour. */
const GULF_ZONES = ['Asia/Riyadh', 'Asia/Dubai', 'Asia/Kuwait', 'Asia/Qatar', 'Asia/Bahrain', 'Asia/Muscat'];

/** The visitor's phone or browser is in Arabic, or its clock is a Gulf one, and no language has been chosen yet. */
function shouldOffer(): boolean {
  if (localStorage.getItem('huila-lang')) return false;
  if (navigator.languages.some((l) => /^ar(-|$)/i.test(l))) return true;
  return GULF_ZONES.includes(Intl.DateTimeFormat().resolvedOptions().timeZone);
}

/**
 * «This page is available in Arabic»: a slim bar at the foot of the window for visitors who land on another language,
 * as nearly all Gulf visitors do from Google. It never changes the language by itself.
 *
 * Decided in the browser after mounting, so the pre-rendered HTML does not carry it. Sticky and last in the page: it
 * takes its own room under the footer instead of covering it, and nothing above moves when it appears.
 */
export default function ArabicNotice({ lang, activeTab, setLang }: Props) {
  const [offer, setOffer] = useState(false);
  // Also runs when a language is picked in the menu: from then on there is nothing to offer.
  useEffect(() => setOffer(shouldOffer()), [lang]);

  if (!offer || lang === 'ar' || activeTab === 'account' || activeTab === 'admin' || activeTab === 'notfound') return null;

  const accept = () => {
    countClick('arabe');
    setLang('ar');
  };
  // Closing it means staying in this language, the same as choosing it in the menu.
  const close = () => {
    localStorage.setItem('huila-lang', lang);
    setOffer(false);
  };

  return (
    <div
      role="region"
      aria-label="اللغة"
      lang="ar"
      dir="rtl"
      className="sticky bottom-0 z-40 bg-coffee-900 text-cream font-body border-t border-gold-500/40 print:hidden motion-safe:transition-transform motion-safe:duration-300 motion-safe:ease-out starting:translate-y-full"
    >
      <div className="max-w-7xl mx-auto flex items-center gap-2 ps-4 pe-2 sm:px-6 lg:px-8 py-2">
        <div className="flex-1 flex items-center justify-between sm:justify-center gap-3 sm:gap-5">
          <p className="text-[15px] sm:text-base leading-snug text-balance">هذه الصفحة متاحة بالعربية</p>
          <button
            type="button"
            onClick={accept}
            className="shrink-0 min-h-11 px-5 rounded-full bg-gold-500 hover:bg-gold-400 text-coffee-900 text-[15px] font-semibold whitespace-nowrap transition-colors"
          >
            عرض بالعربية
          </button>
        </div>
        <button
          type="button"
          onClick={close}
          lang={lang}
          aria-label={content(lang).common.close}
          className="shrink-0 size-11 grid place-items-center rounded-full text-coffee-200 hover:text-white hover:bg-white/10 transition-colors"
        >
          <X className="w-5 h-5" aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}
