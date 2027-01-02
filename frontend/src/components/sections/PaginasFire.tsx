import { Fragment, useEffect, useRef, useState, useSyncExternalStore } from 'react';
import { Linkedin, Mail, MapPin } from 'lucide-react';
import { Acento, Bajada, Boton, Etiqueta, Llama, Seccion, Titulo, medir } from '@/components/fire';
import FormularioContacto from '@/components/fire/FormularioContacto';
import WhatsappIcon from '@/components/ui/WhatsappIcon';
import { enlaceWhatsapp } from '@/components/layout/Footer';
import type { Cierre as DatosCierre, Portada as DatosPortada } from '@/content/fire';
import type { DatosContactoPagina, DatosLegal, DatosNosotros, DatosServicios } from '@/lib/fireData';
import { AreasNegocio, Metodologia, Plataformas, useRevelar } from './HomeFire';
import home from './HomeFire.module.css';
import styles from './PaginasFire.module.css';

// Páginas internas FIRE 2027: Servicios, Nosotros, Contacto y Legal.
// Reusan las secciones de la home (áreas, metodología, plataformas) y el contenido que ya estaba en el panel.

/* ---------- Piezas comunes ---------- */

/** Portada de página interna: fondo oscuro, H1 grande con final en coral y la llama. */
export function Portada({ etiqueta, titulo, acento, bajada }: DatosPortada) {
  return (
    <section className={styles.portada} aria-labelledby="portada-titulo">
      <Llama className={styles.portadaLlama} />
      <div className={styles.portadaContenido}>
        <Etiqueta>{etiqueta}</Etiqueta>
        <h1 id="portada-titulo" className={styles.portadaTitulo}>
          {titulo} <Acento>{acento}</Acento>
        </h1>
        {bajada && <p className={styles.portadaBajada}>{bajada}</p>}
      </div>
    </section>
  );
}

/** Franja violeta final con llamado a la acción. */
export function Cierre({ titulo, bajada, cta }: DatosCierre) {
  return (
    <Seccion fondo="violet" aria-labelledby="cierre-titulo" className={styles.cierre}>
      <div className={styles.cierreContenido} data-revelar>
        <div>
          <Titulo id="cierre-titulo">{titulo}</Titulo>
          <Bajada>{bajada}</Bajada>
        </div>
        <Boton href={cta.enlace} evento="cta_principal">
          {cta.texto}
        </Boton>
      </div>
    </Seccion>
  );
}

/** Párrafos separados por líneas en blanco (como se cargan en el panel). */
function Parrafos({ texto, className }: { texto: string; className?: string }) {
  return (
    <>
      {texto
        .split(/\n{2,}/)
        .map((p) => p.trim())
        .filter(Boolean)
        .map((p) => (
          <p key={p.slice(0, 40)} className={className}>
            {p}
          </p>
        ))}
    </>
  );
}

/* ---------- Servicios ---------- */

const PALABRA_MS = 1800; // cuánto queda encendida cada palabra clave del título

/** Se mueve solo si el usuario no pidió menos movimiento; en el servidor se asume quieto. */
const MENOS_MOVIMIENTO = '(prefers-reduced-motion: reduce)';
function usePuedeMoverse() {
  return useSyncExternalStore(
    (avisar) => {
      const consulta = window.matchMedia(MENOS_MOVIMIENTO);
      consulta.addEventListener('change', avisar);
      return () => consulta.removeEventListener('change', avisar);
    },
    () => !window.matchMedia(MENOS_MOVIMIENTO).matches,
    () => false,
  );
}

/** true mientras el elemento está en pantalla (con `unaVez`, queda en true después de verse). */
function useEnPantalla<T extends HTMLElement>(umbral = 0.35, unaVez = false) {
  const ref = useRef<T>(null);
  const [enPantalla, setEnPantalla] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el || !('IntersectionObserver' in window)) return;
    const observador = new IntersectionObserver(
      ([e]) => {
        setEnPantalla(e.isIntersecting);
        if (unaVez && e.isIntersecting) observador.disconnect();
      },
      { threshold: umbral },
    );
    observador.observe(el);
    return () => observador.disconnect();
  }, [umbral, unaVez]);
  return [ref, enPantalla] as const;
}

