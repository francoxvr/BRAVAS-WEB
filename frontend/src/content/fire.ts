// Contenido de fábrica de la web BRAVAS FIRE 2027.
// Es lo que se muestra cuando un campo del panel (Payload) está vacío, y también lo que el panel
// trae precargado. Los textos salen del documento "BRAVAS — Rediseño web FIRE 2027".
// Tono: español rioplatense, voseo, directo. Sin promesas de resultados garantizados.

export interface Enlace {
  texto: string;
  enlace: string;
}

export interface Paso {
  titulo: string;
  descripcion: string;
}

export interface Area {
  codigo: string; // "BRAVAS MEDIA"
  nombre: string; // "Publicidad"
  descripcion: string;
  servicios: { texto: string }[];
  cta: Enlace;
}

export interface Plataforma {
  nombre: string;
  logo?: string | null; // logo oficial subido al panel (opcional)
}

export interface FireSitio {
  menu: Enlace[];
  cta: Enlace;
  concepto: string;
  slogan: string;
  footerDescripcion: string;
  footerServicios: Enlace[];
  copyright: string;
  whatsappMensaje: string;
}

export interface FireHome {
  seo: { titulo: string; descripcion: string };
  hero: { etiquetaSeo: string; titulo: string; acento: string; bajada: string; ctaPrincipal: Enlace; ctaSecundario: Enlace };
  franja: string;
  areas: { etiqueta: string; titulo: string; bajada: string; items: Area[] };
  diferencial: { etiqueta: string; titulo: string; acento: string; bajada: string; pasos: Paso[]; puntos: { texto: string }[] };
  metodologia: { etiqueta: string; titulo: string; bajada: string; etapas: Paso[] };
  tecnologia: { etiqueta: string; titulo: string; bajada: string; items: Paso[]; aviso: string; cta: Enlace };
  plataformas: { etiqueta: string; titulo: string; bajada: string; lista: Plataforma[]; nota: string };
  nosotros: { etiqueta: string; titulo: string; acento: string; bajada: string; cta: Enlace };
  contacto: {
    etiqueta: string;
    titulo: string;
    bajada: string;
    servicios: { texto: string }[];
    objetivos: { texto: string }[];
    consentimiento: string;
    exito: string;
  };
  // Bloques de la Home reorganizada (27/12/2026). Son campos nuevos: los anteriores se conservan.
  especialidades: { etiqueta: string; titulo: string; acento: string; bajada: string; cta: Enlace };
  clientes: { etiqueta: string; titulo: string; bajada: string; lista: Cliente[] };
  resultados: { etiqueta: string; titulo: string; acento: string; bajada: string; items: Trabajo[]; aviso: string; cta: Enlace };
  consultas: { etiqueta: string; titulo: string; acento: string; bajada: string };
  fundadoras: { etiqueta: string; titulo: string; acento: string; bajada: string; cta: Enlace };
  cierre: { etiqueta: string; titulo: string; acento: string; bajada: string; cta: Enlace };
}

export interface Cliente {
  nombre: string;
  logo?: string | null; // logo oficial subido al panel (opcional: sin logo se muestra el nombre)
  enlace: string; // opcional
}

/** Un trabajo o producto de Bravas. "en-desarrollo" se muestra distinto de lo que ya está disponible. */
export interface Trabajo {
  titulo: string;
  descripcion: string;
  estado: string; // 'disponible' | 'en-desarrollo'
  imagen?: string | null;
  enlace: string;
}

/** Datos de contacto: salen de las secciones "Contacto" y "Footer" que ya existen en el panel. */
export interface DatosContacto {
  email: string;
  whatsapp: string; // solo números, con código de país
  direccion: string;
  instagram: string; // URL completa
  facebook: string;
  linkedin: string;
}

export interface Integrante {
  nombre: string;
  rol: string;
  descripcion: string;
  foto: string | null;
  linkedin: string | null;
}

export const SITIO: FireSitio = {
  menu: [
    { texto: 'Inicio', enlace: '/' },
    { texto: 'Servicios', enlace: '/servicios' },
    { texto: 'Nosotros', enlace: '/nosotros' },
    { texto: 'Contacto', enlace: '/contacto' },
  ],
  cta: { texto: 'Hablemos de tu negocio', enlace: '/contacto' },
  concepto: 'El fuego que nos mueve.',
  slogan: 'Estrategia que vende.',
  footerDescripcion: 'Estrategia, publicidad, tecnología y datos para impulsar el crecimiento de tu negocio.',
  footerServicios: [
    { texto: 'Publicidad digital y tradicional', enlace: '/servicios' },
    { texto: 'Estrategia y consultoría', enlace: '/servicios' },
    { texto: 'Tecnología, CRM y automatización', enlace: '/servicios' },
    { texto: 'Analítica y dashboards', enlace: '/servicios' },
  ],
  copyright: 'BRAVAS Marketing Integral. Todos los derechos reservados.',
  whatsappMensaje: 'Hola Bravas, quiero hablar sobre mi negocio.',
};

