export type PsychState = {
  fight: number
  guard: number
  empathy: number
  yield: number
}

export type PsychAxis = keyof PsychState

export type Effect = Partial<PsychState>

export type Choice = {
  id: number
  text: string
  effect: Effect
  reaction: string
}

export type PersuasionResult =
  | { status: 'ongoing'; turnsLeft: number }
  | { status: 'win'; finalState: PsychState }
  | { status: 'lose-turn'; reason: 'turns-exhausted' }
  | { status: 'lose-guard'; reason: 'guard-too-high'; guardValue: number }

export type PersuasionOutcomeKind = Exclude<PersuasionResult['status'], 'ongoing'>
