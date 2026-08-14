import { TETROMINOES } from '../game/tetrominoes'
import './next-piece.css'

export function NextPiece({ index }: { index: number }) {
  const { shape, color } = TETROMINOES[index]
  return (
    <div className="next-piece">
      <p className="next-piece-label">NEXT</p>
      <div
        className="next-piece-grid"
        style={{ gridTemplateColumns: `repeat(${shape[0].length}, 20px)` }}
      >
        {shape.flatMap((row, y) =>
          row.map((v, x) => (
            <div
              key={`${y}-${x}`}
              className="next-piece-cell"
              style={v ? { background: color } : undefined}
            />
          )),
        )}
      </div>
    </div>
  )
}
