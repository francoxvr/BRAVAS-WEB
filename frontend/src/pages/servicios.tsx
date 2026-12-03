import Head from 'next/head';
import type { GetStaticProps } from 'next';
import { PaginaServicios } from '@/components/sections/PaginasFire';
import { datosServicios, REVALIDAR, type DatosServicios } from '@/lib/fireData';

const URL_PAGINA = 'https://bravasmarketing.com/servicios';

export default function Pagina(datos: DatosServicios) {
  const { seo } = datos.pagina;
  // Preguntas frecuentes en formato que entiende Google
  const faq = datos.preguntas.length
    ? {
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: datos.preguntas.map((p) => ({ '@type': 'Question', name: p.pregunta, acceptedAnswer: { '@type': 'Answer', text: p.respuesta } })),
      }
    : null;
  return (
    <>
      <Head>
        <title key="title">{seo.titulo}</title>
        <meta key="description" name="description" content={seo.descripcion} />
        <link key="canonical" rel="canonical" href={URL_PAGINA} />
        <meta key="og:title" property="og:title" content={seo.titulo} />
        <meta key="og:description" property="og:description" content={seo.descripcion} />
        <meta key="og:url" property="og:url" content={URL_PAGINA} />
        {faq && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faq) }} />}
      </Head>
      <PaginaServicios {...datos} />
    </>
  );
}

// Se arma en el servidor con lo cargado en el panel y se regenera cada minuto
export const getStaticProps: GetStaticProps<DatosServicios> = async () => ({
  props: await datosServicios(),
  revalidate: REVALIDAR,
});
