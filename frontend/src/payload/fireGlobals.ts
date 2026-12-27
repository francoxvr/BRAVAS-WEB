import type { Field, GlobalConfig } from 'payload';
import { HOME, PAGINAS, SITIO } from '../content/fire';

// Secciones del panel para la web FIRE 2027. Son NUEVAS (no modifican las anteriores), así que
// agregarlas a la base de datos de producción solo crea tablas nuevas y no toca nada de lo cargado.
// Cada campo viene precargado con el texto de fábrica (src/content/fire.ts); si se deja vacío,
// la web muestra ese mismo texto de fábrica.

type Acceso = GlobalConfig['access'];

const texto = (name: string, label: string, defaultValue?: string, admin?: { description?: string }): Field => ({
  name,
  type: 'text',
  label,
  defaultValue,
  ...(admin && { admin }),
});

const parrafo = (name: string, label: string, defaultValue?: string): Field => ({ name, type: 'textarea', label, defaultValue });

const enlace = (name: string, label: string, defaultValue: { texto: string; enlace: string }): Field => ({
  name,
  type: 'group',
  label,
  fields: [
    texto('texto', 'Texto del botón', defaultValue.texto),
    texto('enlace', 'Enlace', defaultValue.enlace, { description: 'Una página (/contacto), una sección de esta página (#contacto) o una dirección completa (https://…).' }),
  ],
});

const listaTextos = (name: string, label: string, defaultValue: { texto: string }[]): Field => ({
  name,
  type: 'array',
  label,
  defaultValue,
  fields: [texto('texto', 'Texto')],
});

const listaPasos = (name: string, label: string, defaultValue: { titulo: string; descripcion: string }[]): Field => ({
  name,
  type: 'array',
  label,
  defaultValue,
  fields: [texto('titulo', 'Título'), parrafo('descripcion', 'Descripción')],
});

const listaEnlaces = (name: string, label: string, defaultValue: { texto: string; enlace: string }[]): Field => ({
  name,
  type: 'array',
  label,
  defaultValue,
  fields: [texto('texto', 'Texto'), texto('enlace', 'Enlace')],
});

const grupo = (name: string, label: string, fields: Field[]): Field => ({ name, type: 'group', label, fields });