export const CONTACTO: DatosContacto = {
  email: 'bravasmarketingintegral@gmail.com',
  whatsapp: '5493518564677',
  direccion: 'Córdoba, Argentina',
  instagram: 'https://www.instagram.com/bravas_marketing',
  facebook: 'https://www.facebook.com/bravasmarketing',
  linkedin: 'https://www.linkedin.com/company/bravas-marketing',
};

const lista = (...textos: string[]) => textos.map((texto) => ({ texto }));

export const HOME: FireHome = {
  seo: {
    titulo: 'Bravas | Agencia de marketing, publicidad, tecnología y datos en Argentina',
    descripcion:
      'Estrategia, publicidad digital y tradicional, automatización y analítica para empresas en Argentina. Marketing es solo el comienzo: hablemos de tu negocio.',
  },
  hero: {
    etiquetaSeo: 'Bravas · Agencia de estrategia, publicidad, tecnología y datos',
    titulo: 'Marketing es solo',
    acento: 'el comienzo.',
    bajada: 'Conectamos publicidad, estrategia, tecnología y datos para impulsar el crecimiento de tu negocio.',
    ctaPrincipal: { texto: 'Hablemos de tu negocio', enlace: '#contacto' },
    ctaSecundario: { texto: 'Conocé nuestros servicios', enlace: '#servicios' },
  },
  franja: 'El fuego que nos mueve  /  Estrategia que vende',
  areas: {
    etiqueta: 'Nuestro ecosistema',
    titulo: 'No hacemos marketing aislado.',
    bajada: 'Construimos estrategias que conectan cada etapa de tu negocio.',
    items: [
      {
        codigo: 'BRAVAS MEDIA',
        nombre: 'Publicidad',
        descripcion: 'Campañas digitales, tradicionales y programáticas para llegar a las personas que tienen que conocerte.',
        servicios: lista('Meta Ads', 'Google Ads', 'TikTok Ads', 'Mercado Ads', 'Publicidad programática', 'DV360', 'Radio, televisión y vía pública', 'DOOH, CTV y audio digital'),
        cta: { texto: 'Consultar por publicidad', enlace: '#contacto' },
      },
      {
        codigo: 'BRAVAS STRATEGY',
        nombre: 'Estrategia',
        descripcion: 'Planificación, consultoría y creatividad para conectar tus objetivos comerciales con acciones concretas.',
        servicios: lista('Estrategia de marketing', 'Consultoría', 'Auditorías publicitarias', 'Planificación de medios', 'Growth marketing', 'Branding y creatividad'),
        cta: { texto: 'Consultar por estrategia', enlace: '#contacto' },
      },
      {
        codigo: 'BRAVAS TECH',
        nombre: 'Tecnología',
        descripcion: 'Webs, e-commerce, CRM, chatbots y automatizaciones que ordenan y aceleran tu operación comercial.',
        servicios: lista('Desarrollo web', 'E-commerce', 'Automatización de marketing y procesos', 'Chatbots', 'CRM', 'Integraciones entre plataformas'),
        cta: { texto: 'Consultar por tecnología', enlace: '#contacto' },
      },
      {
        codigo: 'BRAVAS DATA',
        nombre: 'Datos',
        descripcion: 'Tracking, dashboards y análisis para que decidas con información y no por intuición.',
        servicios: lista('Dashboards personalizados', 'Analítica digital', 'Tracking de conversiones', 'Atribución publicitaria', 'Seguimiento comercial', 'Análisis de rentabilidad'),
        cta: { texto: 'Consultar por datos', enlace: '#contacto' },
      },
    ],
  },
  diferencial: {
    etiqueta: 'Nuestro diferencial',
    titulo: 'Generar leads no alcanza.',
    acento: 'Convertirlos importa.',
    bajada:
      'Acompañamos el recorrido comercial completo: desde el primer impacto publicitario hasta la medición de lo que vendés. Así detectamos dónde se pierden oportunidades y qué conviene optimizar.',
    pasos: [
      { titulo: 'Impacto publicitario', descripcion: 'Tu marca llega a las personas correctas.' },
      { titulo: 'Consulta', descripcion: 'Alguien se interesa y te escribe.' },
      { titulo: 'Lead calificado', descripcion: 'Sabemos quién es y qué necesita.' },
      { titulo: 'Gestión comercial', descripcion: 'Cada consulta tiene seguimiento.' },
      { titulo: 'Venta', descripcion: 'La oportunidad se convierte en negocio.' },
      { titulo: 'Análisis y optimización', descripcion: 'Aprendemos de cada resultado y ajustamos.' },
    ],
    puntos: lista(
      'Calidad de los leads',
      'Seguimiento de conversiones',
      'Integración con tus procesos comerciales',
      'Dashboards personalizados',
      'Detección de oportunidades de mejora',
      'Acompañamiento estratégico continuo',
    ),
  },
  metodologia: {
    etiqueta: 'Cómo trabajamos',
    titulo: 'El crecimiento no es casualidad.',
    bajada: 'Un proceso claro, con objetivos medibles en cada etapa.',
    etapas: [
      { titulo: 'Diagnóstico', descripcion: 'Entendemos tu negocio, tu mercado y desde dónde partimos.' },
      { titulo: 'Estrategia', descripcion: 'Definimos objetivos, canales, presupuesto e indicadores.' },
      { titulo: 'Implementación', descripcion: 'Ponemos en marcha campañas, herramientas y procesos.' },
      { titulo: 'Medición', descripcion: 'Seguimos los resultados con datos confiables.' },
      { titulo: 'Optimización', descripcion: 'Ajustamos lo que no rinde y potenciamos lo que funciona.' },
    ],
  },
  tecnologia: {
    etiqueta: 'Tecnología y datos',
    titulo: 'Del dato a la decisión.',
    bajada: 'Conectamos herramientas, plataformas y procesos para que tengas una visión clara de tu negocio y puedas decidir mejor.',
    items: [
      { titulo: 'Dashboards de resultados', descripcion: 'Tus indicadores clave en un solo lugar.' },
      { titulo: 'Automatizaciones', descripcion: 'Menos tareas manuales, respuestas más rápidas.' },
      { titulo: 'CRM', descripcion: 'Cada contacto y oportunidad, ordenados.' },
      { titulo: 'Integraciones', descripcion: 'Tus plataformas hablando entre sí.' },
      { titulo: 'Seguimiento de leads', descripcion: 'Sabés qué pasó con cada consulta.' },
      { titulo: 'Medición publicitaria', descripcion: 'Qué campaña trae resultados y cuál no.' },
    ],
    aviso: 'Vista ilustrativa: demostración sin datos reales de clientes.',
    cta: { texto: 'Conocé las posibilidades', enlace: '#contacto' },
  },
  plataformas: {
    etiqueta: 'Plataformas y medios',
    titulo: 'Estamos donde está tu público.',
    bajada: 'Planificamos y gestionamos campañas en las principales plataformas digitales y en medios tradicionales.',
    lista: [
      { nombre: 'Meta Ads' },
      { nombre: 'Google Ads' },
      { nombre: 'TikTok Ads' },
      { nombre: 'Mercado Ads' },
      { nombre: 'DV360' },
      { nombre: 'Publicidad programática' },
      { nombre: 'Radio' },
      { nombre: 'Televisión' },
      { nombre: 'Vía pública' },
    ],
    nota: '', // opcional: vacía no se muestra (pedido del equipo, 4/12/2026)
  },
  nosotros: {
    etiqueta: 'Nosotros',
    titulo: 'El fuego que',
    acento: 'nos mueve.',
    bajada:
      'Somos un equipo que combina planificación estratégica, experiencia en medios digitales y tradicionales, tecnología y análisis de datos. Cada estrategia es personalizada: partimos de tu negocio, no de una fórmula.',
    cta: { texto: 'Conocé al equipo', enlace: '/nosotros' },
  },
  contacto: {
    etiqueta: 'Empecemos',
    titulo: 'Construyamos tu próxima estrategia.',
    bajada: 'Contanos qué necesita tu negocio y te respondemos dentro de las 24 horas hábiles.',
    servicios: lista('Publicidad digital o tradicional', 'Estrategia y consultoría', 'Tecnología, CRM o automatización', 'Analítica y dashboards', 'Todavía no lo sé'),
    objetivos: lista(
      'Conseguir más consultas',
      'Vender más',
      'Ordenar mi proceso comercial',
      'Medir mejor mis resultados',
      'Lanzar o renovar mi marca',
      'Otro',
    ),
    consentimiento: 'Acepto que Bravas use estos datos solo para responder mi consulta, según la política de privacidad.',
    exito: '¡Gracias! Recibimos tu consulta y te vamos a escribir pronto.',
  },

  /* ---------- Bloques de la Home reorganizada (27/12/2026) ---------- */
  especialidades: {
    etiqueta: 'Lo que hacemos',
    titulo: 'Una agencia.',
    acento: 'Cuatro especialidades conectadas.',
    bajada: 'Publicidad, estrategia, tecnología y datos trabajando juntos para que cada acción empuje el mismo objetivo: que tu negocio crezca.',
    cta: { texto: 'Ver todos los servicios', enlace: '/servicios' },
  },
  clientes: {
    etiqueta: 'Clientes',
    titulo: 'Marcas que confían en Bravas.',
    bajada: '',
    // Orden pensado para alternar colores en el carrusel (los logos están en public/assets/clientes)
    lista: [
      'VCA Repuestos',
      'Alianzas Únicas',
      'CEMIC',
      'El Club del Viaje',
      'NECY Mayorista',
      'Construcciones Risco',
      'JyG Apart',
      'Ábrete Corazón',
      'Espacio AuRoom',
    ].map((nombre) => ({ nombre, logo: null, enlace: '' })),
  },
  resultados: {
    etiqueta: 'Trabajo real',
    titulo: 'De la estrategia',
    acento: 'a los resultados.',
    bajada: 'Esto es lo que hacemos todos los días en Bravas. Para cuidar la información de nuestros clientes, las vistas son ilustrativas.',
    items: [
      {
        titulo: 'Dashboards y reportes',
        descripcion: 'Paneles a medida que reúnen inversión, consultas y ventas en un solo lugar.',
        estado: 'disponible',
        imagen: null,
        enlace: '',
      },
      {
        titulo: 'Publicidad digital y medios tradicionales',
        descripcion: 'Campañas en Meta, Google, TikTok y Mercado Ads, y planificación en radio, televisión y vía pública.',
        estado: 'disponible',
        imagen: null,
        enlace: '',
      },
      {
        titulo: 'Desarrollo web',
        descripcion: 'Sitios rápidos y administrables, preparados para medir cada consulta. Como esta web.',
        estado: 'disponible',
        imagen: null,
        enlace: '',
      },
      {
        titulo: 'IA, CRM y automatizaciones',
        descripcion: 'Un CRM con chat web, WhatsApp y automatizaciones que ya usamos en Bravas. Lo estamos preparando para nuestros clientes, junto con asistentes con inteligencia artificial.',
        estado: 'en-desarrollo',
        imagen: null,
        enlace: '',
      },
    ],
    aviso: 'Vista ilustrativa: demostración sin datos reales de clientes.',
    cta: { texto: 'Hablemos de tu proyecto', enlace: '/contacto' },
  },
  consultas: {
    etiqueta: 'Nuestro diferencial',
    titulo: 'No alcanza con generar consultas.',
    acento: 'Hay que convertirlas en ventas.',
    bajada: 'Acompañamos el recorrido completo, desde el primer anuncio hasta la venta, para detectar dónde se pierden oportunidades.',
  },
  fundadoras: {
    etiqueta: 'Nosotros',
    titulo: 'Las personas',
    acento: 'detrás de Bravas.',
    bajada: 'Bravas nació de la experiencia de sus fundadoras en planificación estratégica, medios digitales y publicidad tradicional. Cada estrategia parte de tu negocio, no de una fórmula.',
    cta: { texto: 'Conocé al equipo', enlace: '/nosotros' },
  },
  cierre: {
    etiqueta: 'Empecemos',
    titulo: '¿Hacemos crecer',
    acento: 'tu negocio?',
    bajada: 'Contanos qué necesitás y te respondemos dentro de las 24 horas hábiles.',
    cta: { texto: 'Contanos sobre tu negocio', enlace: '/contacto' },
  },
};

