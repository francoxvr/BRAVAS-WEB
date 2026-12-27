// Lee del panel (Payload) el contenido de la web FIRE, en el servidor.
// Se usa en getStaticProps: la página llega armada (Google ve los textos editados) y Next la
// regenera sola cada minuto, así que un cambio en el panel aparece en la web en ~1 minuto.
// Si el panel no responde o una sección está vacía, se usa el contenido de fábrica.

import { getPayload } from 'payload';
import config from '@payload-config';
import { CONTACTO, EQUIPO, HOME, PAGINAS, SITIO, completar, type DatosContacto, type FireHome, type FirePaginas, type FireSitio, type Integrante } from '@/content/fire';

export interface DatosLayout {
  sitio: FireSitio;
  contacto: DatosContacto;
}

export interface DatosHome extends DatosLayout {
  home: FireHome;
  equipo: Integrante[];
}

/** Segundos que Next espera antes de volver a leer el panel. */
export const REVALIDAR = 60;

/* eslint-disable @typescript-eslint/no-explicit-any */
const url = (media: any): string | null => (media && typeof media === 'object' && typeof media.url === 'string' ? media.url : null);
const limpio = (v: unknown) => (typeof v === 'string' && v.trim() ? v.trim() : null);

async function leer(slug: string, depth = 0): Promise<any> {
  try {
    const payload = await getPayload({ config });
    return await payload.findGlobal({ slug: slug as any, depth });
  } catch (err) {
    console.warn(`[fireData] No se pudo leer "${slug}" del panel; se usa el contenido de fábrica.`, (err as Error).message);
    return null;
  }
}

function armarContacto(contacto: any, footer: any): DatosContacto {
  const instagram = limpio(contacto?.instagram);
  return {
    email: limpio(contacto?.email) ?? CONTACTO.email,
    whatsapp: (limpio(contacto?.whatsapp) ?? CONTACTO.whatsapp).replace(/\D/g, ''),
    direccion: limpio(contacto?.direccion) ?? CONTACTO.direccion,
    instagram: instagram ? (instagram.startsWith('http') ? instagram : `https://www.instagram.com/${instagram.replace(/^@/, '')}`) : CONTACTO.instagram,
    facebook: limpio(footer?.facebook) ?? CONTACTO.facebook,
    linkedin: limpio(contacto?.linkedin) ?? CONTACTO.linkedin,
  };
}

function armarEquipo(nosotros: any): Integrante[] {
  const miembros = Array.isArray(nosotros?.teamMembers) ? nosotros.teamMembers : [];
  const equipo = miembros
    .filter((m: any) => limpio(m?.nombre))
    .map((m: any) => ({
      nombre: limpio(m.nombre)!,
      rol: limpio(m.rol) ?? '',
      descripcion: limpio(m.descripcion) ?? '',
      foto: url(m.foto),
      linkedin: limpio(m.linkedin),
    }));
  return equipo.length ? equipo : EQUIPO;
}

/** Para los props de Next: sin `undefined` (no se puede serializar). */
const serializable = <T,>(datos: T): T => JSON.parse(JSON.stringify(datos));

export async function datosLayout(): Promise<DatosLayout> {
  const [sitio, contacto, footer] = await Promise.all([leer('fire-sitio'), leer('contacto'), leer('footer')]);
  return serializable({ sitio: completar(SITIO, sitio), contacto: armarContacto(contacto, footer) });
}

/* ---------- Páginas internas ---------- */

type Paginas = FirePaginas;
const texto = (v: unknown, fabrica: string) => limpio(v) ?? fabrica;
const listaDeTextos = (v: unknown): string[] =>
  Array.isArray(v) ? v.map((i: any) => limpio(typeof i === 'string' ? i : i?.texto)).filter((t): t is string => Boolean(t)) : [];

async function paginas(): Promise<Paginas> {
  return completar(PAGINAS, await leer('fire-paginas'));
}

/** Áreas, metodología y plataformas: se editan una sola vez (en FIRE · Home) y se usan en varias páginas. */
async function bloquesCompartidos() {
  const home = completar(HOME, await leer('fire-home', 1));
  home.plataformas.lista = home.plataformas.lista.map((p: any) => ({ nombre: p.nombre, logo: url(p.logo) }));
  return home;
}

