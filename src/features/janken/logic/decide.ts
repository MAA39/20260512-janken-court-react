import type { PersuasionOutcomeKind } from '../../persuasion/types'
import type { Hand } from '../types'
import { BEATS, LOSES_TO } from './judge'

export function decideOpponentHand(
  playerHand: Hand,
  outcome: PersuasionOutcomeKind,
  random: () => number = Math.random,
): Hand {
  if (outcome === 'win') {
    return BEATS[playerHand] // 黒崎は負ける手を出す
  }
  if (outcome === 'lose-guard') {
    return LOSES_TO[playerHand] // 黒崎は勝つ手を出す
  }
  // lose-turn: 70%で黒崎勝ち、20%あいこ、10%プレイヤー勝ち
  const r = random()
  if (r < 0.7) return LOSES_TO[playerHand]
  if (r < 0.9) return playerHand
  return BEATS[playerHand]
}
