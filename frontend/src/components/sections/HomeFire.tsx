import { Fragment, useEffect, useRef, useState, useSyncExternalStore } from 'react';
import { Acento, Bajada, Boton, Etiqueta, Llama, Seccion, Titulo, medir } from '@/components/fire';
import WhatsappIcon from '@/components/ui/WhatsappIcon';
import { enlaceWhatsapp } from '@/components/layout/Footer';
import type { DatosHome } from '@/lib/fireData';
import styles from './HomeFire.module.css';

// Home BRAVAS FIRE 2027. Todo el texto viene del panel (FIRE · Home), con el de fábrica como respaldo.
// Reorganizada el 27/12/2026 para no repetir las páginas internas: Metodología y Plataformas quedan
// en /servicios y el formulario completo en /contacto. Alterna fondos como pide el manual:
// oscuro · claro · violeta · oscuro · claro · oscuro · violeta.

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

/**
 * Título de portada: las palabras suben de a una al cargar y la parte coral (acento) entra al final con un
 * brillo que la recorre. Es solo CSS: sin JavaScript también se ve, y con "reducir movimiento" queda quieto.
 */
export function TituloQueSube({ texto, acento }: { texto: string; acento?: string }) {
  const palabras = texto.split(/\s+/).filter(Boolean);
  const acentos = (acento || '').split(/\s+/).filter(Boolean);
  return (
    <>
      {palabras.map((p, i) => (
        <Fragment key={`t${i}`}>
          <span className={styles.palabraSube} style={{ ['--w' as string]: i }}>
            {p}
          </span>{' '}
        </Fragment>
      ))}
      {acentos.map((p, i) => (
        <Fragment key={`a${i}`}>
          {i > 0 && ' '}
          <span className={`${styles.palabraSube} ${styles.palabraAcento}`} style={{ ['--w' as string]: palabras.length + i }}>
            {p}
          </span>
        </Fragment>
      ))}
    </>
  );
}

const PASO_MS = 1800; // lo que tarda la flecha en cruzar cada paso
const PAUSA_FINAL_MS = 2600; // cuánto queda completo antes de volver a empezar
const VACIAR_MS = 700; // la línea se vacía antes de volver a arrancar
const ESPERA_INICIAL_MS = 900; // deja terminar la aparición del bloque antes de arrancar

/**
 * Recorrido comercial animado: una sola línea se carga del primer paso al último con una flecha en la punta,
 * y cada paso se ilumina en coral mientras la flecha lo cruza. Al llegar al final queda completo un momento,
 * se vacía y vuelve a empezar. Solo anima mientras se ve en pantalla. Sin JavaScript o con "reducir
 * movimiento", se ve quieto y completo, como antes.
 */
