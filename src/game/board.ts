import { COLS, ROWS } from './constants'
import type { Board, Cell, Piece, Shape } from './types'

export const emptyBoard = (): Board =>
  Array.from({ length: ROWS }, () => Array<Cell>(COLS).fill(null))

export const collides = (board: Board, shape: Shape, x: number, y: number): boolean =>
  shape.some((row, dy) =>
    row.some((v, dx) => {
      if (!v) return false
      const px = x + dx
      const py = y + dy
      return px < 0 || px >= COLS || py >= ROWS || (py >= 0 && board[py][px] !== null)
    }),
  )

export const dropY = (board: Board, shape: Shape, x: number, y: number): number => {
  let dy = y
  while (!collides(board, shape, x, dy + 1)) dy++
  return dy
}

export interface DisplayCell {
  color: Cell
  ghost: boolean
}
export type DisplayBoard = DisplayCell[][]

export const composeDisplay = (board: Board, piece: Piece): DisplayBoard => {
  const display: DisplayBoard = board.map((row) => row.map((color) => ({ color, ghost: false })))
  // スポーン直後に天井で衝突した (ゲームオーバー) 場合、piece は無効な位置を保持したまま
  // state に残るため、そのまま描画すると盤面と重なって見える。ここで弾いて盤面のみ表示する
  if (collides(board, piece.shape, piece.x, piece.y)) return display
  const ghostY = dropY(board, piece.shape, piece.x, piece.y)
  piece.shape.forEach((row, dy) =>
    row.forEach((v, dx) => {
      const py = ghostY + dy
      const px = piece.x + dx
      if (v && py >= 0 && py < ROWS) display[py][px] = { color: piece.color, ghost: true }
    }),
  )
  piece.shape.forEach((row, dy) =>
    row.forEach((v, dx) => {
      const py = piece.y + dy
      const px = piece.x + dx
      if (v && py >= 0 && py < ROWS) display[py][px] = { color: piece.color, ghost: false }
    }),
  )
  return display
}
