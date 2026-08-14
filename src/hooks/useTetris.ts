import { useEffect, useLayoutEffect, useReducer, useRef } from 'react'
import { DROP_FLASH_MS, DROP_MS, LINE_CLEAR_FLASH_MS } from '../game/constants'
import { gameReducer } from '../game/reducer'
import { newGame } from '../game/transitions'
import type { GameAction } from '../game/types'

export const useTetris = () => {
  const [state, dispatch] = useReducer(gameReducer, undefined, newGame)
  const stateRef = useRef(state)

  // useLayoutEffect で commit と同一タスク内に ref を同期する: paint 後に届く
  // keydown が常に最新の pieceId を見るため、描画済みの新ミノへの正当な
  // ハードドロップが世代不一致で無視される窓が生じない
  useLayoutEffect(() => {
    stateRef.current = state
  }, [state])

  useEffect(() => {
    const timer = setInterval(() => dispatch({ type: 'tick' }), DROP_MS)
    return () => clearInterval(timer)
  }, [])

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === ' ') {
        // ゲームオーバー中は preventDefault せずボタンのネイティブ Space
        // activation (フォーカスした Restart の押下) に委ねる
        if (stateRef.current.over) return
        e.preventDefault()
        if (e.repeat) return
        dispatch({ type: 'hardDrop', pieceId: stateRef.current.pieceId })
        return
      }
      const actions: Record<string, GameAction> = {
        ArrowLeft: { type: 'move', dx: -1 },
        ArrowRight: { type: 'move', dx: 1 },
        ArrowDown: { type: 'softDrop' },
        ArrowUp: { type: 'rotate' },
      }
      const action = actions[e.key]
      if (action) {
        e.preventDefault()
        dispatch(action)
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [])

  // ライン消去のロジック (行削除・スコア加算) は lockPiece で即時に確定しており、
  // ここで管理するのは表示レイヤーのフラッシュ演出のみ (盤面状態を遅延させない)
  useEffect(() => {
    if (state.clearedRows.length === 0) return
    const timer = setTimeout(() => dispatch({ type: 'clearRowFlash' }), LINE_CLEAR_FLASH_MS)
    return () => clearTimeout(timer)
  }, [state.clearedRows])

  useEffect(() => {
    if (!state.dropEffect) return
    const timer = setTimeout(() => dispatch({ type: 'clearDropFlash' }), DROP_FLASH_MS)
    return () => clearTimeout(timer)
  }, [state.dropEffect])

  return { state, restart: () => dispatch({ type: 'restart' }) }
}
