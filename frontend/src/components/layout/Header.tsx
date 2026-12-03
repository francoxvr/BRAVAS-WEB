import { useEffect, useId, useRef, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/router';
import { Logo, medir } from '@/components/fire';
import { SITIO, type FireSitio } from '@/content/fire';
import styles from './Header.module.css';

// Header FIRE 2027: logo oficial, menú y botón principal. En celular, menú desplegable accesible
// (se abre con el botón, se cierra con Escape, al elegir una opción o al tocar afuera).

export default function Header({ sitio = SITIO }: { sitio?: FireSitio }) {
  const [abierto, setAbierto] = useState(false);
  const [conSombra, setConSombra] = useState(false);
  const idMenu = useId();
  const boton = useRef<HTMLButtonElement>(null);
  const router = useRouter();

  useEffect(() => {
    const alScrollear = () => setConSombra(window.scrollY > 8);
    alScrollear();
    window.addEventListener('scroll', alScrollear, { passive: true });
    return () => window.removeEventListener('scroll', alScrollear);
  }, []);

  // Cerrar el menú al cambiar de página
  useEffect(() => {
    const cerrar = () => setAbierto(false);
    router.events.on('routeChangeStart', cerrar);
    return () => router.events.off('routeChangeStart', cerrar);
  }, [router.events]);

  useEffect(() => {
    if (!abierto) return;
    const alTeclear = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setAbierto(false);
        boton.current?.focus();
      }
    };
    document.addEventListener('keydown', alTeclear);
    return () => document.removeEventListener('keydown', alTeclear);
  }, [abierto]);

  const activo = (enlace: string) => (enlace === '/' ? router.pathname === '/' : router.pathname.startsWith(enlace));

  return (
    <header className={`${styles.header} ${conSombra ? styles.conSombra : ''}`}>
      <a href="#contenido" className={styles.saltar}>
        Saltar al contenido
      </a>
      <div className={styles.barra}>
        <Link href="/" aria-label="Bravas, ir al inicio" className={styles.logo}>
          <Logo version="fondo-oscuro" ancho={150} />
        </Link>

        <nav aria-label="Principal" className={styles.navEscritorio}>
          <ul>
            {sitio.menu.map((item) => (
              <li key={item.enlace + item.texto}>
                <Link href={item.enlace} aria-current={activo(item.enlace) ? 'page' : undefined}>
                  {item.texto}
                </Link>
              </li>
            ))}
          </ul>
          <Link href={sitio.cta.enlace} className={styles.cta} onClick={() => medir('cta_principal', { ubicacion: 'header' })}>
            {sitio.cta.texto}
          </Link>
        </nav>

        <button
          ref={boton}
          type="button"
          className={styles.botonMenu}
          aria-expanded={abierto}
          aria-controls={idMenu}
          onClick={() => setAbierto((v) => !v)}
        >
          <span className="sr-only">{abierto ? 'Cerrar menú' : 'Abrir menú'}</span>
          <span className={`${styles.hamburguesa} ${abierto ? styles.cruz : ''}`} aria-hidden="true">
            <i />
            <i />
            <i />
          </span>
        </button>
      </div>

      <div id={idMenu} className={`${styles.panelMovil} ${abierto ? styles.panelAbierto : ''}`} hidden={!abierto}>
        <nav aria-label="Principal (celular)">
          <ul>
            {sitio.menu.map((item) => (
              <li key={item.enlace + item.texto}>
                <Link href={item.enlace} aria-current={activo(item.enlace) ? 'page' : undefined} onClick={() => setAbierto(false)}>
                  {item.texto}
                </Link>
              </li>
            ))}
          </ul>
          <Link
            href={sitio.cta.enlace}
            className={styles.cta}
            onClick={() => {
              setAbierto(false);
              medir('cta_principal', { ubicacion: 'menu_celular' });
            }}
          >
            {sitio.cta.texto}
          </Link>
        </nav>
      </div>
      {abierto && <div className={styles.velo} onClick={() => setAbierto(false)} aria-hidden="true" />}
    </header>
  );
}