export interface Pregunta {
  pregunta: string;
  respuesta: string;
}

export interface DatosServicios extends DatosLayout {
  pagina: Paginas['servicios'];
  intro: { titulo: string; subtitulo: string; descripcion: string; porqueTitulo: string; porqueSubtitulo: string; porqueDescripcion: string };
  areas: FireHome['areas'];
  metodologia: FireHome['metodologia'];
  plataformas: FireHome['plataformas'];
  preguntas: Pregunta[];
}

export async function datosServicios(): Promise<DatosServicios> {
  const [layout, pags, home, s] = await Promise.all([datosLayout(), paginas(), bloquesCompartidos(), leer('servicios')]);
  const preguntas: Pregunta[] = (Array.isArray(s?.faqItems) ? s.faqItems : [])
    .map((f: any) => ({ pregunta: limpio(f?.pregunta) ?? '', respuesta: limpio(f?.respuesta) ?? '' }))
    .filter((f: Pregunta) => f.pregunta && f.respuesta);
  return serializable({
    ...layout,
    pagina: pags.servicios,
    intro: {
      titulo: texto(s?.introTitulo, 'Lo que hacemos'),
      subtitulo: texto(s?.introSubtitulo, 'Estrategia, publicidad y tecnología para hacer crecer tu negocio.'),
      descripcion: texto(s?.introDesc, ''),
      porqueTitulo: texto(s?.introPorqueTitulo, 'Por qué elegir Bravas'),
      porqueSubtitulo: texto(s?.introPorqueSubtitulo, 'No hacemos campañas aisladas. Construimos estrategias que conectan.'),
      porqueDescripcion: texto(s?.introPorqueDesc, ''),
    },
    areas: home.areas,
    metodologia: home.metodologia,
    plataformas: home.plataformas,
    preguntas,
  });
}

export interface DatosNosotros extends DatosLayout {
  pagina: Paginas['nosotros'];
  quienes: { etiqueta: string; titulo: string; parrafos: string[]; imagen: string | null };
  mision: { titulo: string; descripcion: string };
  vision: { titulo: string; descripcion: string };
  equipoSubtitulo: string;
  equipo: Integrante[];
  porque: { etiqueta: string; titulo: string; subtitulo: string; items: string[] };
}

export async function datosNosotros(): Promise<DatosNosotros> {
  const [layout, pags, n] = await Promise.all([datosLayout(), paginas(), leer('nosotros', 1)]);
  const porque = listaDeTextos(n?.porqueItems);
  return serializable({
    ...layout,
    pagina: pags.nosotros,
    quienes: {
      etiqueta: texto(n?.quienesTag, 'Quiénes somos'),
      titulo: texto(n?.quienesTitulo, 'Somos Bravas. Estrategia que vende.'),
      parrafos: [limpio(n?.quienesDesc1), limpio(n?.quienesDesc2)].filter((p): p is string => Boolean(p)),
      imagen: url(n?.quienesImagen),
    },
    mision: {
      titulo: texto(n?.misionTitulo, 'Estrategias que impulsan marcas.'),
      descripcion: texto(n?.misionDesc, 'Ayudamos a las empresas a crecer con estrategias que integran medios, tecnología y datos.'),
    },
    vision: {
      titulo: texto(n?.visionTitulo, 'Evolucionar junto a nuestros clientes.'),
      descripcion: texto(n?.visionDesc, 'Ser una referencia en estrategia, publicidad y tecnología.'),
    },
    equipoSubtitulo: texto(n?.equipoSubtitulo, 'Detrás de cada estrategia hay personas que entienden marcas, medios y negocios.'),
    equipo: armarEquipo(n),
    porque: {
      etiqueta: texto(n?.porqueTag, '¿Por qué elegir Bravas?'),
      titulo: texto(n?.porqueTitulo, 'Diferentes desde el primer día.'),
      subtitulo: texto(n?.porqueSubtitulo, ''),
      items: porque.length ? porque : HOME.diferencial.puntos.map((p) => p.texto),
    },
  });
}

export interface DatosContactoPagina extends DatosLayout {
  pagina: Paginas['contacto'];
  panel: { etiqueta: string; titulo: string; descripcion: string; items: string[] };
  formulario: FireHome['contacto'];
}

