import { createFileRoute, useNavigate } from '@tanstack/react-router'
import { useEffect, useMemo } from 'react'
import { OpponentCard } from '../features/persuasion/components/OpponentCard'
import { StatePanel } from '../features/persuasion/components/StatePanel'
import { Meta } from '../features/persuasion/components/Meta'
import { Choices } from '../features/persuasion/components/Choices'
import { useGame } from '../features/persuasion/hooks/useGame'
import { gameStore } from '../features/persuasion/hooks/gameStore'
import { choicePool, INTRO } from '../features/persuasion/logic/choices'
import { pickRandomChoices } from '../features/persuasion/logic/reducer'
import type { Choice } from '../features/persuasion/types'

const TURN_VALUES = [3, 5, 10] as const
type Turns = (typeof TURN_VALUES)[number]

type GameSearch = {
  turns: Turns
}

export const Route = createFileRoute('/game')({
  validateSearch: (search: Record<string, unknown>): GameSearch => {
    const raw = Number(search.turns)
    const turns = (TURN_VALUES as readonly number[]).includes(raw) ? (raw as Turns) : 5
    return { turns }
  },
  beforeLoad: ({ preload, search }) => {
    if (preload) return

    const game = gameStore.getSnapshot()
    if (game.totalTurns !== search.turns) {
      gameStore.dispatch({ type: 'START', totalTurns: search.turns, intro: INTRO })
    }
  },
  component: GameScreen,
})

function GameScreen() {
  const { game, dispatch } = useGame()
  const navigate = useNavigate()

  // 説得フェーズ終了したらじゃんけん画面へ
  useEffect(() => {
    if (game.persuasionOutcome !== null) {
      const t = setTimeout(() => navigate({ to: '/janken' }), 800)
      return () => clearTimeout(t)
    }
  }, [game.persuasionOutcome, navigate])

  // ターンごとの選択肢（usedChoiceIds が変わったら再計算）
  const currentChoices = useMemo<Choice[]>(() => {
    if (game.totalTurns === 0) return []
    return pickRandomChoices(choicePool, game.usedChoiceIds, 3)
    // 注意: useMemoの依存はusedChoiceIdsだけ。同じターン内で再描画が起きても選択肢は変わらない
  }, [game.usedChoiceIds, game.totalTurns])

  if (game.totalTurns === 0) {
    return <p className="text-gray-400">ロード中…</p>
  }

  const handlePick = (choice: Choice) => {
    dispatch({ type: 'PICK_CHOICE', choice })
  }

  return (
    <section>
      <OpponentCard
        face="😈"
        name="闇のジャンケン王 — 黒崎 玄武(99連勝)"
        line={game.lastReaction}
      />
      <StatePanel psych={game.psych} />
      <Meta turnsLeft={game.turnsLeft} />
      {game.persuasionOutcome === null && (
        <Choices choices={currentChoices} onPick={handlePick} />
      )}
    </section>
  )
}
