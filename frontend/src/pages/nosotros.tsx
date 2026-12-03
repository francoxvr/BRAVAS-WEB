import Head from 'next/head';
import type { GetStaticProps } from 'next';
import { PaginaNosotros } from '@/components/sections/PaginasFire';
import { datosNosotros, REVALIDAR, type DatosNosotros } from '@/lib/fireData';

const URL_PAGINA = 'https://bravasmarketing.com/nosotros';

export default function Pagina(datos: DatosNosotros) {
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
      <PaginaNosotros {...datos} />
    </>
  );
}

// Se arma en el servidor con lo cargado en el panel y se regenera cada minuto
export const getStaticProps: GetStaticProps<DatosNosotros> = async () => ({
  props: await datosNosotros(),
  revalidate: REVALIDAR,
});
