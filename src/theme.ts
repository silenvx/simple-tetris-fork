export type Theme = 'dark' | 'light'

const KEY = 'simple-tetris:theme'

export const loadTheme = (): Theme => {
  try {
    return localStorage.getItem(KEY) === 'light' ? 'light' : 'dark'
  } catch {
    return 'dark'
  }
}

export const saveTheme = (theme: Theme): void => {
  try {
    localStorage.setItem(KEY, theme)
  } catch {
    // localStorage が使えない環境でもテーマ切替自体は動作させるため無視する
  }
}
