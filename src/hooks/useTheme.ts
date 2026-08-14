import { useLayoutEffect, useState } from 'react'
import type { Theme } from '../theme'
import { loadTheme, saveTheme } from '../theme'

export const useTheme = () => {
  const [theme, setTheme] = useState<Theme>(loadTheme)

  useLayoutEffect(() => {
    document.documentElement.dataset.theme = theme
    saveTheme(theme)
  }, [theme])

  const toggleTheme = () => setTheme((t) => (t === 'dark' ? 'light' : 'dark'))

  return { theme, toggleTheme }
}
