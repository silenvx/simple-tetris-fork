import { afterEach, describe, expect, it } from 'vitest'
import { loadTheme, saveTheme } from './theme'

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

describe('loadTheme / saveTheme', () => {
  it('保存した light を読み込める', () => {
    globalThis.localStorage = new MemoryStorage()
    saveTheme('light')
    expect(loadTheme()).toBe('light')
  })

  it('未保存の場合は dark を返す', () => {
    globalThis.localStorage = new MemoryStorage()
    expect(loadTheme()).toBe('dark')
  })

  it('不正な値が保存されていても dark にフォールバックする', () => {
    globalThis.localStorage = new MemoryStorage()
    globalThis.localStorage.setItem('simple-tetris:theme', 'not-a-theme')
    expect(loadTheme()).toBe('dark')
  })

  it('localStorage の getItem が例外を投げても dark を返す', () => {
    globalThis.localStorage = {
      getItem: () => {
        throw new Error('unavailable')
      },
    } as unknown as Storage
    expect(loadTheme()).toBe('dark')
  })

  it('localStorage の setItem が例外を投げても saveTheme は例外を投げない', () => {
    globalThis.localStorage = {
      setItem: () => {
        throw new Error('unavailable')
      },
    } as unknown as Storage
    expect(() => saveTheme('light')).not.toThrow()
  })
})
