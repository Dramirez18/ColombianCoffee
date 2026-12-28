import { COMPANY } from './constants';
import { content } from './content';
import { parsePath } from './router';
import { countClick } from './analytics';

/**
 * Enlaces de contacto de la empresa (WhatsApp y correo), en cualquier página. Los enlaces del panel de administración
 * hacia clientes quedan intactos: solo se tocan el número y el correo de la empresa.
 *
 * 1. WhatsApp: al hacer clic se añade «[web: /ruta]» al final del mensaje precargado, para saber qué página trajo cada
 *    contacto. Los enlaces sin mensaje (menú y pie de página) reciben el mensaje de cotización del idioma de la página.
 * 2. Cada clic se cuenta en Vercel (ver analytics.ts), también el de quien después no envía el mensaje.
 */
export function installContactLinks(): void {
  const whatsapp = `a[href^="${COMPANY.contact.whatsappLink}"]`;
  const mail = `a[href^="mailto:${COMPANY.contact.email}"]`;

  const onClick = (event: MouseEvent) => {
    if (!(event.target instanceof Element)) return;
    // «auxclick» cubre la rueda del ratón, que abre el enlace, y también el botón derecho, que no lo abre.
    const opens = event.type === 'click' || event.button === 1;

    const link = event.target.closest<HTMLAnchorElement>(whatsapp);
    if (link) {
      tagSource(link);
      if (opens) countClick('whatsapp');
    } else if (opens && event.target.closest(mail)) {
      countClick('correo');
    }
  };

  // Captura: corre antes de que el navegador abra el enlace.
  document.addEventListener('click', onClick, true);
  document.addEventListener('auxclick', onClick, true);
}

function tagSource(link: HTMLAnchorElement): void {
  const [base, query = ''] = link.href.split('?');
  let text = new URLSearchParams(query).get('text') ?? '';
  if (text.includes('[web:')) return; // ya etiquetado (clics repetidos)
  if (!text) text = content(parsePath(window.location.pathname).lang ?? 'en').contact.whatsappMessage;

  link.href = `${base}?text=${encodeURIComponent(`${text.trimEnd()}\n[web: ${window.location.pathname}]`)}`;
}
