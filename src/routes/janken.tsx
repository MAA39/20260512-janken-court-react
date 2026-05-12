import { createFileRoute, redirect, useNavigate } from '@tanstack/react-router'
import { useEffect } from 'react'
import { OpponentCard } from '../features/persuasion/components/OpponentCard'
import { HandPicker } from '../features/janken/components/HandPicker'
import { Showdown } from '../features/janken/components/Showdown'
import { useGame } from '../features/persuasion/hooks/useGame'
import { gameStore } from '../features/persuasion/hooks/gameStore'
import { decideOpponentHand } from '../features/janken/logic/decide'
import type { Hand } from '../features/janken/types'

export const Route = createFileRoute('/janken')({
  beforeLoad: () => {
    if (gameStore.getSnapshot().persuasionOutcome === null) {
      throw redirect({ to: '/' })
    }
  },
  component: JankenScreen,
})

const FACE_BY_OUTCOME = {
  win: { face: '😌', line: '「…分かった。もう一度、本気のじゃんけんを。お前を信じる」' },
  'lose-guard': { face: '😡', line: '「もう聞かん。じゃんけんで決着をつけろ」' },
  'lose-turn': { face: '😏', line: '「悪くない議論だった。だが、勝負は勝負だ」' },
} as const

function JankenScreen() {
  const { game, dispatch } = useGame()
  const navigate = useNavigate()

  // 手選択後の演出 → 結果画面へ遷移
  useEffect(() => {
    if (game.playerHand !== null && game.opponentHand !== null) {
      const t = setTimeout(() => navigate({ to: '/result' }), 1500)
      return () => clearTimeout(t)
    }
  }, [game.playerHand, game.opponentHand, navigate])

  if (game.persuasionOutcome === null) return null

  const { face, line } = FACE_BY_OUTCOME[game.persuasionOutcome]

  const handlePick = (playerHand: Hand) => {
    const opponentHand = decideOpponentHand(playerHand, game.persuasionOutcome!)
    dispatch({ type: 'PLAY_JANKEN', playerHand, opponentHand })
  }

  const showdownReady = game.playerHand !== null && game.opponentHand !== null

  return (
    <section className="text-center py-8">
      <OpponentCard face={face} name="闇のジャンケン王 — 黒崎 玄武" line={line} />
      {showdownReady ? (
        <Showdown playerHand={game.playerHand!} opponentHand={game.opponentHand!} />
      ) : (
        <HandPicker onPick={handlePick} />
      )}
    </section>
  )
}
