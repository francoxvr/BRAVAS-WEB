import { useEffect, useRef, useState } from 'react';
import { Linkedin } from 'lucide-react';
import { Acento, Bajada, Boton, Etiqueta, Llama, Seccion, Titulo, medir } from '@/components/fire';
import FormularioContacto from '@/components/fire/FormularioContacto';
import WhatsappIcon from '@/components/ui/WhatsappIcon';
import { enlaceWhatsapp } from '@/components/layout/Footer';
import type { DatosHome } from '@/lib/fireData';
import styles from './HomeFire.module.css';

// Home BRAVAS FIRE 2027. Todo el texto viene del panel (FIRE · Home), con el de fábrica como respaldo.
// Alterna fondos oscuros y claros como pide el manual: oscuro · violeta · claro · oscuro · claro ·
// oscuro · claro · oscuro · violeta.

/** Hace aparecer suavemente los elementos con data-revelar al entrar en pantalla. */
export function useRevelar() {
  const raiz = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const elementos = raiz.current?.querySelectorAll<HTMLElement>('[data-revelar]');
    if (!elementos?.length) return;
    if (!('IntersectionObserver' in window)) {
      elementos.forEach((el) => el.classList.add(styles.visible));
      return;
    }
    const observador = new IntersectionObserver(
      (entradas) =>
        entradas.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add(styles.visible);
            observador.unobserve(e.target);
          }
        }),
      { rootMargin: '0px 0px -10% 0px' },
    );
    elementos.forEach((el) => observador.observe(el));
    return () => observador.disconnect();
  }, []);
  return raiz;
}

