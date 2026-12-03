import type { AppProps } from 'next/app'
import Head from 'next/head'
import Script from 'next/script'
import { Inter } from 'next/font/google'
import '@/styles/globals.css'
import Header from '@/components/layout/Header'
import Footer from '@/components/layout/Footer'
import ScrollToTop from '@/components/ui/ScrollToTop'
import ScrollToBottom from '@/components/ui/ScrollToBottom'
import WhatsAppButton from '@/components/ui/WhatsAppButton'
import type { DatosLayout } from '@/lib/fireData'

// Tipografia oficial FIRE 2027. next/font la descarga en el build y la sirve desde el propio sitio
// (sin pedirla a Google en cada visita), con los pesos que usa el manual: 400 a 900 y la italica.
const inter = Inter({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800', '900'],
  style: ['normal', 'italic'],
  display: 'swap',
})

// Las páginas FIRE mandan en sus props los datos del panel para el header y el footer (fireData.ts).
// Las que todavía no los mandan usan los textos de fábrica.
export default function MyApp({ Component, pageProps }: AppProps<{ sitio?: DatosLayout['sitio']; contacto?: DatosLayout['contacto'] }>) {

  return (
    <>
      <style jsx global>{`
        :root {
          --font-inter: ${inter.style.fontFamily};
        }
      `}</style>
      <Head>
        {/* Valores por defecto: cada página puede reemplazarlos usando la misma "key" */}
        <title key="title">Bravas Marketing</title>
        <meta
          key="description"
          name="description"
          content="Estrategia, publicidad, tecnología y datos para impulsar el crecimiento de tu negocio."
        />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta key="og:title" property="og:title" content="Bravas Marketing — Estrategia que vende" />
        <meta key="og:description" property="og:description" content="Estrategia, publicidad, tecnología y datos para empresas en Argentina. Marketing es solo el comienzo." />
        <meta property="og:image" content="https://bravasmarketing.com/og-image.png" />
        <meta key="og:url" property="og:url" content="https://bravasmarketing.com" />
        <meta key="theme-color" name="theme-color" content="#1A0D2B" />
        <meta property="og:type" content="website" />
        <meta property="og:site_name" content="Bravas Marketing" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:image" content="https://bravasmarketing.com/og-image.png" />
        <link rel="manifest" href="/manifest.json" />
        <link rel="icon" type="image/x-icon" href="/favicon.ico" />
        <link rel="icon" type="image/png" sizes="192x192" href="/assets/icons/pwa/logo192.png" />
        <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
        <meta key="og:image:width" property="og:image:width" content="1200" />
        <meta key="og:image:height" property="og:image:height" content="630" />
        <meta key="og:image:alt" property="og:image:alt" content="Bravas: Marketing es solo el comienzo." />
        <meta key="og:locale" property="og:locale" content="es_AR" />
      </Head>

      <Script src="https://www.googletagmanager.com/gtag/js?id=G-SF3KX3R5C2" strategy="afterInteractive" />
      <Script id="google-analytics" strategy="afterInteractive">{`
        window.dataLayer = window.dataLayer || [];
        function gtag(){dataLayer.push(arguments);}
        gtag('js', new Date());
        gtag('config', 'G-SF3KX3R5C2');
      `}</Script>

      <Script id="meta-pixel" strategy="afterInteractive">{`
        !function(f,b,e,v,n,t,s)
        {if(f.fbq)return;n=f.fbq=function(){n.callMethod?
        n.callMethod.apply(n,arguments):n.queue.push(arguments)};
        if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
        n.queue=[];t=b.createElement(e);t.async=!0;
        t.src=v;s=b.getElementsByTagName(e)[0];
        s.parentNode.insertBefore(t,s)}(window, document,'script',
        'https://connect.facebook.net/en_US/fbevents.js');
        fbq('init', '1515035893609516');
        fbq('track', 'PageView');
      `}</Script>
      {/* Chat con bot de Bravas CRM. Va a la izquierda porque a la derecha está el botón de WhatsApp */}
      <Script
        src="https://bravas-crm.netlify.app/widget.js"
        data-clave="1a5238339d984f918e507a4aad3e729d"
        data-posicion="izquierda"
        strategy="afterInteractive"
      />

      <noscript>
        <img
          height="1"
          width="1"
          style={{ display: 'none' }}
          src="https://www.facebook.com/tr?id=1515035893609516&ev=PageView&noscript=1"
          alt=""
        />
      </noscript>

      <div className="app-container">
        <Header sitio={pageProps.sitio} />
        <main id="contenido" className="mainContent">
          <Component {...pageProps} />
        </main>
        <Footer sitio={pageProps.sitio} contacto={pageProps.contacto} />
        <ScrollToTop />
        <ScrollToBottom />
        <WhatsAppButton />
      </div>
    </>
  )
}
