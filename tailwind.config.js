// Color definido como variable CSS de tres canales (ver `src/index.css`), para
// que el modificador de opacidad de Tailwind (`ink/15`) siga funcionando.
const token = (name) => `rgb(var(--${name}) / <alpha-value>)`

/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        // Paleta editorial: fondo papel + casi-negro. Los valores de cada tema
        // (y su contraste) están en `src/index.css`.
        paper: token('paper'),
        'paper-light': token('paper-light'),
        ink: token('ink'),
        'ink-soft': token('ink-soft'),
        'ink-faint': token('ink-faint'),
        accent: token('accent'),
        // Texto sobre fondo `accent`.
        'on-accent': token('on-accent'),
        // Rojo sobre un bloque `ink` (panel de Experiencia).
        'accent-on-ink': token('accent-on-ink'),
        // Mensaje de error del formulario.
        danger: token('danger'),
      },
      fontFamily: {
        // Titulares geométricos / cuerpo
        display: ['Anton', 'Archivo', 'sans-serif'],
        archivo: ['Archivo', 'sans-serif'],
        body: ['Inter', 'sans-serif'],
        // Contenido dentro de cada sección (muro de skills, títulos de
        // tarjetas), para que no compita con los titulares en Anton.
        mono: ['"JetBrains Mono"', 'ui-monospace', 'monospace'],
      },
      maxWidth: {
        content: '1200px',
      },
      transitionDuration: {
        DEFAULT: '300ms',
      },
      transitionTimingFunction: {
        // Expo out: arranca rápido y frena largo. Misma sensación que el
        // easing de Lenis, para que scroll y cartas se muevan "igual".
        expo: 'cubic-bezier(0.16, 1, 0.3, 1)',
      },
    },
  },
  plugins: [],
}
