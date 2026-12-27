import type { AppProps } from 'next/app'
import Head from 'next/head'
import Script from 'next/script'
import localFont from 'next/font/local'
import '@/styles/globals.css'
import Header from '@/components/layout/Header'
import Footer from '@/components/layout/Footer'
import ScrollToTop from '@/components/ui/ScrollToTop'
import ScrollToBottom from '@/components/ui/ScrollToBottom'
import WhatsAppButton from '@/components/ui/WhatsAppButton'
import type { DatosLayout } from '@/lib/fireData'

// Tipografia oficial FIRE 2027: Inter variable (pesos 100 a 900, normal e italica), guardada en el
// propio proyecto (paquete @fontsource-variable/inter). No se pide a Google ni en el build ni en cada
// visita. Solo el subconjunto "latin", que incluye tildes, ñ, ¿ y ¡.
const inter = localFont({
  src: [
    { path: '../../node_modules/@fontsource-variable/inter/files/inter-latin-wght-normal.woff2', weight: '100 900', style: 'normal' },
    { path: '../../node_modules/@fontsource-variable/inter/files/inter-latin-wght-italic.woff2', weight: '100 900', style: 'italic' },
  ],
  display: 'swap',
  fallback: ['system-ui', 'Segoe UI', 'Roboto', 'Arial', 'sans-serif'],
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
        <meta name="apple-mobile-web-app-title" content="BRAVAS WEB" />
        <meta name="apple-mobile-web-app-capable" content="yes" />
        {/* Pantalla de carga de la app instalada en iPhone (una imagen por tamaño de pantalla) */}
        <link rel="apple-touch-startup-image" href="/assets/splash/splash-1320x2868.jpg" media="(device-width: 440px) and (device-height: 956px) and (-webkit-device-pixel-ratio: 3) and (orientation: portrait)" />
        <link rel="apple-touch-startup-image" href="/assets/splash/splash-1290x2796.jpg" media="(device-width: 430px) and (device-height: 932px) and (-webkit-device-pixel-ratio: 3) and (orientation: portrait)" />
        <link rel="apple-touch-startup-image" href="/assets/splash/splash-1284x2778.jpg" media="(device-width: 428px) and (device-height: 926px) and (-webkit-device-pixel-ratio: 3) and (orientation: portrait)" />
        <link rel="apple-touch-startup-image" href="/assets/splash/splash-1206x2622.jpg" media="(device-width: 402px) and (device-height: 874px) and (-webkit-device-pixel-ratio: 3) and (orientation: portrait)" />
        <link rel="apple-touch-startup-image" href="/assets/splash/splash-1179x2556.jpg" media="(device-width: 393px) and (device-height: 852px) and (-webkit-device-pixel-ratio: 3) and (orientation: portrait)" />
        <link rel="apple-touch-startup-image" href="/assets/splash/splash-1170x2532.jpg" media="(device-width: 390px) and (device-height: 844px) and (-webkit-device-pixel-ratio: 3) and (orientation: portrait)" />
        <link rel="apple-touch-startup-image" href="/assets/splash/splash-1125x2436.jpg" media="(device-width: 375px) and (device-height: 812px) and (-webkit-device-pixel-ratio: 3) and (orientation: portrait)" />
        <link rel="apple-touch-startup-image" href="/assets/splash/splash-1242x2688.jpg" media="(device-width: 414px) and (device-height: 896px) and (-webkit-device-pixel-ratio: 3) and (orientation: portrait)" />
        <link rel="apple-touch-startup-image" href="/assets/splash/splash-828x1792.jpg" media="(device-width: 414px) and (device-height: 896px) and (-webkit-device-pixel-ratio: 2) and (orientation: portrait)" />
        <link rel="apple-touch-startup-image" href="/assets/splash/splash-1242x2208.jpg" media="(device-width: 414px) and (device-height: 736px) and (-webkit-device-pixel-ratio: 3) and (orientation: portrait)" />
        <link rel="apple-touch-startup-image" href="/assets/splash/splash-750x1334.jpg" media="(device-width: 375px) and (device-height: 667px) and (-webkit-device-pixel-ratio: 2) and (orientation: portrait)" />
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

      {/* Google Tag Manager (GTM-KGL4H86D). Hoy el contenedor está vacío; se carga al terminar la página. */}
      <Script id="gtm" strategy="lazyOnload">{`
        (function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
        new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
        j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
        'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
        })(window,document,'script','dataLayer','GTM-KGL4H86D');
      `}</Script>

      {/* Meta Pixel: se carga al terminar la página (la visita se registra igual, un instante después) */}
      <Script id="meta-pixel" strategy="lazyOnload">{`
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
        src="https://crm.bravasmarketing.com/widget.js"
        data-clave="1a5238339d984f918e507a4aad3e729d"
        data-posicion="izquierda"
        data-fondo="linear-gradient(135deg,#6A3DFF,#FF6B6B)"
        data-color="#fff"
        data-margen="30"
        data-nombre="BRAVAS"
        data-saludo="Hola 👋 ¿Te ayudo con tu negocio?"
        data-saludo-demora="6"
        strategy="lazyOnload"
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
