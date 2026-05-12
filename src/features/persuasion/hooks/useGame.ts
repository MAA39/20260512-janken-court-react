import { createContext, useContext } from 'react'
import type { Choice, PersuasionOutcomeKind, PsychState } from '../types'
import type { Hand } from '../../janken/types'

export type GameState = {
  // 説得フェーズ
  psych: PsychState
  turnsLeft: number
  totalTurns: number
  usedChoiceIds: ReadonlySet<number>
  lastReaction: string
  // フェーズ遷移
  persuasionOutcome: PersuasionOutcomeKind | null
  // じゃんけん結果
  playerHand: Hand | null
  opponentHand: Hand | null
}

export type GameEvent =
  | { type: 'START'; totalTurns: number; intro: string }
  | { type: 'PICK_CHOICE'; choice: Choice }
  | { type: 'PLAY_JANKEN'; playerHand: Hand; opponentHand: Hand }
  | { type: 'RESET' }

export type GameContextValue = {
  game: GameState
  dispatch: (event: GameEvent) => void
}

export const GameContext = createContext<GameContextValue | null>(null)

export function useGame(): GameContextValue {
  const ctx = useContext(GameContext)
  if (!ctx) throw new Error('useGame must be used within GameProvider')
  return ctx
}
