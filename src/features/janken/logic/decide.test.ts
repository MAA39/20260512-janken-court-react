import { describe, it, expect } from 'vitest'
import { decideOpponentHand } from './decide'

describe('decideOpponentHand', () => {
  describe('説得勝ち (win)', () => {
    it('プレイヤーがグーなら、黒崎はチョキ（負ける手）', () => {
      expect(decideOpponentHand('グー', 'win')).toBe('チョキ')
    })
    it('プレイヤーがチョキなら、黒崎はパー', () => {
      expect(decideOpponentHand('チョキ', 'win')).toBe('パー')
    })
    it('プレイヤーがパーなら、黒崎はグー', () => {
      expect(decideOpponentHand('パー', 'win')).toBe('グー')
    })
  })

  describe('拒絶 (lose-guard)', () => {
    it('プレイヤーがグーなら、黒崎はパー（勝つ手）', () => {
      expect(decideOpponentHand('グー', 'lose-guard')).toBe('パー')
    })
    it('プレイヤーがチョキなら、黒崎はグー', () => {
      expect(decideOpponentHand('チョキ', 'lose-guard')).toBe('グー')
    })
    it('プレイヤーがパーなら、黒崎はチョキ', () => {
      expect(decideOpponentHand('パー', 'lose-guard')).toBe('チョキ')
    })
  })

  describe('ターン切れ (lose-turn) — 確率分岐', () => {
    it('random < 0.7 → 黒崎が勝つ手', () => {
      expect(decideOpponentHand('グー', 'lose-turn', () => 0.5)).toBe('パー')
    })
    it('0.7 ≤ random < 0.9 → あいこ', () => {
      expect(decideOpponentHand('グー', 'lose-turn', () => 0.8)).toBe('グー')
    })
    it('random ≥ 0.9 → プレイヤーが勝つ手', () => {
      expect(decideOpponentHand('グー', 'lose-turn', () => 0.95)).toBe('チョキ')
    })
  })
})
