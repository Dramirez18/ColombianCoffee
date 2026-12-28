import { inject, pageview } from '@vercel/analytics';

/**
 * Vercel Web Analytics: visitas y clics de contacto, sin cookies y sin datos personales. Solo corre en el navegador
 * (no toca el pre-render).
 *
 * El plan gratuito no permite eventos personalizados, así que cada clic se registra como la visita a una dirección que
 * no existe en la web: «/clic/whatsapp», «/clic/correo»… En el panel salen en «Pages», entre las demás páginas, con su
 * país, su dispositivo y el sitio de donde venía la persona.
 */
export type ClickName =
  /** Enlace de WhatsApp de la empresa, en cualquier página. */
  | 'whatsapp'
  /** Enlace al correo de la empresa. */
  | 'correo'
  /** Formulario de cotización: enviado por WhatsApp o por correo, o copiado. */
  | 'formulario'
  /** Aviso «esta página está disponible en árabe» aceptado. */
  | 'arabe';

/** Clics que Vercel todavía no ha recibido: el script se carga después que la página. */
const clicks: ClickName[] = [];

export function startAnalytics(): void {
  inject({
    // La dirección del clic se pone aquí y no con pageview({ path }): el script de Vercel guarda esa ruta y contaría
    // con ella todas las páginas que la persona abra después.
    beforeSend: (event) => {
      const name = clicks.shift();
      return name ? { ...event, url: `${window.location.origin}/clic/${name}` } : event;
    },
  });
}

/** Cuenta un clic de contacto. */
export function countClick(name: ClickName): void {
  clicks.push(name);
  pageview({});
}

/** Cuenta la página actual: Vercel no se entera del cambio de idioma, que cambia la dirección con replaceState. */
export function countPage(): void {
  pageview({});
}