function RecorridoAnimado({ pasos }: { pasos: { titulo: string; descripcion: string }[] }) {
  const lista = useRef<HTMLOListElement>(null);
  const [animar, setAnimar] = useState(false);
  const [activo, setActivo] = useState(-1);

  useEffect(() => {
    const ol = lista.current;
    if (!ol || !('IntersectionObserver' in window)) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    setAnimar(true);
    let reloj: ReturnType<typeof setTimeout> | undefined;
    let paso = -1;
    // -1 = vacío · 0…n-1 = la flecha cruzando ese paso · n = completo
    const avanzar = () => {
      paso = paso >= pasos.length ? -1 : paso + 1;
      setActivo(paso);
      const espera = paso === pasos.length ? PAUSA_FINAL_MS : paso === -1 ? VACIAR_MS : PASO_MS;
      reloj = setTimeout(avanzar, espera);
    };
    const observador = new IntersectionObserver(
      ([e]) => {
        clearTimeout(reloj);
        // Si sale de pantalla a mitad de camino, al volver arranca de cero para que la línea y los pasos coincidan
        if (e.isIntersecting) {
          paso = -1;
          setActivo(-1);
          reloj = setTimeout(avanzar, ESPERA_INICIAL_MS);
        }
      },
      { threshold: 0.35 },
    );
    observador.observe(ol);
    return () => {
      clearTimeout(reloj);
      observador.disconnect();
    };
  }, [pasos.length]);

  const viajando = activo >= 0;
  // La aparición al hacer scroll va en un envoltorio: React reescribe las clases de la lista y de cada paso
  // a cada avance, y se llevaría la clase "visible" que agrega useRevelar.
  return (
    <div data-revelar className={styles.recorridoMarco}>
      {animar && (
        <span
          className={`${styles.viaje} ${viajando ? styles.viajando : ''}`}
          style={{ ['--viaje-ms' as string]: `${pasos.length * PASO_MS}ms` }}
          aria-hidden="true"
        >
          <span className={styles.viajeLinea} />
          <span className={styles.viajeFlecha}>→</span>
        </span>
      )}
      <ol
        ref={lista}
        className={`${styles.recorrido} ${styles.recorridoClaro} ${animar ? styles.recorridoAnimado : ''}`}
        aria-label="Recorrido comercial"
      >
        {pasos.map((paso, i) => (
          <li
            key={paso.titulo}
            className={`${styles.recorridoPaso} ${i < activo ? styles.pasoLleno : ''} ${i === activo ? styles.pasoActivo : ''}`}
          >
            <span className={styles.recorridoNumero}>{String(i + 1).padStart(2, '0')}</span>
            <strong>{paso.titulo}</strong>
            <span className={styles.recorridoTexto}>{paso.descripcion}</span>
          </li>
        ))}
      </ol>
    </div>
  );
}

