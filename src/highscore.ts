const KEY = 'simple-tetris:best-score'

export const loadBestScore = (): number => {
  try {
    const raw = localStorage.getItem(KEY)
    const n = raw ? Number(raw) : 0
    return Number.isFinite(n) ? n : 0
  } catch {
    return 0
  }
}

export const saveBestScore = (score: number): void => {
  try {
    localStorage.setItem(KEY, String(score))
  } catch {
    // localStorage が使えない環境でもゲーム自体は動作させるため無視する
  }
}
