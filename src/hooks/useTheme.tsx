import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react'
import type { ReactNode } from 'react'

export type Theme = 'light' | 'dark'

const STORAGE_KEY = 'theme'
const DARK_QUERY = '(prefers-color-scheme: dark)'
/** Color de la barra del navegador en móvil: el mismo `paper` de cada tema. */
const THEME_COLOR: Record<Theme, string> = { light: '#E8E6E1', dark: '#242424' }

/** Tema guardado por el usuario, o `null` si nunca ha elegido (o no hay storage). */
function readStored(): Theme | null {
  try {
    const value = localStorage.getItem(STORAGE_KEY)
    return value === 'light' || value === 'dark' ? value : null
  } catch {
    return null
  }
}

function writeStored(theme: Theme) {
  try {
    localStorage.setItem(STORAGE_KEY, theme)
  } catch {
    // Modo privado o storage bloqueado: la elección vale solo para esta visita.
  }
}

function systemTheme(): Theme {
  return window.matchMedia(DARK_QUERY).matches ? 'dark' : 'light'
}

interface ThemeContextValue {
  theme: Theme
  toggle: () => void
}

const ThemeContext = createContext<ThemeContextValue | null>(null)

/**
 * Tema de la web. Arranca con el guardado o, si no hay, con el del sistema, y
 * mientras el usuario no elija sigue los cambios del sistema. Lo aplica como
 * `data-theme` en <html> (las variables CSS de `index.css` hacen el resto). El
 * estado vive aquí, en un contexto, para que los dos botones (cabecera y
 * columna lateral) estén siempre sincronizados.
 *
 * El script inline de `index.html` aplica el mismo criterio antes del primer
 * pintado; este efecto solo confirma el valor y mantiene `theme-color`.
 */
export function ThemeProvider({ children }: { children: ReactNode }) {
  const [theme, setTheme] = useState<Theme>(() => readStored() ?? systemTheme())

  useEffect(() => {
    const mq = window.matchMedia(DARK_QUERY)
    const onChange = () => {
      if (readStored() === null) setTheme(mq.matches ? 'dark' : 'light')
    }
    mq.addEventListener('change', onChange)
    return () => mq.removeEventListener('change', onChange)
  }, [])

  useEffect(() => {
    document.documentElement.dataset.theme = theme
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', THEME_COLOR[theme])
  }, [theme])

  const toggle = useCallback(() => {
    const next: Theme = theme === 'dark' ? 'light' : 'dark'
    writeStored(next)
    setTheme(next)
  }, [theme])

  const value = useMemo(() => ({ theme, toggle }), [theme, toggle])

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>
}

export default function useTheme() {
  const ctx = useContext(ThemeContext)
  if (!ctx) throw new Error('useTheme debe usarse dentro de <ThemeProvider>')
  return ctx
}
