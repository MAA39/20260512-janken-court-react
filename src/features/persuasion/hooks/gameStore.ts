import { applyEffect, INITIAL_PSYCH, judgePersuasion } from '../logic/reducer'
import type { GameEvent, GameState } from './useGame'

const EMPTY_STATE: GameState = {
  psych: INITIAL_PSYCH,
  turnsLeft: 0,
  totalTurns: 0,
  usedChoiceIds: new Set(),
  lastReaction: '',
  persuasionOutcome: null,
  playerHand: null,
  opponentHand: null,
}

let gameState = EMPTY_STATE
const listeners = new Set<() => void>()

function reducer(current: GameState, event: GameEvent): GameState {
  switch (event.type) {
    case 'START': {
      return {
        ...EMPTY_STATE,
        turnsLeft: event.totalTurns,
        totalTurns: event.totalTurns,
        usedChoiceIds: new Set(),
        lastReaction: event.intro,
      }
    }
    case 'PICK_CHOICE': {
      const nextPsych = applyEffect(current.psych, event.choice.effect)
      const nextTurns = current.turnsLeft - 1
      const nextUsedChoiceIds = new Set(current.usedChoiceIds)
      nextUsedChoiceIds.add(event.choice.id)

      const judged = judgePersuasion(nextPsych, nextTurns)
      const outcome = judged.status === 'ongoing' ? null : judged.status

      return {
        ...current,
        psych: nextPsych,
        turnsLeft: nextTurns,
        usedChoiceIds: nextUsedChoiceIds,
        lastReaction: event.choice.reaction,
        persuasionOutcome: outcome,
      }
    }
    case 'PLAY_JANKEN': {
      return {
        ...current,
        playerHand: event.playerHand,
        opponentHand: event.opponentHand,
      }
    }
    case 'RESET': {
      return EMPTY_STATE
    }
  }
}

export const gameStore = {
  getSnapshot: () => gameState,
  subscribe: (listener: () => void) => {
    listeners.add(listener)
    return () => listeners.delete(listener)
  },
  dispatch: (event: GameEvent) => {
    gameState = reducer(gameState, event)
    listeners.forEach((listener) => listener())
  },
}