/* ---------- Páginas internas ---------- */

export interface Portada {
  etiqueta: string;
  titulo: string;
  acento: string;
  bajada: string;
}

export interface Cierre {
  titulo: string;
  bajada: string;
  cta: Enlace;
}

export interface FirePaginas {
  servicios: { seo: { titulo: string; descripcion: string }; portada: Portada; cierre: Cierre };
  nosotros: { seo: { titulo: string; descripcion: string }; portada: Portada; cierre: Cierre };
  contacto: { seo: { titulo: string; descripcion: string }; portada: Portada };
  legal: { seo: { titulo: string; descripcion: string }; portada: Portada };
}

const cierreComun: Cierre = {
  titulo: 'Hablemos de tu negocio.',
  bajada: 'Contanos qué necesitás y armamos una propuesta a tu medida.',
  cta: { texto: 'Hablemos de tu negocio', enlace: '/contacto' },
};

export const PAGINAS: FirePaginas = {
  servicios: {
    seo: {
      titulo: 'Servicios de marketing, publicidad, tecnología y datos | Bravas',
      descripcion:
        'Publicidad digital y tradicional, estrategia, desarrollo web, CRM, automatización y analítica para empresas en Argentina. Conocé cómo trabajamos.',
    },
    portada: {
      etiqueta: 'Servicios',
      titulo: 'Estrategia',
      acento: 'que vende.',
      bajada: 'Publicidad, estrategia, tecnología y datos trabajando juntos para que tu inversión se convierta en negocio.',
    },
    cierre: cierreComun,
  },
  nosotros: {
    seo: {
      titulo: 'Nosotros: el equipo detrás de Bravas',
      descripcion:
        'Somos un equipo que combina planificación estratégica, medios digitales y tradicionales, tecnología y datos. Conocé a quienes fundaron Bravas.',
    },
    portada: {
      etiqueta: 'Nosotros',
      titulo: 'El fuego que',
      acento: 'nos mueve.',
      bajada: 'Planificación estratégica, experiencia en medios y una mirada integral del negocio.',
    },
    cierre: { ...cierreComun, titulo: 'Sumemos tu negocio a la conversación.' },
  },
  contacto: {
    seo: {
      titulo: 'Contacto | Bravas',
      descripcion: 'Contanos qué necesita tu negocio. Escribinos por el formulario, WhatsApp o mail y te respondemos dentro de las 24 horas hábiles.',
    },
    portada: {
      etiqueta: 'Contacto',
      titulo: 'Construyamos tu',
      acento: 'próxima estrategia.',
      bajada: 'Contanos qué necesita tu negocio y te respondemos dentro de las 24 horas hábiles.',
    },
  },
  legal: {
    seo: {
      titulo: 'Información legal | Bravas',
      descripcion: 'Política de privacidad, cookies y términos y condiciones del sitio de Bravas.',
    },
    portada: {
      etiqueta: 'Información legal',
      titulo: 'Claro y',
      acento: 'transparente.',
      bajada: 'Cómo cuidamos tus datos y las condiciones de uso de este sitio.',
    },
  },
};

