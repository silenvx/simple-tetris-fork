import { memo } from 'react'
import type { Cell as CellValue } from '../game/types'

export const Cell = memo(function Cell({
  color,
  ghost = false,
}: {
  color: CellValue
  ghost?: boolean
}) {
  return (
    <div
      className={ghost ? 'cell cell-ghost' : 'cell'}
      style={color ? { background: color } : undefined}
    />
  )
})