export default function HomeFire({ home, equipo, contacto, sitio }: DatosHome) {
  const raiz = useRevelar();
  const { hero, areas, especialidades, clientes, resultados, consultas, diferencial, fundadoras, cierre } = home;

  return (
    <div ref={raiz} className={styles.raiz}>
      {/* 1 · Portada (único H1 de la página) */}
      <section className={styles.hero} aria-labelledby="hero-titulo">
        <Llama className={styles.heroLlama} />
        <div className={styles.heroContenido}>
          <h1 id="hero-titulo" className={styles.heroTitulo}>
            <span className={styles.heroEtiqueta}>{hero.etiquetaSeo}</span>
            <span className={styles.heroGrande}>
              <TituloQueSube texto={hero.titulo} acento={hero.acento} />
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

      {/* 2 · Cuatro especialidades: las mismas áreas de Servicios, en versión corta */}
      <AreasNegocio
        etiqueta={especialidades.etiqueta}
        titulo={especialidades.titulo}
        acento={especialidades.acento}
        bajada={especialidades.bajada}
        items={areas.items}
        cta={especialidades.cta}
        compacto
      />

      {/* 3 · Marcas que confían en Bravas */}
      <Clientes {...clientes} />

      {/* 4 · De la estrategia a los resultados */}
      <Seccion fondo="dark" id="resultados" aria-labelledby="res-titulo">
        <div className={styles.tecnologia}>
          <div data-revelar>
            <Etiqueta>{resultados.etiqueta}</Etiqueta>
            <Titulo id="res-titulo">
              {resultados.titulo} <Acento>{resultados.acento}</Acento>
            </Titulo>
            <Bajada>{resultados.bajada}</Bajada>
            <ul className={styles.trabajos}>
              {resultados.items.map((t) => (
                <li key={t.titulo} className={styles.trabajo}>
                  {t.imagen && (
                    // eslint-disable-next-line @next/next/no-img-element -- imagen subida al panel
                    <img src={t.imagen} alt="" loading="lazy" decoding="async" className={styles.trabajoImagen} />
                  )}
                  <span className={t.estado === 'en-desarrollo' ? styles.estadoEnCurso : styles.estadoDisponible}>
                    {t.estado === 'en-desarrollo' ? 'En desarrollo' : 'Disponible'}
                  </span>
                  <h3 className={styles.trabajoTitulo}>
                    {t.enlace ? (
                      <a href={t.enlace} onClick={() => medir('cta_trabajo', { trabajo: t.titulo })}>
                        {t.titulo}
                      </a>
                    ) : (
                      t.titulo
                    )}
                  </h3>
                  {t.descripcion && <p className={styles.trabajoTexto}>{t.descripcion}</p>}
                </li>
              ))}
            </ul>
            <Boton href={resultados.cta.enlace} evento="cta_resultados">
              {resultados.cta.texto}
            </Boton>
          </div>
          <PanelDemostracion aviso={resultados.aviso} />
        </div>
      </Seccion>

      {/* 5 · No alcanza con generar consultas */}
      <Seccion id="diferencial" aria-labelledby="dif-titulo">
        <div className={styles.encabezado} data-revelar>
          <Etiqueta>{consultas.etiqueta}</Etiqueta>
          <Titulo id="dif-titulo">
            {consultas.titulo}
            <br />
            <Acento>{consultas.acento}</Acento>
          </Titulo>
          <Bajada>{consultas.bajada}</Bajada>
        </div>
        <RecorridoAnimado pasos={diferencial.pasos} />
      </Seccion>

      {/* 6 · Nosotros: presentación breve de las fundadoras */}
      <Seccion fondo="dark" id="nosotros" aria-labelledby="nos-titulo" className={styles.nosotrosSeccion}>
        <Llama className={styles.nosotrosLlama} />
        <div className={styles.encabezado} data-revelar>
          <Etiqueta>{fundadoras.etiqueta}</Etiqueta>
          <Titulo id="nos-titulo">
            {fundadoras.titulo} <Acento>{fundadoras.acento}</Acento>
          </Titulo>
          <Bajada>{fundadoras.bajada}</Bajada>
        </div>
        <ul className={`${styles.equipo} ${styles.equipoBreve}`}>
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
              </div>
            </li>
          ))}
        </ul>
        <Boton href={fundadoras.cta.enlace} variante="secundario" evento="cta_nosotros">
          {fundadoras.cta.texto}
        </Boton>
      </Seccion>

      {/* 7 · Contacto: llamado final. El formulario completo está en /contacto */}
      <Seccion fondo="violet" id="contacto" aria-labelledby="contacto-titulo">
        <div className={styles.cierre} data-revelar>
          <Etiqueta>{cierre.etiqueta}</Etiqueta>
          <Titulo id="contacto-titulo">
            {/* Sin coral: sobre el violeta no tiene contraste suficiente */}
            {cierre.titulo} {cierre.acento}
          </Titulo>
          <Bajada>{cierre.bajada}</Bajada>
          <div className={styles.cierreAcciones}>
            <Boton href={cierre.cta.enlace} evento="cta_contacto">
              {cierre.cta.texto}
            </Boton>
            <a
              href={enlaceWhatsapp(contacto.whatsapp, sitio.whatsappMensaje)}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.canalWhatsapp}
              onClick={() => medir('whatsapp_click', { ubicacion: 'home_contacto' })}
            >
              <WhatsappIcon size={20} /> Escribinos por WhatsApp
            </a>
          </div>
          <a href={`mailto:${contacto.email}`} className={styles.canalMail} onClick={() => medir('email_click', { ubicacion: 'home_contacto' })}>
            {contacto.email}
          </a>
        </div>
      </Seccion>
    </div>
  );
}

/** Carrusel de marcas clientes. Sin logo se muestra el nombre. Se detiene al pasar el mouse y
 *  con "reducir movimiento" queda quieto. La segunda copia de la lista solo sirve para que el
 *  desplazamiento sea continuo: los lectores de pantalla la ignoran. */
/** Logos de clientes incluidos en la web (emparejados: fondo blanco y mismo peso visual).
 *  Se reconocen por una palabra del nombre; un logo subido al panel tiene prioridad. */
const LOGOS_CLIENTES: [string, string][] = [
  ['vca', 'vca-repuestos'],
  ['alianzas', 'alianzas-unicas'],
  ['cemic', 'cemic'],
  ['club del viaje', 'el-club-del-viaje'],
  ['necy', 'necy'],
  ['risco', 'construcciones-risco'],
  ['jyg', 'jyg-apart'],
  ['abrete', 'abrete-corazon'],
  ['auroom', 'espacio-auroom'],
];

