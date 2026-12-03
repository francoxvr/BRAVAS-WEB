// Lee del panel (Payload) el contenido de la web FIRE, en el servidor.
// Se usa en getStaticProps: la página llega armada (Google ve los textos editados) y Next la
// regenera sola cada minuto, así que un cambio en el panel aparece en la web en ~1 minuto.
// Si el panel no responde o una sección está vacía, se usa el contenido de fábrica.

import { getPayload } from 'payload';
import config from '@payload-config';
import { CONTACTO, EQUIPO, HOME, SITIO, completar, type DatosContacto, type FireHome, type FireSitio, type Integrante } from '@/content/fire';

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

export async function datosHome(): Promise<DatosHome> {
  const [layout, home, nosotros] = await Promise.all([datosLayout(), leer('fire-home', 1), leer('nosotros', 1)]);
  const completo = completar(HOME, home);
  // El logo de cada plataforma viene como objeto de "media": nos quedamos con la URL
  completo.plataformas.lista = completo.plataformas.lista.map((p: any) => ({ nombre: p.nombre, logo: url(p.logo) }));
  return serializable({ ...layout, home: completo, equipo: armarEquipo(nosotros) });
}
