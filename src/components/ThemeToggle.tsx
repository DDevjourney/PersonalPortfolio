import { Moon, Sun } from 'lucide-react'
import useTheme from '../hooks/useTheme'

interface ThemeToggleProps {
  /** `icon`: solo icono (cabecera móvil). `labeled`: icono y texto (columna lateral). */
  variant: 'icon' | 'labeled'
}

/**
 * Alterna entre tema claro y oscuro. Muestra la acción, no el estado actual:
 * en claro ofrece "Oscuro" (luna) y en oscuro ofrece "Claro" (sol).
 */
export default function ThemeToggle({ variant }: ThemeToggleProps) {
  const { theme, toggle } = useTheme()
  const toDark = theme === 'light'
  const Icon = toDark ? Moon : Sun
  const label = toDark ? 'Oscuro' : 'Claro'
  const ariaLabel = toDark ? 'Cambiar a modo oscuro' : 'Cambiar a modo claro'

  if (variant === 'icon') {
    return (
      <button
        type="button"
        onClick={toggle}
        aria-label={ariaLabel}
        // h-11 w-11 lleva el objetivo táctil a 44px.
        className="flex h-11 w-11 items-center justify-center text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink"
      >
        <Icon aria-hidden size={20} />
      </button>
    )
  }

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={ariaLabel}
      className="flex h-11 items-center gap-2 font-mono text-sm uppercase tracking-wider text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink focus-visible:ring-offset-4 focus-visible:ring-offset-paper"
    >
      <Icon aria-hidden size={16} />
      <span className="underline decoration-accent decoration-2 underline-offset-8">{label}</span>
    </button>
  )
}
