import Link from 'next/link';
import { Facebook, Instagram, Linkedin, Mail, MapPin } from 'lucide-react';
import WhatsappIcon from '@/components/ui/WhatsappIcon';
import { Llama, Logo, medir } from '@/components/fire';
import { CONTACTO, SITIO, type DatosContacto, type FireSitio } from '@/content/fire';
import styles from './Footer.module.css';

// Footer FIRE 2027: logo, concepto y slogan, servicios, contacto, redes y enlaces legales.

export const enlaceWhatsapp = (numero: string, mensaje: string) => `https://wa.me/${numero}?text=${encodeURIComponent(mensaje)}`;

export default function Footer({ sitio = SITIO, contacto = CONTACTO }: { sitio?: FireSitio; contacto?: DatosContacto }) {
  const anio = new Date().getFullYear();
  const redes = [
    { nombre: 'Instagram', url: contacto.instagram, Icono: Instagram },
    { nombre: 'Facebook', url: contacto.facebook, Icono: Facebook },
    { nombre: 'LinkedIn', url: contacto.linkedin, Icono: Linkedin },
  ].filter((r) => r.url);

  return (
    <footer className={styles.footer}>
      <Llama className={styles.llama} />
      <div className={styles.contenido}>
        <div className={styles.marca}>
          <Logo version="fondo-oscuro" ancho={170} />
          <p className={styles.concepto}>{sitio.concepto}</p>
          <p className={styles.slogan}>{sitio.slogan}</p>
          <p className={styles.descripcion}>{sitio.footerDescripcion}</p>
        </div>

        <nav aria-label="Servicios" className={styles.columna}>
          <h2 className={styles.tituloColumna}>Servicios</h2>
          <ul>
            {sitio.footerServicios.map((s) => (
              <li key={s.texto}>
                <Link href={s.enlace}>{s.texto}</Link>
              </li>
            ))}
          </ul>
        </nav>

        <nav aria-label="Bravas" className={styles.columna}>
          <h2 className={styles.tituloColumna}>Bravas</h2>
          <ul>
            {sitio.menu.map((m) => (
              <li key={m.enlace + m.texto}>
                <Link href={m.enlace}>{m.texto}</Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className={styles.columna}>
          <h2 className={styles.tituloColumna}>Contacto</h2>
          <ul className={styles.contacto}>
            <li>
              <a
                href={enlaceWhatsapp(contacto.whatsapp, sitio.whatsappMensaje)}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => medir('whatsapp_click', { ubicacion: 'footer' })}
              >
                <WhatsappIcon size={17} />
                WhatsApp
              </a>
            </li>
            <li>
              <a href={`mailto:${contacto.email}`} onClick={() => medir('email_click', { ubicacion: 'footer' })}>
                <Mail size={17} aria-hidden="true" />
                {contacto.email}
              </a>
            </li>
            <li className={styles.lugar}>
              <MapPin size={17} aria-hidden="true" />
              {contacto.direccion}
            </li>
          </ul>
          {redes.length > 0 && (
            <ul className={styles.redes} aria-label="Redes sociales">
              {redes.map(({ nombre, url, Icono }) => (
                <li key={nombre}>
                  <a href={url} target="_blank" rel="noopener noreferrer" aria-label={`Bravas en ${nombre}`}>
                    <Icono size={19} aria-hidden="true" />
                  </a>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>

      <div className={styles.legal}>
        <p>
          © {anio} {sitio.copyright}
        </p>
        <ul>
          <li>
            <Link href="/legal#privacidad">Política de privacidad</Link>
          </li>
          <li>
            <Link href="/legal#terminos">Términos y condiciones</Link>
          </li>
          <li>
            <Link href="/legal#cookies">Cookies</Link>
          </li>
        </ul>
      </div>
    </footer>
  );
}
