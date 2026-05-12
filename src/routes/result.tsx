import { createFileRoute, redirect, useNavigate } from '@tanstack/react-router'
import { ResultMessage } from '../features/result/components/ResultMessage'
import { useGame } from '../features/persuasion/hooks/useGame'
import { gameStore } from '../features/persuasion/hooks/gameStore'
import { judgeJanken } from '../features/janken/logic/judge'

export const Route = createFileRoute('/result')({
  beforeLoad: () => {
    const game = gameStore.getSnapshot()
    if (
      game.persuasionOutcome === null ||
      game.playerHand === null ||
      game.opponentHand === null
    ) {
      throw redirect({ to: '/' })
    }
  },
  component: ResultScreen,
})

function ResultScreen() {
  const { game, dispatch } = useGame()
  const navigate = useNavigate()

  if (
    game.persuasionOutcome === null ||
    game.playerHand === null ||
    game.opponentHand === null
  ) {
    return null
  }

  const jankenResult = judgeJanken(game.playerHand, game.opponentHand)

  const handleRestart = () => {
    dispatch({ type: 'RESET' })
    navigate({ to: '/' })
  }

  return (
    <section className="text-center py-16">
      <ResultMessage
        outcome={game.persuasionOutcome}
        jankenResult={jankenResult}
        playerHand={game.playerHand}
        opponentHand={game.opponentHand}
      />
      <button
        onClick={handleRestart}
        className="px-8 py-3 bg-[#1f2447] border-2 border-(--color-accent) text-(--color-accent) rounded text-base hover:bg-[#2a3266] transition-colors"
      >
        もう一度
      </button>
    </section>
  )
}
