import type { Language } from './types';
import type { PublicTab } from './router';
import { content, PageMeta } from './content';
import { LOTS_TEXT, isLotTab, lotIdOf, lotMeta } from './lots';

/** <title> and description of any public page (content pages, the specialty-lots hub and each lot). */
export function pageMeta(lang: Language, tab: PublicTab): PageMeta {
  if (tab === 'lots') return LOTS_TEXT[lang].hubMeta;
  if (isLotTab(tab)) return lotMeta(lotIdOf(tab), lang);
  return content(lang).meta[tab];
}
