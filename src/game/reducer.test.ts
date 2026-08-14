import { describe, expect, it } from 'vitest'
import { gameReducer } from './reducer'
import { newGame } from './transitions'

describe('gameReducer', () => {
  it('hardDrop は pieceId が一致しないと同一の state 参照を返す (世代ガード)', () => {
    const state = newGame()
    expect(gameReducer(state, { type: 'hardDrop', pieceId: state.pieceId + 1 })).toBe(state)
  })

  it('hardDrop は pieceId が一致すると固定まで進める', () => {
    const state = newGame()
    const next = gameReducer(state, { type: 'hardDrop', pieceId: state.pieceId })
    expect(next.pieceId).toBe(state.pieceId + 1)
  })

  it('over 中は tick / move / rotate / softDrop が同一の state 参照を返す', () => {
    const state = { ...newGame(), over: true }
    expect(gameReducer(state, { type: 'tick' })).toBe(state)
    expect(gameReducer(state, { type: 'move', dx: 1 })).toBe(state)
    expect(gameReducer(state, { type: 'rotate' })).toBe(state)
    expect(gameReducer(state, { type: 'softDrop' })).toBe(state)
  })

  it('clearRowFlash で clearedRows が空になる', () => {
    const state = { ...newGame(), clearedRows: [18, 19] }
    expect(gameReducer(state, { type: 'clearRowFlash' }).clearedRows).toEqual([])
  })

  it('clearDropFlash で dropEffect が null になる', () => {
    const shape = [[1]]
    const state = {
      ...newGame(),
      dropEffect: { x: 0, y: 0, shape, color: '#abc' },
    }
    expect(gameReducer(state, { type: 'clearDropFlash' }).dropEffect).toBeNull()
  })

  it('restart で初期状態に戻る', () => {
    const state = { ...newGame(), score: 500, over: true, pieceId: 7 }
    const next = gameReducer(state, { type: 'restart' })
    expect(next.score).toBe(0)
    expect(next.over).toBe(false)
    expect(next.pieceId).toBe(0)
  })
})
