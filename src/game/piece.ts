import { COLS } from './constants'
import { TETROMINOES } from './tetrominoes'
import type { Piece, Shape } from './types'

export const pieceFromIndex = (index: number): Piece => {
  const { shape, color } = TETROMINOES[index]
  return { shape, color, x: Math.floor((COLS - shape[0].length) / 2), y: 0 }
}

export const shuffledBag = (): number[] => {
  const bag = TETROMINOES.map((_, i) => i)
  for (let i = bag.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[bag[i], bag[j]] = [bag[j], bag[i]]
  }
  return bag
}

export const drawFromBag = (bag: number[]): { index: number; bag: number[] } => {
  const [index, ...rest] = bag.length > 0 ? bag : shuffledBag()
  return { index, bag: rest }
}

export const rotateShape = (shape: Shape): Shape =>
  shape[0].map((_, i) => shape.map((row) => row[i]).reverse())