/** Equipo de fábrica (los datos reales se editan en el panel → Nosotros → Equipo). */
export const EQUIPO: Integrante[] = [
  {
    nombre: 'Celeste Santillán',
    rol: 'Co-Founder & Strategic Media Planner',
    descripcion: 'Especialista en planificación publicitaria, campañas digitales, analítica y optimización.',
    foto: null,
    linkedin: null,
  },
  {
    nombre: 'Julieta De Pauli',
    rol: 'Co-Founder & Traditional Media Specialist',
    descripcion: 'Especializada en publicidad tradicional y planificación de medios: televisión, radio y vía pública.',
    foto: null,
    linkedin: null,
  },
];

/**
 * Combina lo cargado en el panel con lo de fábrica: un texto vacío o una lista vacía
 * toman el valor de fábrica, así nunca queda una sección en blanco.
 */
export function completar<T>(fabrica: T, cargado: unknown): T {
  if (cargado === null || cargado === undefined) return fabrica;
  if (typeof fabrica === 'string') return (typeof cargado === 'string' && cargado.trim() ? cargado : fabrica) as T;
  if (Array.isArray(fabrica)) {
    if (!Array.isArray(cargado) || cargado.length === 0) return fabrica;
    // En los elementos de una lista no se rellenan textos con los de fábrica (serían de otro elemento):
    // solo se asegura que cada uno tenga la forma esperada (por ejemplo, que "servicios" sea una lista).
    const molde = fabrica[0];
    return cargado.map((item) => (molde === undefined ? item : completar(vaciar(molde), item))) as T;
  }
  if (typeof fabrica === 'object' && fabrica !== null) {
    if (typeof cargado !== 'object' || Array.isArray(cargado)) return fabrica;
    const salida: Record<string, unknown> = { ...(cargado as Record<string, unknown>) };
    for (const clave of Object.keys(fabrica)) {
      salida[clave] = completar((fabrica as Record<string, unknown>)[clave], (cargado as Record<string, unknown>)[clave]);
    }
    return salida as T;
  }
  return (cargado ?? fabrica) as T;
}

/** La misma forma que el molde, pero con textos y listas vacíos. */
function vaciar<T>(molde: T): T {
  if (typeof molde === 'string') return '' as T;
  if (Array.isArray(molde)) return [] as T;
  if (typeof molde === 'object' && molde !== null) {
    return Object.fromEntries(Object.entries(molde).map(([k, v]) => [k, vaciar(v)])) as T;
  }
  return molde;
}
