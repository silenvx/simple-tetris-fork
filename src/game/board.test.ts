import { describe, expect, it } from 'vitest'
import { collides, composeDisplay, dropY, emptyBoard } from './board'
import type { Piece } from './types'

const square = [
  [1, 1],
  [1, 1],
]

describe('collides', () => {
  it('左右の壁の外に出ると衝突する', () => {
    const board = emptyBoard()
    expect(collides(board, square, -1, 0)).toBe(true)
    expect(collides(board, square, 9, 0)).toBe(true)
    expect(collides(board, square, 8, 0)).toBe(false)
  })

  it('床を突き抜けると衝突する', () => {
    const board = emptyBoard()
    expect(collides(board, square, 0, 19)).toBe(true)
    expect(collides(board, square, 0, 18)).toBe(false)
  })

  it('既存セルと重なると衝突する', () => {
    const board = emptyBoard()
    board[5][3] = '#fff'
    expect(collides(board, square, 3, 5)).toBe(true)
    expect(collides(board, square, 3, 3)).toBe(false)
  })

  it('盤面上部 (y < 0) へのはみ出しは衝突にしない', () => {
    expect(collides(emptyBoard(), square, 3, -1)).toBe(false)
  })
})

describe('dropY', () => {
  it('障害物がなければ床の直前まで落ちる', () => {
    expect(dropY(emptyBoard(), square, 0, 0)).toBe(18)
  })

  it('積まれたブロックの直上で止まる', () => {
    const board = emptyBoard()
    board[10][0] = '#fff'
    board[10][1] = '#fff'
    expect(dropY(board, square, 0, 0)).toBe(8)
  })
})

describe('composeDisplay', () => {
  const piece: Piece = { shape: square, color: '#abc', x: 0, y: 0 }

  it('現在ミノの着地位置にゴーストセルをマークする', () => {
    const display = composeDisplay(emptyBoard(), piece)
    expect(display[18][0]).toEqual({ color: '#abc', ghost: true })
    expect(display[18][1]).toEqual({ color: '#abc', ghost: true })
  })

  it('現在ミノのセルはゴーストではなく実体として描画する', () => {
    const display = composeDisplay(emptyBoard(), piece)
    expect(display[0][0]).toEqual({ color: '#abc', ghost: false })
    expect(display[0][1]).toEqual({ color: '#abc', ghost: false })
  })

  it('現在位置が既に衝突している場合 (ゲームオーバー時のスポーン失敗) は盤面のみ表示し、ミノを描画しない', () => {
    const board = emptyBoard()
    board[0][0] = '#fff'
    board[0][1] = '#fff'
    const spawnFailedPiece: Piece = { shape: square, color: '#abc', x: 0, y: 0 }
    const display = composeDisplay(board, spawnFailedPiece)
    expect(display[0][0]).toEqual({ color: '#fff', ghost: false })
    expect(display[0][1]).toEqual({ color: '#fff', ghost: false })
  })
})
