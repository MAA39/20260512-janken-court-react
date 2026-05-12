import type { Choice, Effect, PersuasionResult, PsychAxis, PsychState } from '../types'

export const INITIAL_PSYCH: PsychState = {
  fight: 90,
  guard: 70,
  empathy: 10,
  yield: 5,
}

export const WIN_THRESHOLD = { yield: 70, empathy: 50 } as const
export const LOSE_GUARD_THRESHOLD = 95

const AXES: readonly PsychAxis[] = ['fight', 'guard', 'empathy', 'yield']

export function clamp(v: number): number {
  return Math.max(0, Math.min(100, v))
}

export function applyEffect(psych: PsychState, effect: Effect): PsychState {
  const next = { ...psych }
  for (const axis of AXES) {
    const delta = effect[axis] ?? 0
    next[axis] = clamp(psych[axis] + delta)
  }
  return next
}

export function judgePersuasion(psych: PsychState, turnsLeft: number): PersuasionResult {
  if (psych.yield >= WIN_THRESHOLD.yield && psych.empathy >= WIN_THRESHOLD.empathy) {
    return { status: 'win', finalState: psych }
  }
  if (psych.guard >= LOSE_GUARD_THRESHOLD) {
    return { status: 'lose-guard', reason: 'guard-too-high', guardValue: psych.guard }
  }
  if (turnsLeft <= 0) {
    return { status: 'lose-turn', reason: 'turns-exhausted' }
  }
  return { status: 'ongoing', turnsLeft }
}

export function pickRandomChoices(
  pool: readonly Choice[],
  used: ReadonlySet<number>,
  count: number,
  random: () => number = Math.random,
): Choice[] {
  const available = pool.filter((c) => !used.has(c.id))
  const shuffled = [...available].sort(() => random() - 0.5)
  return shuffled.slice(0, count)
}
