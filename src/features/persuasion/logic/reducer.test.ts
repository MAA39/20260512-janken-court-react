import { describe, it, expect } from 'vitest'
import {
  INITIAL_PSYCH,
  applyEffect,
  clamp,
  judgePersuasion,
  pickRandomChoices,
} from './reducer'
import { choicePool } from './choices'

describe('clamp', () => {
  it('範囲内はそのまま', () => {
    expect(clamp(50)).toBe(50)
  })
  it('下限0で打ち切り', () => {
    expect(clamp(-10)).toBe(0)
  })
  it('上限100で打ち切り', () => {
    expect(clamp(150)).toBe(100)
  })
})

describe('applyEffect', () => {
  it('単一軸の加算', () => {
    const result = applyEffect(INITIAL_PSYCH, { fight: -10 })
    expect(result.fight).toBe(80)
    expect(result.guard).toBe(70) // 他は変化なし
  })

  it('複数軸の加算', () => {
    const result = applyEffect(INITIAL_PSYCH, { fight: -10, empathy: +15, guard: +5 })
    expect(result).toEqual({ fight: 80, guard: 75, empathy: 25, yield: 5 })
  })

  it('clamp が効く（下限）', () => {
    const result = applyEffect({ fight: 5, guard: 50, empathy: 50, yield: 50 }, { fight: -20 })
    expect(result.fight).toBe(0)
  })

  it('clamp が効く（上限）', () => {
    const result = applyEffect({ fight: 50, guard: 90, empathy: 50, yield: 50 }, { guard: +30 })
    expect(result.guard).toBe(100)
  })

  it('immutable: 元のstateは変更されない', () => {
    const before = { ...INITIAL_PSYCH }
    applyEffect(INITIAL_PSYCH, { fight: -50 })
    expect(INITIAL_PSYCH).toEqual(before)
  })
})

describe('judgePersuasion', () => {
  it('勝利条件: yield≥70 かつ empathy≥50', () => {
    const state = { fight: 50, guard: 50, empathy: 60, yield: 75 }
    const result = judgePersuasion(state, 3)
    expect(result.status).toBe('win')
    if (result.status === 'win') {
      expect(result.finalState).toEqual(state)
    }
  })

  it('敗北: guard≥95', () => {
    const state = { fight: 50, guard: 95, empathy: 50, yield: 50 }
    const result = judgePersuasion(state, 5)
    expect(result.status).toBe('lose-guard')
    if (result.status === 'lose-guard') {
      expect(result.guardValue).toBe(95)
    }
  })

  it('敗北: ターン切れ', () => {
    const result = judgePersuasion(INITIAL_PSYCH, 0)
    expect(result.status).toBe('lose-turn')
  })

  it('進行中: ongoing を返す', () => {
    const result = judgePersuasion(INITIAL_PSYCH, 3)
    expect(result.status).toBe('ongoing')
    if (result.status === 'ongoing') {
      expect(result.turnsLeft).toBe(3)
    }
  })

  it('勝利条件と guard MAX が同時 → 勝利優先', () => {
    const state = { fight: 50, guard: 95, empathy: 60, yield: 75 }
    const result = judgePersuasion(state, 3)
    expect(result.status).toBe('win')
  })
})

describe('pickRandomChoices', () => {
  it('指定個数返す', () => {
    const result = pickRandomChoices(choicePool, new Set(), 3)
    expect(result).toHaveLength(3)
  })

  it('used を除外する', () => {
    const usedIds = [1, 2, 3, 4, 5]
    const result = pickRandomChoices(choicePool, new Set(usedIds), 5)
    for (const choice of result) {
      expect(usedIds).not.toContain(choice.id)
    }
  })

  it('プールが count より少なければ全部返す', () => {
    const result = pickRandomChoices(choicePool.slice(0, 2), new Set(), 5)
    expect(result).toHaveLength(2)
  })

  it('決定的: 同じ random 関数で同じ結果', () => {
    let i = 0
    const fakeRandom = () => [0.1, 0.9, 0.5, 0.3, 0.7][i++ % 5]
    const a = pickRandomChoices(choicePool, new Set(), 3, fakeRandom)
    i = 0
    const b = pickRandomChoices(choicePool, new Set(), 3, fakeRandom)
    expect(a).toEqual(b)
  })
})