export function crearGlobalesFire({ publicRead, loggedInOnly }: { publicRead: () => boolean; loggedInOnly: NonNullable<Acceso>['update'] }) {
  const access: Acceso = { read: publicRead, update: loggedInOnly };

  const FireSitio: GlobalConfig = {
    slug: 'fire-sitio',
    label: 'FIRE · Header y footer',
    admin: { group: 'Web FIRE 2027', description: 'Menú, botón principal y textos del pie de página. Los datos de contacto y redes se editan en "Contacto" y "Footer".' },
    access,
    fields: [
      listaEnlaces('menu', 'Menú', SITIO.menu),
      enlace('cta', 'Botón principal del header', SITIO.cta),
      texto('concepto', 'Concepto de marca', SITIO.concepto),
      texto('slogan', 'Slogan', SITIO.slogan),
      parrafo('footerDescripcion', 'Descripción en el footer', SITIO.footerDescripcion),
      listaEnlaces('footerServicios', 'Servicios en el footer', SITIO.footerServicios),
      texto('copyright', 'Derechos reservados', SITIO.copyright),
      texto('whatsappMensaje', 'Mensaje inicial de WhatsApp', SITIO.whatsappMensaje, {
        description: 'Texto que aparece escrito cuando alguien toca un botón de WhatsApp.',
      }),
    ],
  };

  const FireHome: GlobalConfig = {
    slug: 'fire-home',
    label: 'FIRE · Home',
    admin: { group: 'Web FIRE 2027', description: 'Textos e imágenes de la página de inicio. El diseño (colores, tipografía, logo) no se edita desde acá.' },
    access,
    fields: [
      {
        type: 'tabs',
        // Las pestañas siguen el orden de la Home reorganizada (27/12/2026). Mover campos entre
        // pestañas no cambia la base de datos: las pestañas sin nombre son solo visuales.
        tabs: [
          {
            label: 'SEO',
            fields: [
              grupo('seo', 'Google y redes', [
                texto('titulo', 'Título para Google', HOME.seo.titulo, { description: 'Ideal: hasta 60 caracteres.' }),
                parrafo('descripcion', 'Descripción para Google', HOME.seo.descripcion),
              ]),
            ],
          },
          {
            label: '1 · Portada',
            fields: [
              grupo('hero', 'Portada', [
                texto('etiquetaSeo', 'Línea chica sobre el título', HOME.hero.etiquetaSeo, {
                  description: 'Dice a qué se dedica Bravas: Google la lee como parte del título principal.',
                }),
                texto('titulo', 'Título', HOME.hero.titulo),
                texto('acento', 'Final del título (en coral)', HOME.hero.acento),
                parrafo('bajada', 'Texto', HOME.hero.bajada),
                enlace('ctaPrincipal', 'Botón principal', HOME.hero.ctaPrincipal),
                enlace('ctaSecundario', 'Botón secundario', HOME.hero.ctaSecundario),
              ]),
            ],
          },
          {
            label: '2 · Especialidades',
            description:
              'En la Home se ven las 4 áreas en tarjetas cortas (nombre y descripción). La lista completa de servicios de cada área se ve en la página Servicios.',
            fields: [
              grupo('especialidades', 'Encabezado en la Home', [
                texto('etiqueta', 'Etiqueta', HOME.especialidades.etiqueta),
                texto('titulo', 'Título', HOME.especialidades.titulo),
                texto('acento', 'Segunda parte del título (en coral)', HOME.especialidades.acento),
                parrafo('bajada', 'Texto', HOME.especialidades.bajada),
                enlace('cta', 'Botón', HOME.especialidades.cta),
              ]),
              grupo('areas', 'Áreas de negocio (Home y página Servicios)', [
                texto('etiqueta', 'Etiqueta (página Servicios)', HOME.areas.etiqueta),
                texto('titulo', 'Título (página Servicios)', HOME.areas.titulo),
                parrafo('bajada', 'Texto (página Servicios)', HOME.areas.bajada),
                {
                  name: 'items',
                  type: 'array',
                  label: 'Áreas',
                  defaultValue: HOME.areas.items,
                  fields: [
                    texto('codigo', 'Nombre del área (ej. BRAVAS MEDIA)'),
                    texto('nombre', 'Título'),
                    parrafo('descripcion', 'Descripción'),
                    listaTextos('servicios', 'Servicios (página Servicios)', []),
                    enlace('cta', 'Botón (página Servicios)', { texto: '', enlace: '' }),
                  ],
                },
              ]),
            ],
          },
          {
            label: '3 · Clientes',
            fields: [
              grupo('clientes', 'Marcas que confían en Bravas', [
                texto('etiqueta', 'Etiqueta', HOME.clientes.etiqueta),
                texto('titulo', 'Título', HOME.clientes.titulo),
                parrafo('bajada', 'Texto (opcional)', HOME.clientes.bajada),
                {
                  name: 'lista',
                  type: 'array',
                  label: 'Marcas',
                  defaultValue: HOME.clientes.lista.map(({ nombre }) => ({ nombre })),
                  admin: {
                    description:
                      'Solo marcas que aceptaron aparecer. Subí el logo oficial (PNG con fondo transparente o SVG); si no hay logo, se muestra el nombre.',
                  },
                  fields: [
                    texto('nombre', 'Nombre de la marca'),
                    { name: 'logo', type: 'upload', relationTo: 'media', label: 'Logo oficial (opcional)' },
                    texto('enlace', 'Sitio web (opcional)', undefined, { description: 'Dirección completa, por ejemplo https://…' }),
                  ],
                },
              ]),
            ],
          },
          {
            label: '4 · Resultados',
            fields: [
              grupo('resultados', 'De la estrategia a los resultados', [
                texto('etiqueta', 'Etiqueta', HOME.resultados.etiqueta),
                texto('titulo', 'Título', HOME.resultados.titulo),
                texto('acento', 'Segunda parte del título (en coral)', HOME.resultados.acento),
                parrafo('bajada', 'Texto', HOME.resultados.bajada),
                {
                  name: 'items',
                  type: 'array',
                  label: 'Trabajos y productos',
                  defaultValue: HOME.resultados.items.map(({ titulo, descripcion, estado }) => ({ titulo, descripcion, estado })),
                  admin: {
                    description:
                      'No cargues métricas, nombres de clientes ni capturas con datos privados sin autorización escrita del cliente. Marcá "En desarrollo" lo que todavía no está disponible.',
                  },
                  fields: [
                    texto('titulo', 'Título'),
                    parrafo('descripcion', 'Descripción'),
                    {
                      name: 'estado',
                      type: 'select',
                      label: 'Estado',
                      defaultValue: 'disponible',
                      options: [
                        { label: 'Disponible', value: 'disponible' },
                        { label: 'En desarrollo', value: 'en-desarrollo' },
                      ],
                    },
                    { name: 'imagen', type: 'upload', relationTo: 'media', label: 'Imagen o captura (opcional)' },
                    texto('enlace', 'Enlace (opcional)'),
                  ],
                },
                texto('aviso', 'Aviso del panel de ejemplo', HOME.resultados.aviso, {
                  description: 'El panel de ejemplo no muestra datos reales: este aviso tiene que quedar visible.',
                }),
                enlace('cta', 'Botón', HOME.resultados.cta),
              ]),
            ],
          },
          {
            label: '5 · Diferencial',
            description: 'En la Home se ve el encabezado corto y el recorrido (de la publicidad a la venta).',
            fields: [
              grupo('consultas', 'No alcanza con generar consultas', [
                texto('etiqueta', 'Etiqueta', HOME.consultas.etiqueta),
                texto('titulo', 'Título', HOME.consultas.titulo),
                texto('acento', 'Segunda línea (en coral)', HOME.consultas.acento),
                parrafo('bajada', 'Texto', HOME.consultas.bajada),
              ]),
              grupo('diferencial', 'Recorrido', [
                listaPasos('pasos', 'Recorrido (de la publicidad a la venta)', HOME.diferencial.pasos),
                texto('etiqueta', 'Etiqueta (versión anterior, no se muestra)', HOME.diferencial.etiqueta),
                texto('titulo', 'Título (versión anterior, no se muestra)', HOME.diferencial.titulo),
                texto('acento', 'Segunda línea (versión anterior, no se muestra)', HOME.diferencial.acento),
                parrafo('bajada', 'Texto (versión anterior, no se muestra)', HOME.diferencial.bajada),
                listaTextos('puntos', 'Lo que destacamos (versión anterior, no se muestra)', HOME.diferencial.puntos),
              ]),
            ],
          },
          {
            label: '6 · Nosotros',
            description: 'Las personas del equipo (nombre, rol, foto) se editan en la sección "Nosotros" del panel.',
            fields: [
              grupo('fundadoras', 'Nosotros (presentación breve)', [
                texto('etiqueta', 'Etiqueta', HOME.fundadoras.etiqueta),
                texto('titulo', 'Título', HOME.fundadoras.titulo),
                texto('acento', 'Final del título (en coral)', HOME.fundadoras.acento),
                parrafo('bajada', 'Texto', HOME.fundadoras.bajada),
                enlace('cta', 'Botón', HOME.fundadoras.cta),
              ]),
            ],
          },
          {
            label: '7 · Contacto',
            fields: [
              grupo('cierre', 'Llamado final de la Home', [
                texto('etiqueta', 'Etiqueta', HOME.cierre.etiqueta),
                texto('titulo', 'Título', HOME.cierre.titulo),
                texto('acento', 'Final del título', HOME.cierre.acento),
                parrafo('bajada', 'Texto', HOME.cierre.bajada),
                enlace('cta', 'Botón', HOME.cierre.cta),
              ]),
              grupo('contacto', 'Formulario de la página Contacto', [
                listaTextos('servicios', 'Opciones de "Servicio de interés"', HOME.contacto.servicios),
                listaTextos('objetivos', 'Opciones de "Objetivo comercial"', HOME.contacto.objetivos),
                parrafo('consentimiento', 'Texto de la casilla de privacidad', HOME.contacto.consentimiento),
                texto('exito', 'Mensaje al enviar', HOME.contacto.exito),
                texto('etiqueta', 'Etiqueta (versión anterior, no se muestra)', HOME.contacto.etiqueta),
                texto('titulo', 'Título (versión anterior, no se muestra)', HOME.contacto.titulo),
                parrafo('bajada', 'Texto (versión anterior, no se muestra)', HOME.contacto.bajada),
              ]),
            ],
          },
          {
            label: 'Página Servicios',
            description: 'Estos bloques se ven en la página Servicios (ya no en la Home).',
            fields: [
              grupo('metodologia', 'Metodología', [
                texto('etiqueta', 'Etiqueta', HOME.metodologia.etiqueta),
                texto('titulo', 'Título', HOME.metodologia.titulo),
                parrafo('bajada', 'Texto', HOME.metodologia.bajada),
                listaPasos('etapas', 'Etapas', HOME.metodologia.etapas),
              ]),
              grupo('plataformas', 'Plataformas y medios', [
                texto('etiqueta', 'Etiqueta', HOME.plataformas.etiqueta),
                texto('titulo', 'Título', HOME.plataformas.titulo),
                parrafo('bajada', 'Texto', HOME.plataformas.bajada),
                {
                  name: 'lista',
                  type: 'array',
                  label: 'Plataformas',
                  defaultValue: HOME.plataformas.lista,
                  admin: {
                    description: 'Si subís el logo oficial, respetá las normas de marca de cada plataforma. No indicar que Bravas es partner oficial sin acreditación vigente.',
                  },
                  fields: [texto('nombre', 'Nombre'), { name: 'logo', type: 'upload', relationTo: 'media', label: 'Logo oficial (opcional)' }],
                },
                texto('nota', 'Nota al pie (opcional)', HOME.plataformas.nota, { description: 'Si queda vacía, no se muestra ninguna nota debajo de las plataformas.' }),
              ]),
            ],
          },
          {
            label: 'Versión anterior',
            description: 'Textos de la Home anterior. Se conservan por seguridad, pero hoy no se muestran en la web.',
            fields: [
              texto('franja', 'Franja violeta', HOME.franja),
              grupo('tecnologia', 'Tecnología y datos', [
                texto('etiqueta', 'Etiqueta', HOME.tecnologia.etiqueta),
                texto('titulo', 'Título', HOME.tecnologia.titulo),
                parrafo('bajada', 'Texto', HOME.tecnologia.bajada),
                listaPasos('items', 'Herramientas', HOME.tecnologia.items),
                texto('aviso', 'Aviso de la demostración', HOME.tecnologia.aviso),
                enlace('cta', 'Botón', HOME.tecnologia.cta),
              ]),
              grupo('nosotros', 'Nosotros', [
                texto('etiqueta', 'Etiqueta', HOME.nosotros.etiqueta),
                texto('titulo', 'Título', HOME.nosotros.titulo),
                texto('acento', 'Final del título (en coral)', HOME.nosotros.acento),
                parrafo('bajada', 'Texto', HOME.nosotros.bajada),
                enlace('cta', 'Botón', HOME.nosotros.cta),
              ]),
            ],
          },
        ],
      },
    ],
  };

  const seo = (d: { titulo: string; descripcion: string }) =>
    grupo('seo', 'Google y redes', [
      texto('titulo', 'Título para Google', d.titulo, { description: 'Ideal: hasta 60 caracteres.' }),
      parrafo('descripcion', 'Descripción para Google', d.descripcion),
    ]);
  const portada = (d: { etiqueta: string; titulo: string; acento: string; bajada: string }) =>
    grupo('portada', 'Portada', [
      texto('etiqueta', 'Etiqueta chica', d.etiqueta),
      texto('titulo', 'Título', d.titulo),
      texto('acento', 'Final del título (en coral)', d.acento),
      parrafo('bajada', 'Texto', d.bajada),
    ]);
  const cierre = (d: { titulo: string; bajada: string; cta: { texto: string; enlace: string } }) =>
    grupo('cierre', 'Llamado final (franja violeta)', [texto('titulo', 'Título', d.titulo), parrafo('bajada', 'Texto', d.bajada), enlace('cta', 'Botón', d.cta)]);

  const FirePaginas: GlobalConfig = {
    slug: 'fire-paginas',
    label: 'FIRE · Páginas internas',
    admin: {
      group: 'Web FIRE 2027',
      description:
        'Portada y SEO de Servicios, Nosotros, Contacto y Legal. El resto de sus textos se edita en las secciones "Servicios", "Nosotros", "Contacto" y "Legal" del panel; las áreas, la metodología y las plataformas, en "FIRE · Home".',
    },
    access,
    fields: [
      {
        type: 'tabs',
        tabs: [
          { label: 'Servicios', fields: [grupo('servicios', 'Servicios', [seo(PAGINAS.servicios.seo), portada(PAGINAS.servicios.portada), cierre(PAGINAS.servicios.cierre)])] },
          { label: 'Nosotros', fields: [grupo('nosotros', 'Nosotros', [seo(PAGINAS.nosotros.seo), portada(PAGINAS.nosotros.portada), cierre(PAGINAS.nosotros.cierre)])] },
          { label: 'Contacto', fields: [grupo('contacto', 'Contacto', [seo(PAGINAS.contacto.seo), portada(PAGINAS.contacto.portada)])] },
          { label: 'Legal', fields: [grupo('legal', 'Legal', [seo(PAGINAS.legal.seo), portada(PAGINAS.legal.portada)])] },
        ],
      },
    ],
  };

  return [FireSitio, FireHome, FirePaginas];
}
