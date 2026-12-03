import Head from 'next/head';
import type { GetStaticProps } from 'next';
import HomeFire from '@/components/sections/HomeFire';
import { datosHome, REVALIDAR, type DatosHome } from '@/lib/fireData';

const SITIO_URL = 'https://bravasmarketing.com';

export default function IndexPage(datos: DatosHome) {
  const { home, contacto } = datos;

  // Datos estructurados para Google: quién es Bravas y qué servicios ofrece
  const organizacion = {
    '@context': 'https://schema.org',
    '@type': 'ProfessionalService',
    '@id': `${SITIO_URL}/#organizacion`,
    name: 'Bravas Marketing',
    alternateName: 'BRAVAS Marketing Integral',
    slogan: 'Estrategia que vende.',
    description: home.seo.descripcion,
    url: SITIO_URL,
    logo: `${SITIO_URL}/brand/bravas-logo-fondo-claro.svg`,
    image: `${SITIO_URL}/og-image.png`,
    email: contacto.email,
    telephone: `+${contacto.whatsapp}`,
    address: { '@type': 'PostalAddress', addressLocality: 'Córdoba', addressRegion: 'Córdoba', addressCountry: 'AR' },
    areaServed: [{ '@type': 'Country', name: 'Argentina' }],
    sameAs: [contacto.instagram, contacto.facebook, contacto.linkedin].filter(Boolean),
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: 'Servicios de Bravas',
      itemListElement: home.areas.items.map((area) => ({
        '@type': 'OfferCatalog',
        name: `${area.codigo} · ${area.nombre}`,
        itemListElement: area.servicios.map((s) => ({ '@type': 'Offer', itemOffered: { '@type': 'Service', name: s.texto } })),
      })),
    },
  };

  return (
    <>
      <Head>
        <title key="title">{home.seo.titulo}</title>
        <meta key="description" name="description" content={home.seo.descripcion} />
        <link key="canonical" rel="canonical" href={`${SITIO_URL}/`} />
        <meta key="og:title" property="og:title" content={home.seo.titulo} />
        <meta key="og:description" property="og:description" content={home.seo.descripcion} />
        <meta key="og:url" property="og:url" content={`${SITIO_URL}/`} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(organizacion) }} />
      </Head>
      <HomeFire {...datos} />
    </>
  );
}

// La página se arma en el servidor con lo cargado en el panel y se regenera cada minuto
export const getStaticProps: GetStaticProps<DatosHome> = async () => ({
  props: await datosHome(),
  revalidate: REVALIDAR,
});
