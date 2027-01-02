import { useRef, useState } from 'react';
import Link from 'next/link';
import { medir } from '@/components/fire';
import styles from './FormularioContacto.module.css';

// Formulario de contacto FIRE 2027, en 3 pasos dentro de una tarjeta: 1) qué necesita, 2) cómo contactarlo,
// 3) mensaje y envío. Todos los campos están siempre en el formulario (los pasos solo se ocultan), así se
// manda todo junto a /api/contacto con los mismos nombres de siempre (que la envía por mail).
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

const PASOS = ['¿En qué te podemos ayudar?', '¿Cómo te contactamos?', 'Contanos un poco más'];

export default function FormularioContacto({ servicios, objetivos, consentimiento, exito }: Opciones) {
  const [estado, setEstado] = useState<Estado>('inicial');
  const [error, setError] = useState('');
  const [paso, setPaso] = useState(0);
  const [eleccion, setEleccion] = useState<{ servicio?: string; objetivo?: string }>({});
  const empezado = useRef(false);
  const abiertoEn = useRef(Date.now());
  const formulario = useRef<HTMLFormElement>(null);
  const titulo = useRef<HTMLHeadingElement>(null);

  const alEmpezar = () => {
    if (empezado.current) return;
    empezado.current = true;
    medir('form_start', { formulario: 'contacto' });
  };

  /** Revisa solo los campos del paso que se ve; si falta algo, lo marca y no avanza. */
  const pasoValido = (n: number) => {
    const bloque = formulario.current?.querySelector<HTMLElement>(`[data-paso="${n}"]`);
    const campos = bloque ? Array.from(bloque.querySelectorAll<HTMLInputElement | HTMLTextAreaElement>('input, textarea')) : [];
    return campos.every((c) => c.reportValidity());
  };

  const irA = (n: number) => {
    setPaso(n);
    setError('');
    if (estado === 'error') setEstado('inicial');
    // El foco va al título del paso nuevo, así lectores de pantalla y teclado siguen el recorrido
    requestAnimationFrame(() => titulo.current?.focus());
  };

  const siguiente = () => {
    if (pasoValido(paso)) irA(Math.min(paso + 1, PASOS.length - 1));
  };

  const enviar = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    if (paso < PASOS.length - 1) {
      siguiente();
      return;
    }
    // Si algo quedó incompleto en un paso anterior, vuelve a ese paso
    for (let n = 0; n < PASOS.length; n++) {
      if (!pasoValido(n)) {
        if (n !== paso) irA(n);
        return;
      }
    }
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
      setEleccion({});
      setPaso(0);
    } catch (err) {
      setEstado('error');
      setError(err instanceof Error ? err.message : 'No pudimos enviar tu consulta.');
    }
  };

  // Enter en un campo de una línea avanza de paso en vez de enviar
  const alTeclear = (e: React.KeyboardEvent<HTMLFormElement>) => {
    const objetivo = e.target as HTMLElement;
    if (e.key === 'Enter' && objetivo.tagName === 'INPUT' && (objetivo as HTMLInputElement).type !== 'checkbox' && paso < PASOS.length - 1) {
      e.preventDefault();
      siguiente();
    }
  };

  if (estado === 'enviado') {
    return (
      <div className={`${styles.tarjeta} ${styles.exito}`} role="status" aria-live="polite">
        <span className={styles.exitoIcono} aria-hidden="true">
          <svg viewBox="0 0 24 24" width="30" height="30" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
            <path d="M5 12.5l4.5 4.5L19 7.5" />
          </svg>
        </span>
        <p className={styles.exitoTitulo}>{exito}</p>
        <button type="button" className={styles.otra} onClick={() => setEstado('inicial')}>
          Enviar otra consulta
        </button>
      </div>
    );
  }

  const elegido = [eleccion.servicio, eleccion.objetivo].filter(Boolean).join(' · ');

  return (
    <form ref={formulario} className={styles.tarjeta} onSubmit={enviar} onFocus={alEmpezar} onKeyDown={alTeclear} noValidate>
      {/* Progreso */}
      <div className={styles.progreso}>
        <ol className={styles.progresoBarras} aria-hidden="true">
          {PASOS.map((p, n) => (
            <li key={p} className={n <= paso ? styles.progresoLleno : ''} />
          ))}
        </ol>
        <p className={styles.progresoTexto}>
          Paso {paso + 1} de {PASOS.length}
        </p>
      </div>
      <h3 ref={titulo} tabIndex={-1} className={styles.pasoTitulo} key={`titulo-${paso}`}>
        {PASOS[paso]}
      </h3>

      {/* Paso 1: qué necesita (opcional) */}
      <div data-paso="0" className={styles.paso} hidden={paso !== 0}>
        {servicios.length > 0 && (
          <Opciones
            leyenda="Servicio de interés"
            nombre="servicio"
            opciones={servicios}
            alElegir={(v) => setEleccion((x) => ({ ...x, servicio: v }))}
          />
        )}
        {objetivos.length > 0 && (
          <Opciones
            leyenda="¿Qué buscás lograr?"
            nombre="objetivo"
            opciones={objetivos}
            alElegir={(v) => setEleccion((x) => ({ ...x, objetivo: v }))}
          />
        )}
        <p className={styles.nota}>Podés elegir una opción de cada grupo, o seguir sin elegir.</p>
      </div>

      {/* Paso 2: cómo contactarlo */}
      <div data-paso="1" className={styles.paso} hidden={paso !== 1}>
        <div className={styles.fila}>
          <Campo etiqueta="Nombre" nombre="nombre" requerido autoComplete="name" />
          <Campo etiqueta="Empresa" nombre="empresa" autoComplete="organization" />
        </div>
        <div className={styles.fila}>
          <Campo etiqueta="Correo electrónico" nombre="email" tipo="email" requerido autoComplete="email" />
          <Campo etiqueta="WhatsApp" nombre="whatsapp" tipo="tel" autoComplete="tel" ayuda="Con código de área, ej. 351 123 4567" />
        </div>
        <p className={styles.nota}>* Campos obligatorios</p>
      </div>

      {/* Paso 3: mensaje y envío */}
      <div data-paso="2" className={styles.paso} hidden={paso !== 2}>
        {elegido && (
          <p className={styles.resumen}>
            <span>Elegiste:</span> {elegido}
          </p>
        )}
        <div className={styles.campo}>
          <label htmlFor="cf-mensaje">
            Mensaje <span aria-hidden="true">*</span>
          </label>
          <textarea id="cf-mensaje" name="mensaje" rows={5} required minLength={10} maxLength={1600} placeholder="Contanos brevemente qué necesita tu negocio." />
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
      </div>

      {/* Trampa para robots: las personas no la ven ni la completan */}
      <div className={styles.trampa} aria-hidden="true">
        <label htmlFor="cf-sitio">No completar</label>
        <input id="cf-sitio" name="sitio_web" tabIndex={-1} autoComplete="off" />
      </div>

      <div className={styles.acciones}>
        {paso > 0 ? (
          <button type="button" className={styles.atras} onClick={() => irA(paso - 1)}>
            ← Atrás
          </button>
        ) : (
          <span />
        )}
        {paso < PASOS.length - 1 ? (
          <button type="button" className={styles.boton} onClick={siguiente}>
            Siguiente <span aria-hidden="true">→</span>
          </button>
        ) : (
          <button type="submit" className={styles.boton} disabled={estado === 'enviando'}>
            {estado === 'enviando' ? 'Enviando…' : 'Enviar consulta'} {estado !== 'enviando' && <span aria-hidden="true">→</span>}
          </button>
        )}
      </div>

      <p className={styles.error} role="alert" aria-live="assertive">
        {estado === 'error' ? error : ''}
      </p>
    </form>
  );
}

/** Grupo de botones para elegir una opción (radios con forma de píldora). */
function Opciones({
  leyenda,
  nombre,
  opciones,
  alElegir,
}: {
  leyenda: string;
  nombre: string;
  opciones: { texto: string }[];
  alElegir: (valor: string) => void;
}) {
  return (
    <fieldset className={styles.opciones}>
      <legend>{leyenda}</legend>
      <div className={styles.pildoras}>
        {opciones.map((o) => (
          <label key={o.texto} className={styles.pildora}>
            <input type="radio" name={nombre} value={o.texto} onChange={() => alElegir(o.texto)} />
            <span>{o.texto}</span>
          </label>
        ))}
      </div>
    </fieldset>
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