function logoCliente(nombre: string): string | null {
  const n = nombre.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
  const par = LOGOS_CLIENTES.find(([clave]) => n.includes(clave));
  return par ? `/assets/clientes/${par[1]}.webp` : null;
}

export function Clientes({ etiqueta, titulo, bajada, lista }: DatosHome['home']['clientes']) {
  if (!lista.length) return null;
  const marcas = (copia: boolean) =>
    lista.map((c) => {
      const logo = c.logo || logoCliente(c.nombre);
      const contenido = logo ? (
        // eslint-disable-next-line @next/next/no-img-element -- logo oficial del cliente
        <img src={logo} alt={copia ? '' : c.nombre} width={200} height={100} loading="lazy" decoding="async" />
      ) : (
        <span>{c.nombre}</span>
      );
      return (
        <li key={c.nombre}>
          {c.enlace ? (
            <a href={c.enlace} target="_blank" rel="noopener noreferrer" tabIndex={copia ? -1 : undefined} onClick={() => medir('cliente_click', { cliente: c.nombre })}>
              {contenido}
            </a>
          ) : (
            contenido
          )}
        </li>
      );
    });
  return (
    <Seccion fondo="violet" id="clientes" aria-labelledby="cli-titulo" className={styles.clientesSeccion}>
      <div className={styles.encabezadoCentrado} data-revelar>
        <Etiqueta>{etiqueta}</Etiqueta>
        <Titulo id="cli-titulo">{titulo}</Titulo>
        {bajada && <Bajada>{bajada}</Bajada>}
      </div>
      <div className={styles.carrusel} data-revelar>
        <ul className={styles.carruselPista}>{marcas(false)}</ul>
        <ul className={`${styles.carruselPista} ${styles.carruselCopia}`} aria-hidden="true">
          {marcas(true)}
        </ul>
      </div>
    </Seccion>
  );
}

/** Metodología: las etapas se iluminan a medida que se hace scroll. */
const RONDA_MS = 2200; // cuánto queda destacada cada etapa

/**
 * Metodología (página Servicios): lista compacta en la que una etapa se destaca por vez y pasa a la siguiente,
 * en ronda, mientras el bloque se ve en pantalla. Pasar el mouse por una etapa la destaca y pausa la ronda.
 * Con "reducir movimiento" no hay ronda (se destaca solo al pasar el mouse); sin JavaScript, lista quieta.
 */
export function Metodologia({ etiqueta, titulo, bajada, etapas, oscuro = false }: DatosHome['home']['metodologia'] & { oscuro?: boolean }) {
  const [actual, setActual] = useState(0);
  const [pausa, setPausa] = useState(false);
  const [enPantalla, setEnPantalla] = useState(false);
  const [moverse, setMoverse] = useState(false);
  const lista = useRef<HTMLOListElement>(null);

  useEffect(() => {
    const el = lista.current;
    if (!el || !('IntersectionObserver' in window)) return;
    setMoverse(!window.matchMedia('(prefers-reduced-motion: reduce)').matches);
    const observador = new IntersectionObserver(([e]) => setEnPantalla(e.isIntersecting), { threshold: 0.3 });
    observador.observe(el);
    return () => observador.disconnect();
  }, []);

  useEffect(() => {
    if (!moverse || !enPantalla || pausa || !etapas.length) return;
    const reloj = setInterval(() => setActual((a) => (a + 1) % etapas.length), RONDA_MS);
    return () => clearInterval(reloj);
  }, [moverse, enPantalla, pausa, etapas.length]);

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
        <ol ref={lista} className={styles.etapas} onMouseLeave={() => setPausa(false)}>
          {etapas.map((etapa, i) => (
            <li
              key={etapa.titulo}
              className={i === actual ? styles.etapaActiva : undefined}
              onMouseEnter={() => {
                setActual(i);
                setPausa(true);
              }}
            >
              <h3>{etapa.titulo}</h3>
              <p>{etapa.descripcion}</p>
            </li>
          ))}
        </ol>
      </div>
    </Seccion>
  );
}

