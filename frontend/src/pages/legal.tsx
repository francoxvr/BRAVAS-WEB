import Head from 'next/head';
import type { GetStaticProps } from 'next';
import { PaginaLegal } from '@/components/sections/PaginasFire';
import { datosLegal, REVALIDAR, type DatosLegal } from '@/lib/fireData';

const URL_PAGINA = 'https://bravasmarketing.com/legal';

export default function Pagina(datos: DatosLegal) {
  const { seo } = datos.pagina;
  return (
    <>
      <Head>
        <title key="title">{seo.titulo}</title>
        <meta key="description" name="description" content={seo.descripcion} />
        <link key="canonical" rel="canonical" href={URL_PAGINA} />
        <meta key="og:title" property="og:title" content={seo.titulo} />
        <meta key="og:description" property="og:description" content={seo.descripcion} />
        <meta key="og:url" property="og:url" content={URL_PAGINA} />
      </Head>
      <PaginaLegal {...datos} />
    </>
  );
}

// Se arma en el servidor con lo cargado en el panel y se regenera cada minuto
export const getStaticProps: GetStaticProps<DatosLegal> = async () => ({
  props: await datosLegal(),
  revalidate: REVALIDAR,
});
