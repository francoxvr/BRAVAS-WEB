import { useRef, useState } from 'react';
import Link from 'next/link';
import { medir } from '@/components/fire';
import styles from './FormularioContacto.module.css';

// Formulario de contacto FIRE 2027. Manda la consulta a /api/contacto (que la envía por mail).
// Medición: "form_start" al empezar a completarlo y "generate_lead" SOLO cuando el envío se confirmó.
// Nunca se mandan a la medición datos personales (nombre, mail, teléfono).
// Antispam: un campo trampa invisible y un mínimo de segundos para completarlo.

interface Opciones {
  servicios: { texto: string }[];
  objetivos: { texto: string }[];
  consentimiento: string;
  exito: string;
}

type Estado = 'inicial' | 'enviando' | 'enviado' | 'error';

export default function FormularioContacto({ servicios, objetivos, consentimiento, exito }: Opciones) {
  const [estado, setEstado] = useState<Estado>('inicial');
  const [error, setError] = useState('');
  const empezado = useRef(false);
  const abiertoEn = useRef(Date.now());

  const alEmpezar = () => {
    if (empezado.current) return;
    empezado.current = true;
    medir('form_start', { formulario: 'contacto' });
  };

  const enviar = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    if (!form.reportValidity()) return;
    const datos = Object.fromEntries(new FormData(form).entries());

    setEstado('enviando');
    setError('');
    try {
      const res = await fetch('/api/contacto', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...datos, consentimiento: datos.consentimiento === 'si', segundos: Math.round((Date.now() - abiertoEn.current) / 1000) }),
      });
      const json = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(json.error || 'No pudimos enviar tu consulta.');
      setEstado('enviado');
      medir('generate_lead', { formulario: 'contacto', servicio: String(datos.servicio || ''), objetivo: String(datos.objetivo || '') });
      form.reset();
    } catch (err) {
      setEstado('error');
      setError(err instanceof Error ? err.message : 'No pudimos enviar tu consulta.');
    }
  };

  if (estado === 'enviado') {
    return (
      <div className={styles.exito} role="status" aria-live="polite">
        <p className={styles.exitoTitulo}>{exito}</p>
        <button type="button" className={styles.otra} onClick={() => setEstado('inicial')}>
          Enviar otra consulta
        </button>
      </div>
    );
  }

  return (
    <form className={styles.form} onSubmit={enviar} onFocus={alEmpezar} noValidate>
      <div className={styles.fila}>
        <Campo etiqueta="Nombre" nombre="nombre" requerido autoComplete="name" />
        <Campo etiqueta="Empresa" nombre="empresa" autoComplete="organization" />
      </div>
      <div className={styles.fila}>
        <Campo etiqueta="Correo electrónico" nombre="email" tipo="email" requerido autoComplete="email" />
        <Campo etiqueta="WhatsApp" nombre="whatsapp" tipo="tel" autoComplete="tel" ayuda="Con código de área, ej. 351 123 4567" />
      </div>
      <div className={styles.fila}>
        <Selector etiqueta="Servicio de interés" nombre="servicio" opciones={servicios} />
        <Selector etiqueta="Objetivo comercial" nombre="objetivo" opciones={objetivos} />
      </div>
      <div className={styles.campo}>
        <label htmlFor="cf-mensaje">
          Mensaje <span aria-hidden="true">*</span>
        </label>
        <textarea id="cf-mensaje" name="mensaje" rows={5} required minLength={10} maxLength={1600} placeholder="Contanos brevemente qué necesita tu negocio." />
      </div>

      {/* Trampa para robots: las personas no la ven ni la completan */}
      <div className={styles.trampa} aria-hidden="true">
        <label htmlFor="cf-sitio">No completar</label>
        <input id="cf-sitio" name="sitio_web" tabIndex={-1} autoComplete="off" />
      </div>

      <label className={styles.consentimiento}>
        <input type="checkbox" name="consentimiento" value="si" required />
        <span>
          {consentimiento}{' '}
          <Link href="/legal#privacidad" target="_blank">
            Ver política de privacidad
          </Link>
        </span>
      </label>

      <div className={styles.acciones}>
        <button type="submit" className={styles.enviar} disabled={estado === 'enviando'}>
          {estado === 'enviando' ? 'Enviando…' : 'Enviar consulta'}
        </button>
        <p className={styles.obligatorios}>* Campos obligatorios</p>
      </div>

      <p className={styles.error} role="alert" aria-live="assertive">
        {estado === 'error' ? error : ''}
      </p>
    </form>
  );
}

function Campo({
  etiqueta,
  nombre,
  tipo = 'text',
  requerido = false,
  autoComplete,
  ayuda,
}: {
  etiqueta: string;
  nombre: string;
  tipo?: string;
  requerido?: boolean;
  autoComplete?: string;
  ayuda?: string;
}) {
  const id = `cf-${nombre}`;
  return (
    <div className={styles.campo}>
      <label htmlFor={id}>
        {etiqueta} {requerido && <span aria-hidden="true">*</span>}
      </label>
      <input id={id} name={nombre} type={tipo} required={requerido} autoComplete={autoComplete} maxLength={120} aria-describedby={ayuda ? `${id}-ayuda` : undefined} />
      {ayuda && (
        <small id={`${id}-ayuda`} className={styles.ayuda}>
          {ayuda}
        </small>
      )}
    </div>
  );
}

function Selector({ etiqueta, nombre, opciones }: { etiqueta: string; nombre: string; opciones: { texto: string }[] }) {
  const id = `cf-${nombre}`;
  return (
    <div className={styles.campo}>
      <label htmlFor={id}>{etiqueta}</label>
      <select id={id} name={nombre} defaultValue="">
        <option value="">Elegí una opción</option>
        {opciones.map((o) => (
          <option key={o.texto} value={o.texto}>
            {o.texto}
          </option>
        ))}
      </select>
    </div>
  );
}
