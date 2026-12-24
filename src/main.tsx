import { StrictMode } from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import { inject } from '@vercel/analytics';
import './index.css';
import App from './App';
import { parsePath, pathFor } from './router';
import { installWhatsappSource } from './whatsappSource';

// Vercel Web Analytics: sin cookies, solo en el navegador (no toca el pre-render). Mide visitas y referentes.
inject();
// Etiqueta «[web: /ruta]» en los mensajes de WhatsApp para saber qué página trae cada contacto.
installWhatsappSource();

const container = document.getElementById('root')!;
const path = window.location.pathname;
const { lang, tab } = parsePath(path);
// Client-only views (customer account, admin, not found) are not pre-rendered: render them from scratch.
const clientOnly = tab === 'account' || tab === 'admin' || tab === 'notfound';
// A page reached with another language's slug (/es/green-coffee) or an /en prefix has no HTML of its
// own either: show the right page and correct the address.
const canonical = pathFor(tab, lang ?? 'en');
if (!clientOnly && path !== canonical) {
  window.history.replaceState({}, '', canonical + window.location.search + window.location.hash);
}

const app = (
  <StrictMode>
    <App initialPath={clientOnly ? path : canonical} initialLang={lang ?? 'en'} />
  </StrictMode>
);

// Production pages are pre-rendered (scripts/prerender.mjs) → hydrate.
// The Vite dev server serves an empty #root → render from scratch.
if (container.hasChildNodes() && !clientOnly && path === canonical) {
  hydrateRoot(container, app);
} else {
  container.replaceChildren();
  createRoot(container).render(app);
}