export default function HomeFire({ home, equipo, contacto, sitio }: DatosHome) {
  const raiz = useRevelar();
  const { hero, areas, diferencial, metodologia, tecnologia, plataformas, nosotros } = home;

  return (
    <div ref={raiz} className={styles.raiz}>
      {/* 1 · Portada */}
      <section className={styles.hero} aria-labelledby="hero-titulo">
        <Llama className={styles.heroLlama} />
        <div className={styles.heroContenido}>
          <h1 id="hero-titulo" className={styles.heroTitulo}>
            <span className={styles.heroEtiqueta}>{hero.etiquetaSeo}</span>
            <span className={styles.heroGrande}>
              {hero.titulo} <Acento>{hero.acento}</Acento>
            </span>
          </h1>
          <p className={styles.heroBajada}>{hero.bajada}</p>
          <div className={styles.acciones}>
            <Boton href={hero.ctaPrincipal.enlace} evento="cta_principal">
              {hero.ctaPrincipal.texto}
            </Boton>
            <Boton href={hero.ctaSecundario.enlace} variante="secundario" flecha={false} evento="cta_secundario">
              {hero.ctaSecundario.texto}
            </Boton>
          </div>
        </div>
      </section>

      <p className={styles.franja}>{home.franja}</p>

      {/* 2 · Áreas de negocio */}
      <AreasNegocio {...areas} />

      {/* 3 · Diferencial */}
      <Seccion fondo="dark" id="diferencial" aria-labelledby="dif-titulo">
        <div className={styles.encabezado} data-revelar>
          <Etiqueta>{diferencial.etiqueta}</Etiqueta>
          <Titulo id="dif-titulo">
            {diferencial.titulo}
            <br />
            <Acento>{diferencial.acento}</Acento>
          </Titulo>
          <Bajada>{diferencial.bajada}</Bajada>
        </div>
        <ol className={styles.recorrido} aria-label="Recorrido comercial">
          {diferencial.pasos.map((paso, i) => (
            <li key={paso.titulo} className={styles.recorridoPaso} data-revelar style={{ transitionDelay: `${i * 70}ms` }}>
              <span className={styles.recorridoNumero}>{String(i + 1).padStart(2, '0')}</span>
              <strong>{paso.titulo}</strong>
              <span className={styles.recorridoTexto}>{paso.descripcion}</span>
            </li>
          ))}
        </ol>
        <ul className={styles.puntos} data-revelar>
          {diferencial.puntos.map((p) => (
            <li key={p.texto}>{p.texto}</li>
          ))}
        </ul>
      </Seccion>

      {/* 4 · Metodología */}
      <Metodologia {...metodologia} />

      {/* 5 · Tecnología y datos */}
      <Seccion fondo="dark" id="tecnologia" aria-labelledby="tec-titulo">
        <div className={styles.tecnologia}>
          <div data-revelar>
            <Etiqueta>{tecnologia.etiqueta}</Etiqueta>
            <Titulo id="tec-titulo">{tecnologia.titulo}</Titulo>
            <Bajada>{tecnologia.bajada}</Bajada>
            <ul className={styles.herramientas}>
              {tecnologia.items.map((item) => (
                <li key={item.titulo}>
                  <strong>{item.titulo}</strong>
                  <span>{item.descripcion}</span>
                </li>
              ))}
            </ul>
            <Boton href={tecnologia.cta.enlace} evento="cta_tecnologia">
              {tecnologia.cta.texto}
            </Boton>
          </div>
          <PanelDemostracion aviso={tecnologia.aviso} />
        </div>
      </Seccion>

      {/* 6 · Plataformas */}
      <Plataformas {...plataformas} />

      {/* 7 · Nosotros */}
      <Seccion fondo="dark" id="nosotros" aria-labelledby="nos-titulo" className={styles.nosotrosSeccion}>
        <Llama className={styles.nosotrosLlama} />
        <div className={styles.encabezado} data-revelar>
          <Etiqueta>{nosotros.etiqueta}</Etiqueta>
          <Titulo id="nos-titulo">
            {nosotros.titulo} <Acento>{nosotros.acento}</Acento>
          </Titulo>
          <Bajada>{nosotros.bajada}</Bajada>
        </div>
        <ul className={styles.equipo}>
          {equipo.map((persona) => (
            <li key={persona.nombre} className={styles.persona} data-revelar>
              {persona.foto ? (
                // eslint-disable-next-line @next/next/no-img-element -- foto subida al panel
                <img src={persona.foto} alt={`${persona.nombre}, ${persona.rol}`} loading="lazy" decoding="async" className={styles.foto} />
              ) : (
                <div className={styles.fotoVacia} aria-hidden="true">
                  {persona.nombre.charAt(0)}
                </div>
              )}
              <div>
                <h3 className={styles.personaNombre}>{persona.nombre}</h3>
                <p className={styles.personaRol}>{persona.rol}</p>
                {persona.descripcion && <p className={styles.personaTexto}>{persona.descripcion}</p>}
                {persona.linkedin && (
                  <a href={persona.linkedin} target="_blank" rel="noopener noreferrer" className={styles.personaLinkedin}>
                    <Linkedin size={16} aria-hidden="true" /> LinkedIn <span className="sr-only">de {persona.nombre}</span>
                  </a>
                )}
              </div>
            </li>
          ))}
        </ul>
        <Boton href={nosotros.cta.enlace} variante="secundario" evento="cta_nosotros">
          {nosotros.cta.texto}
        </Boton>
      </Seccion>

      {/* 8 · Contacto */}
      <Seccion fondo="violet" id="contacto" aria-labelledby="contacto-titulo">
        <div className={styles.contacto}>
          <div data-revelar>
            <Etiqueta>{home.contacto.etiqueta}</Etiqueta>
            <Titulo id="contacto-titulo">{home.contacto.titulo}</Titulo>
            <Bajada>{home.contacto.bajada}</Bajada>
            <div className={styles.otrosCanales}>
              <a
                href={enlaceWhatsapp(contacto.whatsapp, sitio.whatsappMensaje)}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.canalWhatsapp}
                onClick={() => medir('whatsapp_click', { ubicacion: 'home_contacto' })}
              >
                <WhatsappIcon size={20} /> Escribinos por WhatsApp
              </a>
              <a href={`mailto:${contacto.email}`} className={styles.canalMail} onClick={() => medir('email_click', { ubicacion: 'home_contacto' })}>
                {contacto.email}
              </a>
            </div>
          </div>
          <div data-revelar>
            <FormularioContacto
              servicios={home.contacto.servicios}
              objetivos={home.contacto.objetivos}
              consentimiento={home.contacto.consentimiento}
              exito={home.contacto.exito}
            />
          </div>
        </div>
      </Seccion>
    </div>
  );
}

