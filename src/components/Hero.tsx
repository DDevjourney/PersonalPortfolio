import { socials, CV_URL } from '../data/portfolio'

/** Valor visible de un perfil: la parte de la URL tras el dominio. */
const handle = (href: string) => new URL(href).pathname.replace(/\/$/, '').replace(/^\/(?!in\/)/, '')

/**
 * Filas de la ficha del hero: el CV y los perfiles profesionales (el email ya
 * está en Contacto).
 */
const heroRows = [
  { label: 'CV', value: 'descargar', href: CV_URL, download: true },
  ...socials
    .filter((social) => social.label !== 'Email')
    .map((social) => ({ label: social.label, value: handle(social.href), href: social.href, download: false })),
]

/**
 * Hero asimétrico: titular enorme alineado a la izquierda, partido en líneas
 * a tamaño grande y estático (sin movimiento al hacer scroll). Los datos y
 * enlaces van pequeños, en mono, en la esquina inferior derecha.
 */
export default function Hero() {
  return (
    <section id="inicio" className="relative overflow-x-clip">
      <div className="container-content flex flex-col gap-12 pb-4 pt-28 md:pt-36 lg:pt-16">
        {/* Tamaño ligado al ancho disponible, para que "Desarrollador" llene
            la línea. En lg+, además, topado por el alto de la pantalla. */}
        <h1 className="font-display text-[calc((100vw-3rem)/6.9)] uppercase leading-[0.86] tracking-[0.05em] text-ink md:text-[calc((100vw-5rem)/6.9)] lg:text-[min(calc((100vw-26rem)/6.9),155px,26vh)]">
          <span className="inline-block">
            Desarrollador
            <br />
            <span className="pl-[0.6em]">web que</span>
            <br />
            entiende el negocio<span className="text-accent">.</span>
          </span>
        </h1>

        <div className="w-full max-w-xs self-end font-mono text-xs text-ink-soft md:text-sm">
          <p className="text-right uppercase tracking-wider">
            Carlos <span className="text-accent">/</span> React - Laravel
          </p>
          {/* Formato ficha: etiqueta, puntos de guía y valor. Cada fila entera
              es el enlace, así el objetivo táctil es la línea completa. */}
          <ul className="mt-3 space-y-1">
            {heroRows.map((row) => (
              <li key={row.label}>
                <a
                  href={row.href}
                  {...(row.download
                    ? { download: true }
                    : { target: '_blank', rel: 'noopener noreferrer' })}
                  className="group flex items-baseline gap-2 py-1 uppercase tracking-wider"
                >
                  <span>{row.label}</span>
                  <span aria-hidden className="flex-1 translate-y-[-0.2em] border-b border-dotted border-ink/40" />
                  <span className="normal-case tracking-normal text-ink underline decoration-transparent underline-offset-4 transition-colors duration-300 group-hover:decoration-accent group-focus-visible:decoration-accent">
                    {row.value} <span aria-hidden>{row.download ? '↓' : '↗'}</span>
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
