import Link from 'next/link';
import type { CSSProperties, ReactNode } from 'react';
import styles from './Fire.module.css';

// Piezas base del sistema de marca BRAVAS FIRE 2027.
// Los logos son los SVG oficiales (public/brand), sacados tal cual del kit: nunca se redibujan.

const cx = (...clases: (string | false | undefined)[]) => clases.filter(Boolean).join(' ');

/* ---------- Logo ---------- */

const LOGOS = {
  'fondo-oscuro': '/brand/bravas-logo-fondo-oscuro.svg',
  'fondo-claro': '/brand/bravas-logo-fondo-claro.svg',
  'mono-negativo': '/brand/bravas-logo-mono-negativo.svg',
  'mono-positivo': '/brand/bravas-logo-mono-positivo.svg',
} as const;

// Proporcion del arte maestro (587,36 x 180). Se respeta siempre: solo se elige el ancho.
const PROPORCION_LOGO = 180 / 587.356;

/** Logo horizontal. Ancho minimo del manual: 120 px. */
export function Logo({ version = 'fondo-oscuro', ancho = 154, className }: { version?: keyof typeof LOGOS; ancho?: number; className?: string }) {
  return (
    // eslint-disable-next-line @next/next/no-img-element -- SVG vectorial: next/image no aporta nada aca
    <img
      src={LOGOS[version]}
      alt="Bravas"
      width={Math.max(ancho, 120)}
      height={Math.round(Math.max(ancho, 120) * PROPORCION_LOGO)}
      className={className}
    />
  );
}

/** La llama (isotipo) como recurso grafico. Es decorativa: no la lee el lector de pantalla. */
export function Llama({ blanca = false, className, style }: { blanca?: boolean; className?: string; style?: CSSProperties }) {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={blanca ? '/brand/bravas-isotipo-blanco.svg' : '/brand/bravas-isotipo.svg'}
      alt=""
      aria-hidden="true"
      width={130}
      height={180}
      className={cx(styles.llama, className)}
      style={style}
    />
  );
}

/* ---------- Estructura ---------- */

type Fondo = 'light' | 'dark' | 'violet';

/** Seccion de pagina con fondo de la paleta y ancho maximo comun. */
export function Seccion({
  fondo = 'light',
  id,
  className,
  children,
  'aria-labelledby': labelledBy,
}: {
  fondo?: Fondo;
  id?: string;
  className?: string;
  children: ReactNode;
  'aria-labelledby'?: string;
}) {
  return (
    <section id={id} aria-labelledby={labelledBy} className={cx(styles.section, styles[fondo], className)}>
      <div className={styles.container}>{children}</div>
    </section>
  );
}

/** Etiqueta chica arriba de los titulos, por ejemplo "Nuestro ecosistema".
 *  Si viene numerada desde el panel ("01 / Nuestro ecosistema"), se muestra sin el número ni la barra (pedido 27/12/2026). */
export function Etiqueta({ children }: { children: ReactNode }) {
  const texto = typeof children === 'string' ? children.replace(/^\s*\d+\s*\/\s*/, '') : children;
  return <span className={styles.eyebrow}>{texto}</span>;
}

/** Titular. nivel 1 = Inter Black Italic (el grande); nivel 2 = Inter ExtraBold. */
export function Titulo({ nivel = 2, id, children }: { nivel?: 1 | 2; id?: string; children: ReactNode }) {
  return nivel === 1 ? (
    <h1 id={id} className={styles.titulo}>
      {children}
    </h1>
  ) : (
    <h2 id={id} className={styles.titulo2}>
      {children}
    </h2>
  );
}

/** Parte del titulo resaltada en Fire Coral ("el comienzo."). */
export function Acento({ children }: { children: ReactNode }) {
  return <span className={styles.acento}>{children}</span>;
}

export function Bajada({ children }: { children: ReactNode }) {
  return <p className={styles.bajada}>{children}</p>;
}

/* ---------- Botones ---------- */

type Variante = 'primario' | 'secundario' | 'accion';

/**
 * Boton-enlace. Los internos usan Link (navegacion rapida); los externos abren en otra pestaña.
 * `evento` se manda a la medicion (dataLayer de GTM) al hacer clic, por ejemplo "cta_principal".
 */
export function Boton({
  href,
  variante = 'primario',
  flecha = true,
  evento,
  children,
}: {
  href: string;
  variante?: Variante;
  flecha?: boolean;
  evento?: string;
  children: ReactNode;
}) {
  const clase = cx(styles.boton, styles[variante]);
  const contenido = (
    <>
      {children}
      {flecha && (
        <span className={styles.flecha} aria-hidden="true">
          ↗
        </span>
      )}
    </>
  );
  const alHacerClic = evento ? () => medir(evento, { destino: href }) : undefined;
  const externo = /^https?:\/\//.test(href) || href.startsWith('mailto:') || href.startsWith('tel:');

  return externo ? (
    <a href={href} className={clase} onClick={alHacerClic} {...(href.startsWith('http') && { target: '_blank', rel: 'noopener noreferrer' })}>
      {contenido}
    </a>
  ) : (
    <Link href={href} className={clase} onClick={alHacerClic}>
      {contenido}
    </Link>
  );
}

/* ---------- Medicion ---------- */

declare global {
  interface Window {
    dataLayer?: Record<string, unknown>[];
    gtag?: (...args: unknown[]) => void;
    fbq?: (...args: unknown[]) => void;
  }
}

// Eventos que también se informan a Meta (Pixel), con su nombre estándar.
// Se diferencia el clic en WhatsApp ("Contact") del lead real confirmado ("Lead").
const EVENTOS_META: Record<string, string> = {
  generate_lead: 'Lead',
  whatsapp_click: 'Contact',
};

/**
 * Registra un evento de medición. Nunca se mandan datos personales (nombre, mail, teléfono).
 *
 * Hoy GA4 (G-SF3KX3R5C2) y el Pixel de Meta se cargan directo en _app.tsx y el contenedor de GTM
 * está vacío, así que el evento se manda:
 *  - a GA4 con gtag('event', …)
 *  - a Meta con fbq('track', …) solo para Lead y Contact
 *  - al dataLayer, por si en el futuro se configura GTM.
 * IMPORTANTE: si algún día se crean en GTM etiquetas para estos mismos eventos, hay que sacar los
 * envíos directos de acá para no contarlos dos veces.
 */
export function medir(evento: string, datos: Record<string, string | number> = {}) {
  if (typeof window === 'undefined') return;
  try {
    window.dataLayer = window.dataLayer || [];
    window.dataLayer.push({ event: evento, ...datos });
    window.gtag?.('event', evento, datos);
    const meta = EVENTOS_META[evento];
    if (meta) window.fbq?.('track', meta);
  } catch {
    // La medición nunca tiene que romper la web
  }
}