/** Metodología: las etapas se iluminan a medida que se hace scroll. */
export function Metodologia({ etiqueta, titulo, bajada, etapas, oscuro = false }: DatosHome['home']['metodologia'] & { oscuro?: boolean }) {
  const [actual, setActual] = useState(0);
  const lista = useRef<HTMLOListElement>(null);

  useEffect(() => {
    const items = lista.current?.querySelectorAll<HTMLElement>('[data-etapa]');
    if (!items?.length || !('IntersectionObserver' in window)) return;
    const observador = new IntersectionObserver(
      (entradas) => {
        entradas.forEach((e) => {
          if (e.isIntersecting) setActual(Number((e.target as HTMLElement).dataset.etapa));
        });
      },
      { rootMargin: '-45% 0px -45% 0px' },
    );
    items.forEach((el) => observador.observe(el));
    return () => observador.disconnect();
  }, []);

  return (
    <Seccion fondo={oscuro ? 'dark' : 'light'} id="metodologia" aria-labelledby="met-titulo">
      <div className={`${styles.metodologia} ${oscuro ? styles.metodologiaOscura : ''}`}>
        <div className={styles.metodologiaIntro}>
          <Etiqueta>{etiqueta}</Etiqueta>
          <Titulo id="met-titulo">{titulo}</Titulo>
          <Bajada>{bajada}</Bajada>
          <div className={styles.progreso} aria-hidden="true">
            <span style={{ width: `${((actual + 1) / Math.max(etapas.length, 1)) * 100}%` }} />
          </div>
        </div>
        <ol ref={lista} className={styles.etapas}>
          {etapas.map((etapa, i) => (
            <li key={etapa.titulo} data-etapa={i} className={i <= actual ? styles.etapaActiva : undefined}>
              <span className={styles.etapaNumero}>{String(i + 1).padStart(2, '0')}</span>
              <div>
                <h3>{etapa.titulo}</h3>
                <p>{etapa.descripcion}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </Seccion>
  );
}

/** Las cuatro áreas de negocio (BRAVAS MEDIA / STRATEGY / TECH / DATA). */
export function AreasNegocio({ etiqueta, titulo, bajada, items, nivel = 2 }: DatosHome['home']['areas'] & { nivel?: 1 | 2 }) {
  return (
    <Seccion id="servicios" aria-labelledby="areas-titulo">
      <div className={styles.encabezado} data-revelar>
        <Etiqueta>{etiqueta}</Etiqueta>
        <Titulo id="areas-titulo">{titulo}</Titulo>
        <Bajada>{bajada}</Bajada>
      </div>
      <div className={styles.areas}>
        {items.map((area) => (
          <article key={area.codigo + area.nombre} className={styles.area} data-revelar>
            <span className={styles.areaCodigo}>{area.codigo}</span>
            {nivel === 1 ? <h2 className={styles.areaNombre}>{area.nombre}</h2> : <h3 className={styles.areaNombre}>{area.nombre}</h3>}
            <p className={styles.areaDescripcion}>{area.descripcion}</p>
            {area.servicios.length > 0 && (
              <ul className={styles.areaServicios}>
                {area.servicios.map((s) => (
                  <li key={s.texto}>{s.texto}</li>
                ))}
              </ul>
            )}
            {area.cta.texto && area.cta.enlace && (
              <a href={area.cta.enlace} className={styles.areaEnlace} onClick={() => medir('cta_area', { area: area.codigo })}>
                {area.cta.texto} <span aria-hidden="true">↗</span>
              </a>
            )}
          </article>
        ))}
      </div>
    </Seccion>
  );
}

/** Logos oficiales incluidos en la web (si no se subió otro desde el panel). Se usan tal cual, sin modificar. */
const LOGOS: Record<string, string> = {
  'meta ads': '/assets/plataformas/meta-ads.svg',
  'google ads': '/assets/plataformas/google-ads.svg',
  'tiktok ads': '/assets/plataformas/tiktok-ads.svg',
  'mercado ads': '/assets/plataformas/mercado-ads.png',
  dv360: '/assets/plataformas/dv360.svg',
};

/** Medios tradicionales: ícono de línea y aclaración opcional debajo del nombre. */
function medioDe(nombre: string): { icono: 'web' | 'radio' | 'tv' | 'via'; aclaracion?: string } {
  const n = nombre.toLowerCase();
  if (n.includes('radio')) return { icono: 'radio' };
  if (n.includes('televis')) return { icono: 'tv' };
  if (n.includes('vía pública') || n.includes('via publica')) return { icono: 'via', aclaracion: 'DOOH' };
  return { icono: 'web' };
}

function IconoMedio({ tipo }: { tipo: 'web' | 'radio' | 'tv' | 'via' }) {
  const comun = { fill: 'none', stroke: 'currentColor', strokeWidth: 1.8, strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const };
  return (
    <svg viewBox="0 0 24 24" width="40" height="40" aria-hidden="true" {...comun}>
      {tipo === 'web' && (
        <>
          <circle cx="12" cy="12" r="9" />
          <path d="M3 12h18M12 3c2.5 2.7 3.8 5.7 3.8 9s-1.3 6.3-3.8 9c-2.5-2.7-3.8-5.7-3.8-9S9.5 5.7 12 3z" />
        </>
      )}
      {tipo === 'radio' && (
        <>
          <rect x="3" y="8" width="18" height="12" rx="2" />
          <circle cx="8" cy="14" r="2.5" />
          <path d="M13 12h5M13 16h5M7 8l9-4" />
        </>
      )}
      {tipo === 'tv' && (
        <>
          <rect x="3" y="7" width="18" height="12" rx="2" />
          <path d="M8 3l4 4 4-4M9 22h6" />
        </>
      )}
      {tipo === 'via' && (
        <>
          <rect x="3" y="4" width="18" height="10" rx="1.5" />
          <path d="M12 14v7M8 21h8M7 4V2M17 4V2" />
        </>
      )}
    </svg>
  );
}

/** Plataformas y medios con los que trabaja Bravas: arriba las digitales con su logo, abajo los medios. */
export function Plataformas({ etiqueta, titulo, bajada, lista, nota }: DatosHome['home']['plataformas']) {
  const logoDe = (p: { nombre: string; logo?: string | null }) => p.logo || LOGOS[p.nombre.trim().toLowerCase()] || null;
  const digitales = lista.filter((p) => logoDe(p));
  const medios = lista.filter((p) => !logoDe(p));
  return (
    <Seccion id="plataformas" aria-labelledby="plat-titulo">
      <div className={styles.encabezado} data-revelar>
        <Etiqueta>{etiqueta}</Etiqueta>
        <Titulo id="plat-titulo">{titulo}</Titulo>
        <Bajada>{bajada}</Bajada>
      </div>
      {digitales.length > 0 && (
        <div className={styles.orbita} data-revelar>
          <svg className={styles.orbitaLinea} viewBox="0 0 1000 200" preserveAspectRatio="none" aria-hidden="true">
            <defs>
              <linearGradient id="plat-orbita" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0" stopColor="#7722A9" />
                <stop offset=".53" stopColor="#F04B86" />
                <stop offset="1" stopColor="#FF9160" />
              </linearGradient>
            </defs>
            <ellipse cx="500" cy="100" rx="490" ry="78" fill="none" stroke="url(#plat-orbita)" strokeWidth="2.5" vectorEffect="non-scaling-stroke" />
          </svg>
          <ul className={styles.plataformasLogos}>
            {digitales.map((p) => (
              <li key={p.nombre}>
                {/* eslint-disable-next-line @next/next/no-img-element -- logo oficial, tal cual */}
                <img src={logoDe(p)!} alt="" loading="lazy" decoding="async" />
                <span>{p.nombre}</span>
              </li>
            ))}
          </ul>
        </div>
      )}
      {medios.length > 0 && (
        <ul className={styles.medios} data-revelar>
          {medios.map((p) => {
            const m = medioDe(p.nombre);
            return (
              <li key={p.nombre}>
                <IconoMedio tipo={m.icono} />
                <span className={styles.medioNombre}>{p.nombre}</span>
                {m.aclaracion && <span className={styles.medioAclaracion}>{m.aclaracion}</span>}
              </li>
            );
          })}
        </ul>
      )}
      {nota && <p className={styles.nota}>{nota}</p>}
    </Seccion>
  );
}

/** Panel de ejemplo: sin números inventados. Siempre lleva el aviso de demostración. */
function PanelDemostracion({ aviso }: { aviso: string }) {
  const metricas = ['Inversión', 'Leads', 'Ventas', 'Retorno'];
  const barras = [34, 52, 41, 70, 61, 88, 76];
  return (
    <figure className={styles.panel} data-revelar>
      <div className={styles.panelCabecera}>
        <span className={styles.panelEtiqueta}>Demostración</span>
        <span className={styles.panelPuntos} aria-hidden="true">
          <i />
          <i />
          <i />
        </span>
      </div>
      <div className={styles.metricas} aria-hidden="true">
        {metricas.map((m) => (
          <div key={m} className={styles.metrica}>
            <small>{m}</small>
            <b>—</b>
          </div>
        ))}
      </div>
      <div className={styles.barras} aria-hidden="true">
        {barras.map((alto, i) => (
          <i key={i} style={{ height: `${alto}%` }} />
        ))}
      </div>
      <div className={styles.embudo} aria-hidden="true">
        {['Consultas', 'Leads calificados', 'Ventas'].map((paso, i) => (
          <span key={paso} style={{ width: `${100 - i * 24}%` }}>
            {paso}
          </span>
        ))}
      </div>
      <figcaption className={styles.panelAviso}>{aviso}</figcaption>
    </figure>
  );
}
