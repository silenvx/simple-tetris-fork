import { describe, expect, it, vi } from 'vitest'
import { drawFromBag, pieceFromIndex, rotateShape, shuffledBag } from './piece'

describe('rotateShape', () => {
  it('I ミノ (1x4) を時計回りに 90° 回転すると 4x1 になる', () => {
    expect(rotateShape([[1, 1, 1, 1]])).toEqual([[1], [1], [1], [1]])
  })

  it('J ミノの 90° 回転が正しい', () => {
    expect(
      rotateShape([
        [1, 0, 0],
        [1, 1, 1],
      ]),
    ).toEqual([
      [1, 1],
      [1, 0],
      [1, 0],
    ])
  })

  it('4 回回転すると元の形に戻る', () => {
    const shape = [
      [0, 1, 1],
      [1, 1, 0],
    ]
    expect(rotateShape(rotateShape(rotateShape(rotateShape(shape))))).toEqual(shape)
  })
})

describe('shuffledBag', () => {
  it('7 種のミノ index を重複なく 1 個ずつ含む', () => {
    const bag = shuffledBag()
    expect(bag.length).toBe(7)
    expect([...bag].sort((a, b) => a - b)).toEqual([0, 1, 2, 3, 4, 5, 6])
  })
})

describe('drawFromBag', () => {
  it('bag が空でなければ先頭を取り出し、残りを返す', () => {
    expect(drawFromBag([3, 1, 2])).toEqual({ index: 3, bag: [1, 2] })
  })

  it('bag が空なら新しい bag をシャッフル生成してから取り出す', () => {
    vi.spyOn(Math, 'random').mockReturnValue(0)
    const { index, bag } = drawFromBag([])
    expect(bag.length).toBe(6)
    expect([index, ...bag].sort((a, b) => a - b)).toEqual([0, 1, 2, 3, 4, 5, 6])
    vi.restoreAllMocks()
  })
})

describe('pieceFromIndex', () => {
  it('index に対応する shape・color でスポーン位置のミノを返す', () => {
    expect(pieceFromIndex(1)).toEqual({
      shape: [
        [1, 1],
        [1, 1],
      ],
      color: '#eab308',
      x: 4,
      y: 0,
    })
  })
})
