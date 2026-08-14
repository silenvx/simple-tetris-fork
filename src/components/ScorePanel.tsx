export function ScorePanel({ score, best }: { score: number; best: number }) {
  return (
    <div className="score-panel">
      <p className="score">Score: {score}</p>
      <p className="best">Best: {best}</p>
    </div>
  )
}
