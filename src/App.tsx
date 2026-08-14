import { Board } from './components/Board'
import { GameOverOverlay } from './components/GameOverOverlay'
import { HelpBar } from './components/HelpBar'
import { NextPiece } from './components/NextPiece'
import { PauseOverlay } from './components/PauseOverlay'
import { ScorePanel } from './components/ScorePanel'
import { useTetris } from './hooks/useTetris'

export default function App() {
  const { state, restart } = useTetris()

  return (
    <div className="game">
      <ScorePanel score={state.score} />
      <div className="board-row">
        <Board board={state.board} piece={state.piece} />
        <NextPiece index={state.next} />
      </div>
      {state.over && <GameOverOverlay onRestart={restart} />}
      {state.paused && !state.over && <PauseOverlay />}
      <HelpBar />
    </div>
  )
}
