export type Hand = 'グー' | 'チョキ' | 'パー'

export type JankenResult = 'win' | 'lose' | 'draw'

export const HANDS: readonly Hand[] = ['グー', 'チョキ', 'パー'] as const

export const HAND_EMOJI: Record<Hand, string> = {
  グー: '✊',
  チョキ: '✌️',
  パー: '✋',
}
