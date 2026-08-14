import type { Shape } from './types'

export const TETROMINOES: { shape: Shape; color: string }[] = [
  { shape: [[1, 1, 1, 1]], color: 'var(--mino-i)' }, // I
  { shape: [[1, 1], [1, 1]], color: 'var(--mino-o)' }, // O
  { shape: [[1, 1, 1], [0, 1, 0]], color: 'var(--mino-t)' }, // T
  { shape: [[0, 1, 1], [1, 1, 0]], color: 'var(--mino-s)' }, // S
  { shape: [[1, 1, 0], [0, 1, 1]], color: 'var(--mino-z)' }, // Z
  { shape: [[1, 0, 0], [1, 1, 1]], color: 'var(--mino-j)' }, // J
  { shape: [[0, 0, 1], [1, 1, 1]], color: 'var(--mino-l)' }, // L
]
