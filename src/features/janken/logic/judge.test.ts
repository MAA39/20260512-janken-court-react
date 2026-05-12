import { describe, it, expect } from 'vitest'
import { judgeJanken } from './judge'
import { HANDS } from '../types'

describe('judgeJanken', () => {
  it('同じ手はあいこ', () => {
    for (const hand of HANDS) {
      expect(judgeJanken(hand, hand)).toBe('draw')
    }
  })

  it('グー vs チョキ → プレイヤー勝ち', () => {
    expect(judgeJanken('グー', 'チョキ')).toBe('win')
  })

  it('チョキ vs パー → プレイヤー勝ち', () => {
    expect(judgeJanken('チョキ', 'パー')).toBe('win')
  })

  it('パー vs グー → プレイヤー勝ち', () => {
    expect(judgeJanken('パー', 'グー')).toBe('win')
  })

  it('チョキ vs グー → プレイヤー負け', () => {
    expect(judgeJanken('チョキ', 'グー')).toBe('lose')
  })

  it('パー vs チョキ → プレイヤー負け', () => {
    expect(judgeJanken('パー', 'チョキ')).toBe('lose')
  })

  it('グー vs パー → プレイヤー負け', () => {
    expect(judgeJanken('グー', 'パー')).toBe('lose')
  })
})
