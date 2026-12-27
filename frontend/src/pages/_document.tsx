import { Head, Html, Main, NextScript } from 'next/document';

// Pantalla de carga de la app instalada (BRAVAS WEB). En Android la primera pantalla la dibuja Chrome
// (solo color, ícono y nombre), así que la imagen de BRAVAS se muestra acá, apenas arranca la página.
// Solo cuando se abre como app (no en el navegador) y una vez por apertura.
const estiloSplash = `
#bravas-splash{display:none;position:fixed;inset:0;z-index:2147483647;background:#120129 url(/assets/splash/splash-1242x2688.jpg) center/cover no-repeat;transition:opacity .4s ease}
html.con-splash #bravas-splash{display:block}
html.con-splash body{overflow:hidden}
#bravas-splash.oculto{opacity:0}
`;

const decidirSplash = `(function(){try{
var app=window.matchMedia('(display-mode: standalone)').matches||window.navigator.standalone===true;
if(app&&!sessionStorage.getItem('bravas-splash')){sessionStorage.setItem('bravas-splash','1');document.documentElement.classList.add('con-splash');}
}catch(e){}})();`;

// Se va cuando terminó de cargar la página, pero queda al menos 1,2 s (y como mucho 4 s)
const ocultarSplash = `(function(){
var html=document.documentElement;if(!html.classList.contains('con-splash'))return;
var inicio=Date.now(),listo=false;
function ocultar(){if(listo)return;listo=true;var s=document.getElementById('bravas-splash');if(s)s.classList.add('oculto');setTimeout(function(){html.classList.remove('con-splash');},450);}
function alCargar(){setTimeout(ocultar,Math.max(0,1200-(Date.now()-inicio)));}
if(document.readyState==='complete')alCargar();else window.addEventListener('load',alCargar);
setTimeout(ocultar,4000);
})();`;

export default function Document() {
  return (
    <Html lang="es" data-scroll-behavior="smooth">
      <Head>
        {/* GTM (GTM-KGL4H86D) se carga desde _app.tsx cuando termina de cargar la página, para no frenarla */}
        <style dangerouslySetInnerHTML={{ __html: estiloSplash }} />
        <script dangerouslySetInnerHTML={{ __html: decidirSplash }} />
      </Head>
      <body>
        <div id="bravas-splash" aria-hidden="true" />
        <noscript
          dangerouslySetInnerHTML={{
            __html: `<iframe src="https://www.googletagmanager.com/ns.html?id=GTM-KGL4H86D"
            height="0" width="0" style="display:none;visibility:hidden"></iframe>`,
          }}
        />
        <Main />
        <NextScript />
        <script dangerouslySetInnerHTML={{ __html: ocultarSplash }} />
      </body>
    </Html>
  );
}