/**
 * Título de la intro con las palabras largas (6+ letras) encendiéndose en coral de a una, en ronda.
 * El texto viene del panel, así que las palabras clave se eligen solas por largo.
 */
function TituloEncendido({ id, texto }: { id: string; texto: string }) {
  const moverse = usePuedeMoverse();
  const [ref, enPantalla] = useEnPantalla<HTMLDivElement>();
  const palabras = texto.split(/\s+/).filter(Boolean);
  const claves = palabras.flatMap((p, i) => (p.replace(/[^\p{L}]/gu, '').length >= 6 ? [i] : []));
  const [actual, setActual] = useState(-1);

  useEffect(() => {
    if (!moverse || !enPantalla || !claves.length) return;
    let paso = -1;
    const avanzar = () => {
      paso = (paso + 1) % claves.length;
      setActual(claves[paso]);
    };
    let intervalo: ReturnType<typeof setInterval> | undefined;
    const arranque = setTimeout(() => {
      avanzar();
      intervalo = setInterval(avanzar, PALABRA_MS);
    }, 400);
    return () => {
      clearTimeout(arranque);
      clearInterval(intervalo);
      setActual(-1);
    };
    // claves depende solo del texto
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [moverse, enPantalla, texto]);

  return (
    <div ref={ref}>
      <Titulo id={id}>
        {palabras.map((p, i) => (
          <Fragment key={i}>
            {i > 0 && ' '}
            <span className={`${styles.palabra} ${i === actual ? styles.palabraEncendida : ''}`}>{p}</span>
          </Fragment>
        ))}
      </Titulo>
    </div>
  );
}

/** Tarjeta "Por qué elegir Bravas": el borde coral se dibuja de arriba hacia abajo al aparecer. */
function TarjetaPorque({ titulo, subtitulo, descripcion }: { titulo: string; subtitulo: string; descripcion: string }) {
  const moverse = usePuedeMoverse();
  const [ref, dibujada] = useEnPantalla<HTMLDivElement>(0.3, true);
  // Sin JS o sin movimiento queda todo a la vista; con movimiento arranca oculto y se dibuja una vez.
  const estado = !moverse ? '' : dibujada ? styles.tarjetaDibujada : styles.tarjetaEsperando;

  return (
    <div className={styles.destacado} data-revelar>
      <div ref={ref} className={`${styles.destacadoInterior} ${estado}`}>
        <span className={styles.destacadoBorde} aria-hidden="true" />
        <h3 className={styles.destacadoTitulo}>{titulo}</h3>
        <p className={styles.destacadoBajada}>{subtitulo}</p>
        {descripcion && <Parrafos texto={descripcion} className={`${styles.texto} ${styles.destacadoTexto}`} />}
      </div>
    </div>
  );
}

export function PaginaServicios({ pagina, intro, areas, metodologia, plataformas, preguntas }: DatosServicios) {
  const raiz = useRevelar();
  return (
    <div ref={raiz} className={home.raiz}>
      <Portada {...pagina.portada} />

      <Seccion aria-labelledby="intro-titulo">
        <div className={styles.dosColumnas}>
          <div data-revelar>
            <Etiqueta>{intro.titulo}</Etiqueta>
            <TituloEncendido id="intro-titulo" texto={intro.subtitulo} />
            {intro.descripcion && <Parrafos texto={intro.descripcion} className={styles.texto} />}
          </div>
          <TarjetaPorque
            titulo={intro.porqueTitulo}
            subtitulo={intro.porqueSubtitulo}
            descripcion={intro.porqueDescripcion}
          />
        </div>
      </Seccion>

      <div className={styles.areasOscuro}>
        <AreasNegocio {...areas} />
      </div>
      <Metodologia {...metodologia} oscuro />
      <Plataformas {...plataformas} />

      {preguntas.length > 0 && (
        <Seccion fondo="dark" id="preguntas" aria-labelledby="faq-titulo">
          <div className={styles.dosColumnas}>
            <div data-revelar>
              <Etiqueta>Preguntas frecuentes</Etiqueta>
              <Titulo id="faq-titulo">Lo que más nos preguntan.</Titulo>
            </div>
            <div className={styles.preguntas}>
              {preguntas.map((p) => (
                <details key={p.pregunta} className={styles.pregunta} onToggle={(e) => e.currentTarget.open && medir('faq_abrir', { pregunta: p.pregunta })}>
                  <summary>{p.pregunta}</summary>
                  <Parrafos texto={p.respuesta} className={styles.respuesta} />
                </details>
              ))}
            </div>
          </div>
        </Seccion>
      )}

      <Cierre {...pagina.cierre} />
    </div>
  );
}

/* ---------- Nosotros ---------- */

export function PaginaNosotros({ pagina, quienes, mision, vision, equipoSubtitulo, equipo, porque }: DatosNosotros) {
  const raiz = useRevelar();
  return (
    <div ref={raiz} className={home.raiz}>
      <Portada {...pagina.portada} />

      <Seccion id="quienes" aria-labelledby="quienes-titulo">
        <div className={styles.dosColumnas}>
          <div data-revelar>
            <Etiqueta>{quienes.etiqueta}</Etiqueta>
            <Titulo id="quienes-titulo">{quienes.titulo}</Titulo>
            {quienes.parrafos.map((p) => (
              <Parrafos key={p.slice(0, 30)} texto={p} className={styles.texto} />
            ))}
          </div>
          {quienes.imagen && (
            <div className={styles.imagen} data-revelar>
              {/* eslint-disable-next-line @next/next/no-img-element -- imagen subida al panel */}
              <img src={quienes.imagen} alt="" loading="lazy" decoding="async" />
            </div>
          )}
        </div>
      </Seccion>

      <Seccion fondo="dark" id="mision" aria-label="Misión y visión">
        <div className={styles.misionVision}>
          <div data-revelar>
            <Etiqueta>Misión</Etiqueta>
            <h2 className={styles.mvTitulo}>{mision.titulo}</h2>
            <p className={styles.mvTexto}>{mision.descripcion}</p>
          </div>
          <div data-revelar>
            <Etiqueta>Visión</Etiqueta>
            <h2 className={styles.mvTitulo}>{vision.titulo}</h2>
            <p className={styles.mvTexto}>{vision.descripcion}</p>
          </div>
        </div>
      </Seccion>

      <Seccion id="equipo" aria-labelledby="equipo-titulo">
        <div className={home.encabezado} data-revelar>
          <Etiqueta>Equipo</Etiqueta>
          <Titulo id="equipo-titulo">Quiénes están detrás.</Titulo>
          <Bajada>{equipoSubtitulo}</Bajada>
        </div>
        <ul className={styles.equipo}>
          {equipo.map((persona) => (
            <li key={persona.nombre} className={styles.persona} data-revelar>
              <div className={styles.personaFoto}>
                {persona.foto ? (
                  // eslint-disable-next-line @next/next/no-img-element -- foto subida al panel
                  <img src={persona.foto} alt={`${persona.nombre}, ${persona.rol}`} loading="lazy" decoding="async" />
                ) : (
                  <span aria-hidden="true">{persona.nombre.charAt(0)}</span>
                )}
              </div>
              <h3 className={styles.personaNombre}>{persona.nombre}</h3>
              <p className={styles.personaRol}>{persona.rol}</p>
              {persona.descripcion && <p className={styles.texto}>{persona.descripcion}</p>}
              {persona.linkedin && (
                <a href={persona.linkedin} target="_blank" rel="noopener noreferrer" className={styles.personaLinkedin}>
                  <Linkedin size={16} aria-hidden="true" /> LinkedIn <span className="sr-only">de {persona.nombre}</span>
                </a>
              )}
            </li>
          ))}
        </ul>
      </Seccion>

      <Seccion fondo="dark" id="porque" aria-labelledby="porque-titulo">
        <div className={home.encabezado} data-revelar>
          <Etiqueta>{porque.etiqueta}</Etiqueta>
          <Titulo id="porque-titulo">{porque.titulo}</Titulo>
          {porque.subtitulo && <Bajada>{porque.subtitulo}</Bajada>}
        </div>
        <ul className={home.puntos} data-revelar>
          {porque.items.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </Seccion>

      <Cierre {...pagina.cierre} />
    </div>
  );
}

/* ---------- Contacto ---------- */

export function PaginaContacto({ pagina, panel, formulario, contacto, sitio }: DatosContactoPagina) {
  const raiz = useRevelar();
  return (
    <div ref={raiz} className={home.raiz}>
      <Portada {...pagina.portada} />
      <Seccion fondo="violet" id="contacto-form" aria-labelledby="panel-titulo">
        <div className={home.contacto}>
          <div data-revelar>
            <Etiqueta>{panel.etiqueta}</Etiqueta>
            <h2 id="panel-titulo" className={styles.mvTitulo}>
              {panel.titulo}
            </h2>
            <p className={styles.texto}>{panel.descripcion}</p>
            {panel.items.length > 0 && (
              <ul className={styles.puntosClaros}>
                {panel.items.map((i) => (
                  <li key={i}>{i}</li>
                ))}
              </ul>
            )}
            <ul className={styles.canales}>
              <li>
                <a
                  href={enlaceWhatsapp(contacto.whatsapp, sitio.whatsappMensaje)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={home.canalWhatsapp}
                  onClick={() => medir('whatsapp_click', { ubicacion: 'pagina_contacto' })}
                >
                  <WhatsappIcon size={20} /> Escribinos por WhatsApp
                </a>
              </li>
              <li>
                <a href={`mailto:${contacto.email}`} className={styles.canal} onClick={() => medir('email_click', { ubicacion: 'pagina_contacto' })}>
                  <Mail size={18} aria-hidden="true" /> {contacto.email}
                </a>
              </li>
              <li className={styles.canal}>
                <MapPin size={18} aria-hidden="true" /> {contacto.direccion}
              </li>
            </ul>
          </div>
          <div data-revelar>
            <FormularioContacto
              servicios={formulario.servicios}
              objetivos={formulario.objetivos}
              consentimiento={formulario.consentimiento}
              exito={formulario.exito}
            />
          </div>
        </div>
      </Seccion>
    </div>
  );
}

/* ---------- Legal ---------- */

export function PaginaLegal({ pagina, secciones }: DatosLegal) {
  return (
    <>
      <Portada {...pagina.portada} />
      <Seccion aria-label="Información legal">
        <div className={styles.legal}>
          <nav aria-label="Secciones legales" className={styles.legalIndice}>
            <ul>
              {secciones.map((s) => (
                <li key={s.id}>
                  <a href={`#${s.id}`}>{s.titulo}</a>
                </li>
              ))}
            </ul>
          </nav>
          <div>
            {secciones.map((s) => (
              <section key={s.id} id={s.id} className={styles.legalSeccion} aria-labelledby={`${s.id}-titulo`}>
                <h2 id={`${s.id}-titulo`} className={styles.legalTitulo}>
                  {s.titulo}
                </h2>
                {s.bloques.map((b) => (
                  <div key={b.titulo + b.contenido.slice(0, 20)} className={styles.legalBloque}>
                    {b.titulo && <h3>{b.titulo}</h3>}
                    <Parrafos texto={b.contenido} />
                  </div>
                ))}
              </section>
            ))}
          </div>
        </div>
      </Seccion>
    </>
  );
}
