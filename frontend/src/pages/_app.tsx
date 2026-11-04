import type { AppProps } from 'next/app'
import Head from 'next/head'
import Script from 'next/script'
import '@/styles/globals.css'
import { ThemeProvider } from '@/context/ThemeContext'
import Header from '@/components/layout/Header'
import Footer from '@/components/layout/Footer'
import ScrollToTop from '@/components/ui/ScrollToTop'
import ScrollToBottom from '@/components/ui/ScrollToBottom'
import WhatsAppButton from '@/components/ui/WhatsAppButton'
import { useScrollAnimation } from '@/utils/useScrollAnimation'

export default function MyApp({ Component, pageProps }: AppProps) {
  useScrollAnimation()

  return (
    <>
      <Head>
        <title>Bravas Marketing</title>
        <meta
          name="description"
          content="Estrategias de marketing digital que funcionan. Más ventas, más clientes, más resultados."
        />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta property="og:title" content="Bravas Marketing — Estrategias digitales que generan resultados" />
        <meta property="og:description" content="Agencia de marketing digital en Córdoba. Publicidad, branding, contenido y analítica para hacer crecer tu negocio." />
        <meta property="og:image" content="https://bravasmarketing.com/og-image.png" />
        <meta property="og:url" content="https://bravasmarketing.com" />
        <meta property="og:type" content="website" />
        <meta property="og:site_name" content="Bravas Marketing" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:image" content="https://bravasmarketing.com/og-image.png" />
        <link rel="manifest" href="/manifest.json" />
        <link rel="icon" type="image/x-icon" href="/favicon.ico" />
        <link rel="icon" type="image/png" sizes="192x192" href="/assets/icons/pwa/logo192.png" />
        <link rel="apple-touch-icon" href="/assets/icons/pwa/logo192.png" />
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

      <ThemeProvider>
        <Header />
        <main className="mainContent">
          <Component {...pageProps} />
        </main>
        <Footer />
        <ScrollToTop />
        <ScrollToBottom />
        <WhatsAppButton />
      </ThemeProvider>
    </>
  )
}
