import { COMPANY } from './constants';
import { content } from './content';
import { parsePath } from './router';

// Etiqueta de origen en los enlaces de WhatsApp de la empresa: al hacer clic se añade «[web: /ruta]» al final del
// mensaje precargado, para saber qué página trajo cada contacto (Vercel Hobby no permite eventos personalizados).
// Los enlaces sin mensaje (menú y pie de página) reciben el mensaje de cotización del idioma de la página.
// Solo toca el número de la empresa: los enlaces del panel de administración hacia clientes quedan intactos.
export function installWhatsappSource(): void {
  const selector = `a[href^="${COMPANY.contact.whatsappLink}"]`;

  const tag = (event: Event) => {
    if (!(event.target instanceof Element)) return;
    const link = event.target.closest<HTMLAnchorElement>(selector);
    if (!link) return;

    const [base, query = ''] = link.href.split('?');
    let text = new URLSearchParams(query).get('text') ?? '';
    if (text.includes('[web:')) return; // ya etiquetado (clics repetidos)
    if (!text) text = content(parsePath(window.location.pathname).lang ?? 'en').contact.whatsappMessage;

    link.href = `${base}?text=${encodeURIComponent(`${text.trimEnd()}\n[web: ${window.location.pathname}]`)}`;
  };

  // Captura: corre antes de que el navegador abra el enlace. «auxclick» cubre el clic con la rueda del ratón.
  document.addEventListener('click', tag, true);
  document.addEventListener('auxclick', tag, true);
}
