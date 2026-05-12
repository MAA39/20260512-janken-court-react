import type { Hand, JankenResult } from '../types'

// playerHand が beats[playerHand] に勝つ
export const BEATS: Record<Hand, Hand> = {
  グー: 'チョキ',
  チョキ: 'パー',
  パー: 'グー',
}

// playerHand が losesTo[playerHand] に負ける
export const LOSES_TO: Record<Hand, Hand> = {
  グー: 'パー',
  チョキ: 'グー',
  パー: 'チョキ',
}

export function judgeJanken(player: Hand, opponent: Hand): JankenResult {
  if (player === opponent) return 'draw'
  if (BEATS[player] === opponent) return 'win'
  return 'lose'
}