export async function datosContactoPagina(): Promise<DatosContactoPagina> {
  const [layout, pags, home, c] = await Promise.all([datosLayout(), paginas(), bloquesCompartidos(), leer('contacto')]);
  return serializable({
    ...layout,
    pagina: pags.contacto,
    panel: {
      etiqueta: texto(c?.panelTag, 'Hablemos'),
      titulo: texto(c?.panelTitulo, 'Contanos sobre tu proyecto'),
      descripcion: texto(c?.panelDescripcion, 'Completá el formulario y te respondemos dentro de las 24 horas hábiles.'),
      items: listaDeTextos(c?.panelItems),
    },
    formulario: home.contacto,
  });
}

export interface SeccionLegal {
  id: 'privacidad' | 'cookies' | 'terminos';
  titulo: string;
  bloques: { titulo: string; contenido: string }[];
}

export interface DatosLegal extends DatosLayout {
  pagina: Paginas['legal'];
  secciones: SeccionLegal[];
}

const LEGAL_FABRICA: Record<SeccionLegal['id'], { titulo: string; bloques: SeccionLegal['bloques'] }> = {
  privacidad: {
    titulo: 'Política de privacidad',
    bloques: [
      { titulo: '1. Información que recopilamos', contenido: 'Bravas recopila la información que nos das voluntariamente a través del formulario de contacto, WhatsApp o mail.' },
      { titulo: '2. Uso de la información', contenido: 'La usamos solo para responder tus consultas y contarte sobre nuestros servicios. No la vendemos ni la compartimos con terceros para publicidad.' },
    ],
  },
  cookies: {
    titulo: 'Cookies',
    bloques: [{ titulo: '¿Qué son las cookies?', contenido: 'Son pequeños archivos de texto que se guardan en tu dispositivo cuando visitás un sitio web.' }],
  },
  terminos: {
    titulo: 'Términos y condiciones',
    bloques: [{ titulo: '1. Aceptación', contenido: 'Al usar el sitio de Bravas aceptás estos términos y condiciones.' }],
  },
};

export async function datosLegal(): Promise<DatosLegal> {
  const [layout, pags, l] = await Promise.all([datosLayout(), paginas(), leer('legal')]);
  const secciones = (Object.keys(LEGAL_FABRICA) as SeccionLegal['id'][]).map((id) => {
    const bloques = (Array.isArray(l?.[id]?.bloques) ? l[id].bloques : [])
      .map((b: any) => ({ titulo: limpio(b?.titulo) ?? '', contenido: limpio(b?.contenido) ?? '' }))
      .filter((b: { titulo: string; contenido: string }) => b.titulo || b.contenido);
    return { id, titulo: LEGAL_FABRICA[id].titulo, bloques: bloques.length ? bloques : LEGAL_FABRICA[id].bloques };
  });
  return serializable({ ...layout, pagina: pags.legal, secciones });
}

export async function datosHome(): Promise<DatosHome> {
  const [layout, home, nosotros] = await Promise.all([datosLayout(), leer('fire-home', 1), leer('nosotros', 1)]);
  const completo = completar(HOME, home);
  // El logo de cada plataforma viene como objeto de "media": nos quedamos con la URL
  completo.plataformas.lista = completo.plataformas.lista.map((p: any) => ({ nombre: p.nombre, logo: url(p.logo) }));
  // Lo mismo con los logos de los clientes y las imágenes de los trabajos
  completo.clientes.lista = completo.clientes.lista
    .filter((c: any) => limpio(c?.nombre))
    .map((c: any) => ({ nombre: limpio(c.nombre)!, logo: url(c.logo), enlace: limpio(c.enlace) ?? '' }));
  completo.resultados.items = completo.resultados.items
    .filter((t: any) => limpio(t?.titulo))
    .map((t: any) => ({
      titulo: limpio(t.titulo)!,
      descripcion: limpio(t.descripcion) ?? '',
      estado: t.estado === 'en-desarrollo' ? 'en-desarrollo' : 'disponible',
      imagen: url(t.imagen),
      enlace: limpio(t.enlace) ?? '',
    }));
  return serializable({ ...layout, home: completo, equipo: armarEquipo(nosotros) });
}
