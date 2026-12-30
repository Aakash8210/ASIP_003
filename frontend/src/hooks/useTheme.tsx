/* eslint-disable react-refresh/only-export-components */
import { createContext, useContext, useLayoutEffect, useState, ReactNode } from 'react'

type Theme = 'light' | 'dark'

type Mode = Theme | 'system'
interface ThemeContextType {
  mode: Mode
  density: string
  setDensity: (value: string) => void
  theme: Theme
  toggleTheme: () => void
  setTheme: (theme: Mode) => void
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined)

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [mode, setTheme] = useState<Mode>(() => {
    const value = localStorage.getItem('theme')
    return value === 'dark' || value === 'light' ? value : 'system'
  })
  const [density, setDensity] = useState(() => localStorage.getItem('density') || 'comfortable')
  const [dark, setDark] = useState(() => matchMedia('(prefers-color-scheme: dark)').matches)
  const theme = mode === 'system' ? (dark ? 'dark' : 'light') : mode
  useLayoutEffect(() => {
    const media = matchMedia('(prefers-color-scheme: dark)')
    const sync = () => setDark(media.matches)
    sync()
    media.addEventListener('change', sync)
    return () => media.removeEventListener('change', sync)
  }, [])
  useLayoutEffect(() => {
    const root = document.documentElement
    root.classList.toggle('dark', theme === 'dark')
    root.classList.toggle('light', theme === 'light')
    root.style.colorScheme = theme
    root.dataset.density = density
    localStorage.setItem('theme', mode)
    localStorage.setItem('density', density)
  }, [theme, mode, density])
  const toggleTheme = () => setTheme(theme === 'light' ? 'dark' : 'light')

  return (
    <ThemeContext.Provider value={{ mode, density, setDensity, theme, toggleTheme, setTheme }}>
      {children}
    </ThemeContext.Provider>
  )
}

export function useTheme() {
  const context = useContext(ThemeContext)
  if (!context) {
    throw new Error('useTheme must be used within a ThemeProvider')
  }
  return context
}