/** Las cuatro áreas de negocio (BRAVAS MEDIA / STRATEGY / TECH / DATA). */
const AREAS_ENTRADA_MS = 2600; // lo que tarda la entrada (cruz + áreas + puntitos) antes de arrancar la ronda
const AREAS_RONDA_MS = 2200; // cuánto queda destacada cada área

/** Se mueve solo si el usuario no pidió menos movimiento; en el servidor se asume quieto. */
const MENOS_MOVIMIENTO = '(prefers-reduced-motion: reduce)';
export function usePuedeMoverse() {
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

/**
 * Áreas de negocio (home y Servicios). Al aparecer, las líneas de la grilla se dibujan desde el centro de la cruz,
 * las áreas entran en orden y sus puntitos de a uno. Después un área por vez se destaca, en ronda, mientras el bloque
 * está en pantalla; pasar el mouse por un área la deja destacada. Sin JavaScript o con "reducir movimiento", quieto.
 */
export function AreasNegocio({
  etiqueta,
  titulo,
  acento,
  bajada,
  items,
  nivel = 2,
  compacto = false,
  cta,
}: DatosHome['home']['areas'] & { acento?: string; nivel?: 1 | 2; compacto?: boolean; cta?: { texto: string; enlace: string } }) {
  const moverse = usePuedeMoverse();
  const grilla = useRef<HTMLDivElement>(null);
  const [enPantalla, setEnPantalla] = useState(false);
  const [visto, setVisto] = useState(false);
  const [listo, setListo] = useState(false);
  const [actual, setActual] = useState(-1);
  const [pausa, setPausa] = useState(false);

  useEffect(() => {
    const el = grilla.current;
    if (!el || !('IntersectionObserver' in window)) return;
    const observador = new IntersectionObserver(
      ([e]) => {
        setEnPantalla(e.isIntersecting);
        if (e.isIntersecting) setVisto(true);
      },
      { threshold: 0.25 },
    );
    observador.observe(el);
    return () => observador.disconnect();
  }, []);

  // Termina la entrada y recién ahí arranca la ronda
  useEffect(() => {
    if (!moverse || !visto) return;
    const espera = setTimeout(() => setListo(true), AREAS_ENTRADA_MS);
    return () => clearTimeout(espera);
  }, [moverse, visto]);

  useEffect(() => {
    if (!listo || !enPantalla || pausa || !items.length) return;
    const avanzar = () => setActual((a) => (a + 1) % items.length);
    const primera = setTimeout(avanzar, 0);
    const reloj = setInterval(avanzar, AREAS_RONDA_MS);
    return () => {
      clearTimeout(primera);
      clearInterval(reloj);
    };
  }, [listo, enPantalla, pausa, items.length]);

  // La clase de estado va en la grilla (no en las áreas, que usan data-revelar)
  const estado = !moverse ? '' : visto ? `${styles.areasAnimada} ${styles.areasDibujada}` : `${styles.areasAnimada} ${styles.areasEsperando}`;

  return (
    <Seccion id="servicios" aria-labelledby="areas-titulo">
      <div className={styles.encabezado} data-revelar>
        <Etiqueta>{etiqueta}</Etiqueta>
        <Titulo id="areas-titulo">
          {titulo}
          {acento && (
            <>
              {' '}
              <Acento>{acento}</Acento>
            </>
          )}
        </Titulo>
        <Bajada>{bajada}</Bajada>
      </div>
      <div ref={grilla} className={`${styles.areas} ${estado}`} onMouseLeave={() => setPausa(false)}>
        {items.map((area, i) => (
          <article
            key={area.codigo + area.nombre}
            className={styles.area}
            data-revelar
            data-activa={listo && i === actual ? '' : undefined}
            style={{ ['--i' as string]: i }}
            onMouseEnter={() => {
              if (!listo) return;
              setActual(i);
              setPausa(true);
            }}
          >
            <span className={styles.areaFondo} aria-hidden="true" />
            <span className={styles.areaCodigo}>{area.codigo}</span>
            {nivel === 1 ? <h2 className={styles.areaNombre}>{area.nombre}</h2> : <h3 className={styles.areaNombre}>{area.nombre}</h3>}
            <p className={styles.areaDescripcion}>{area.descripcion}</p>
            {!compacto && area.servicios.length > 0 && (
              <ul className={styles.areaServicios}>
                {area.servicios.map((s, j) => (
                  <li key={s.texto} style={{ ['--j' as string]: j }}>
                    {s.texto}
                  </li>
                ))}
              </ul>
            )}
            {!compacto && area.cta.texto && area.cta.enlace && (
              <a href={area.cta.enlace} className={styles.areaEnlace} onClick={() => medir('cta_area', { area: area.codigo })}>
                {area.cta.texto} <span aria-hidden="true">↗</span>
              </a>
            )}
          </article>
        ))}
        {/* Líneas de la grilla que se dibujan desde el centro de la cruz (solo con movimiento) */}
        {moverse &&
          items.map((area, i) => (
            <span
              key={`linea-${area.codigo}${area.nombre}`}
              aria-hidden="true"
              className={`${styles.areaLineas} ${i % 2 ? styles.areaLineasDerecha : ''} ${i >= 2 ? styles.areaLineasAbajo : ''}`}
              style={{ ['--fila' as string]: Math.floor(i / 2) + 1, ['--col' as string]: (i % 2) + 1, ['--n' as string]: i + 1 }}
            />
          ))}
      </div>
      {cta?.texto && cta.enlace && (
        <div className={styles.acciones}>
          <Boton href={cta.enlace} variante="accion" evento="cta_servicios">
            {cta.texto}
          </Boton>
        </div>
      )}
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
  const moverse = usePuedeMoverse();
  const orbita = useRef<HTMLDivElement>(null);
  const [enPantalla, setEnPantalla] = useState(false);
  const [visto, setVisto] = useState(false);

  useEffect(() => {
    const el = orbita.current;
    if (!el || !('IntersectionObserver' in window)) return;
    const observador = new IntersectionObserver(
      ([e]) => {
        setEnPantalla(e.isIntersecting);
        if (e.isIntersecting) setVisto(true);
      },
      { threshold: 0.3 },
    );
    observador.observe(el);
    return () => observador.disconnect();
  }, []);

  // Con movimiento: la órbita cambia de colores y una luz la recorre; las tarjetas entran de a una y flotan.
  // Todo se pausa fuera de pantalla. Las clases van en el svg y la lista (no en .orbita, que usa data-revelar).
  const orbitaViva = moverse && enPantalla ? styles.orbitaViva : '';
  const logosEstado = !moverse ? '' : visto ? `${styles.logosVivos} ${enPantalla ? '' : styles.logosPausados}` : styles.logosEsperando;

  return (
    <Seccion id="plataformas" aria-labelledby="plat-titulo">
      <div className={styles.encabezado} data-revelar>
        <Etiqueta>{etiqueta}</Etiqueta>
        <Titulo id="plat-titulo">{titulo}</Titulo>
        <Bajada>{bajada}</Bajada>
      </div>
      {digitales.length > 0 && (
        <div ref={orbita} className={styles.orbita} data-revelar>
          <svg className={`${styles.orbitaLinea} ${orbitaViva}`} viewBox="0 0 1000 200" preserveAspectRatio="none" aria-hidden="true">
            <defs>
              <linearGradient id="plat-orbita" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0" stopColor="#7722A9" className={styles.orbitaParada1} />
                <stop offset=".53" stopColor="#F04B86" className={styles.orbitaParada2} />
                <stop offset="1" stopColor="#FF9160" className={styles.orbitaParada3} />
              </linearGradient>
            </defs>
            <ellipse cx="500" cy="100" rx="490" ry="78" fill="none" stroke="url(#plat-orbita)" strokeWidth="2.5" vectorEffect="non-scaling-stroke" />
            {moverse && (
              <ellipse
                className={styles.orbitaLuz}
                cx="500"
                cy="100"
                rx="490"
                ry="78"
                fill="none"
                pathLength={1000}
                strokeWidth="4"
                strokeLinecap="round"
              />
            )}
          </svg>
          <ul className={`${styles.plataformasLogos} ${logosEstado}`}>
            {digitales.map((p, k) => (
              <li key={p.nombre} style={{ ['--k' as string]: k }}>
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
const METRICAS_BASE = [0.62, 0.48, 0.36, 0.55]; // ancho de la rayita de cada tarjeta (sin cifras inventadas)
const BARRAS_BASE = [34, 52, 41, 70, 61, 88, 76];
const ACTUALIZAR_MS = 2400; // cada cuánto "se actualizan los datos" del panel

/**
 * Panel de demostración. Con JavaScript y sin "reducir movimiento" parece un dashboard en vivo: al aparecer
 * crecen las barras de a una, las tarjetas cargan una rayita y el embudo se llena en orden; después barras y
 * rayitas cambian suave cada tanto. Solo se mueve mientras se ve en pantalla. Sin eso, queda quieto como antes.
 */
function PanelDemostracion({ aviso }: { aviso: string }) {
  const metricas = ['Inversión', 'Leads', 'Ventas', 'Retorno'];
  const panel = useRef<HTMLDivElement>(null);
  const [vivo, setVivo] = useState(false);
  const [encendido, setEncendido] = useState(false);
  const [barras, setBarras] = useState(BARRAS_BASE.map(() => 1));
  const [lineas, setLineas] = useState(METRICAS_BASE);

  useEffect(() => {
    const el = panel.current;
    if (!el || !('IntersectionObserver' in window)) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    setVivo(true);
    let reloj: ReturnType<typeof setInterval> | undefined;
    // Variación suave alrededor del valor original, para que el gráfico no pierda su forma
    const variar = (base: number, rango: number) => Math.max(0.2, Math.min(1, base + (Math.random() * 2 - 1) * rango));
    const observador = new IntersectionObserver(
      ([e]) => {
        clearInterval(reloj);
        if (!e.isIntersecting) return;
        setEncendido(true);
        reloj = setInterval(() => {
          setBarras(BARRAS_BASE.map(() => variar(0.9, 0.12)));
          setLineas(METRICAS_BASE.map((b) => variar(b, 0.15)));
        }, ACTUALIZAR_MS);
      },
      { threshold: 0.3 },
    );
    observador.observe(el);
    return () => {
      clearInterval(reloj);
      observador.disconnect();
    };
  }, []);

  // La aparición al hacer scroll va en el envoltorio: React reescribe las clases del panel al encenderse
  return (
    <div data-revelar>
      <figure
        ref={panel}
        className={`${styles.panel} ${vivo ? styles.panelVivo : ''} ${encendido ? styles.panelEncendido : ''}`}
      >
        <div className={styles.panelCabecera}>
          <span className={styles.panelEtiqueta}>Demostración</span>
          <span className={styles.panelPuntos} aria-hidden="true">
            <i />
            <i />
            <i />
          </span>
        </div>
        <div className={styles.metricas} aria-hidden="true">
          {metricas.map((m, i) => (
            <div key={m} className={styles.metrica}>
              <small>{m}</small>
              <b>
                <span className={styles.metricaGuion}>—</span>
                <span
                  className={styles.metricaLinea}
                  style={{ ['--ancho' as string]: lineas[i], transitionDelay: lineas === METRICAS_BASE ? `${300 + i * 120}ms` : '0ms' }}
                />
              </b>
            </div>
          ))}
        </div>
        <div className={styles.barras} aria-hidden="true">
          {BARRAS_BASE.map((alto, i) => (
            <i
              key={i}
              style={{ height: `${alto}%`, ['--escala' as string]: barras[i], ['--demora' as string]: `${i * 90}ms` }}
            />
          ))}
        </div>
        <div className={styles.embudo} aria-hidden="true">
          {['Consultas', 'Leads calificados', 'Ventas'].map((paso, i) => (
            <span key={paso} style={{ width: `${100 - i * 24}%`, ['--demora' as string]: `${900 + i * 350}ms` }}>
              {paso}
            </span>
          ))}
        </div>
        <figcaption className={styles.panelAviso}>{aviso}</figcaption>
      </figure>
    </div>
  );
}
