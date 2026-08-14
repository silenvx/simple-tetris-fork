import { composeDisplay } from '../game/board'
import type { Board as BoardState, DropEffect, Piece } from '../game/types'
import { Cell } from './Cell'
import './board.css'

// board.css の grid metrics (24px セル + 1px gap + 1px padding) と一致させる必要がある
const CELL_STEP = 25
const BOARD_INSET = 1

export function Board({
  board,
  piece,
  clearedRows,
  dropEffect,
}: {
  board: BoardState
  piece: Piece
  clearedRows: number[]
  dropEffect: DropEffect | null
}) {
  const display = composeDisplay(board, piece)
  return (
    <div className="board">
      {display.flatMap((row, y) =>
        row.map((color, x) => <Cell key={`${y}-${x}`} color={color} />),
      )}
      {clearedRows.map((y) => (
        <div key={`clear-${y}`} className="row-flash" style={{ top: `${BOARD_INSET + y * CELL_STEP}px` }} />
      ))}
      {dropEffect &&
        dropEffect.shape.flatMap((row, dy) =>
          row.map((v, dx) => {
            if (!v) return null
            const y = dropEffect.y + dy
            const x = dropEffect.x + dx
            return (
              <div
                key={`drop-${dy}-${dx}`}
                className="drop-flash"
                style={{
                  top: `${BOARD_INSET + y * CELL_STEP}px`,
                  left: `${BOARD_INSET + x * CELL_STEP}px`,
                }}
              />
            )
          }),
        )}
    </div>
  )
}
