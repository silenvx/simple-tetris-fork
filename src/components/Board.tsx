import { composeDisplay } from '../game/board'
import type { Board as BoardState, Piece } from '../game/types'
import { Cell } from './Cell'
import './board.css'

export function Board({
  board,
  piece,
  over = false,
}: {
  board: BoardState
  piece: Piece
  over?: boolean
}) {
  const display = composeDisplay(board, piece)
  return (
    <div className={over ? 'board board-over' : 'board'}>
      {display.flatMap((row, y) =>
        row.map((cell, x) => (
          <Cell key={`${y}-${x}`} color={cell.color} ghost={cell.ghost} />
        )),
      )}
    </div>
  )
}
