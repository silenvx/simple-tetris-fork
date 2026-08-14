import { afterEach, describe, expect, it } from 'vitest'
import { loadBestScore, saveBestScore } from './highscore'

class MemoryStorage implements Storage {
  private store = new Map<string, string>()

  get length() {
    return this.store.size
  }

  clear(): void {
    this.store.clear()
  }

  getItem(key: string): string | null {
    return this.store.get(key) ?? null
  }

  key(index: number): string | null {
    return Array.from(this.store.keys())[index] ?? null
  }

  removeItem(key: string): void {
    this.store.delete(key)
  }

  setItem(key: string, value: string): void {
    this.store.set(key, value)
  }
}

afterEach(() => {
  delete (globalThis as Record<string, unknown>).localStorage
})

describe('loadBestScore / saveBestScore', () => {
  it('保存した値を読み込める', () => {
    globalThis.localStorage = new MemoryStorage()
    saveBestScore(1200)
    expect(loadBestScore()).toBe(1200)
  })

  it('未保存の場合は 0 を返す', () => {
    globalThis.localStorage = new MemoryStorage()
    expect(loadBestScore()).toBe(0)
  })

  it('localStorage の getItem が例外を投げても 0 を返す', () => {
    globalThis.localStorage = {
      getItem: () => {
        throw new Error('unavailable')
      },
    } as unknown as Storage
    expect(loadBestScore()).toBe(0)
  })

  it('localStorage の setItem が例外を投げても saveBestScore は例外を投げない', () => {
    globalThis.localStorage = {
      setItem: () => {
        throw new Error('unavailable')
      },
    } as unknown as Storage
    expect(() => saveBestScore(999)).not.toThrow()
  })

  it('localStorage が未定義の環境でも 0 を返す', () => {
    expect(loadBestScore()).toBe(0)
  })
})
