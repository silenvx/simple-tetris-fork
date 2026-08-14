import { Board } from './components/Board'
import { GameOverOverlay } from './components/GameOverOverlay'
import { HelpBar } from './components/HelpBar'
import { ScorePanel } from './components/ScorePanel'
import { ThemeToggle } from './components/ThemeToggle'
import { useTetris } from './hooks/useTetris'
import { useTheme } from './hooks/useTheme'

export default function App() {
  const { state, restart } = useTetris()
  const { theme, toggleTheme } = useTheme()

  return (
    <div className="game">
      <ThemeToggle theme={theme} onToggle={toggleTheme} />
      <ScorePanel score={state.score} />
      <Board
        board={state.board}
        piece={state.piece}
        clearedRows={state.clearedRows}
        dropEffect={state.dropEffect}
      />
      {state.over && <GameOverOverlay onRestart={restart} />}
      <HelpBar />
    </div>
  )
}
