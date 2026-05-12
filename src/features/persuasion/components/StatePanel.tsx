import type { PsychState } from '../types'
import { StateBar } from './StateBar'

type Props = {
  psych: PsychState
}

export function StatePanel({ psych }: Props) {
  return (
    <div className="bg-(--color-panel-bg) border border-(--color-panel-border) rounded-lg p-4 mb-4">
      <h3 className="text-xs text-gray-500 tracking-widest mb-3 uppercase">
        ▼ 相手の心理状態 (Structured)
      </h3>
      <StateBar axis="fight" value={psych.fight} />
      <StateBar axis="guard" value={psych.guard} />
      <StateBar axis="empathy" value={psych.empathy} />
      <StateBar axis="yield" value={psych.yield} />
    </div>
  )
}
